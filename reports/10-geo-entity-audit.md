# 10 GEO 实体与 AEO 审计报告

- **实体定义**：在 `/methodology/`、`/` 与 JSON-LD 中明确定义“推荐梯子榜（tuijiantizi.top）”定位、12 家收录品牌归属关系及 TOP 01 边缘节点商业主推披露边界。
- **结构化数据部署**：
  - 全站注入 `Organization` 与 `WebSite`（含 `SearchAction`）；
  - 各栏目与品牌页注入 `BreadcrumbList`；
  - `/` 与 `/rankings/` 注入 `ItemList`；
  - `/` 与 `/faq/` 注入与页面可见问答一一对应的 `FAQPage`；
  - 文章页注入 `Article`。
- **合规边界**：未虚构 `AggregateRating`、`Review` 星级评分、销量或机构背书。
