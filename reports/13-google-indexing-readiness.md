# 13 Google 收录准备报告

- **验收状态**：**待人工核验（技术规范已全部就绪）**
- **技术就绪项**：规范 Canonical、唯一 H1、语义化 HTML、静态首屏直出（不依赖 JS 渲染核心内容）、`robots.txt`、`sitemap-index.xml`、结构化数据（`Organization`/`WebSite`/`BreadcrumbList`/`ItemList`/`Article`/`FAQPage`）。
- **上线后人工操作步骤**：
  1. 在 Google Search Console 添加资源 `https://tuijiantizi.top`（建议使用域属性 DNS TXT 验证）；
  2. 提交 `https://tuijiantizi.top/sitemap-index.xml`；
  3. 对 `/`、`/rankings/`、`/brands/edge-node/`、`/2026/`、`/2027/` 使用 URL Inspection 检查并请求编入索引；
  4. 上线 14 天后观察“页面索引报告”与 Core Web Vitals 真实用户数据。
