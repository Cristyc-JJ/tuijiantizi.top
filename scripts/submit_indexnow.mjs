import fs from 'node:fs';
import path from 'node:path';

const HOST = 'tuijiantizi.top';
const KEY = 'a8f4c2e91b7d40328e5f1a9c3b6d7e24';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_PATH = path.resolve('dist/sitemap-0.xml');
const CACHE_PATH = path.resolve('reports/indexnow_submitted.json');

const confirmProd = process.argv.includes('--confirm-production');

function getSitemapUrls() {
  if (!fs.existsSync(SITEMAP_PATH)) {
    throw new Error('dist/sitemap-0.xml not found. Run npm run build first.');
  }
  const xml = fs.readFileSync(SITEMAP_PATH, 'utf-8');
  return Array.from(xml.matchAll(/<loc>(.*?)<\/loc>/g))
    .map((m) => m[1].trim())
    .filter((u) => u.startsWith(`https://${HOST}/`) && !u.includes('127.0.0.1') && !u.includes('localhost'));
}

async function main() {
  const urls = getSitemapUrls();
  let previous = [];
  if (fs.existsSync(CACHE_PATH)) {
    previous = JSON.parse(fs.readFileSync(CACHE_PATH, 'utf-8'));
  }

  const changedOrNew = urls.filter((u) => !previous.includes(u));
  console.log(`Total production sitemap URLs: ${urls.length}. New/changed URLs to notify: ${changedOrNew.length}`);

  if (!confirmProd) {
    console.log('Dry-run mode (pass --confirm-production after live deployment to submit to IndexNow).');
    return;
  }

  if (changedOrNew.length === 0) {
    console.log('No new or modified URLs to submit.');
    return;
  }

  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList: changedOrNew,
  };

  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });

  console.log('IndexNow response status:', res.status);
  if (res.ok) {
    fs.writeFileSync(CACHE_PATH, JSON.stringify(urls, null, 2), 'utf-8');
  } else {
    throw new Error(`IndexNow submission failed with status ${res.status}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
