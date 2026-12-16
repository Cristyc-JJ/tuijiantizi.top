# 11 Sitemap 审计报告

- **验收状态**：**已修复并通过**
- **修复前问题**：基线审计发现 `noindex` 页面 `/search/` 被收入 Sitemap。
- **修复措施**：更新 `astro.config.mjs` 的 `sitemap({ filter })`，排除 `/404/`、`/404.html` 与 `/search/`。
- **当前结果**：`dist/sitemap-0.xml` 仅包含正式可索引规范 URL（`https://tuijiantizi.top/...`）。
