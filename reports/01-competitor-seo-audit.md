# 竞品 SEO 审计报告（Phase 00）

> 审计范围：`vpsknow.com`（主 SEO 参考）、`fanqiangjichang.cc`（品牌资料参考）、`jichangssr.vip`（品牌资料参考）  
> 采样时间：2026-12-16  
> 数据口径：基于公开可访问的 `robots.txt`、`sitemap.xml` 及公开 HTML 页面抓取结果（共抓取 `vpsknow.com` 165 个 URL，全部 HTTP 200；抽取三站 47 个核心页面正文与结构化数据）。

---

## 一、已观察到的事实

### 1.1 `vpsknow.com` 全站结构与 SEO 特征
- **Robots 与爬虫策略**：`https://vpsknow.com/robots.txt` 显式允许 `OAI-SearchBot`、`Claude-SearchBot`、`ChatGPT-User`、`PerplexityBot`、`GPTBot`、`ClaudeBot`、`Google-Extended` 等主流搜索与 AI 检索爬虫，并声明 `Sitemap: https://vpsknow.com/sitemap.xml`。
- **Sitemap 规模与页面类型分布**（共 165 个 URL，全部返回 HTTP 200）：
  - 使用指南（`/guides/`）：68 篇
  - 独立机场评测（`/reviews/airports/`）：45 篇
  - 其他评测（`/reviews/`）：28 篇
  - 站点/专题页：20 页
  - 首页、`/airport-recommendations`、`/reviews/airports/` 目录页、FAQ 页各 1 页
- **结构化数据（JSON-LD）覆盖**：
  - `Article, BreadcrumbList`：111 页
  - `Article, BreadcrumbList, FAQPage`：34 页
  - `BreadcrumbList, CollectionPage, ItemList`：10 页
  - `BreadcrumbList, CollectionPage, FAQPage, ItemList`：3 页
  - `Organization, WebSite`、`Organization`、`WebPage`、`ContactPage, FAQPage`、`FAQPage`、`PrivacyPolicy` 覆盖基础站点与合规页面。
- **核心商业页 `/airport-recommendations`**：围绕“机场推荐 2026：稳定、高速与性价比机场选购清单”展开；在边缘节点评测页 `/reviews/airports/edgenova-airport-review/` 中，保留了 2026-10-25 测试条件、截图口径、局限说明，并在 2026-12-15 更新了单源异常反馈观察记录（不直接判定跑路，暂停新购入口）。

### 1.2 `fanqiangjichang.cc` 与 `jichangssr.vip` 结构特征
- **`fanqiangjichang.cc`**：`sitemap.xml` 收录 48 个 URL，`robots.txt` 屏蔽 `/brands/template-preview/` 与 `/404*`。围绕“机场推荐”“机场排行榜”（综合/稳定/便宜/性价比/月付/专线）、12 家品牌档案（`/brands/`）、套餐价格（`/plans/`）、知识库（`/knowledge/`）与 FAQ（`/faq/`）组织。
- **`jichangssr.vip`**：`sitemap.xml` 收录 104 个 URL（另有 `sitemap-index.xml`），`robots.txt` 屏蔽 `/404*`。包含 `/airports/` 目录与 12 家品牌独立评测页（`/airports/<slug>/`），以及 `/articles/` 技术文章与 `/clients/` 客户端配置手册。

---

## 二、尚未核实的推断

- 本次仅基于公开可访问页面的 HTML 与 Sitemap 抓取，**无法核实**竞品在 Google / Bing 中的真实自然搜索流量、关键词实际排名位置、外链数量与权重分布，亦**不构成**服务器级后台日志审计。
- 竞品页面中部分第三方参考数据（如部分品牌的节点数、平均延迟、可用率参考）标注为“第三方公开资料（待官方核验）”，尚未经过本站独立多时段连续复测。

---

## 三、本站（tuijiantizi.top｜推荐梯子榜）建设建议

1. **关键词体系独立转换**：三家参考站均以“机场推荐”为核心词；本站必须全面转向**“梯子推荐”**（`2026梯子推荐`、`2027梯子推荐`、`高速梯子推荐`、`稳定梯子推荐`、`好用梯子推荐`、`性价比梯子推荐`、`便宜梯子推荐`），机场相关词仅作为辅助与实体映射。
2. **结构化数据与 AEO/GEO 规范**：借鉴 `vpsknow.com` 清晰的 `Organization`、`WebSite`、`BreadcrumbList`、`ItemList`、`Article` 与 `FAQPage` 组合，但严格保证 `FAQPage` 仅对应页面实际可见 FAQ，绝不虚构 `Rating` 或 `Review` 评分。
3. **证据与风险透明机制**：针对边缘节点（EdgeNova）及其余 11 家品牌，必须将第三方测试条件（如 2026-10-25 下午样本、2026-12-15 观察记录、各渠道价格差异）如实标注，区分“官方已确认 / 第三方公开资料 / 存在冲突 / 待核实”。
