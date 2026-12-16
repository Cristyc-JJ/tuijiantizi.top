import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const DIST = path.resolve('dist');
const VIEWPORTS = [320, 360, 375, 390, 414, 430, 768, 1024, 1440, 1920];
const ROUTES = ['/', '/brands/edge-node/', '/compare/', '/plans/', '/articles/tizi-tuijian-buying-guide/'];

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.json': 'application/json',
  '.xml': 'application/xml',
  '.pf_meta': 'application/octet-stream',
  '.pf_fragment': 'application/octet-stream',
  '.pf_index': 'application/octet-stream',
  '.pagefind': 'application/octet-stream',
};

function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const urlPath = (req.url || '/').split('?')[0];
      let filePath = path.join(DIST, urlPath);
      if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
        filePath = path.join(filePath, 'index.html');
      } else if (!fs.existsSync(filePath)) {
        filePath = path.join(DIST, '404.html');
      }
      const ext = path.extname(filePath);
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(4321, '127.0.0.1', () => resolve(server));
  });
}

async function main() {
  const server = await startServer();
  const browser = await chromium.launch({ headless: true, channel: 'msedge' });
  const results = [];

  try {
    for (const width of VIEWPORTS) {
      const context = await browser.newContext({ viewport: { width, height: 900 } });
      const page = await context.newPage();

      for (const route of ROUTES) {
        await page.goto(`http://127.0.0.1:4321${route}`, { waitUntil: 'networkidle' });
        const metrics = await page.evaluate(() => {
          const doc = document.documentElement;
          const overflow = doc.scrollWidth > window.innerWidth;
          const h1 = document.querySelector('h1');
          const brokenImgs = Array.from(document.querySelectorAll('img'))
            .filter((img) => img.offsetParent !== null && img.loading !== 'lazy')
            .filter((img) => !img.complete || img.naturalWidth === 0).length;
          return {
            innerWidth: window.innerWidth,
            scrollWidth: doc.scrollWidth,
            overflow,
            hasH1: Boolean(h1 && h1.textContent.trim().length > 0),
            brokenImgs,
          };
        });
        results.push({ width, route, ...metrics });
      }

      // Test mobile drawer on <= 768
      if (width <= 768) {
        await page.goto('http://127.0.0.1:4321/', { waitUntil: 'networkidle' });
        await page.click('#mobile-drawer-toggle');
        const openState = await page.getAttribute('#mobile-nav-drawer', 'aria-hidden');
        await page.click('#mobile-drawer-close');
        const closeState = await page.getAttribute('#mobile-nav-drawer', 'aria-hidden');
        results.push({ width, route: 'MOBILE_DRAWER', openState, closeState });
      }

      await context.close();
    }

    // Test interactive tools on /compare/
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const p = await ctx.newPage();
    await p.goto('http://127.0.0.1:4321/compare/', { waitUntil: 'networkidle' });
    const compareText = await p.textContent('#compare-matrix-table');
    const budgetText = await p.textContent('#calc-budget-output');
    const effText = await p.textContent('#eff-traffic-output');
    results.push({
      width: 1440,
      route: 'TOOLS_CHECK',
      compareHasEdgeNova: compareText.includes('边缘节点'),
      budgetHasMatch: budgetText.includes('共匹配'),
      effHasUsable: effText.includes('实际可用下载流量'),
    });
    await ctx.close();
  } finally {
    await browser.close();
    server.close();
  }

  fs.writeFileSync('reports/responsive_check.json', JSON.stringify(results, null, 2), 'utf-8');
  const overflows = results.filter((r) => r.overflow === true);
  const broken = results.filter((r) => r.brokenImgs > 0);
  console.log(`Checked ${results.length} test cases. Overflows: ${overflows.length}, Broken images: ${broken.length}`);
  if (overflows.length > 0) console.log('Overflows:', overflows);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
