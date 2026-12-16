import { getCollection } from 'astro:content';
import { BRANDS } from '@/data/brands';
import { SEO_PAGES, SITE_URL, LAST_VERIFIED_DATE } from '@/data/seo-keywords';

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function GET() {
  const articles = await getCollection('articles');

  const entries: { loc: string; lastmod: string; changefreq: string; priority: string }[] = [];

  // 1. Core SEO pages (exclude noindex /search/)
  for (const cfg of Object.values(SEO_PAGES)) {
    if (cfg.indexPolicy !== 'index, follow') continue;
    if (cfg.url === '/brands/edge-node/') continue; // covered in BRANDS loop below
    entries.push({
      loc: cfg.canonical,
      lastmod: cfg.updatedDate || LAST_VERIFIED_DATE,
      changefreq: cfg.url === '/' || cfg.url === '/rankings/' ? 'daily' : 'weekly',
      priority: cfg.url === '/' ? '1.0' : cfg.url === '/rankings/' ? '0.9' : '0.8',
    });
  }

  // 2. 12 Brand profile pages
  for (const brand of BRANDS) {
    entries.push({
      loc: `${SITE_URL}/brands/${brand.slug}/`,
      lastmod: brand.lastVerifiedDate || LAST_VERIFIED_DATE,
      changefreq: 'weekly',
      priority: brand.isFeatured ? '0.9' : '0.8',
    });
  }

  // 3. Published articles
  for (const article of articles) {
    entries.push({
      loc: `${SITE_URL}/articles/${article.slug}/`,
      lastmod: article.data.updatedDate || LAST_VERIFIED_DATE,
      changefreq: 'monthly',
      priority: '0.7',
    });
  }

  // Deduplicate by loc
  const uniqueMap = new Map<string, (typeof entries)[number]>();
  for (const e of entries) {
    uniqueMap.set(e.loc, e);
  }
  const sorted = Array.from(uniqueMap.values()).sort((a, b) => a.loc.localeCompare(b.loc));

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sorted
  .map(
    (u) => `  <url>
    <loc>${escapeXml(u.loc)}</loc>
    <lastmod>${escapeXml(u.lastmod)}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
