import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const OUT = path.resolve('C:/Users/Administrator/.gemini/antigravity/brain/7fab2c0e-e6c4-437a-ade2-a5dce21c4d08/screenshots/before');
fs.mkdirSync(OUT, { recursive: true });

async function main() {
  const browser = await chromium.launch({ headless: true, channel: 'msedge' });
  try {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();

    await page.goto('http://127.0.0.1:4321/', { waitUntil: 'networkidle' });
    await page.screenshot({ path: path.join(OUT, 'home-desktop.png'), fullPage: false });

    await page.goto('http://127.0.0.1:4321/rankings/', { waitUntil: 'networkidle' });
    await page.screenshot({ path: path.join(OUT, 'rankings-desktop.png'), fullPage: false });

    await ctx.close();
  } finally {
    await browser.close();
  }
  console.log('Saved before screenshots to', OUT);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
