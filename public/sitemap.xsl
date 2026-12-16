<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="2.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:s="http://www.sitemaps.org/schemas/sitemap/0.9">
  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes"/>
  <xsl:template match="/">
    <html lang="zh-CN">
      <head>
        <meta charset="utf-8"/>
        <title>XML Sitemap｜推荐梯子榜（tuijiantizi.top）</title>
        <style>
          body { font-family: system-ui, -apple-system, sans-serif; background: #232934; color: #F8FAFC; margin: 0; padding: 2rem; }
          .wrap { max-width: 980px; margin: 0 auto; background: rgba(44,52,66,0.85); border: 1px solid rgba(226,232,240,0.22); border-radius: 16px; padding: 1.5rem 2rem; }
          h1 { margin: 0 0 0.5rem; font-size: 1.4rem; }
          p { margin: 0 0 1.25rem; color: #CBD5E1; font-size: 0.9rem; }
          table { width: 100%; border-collapse: collapse; font-size: 0.85rem; }
          th, td { text-align: left; padding: 0.6rem 0.75rem; border-bottom: 1px solid rgba(226,232,240,0.12); }
          th { color: #FF8357; font-weight: 700; }
          a { color: #E2E8F0; text-decoration: none; }
          a:hover { color: #FF6B38; text-decoration: underline; }
        </style>
      </head>
      <body>
        <div class="wrap">
          <h1>XML Sitemap｜推荐梯子榜（tuijiantizi.top）</h1>
          <p>共收录 <xsl:value-of select="count(s:urlset/s:url)"/> 个规范可索引页面（供 Bing 与 Google 搜索引擎抓取）。</p>
          <table>
            <thead>
              <tr>
                <th>URL</th>
                <th>Last Modified</th>
                <th>Changefreq</th>
                <th>Priority</th>
              </tr>
            </thead>
            <tbody>
              <xsl:for-each select="s:urlset/s:url">
                <tr>
                  <td><a href="{s:loc}"><xsl:value-of select="s:loc"/></a></td>
                  <td><xsl:value-of select="s:lastmod"/></td>
                  <td><xsl:value-of select="s:changefreq"/></td>
                  <td><xsl:value-of select="s:priority"/></td>
                </tr>
              </xsl:for-each>
            </tbody>
          </table>
        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
