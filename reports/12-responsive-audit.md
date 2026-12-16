# 12 响应式验收报告

- **测试工具**：Playwright（Microsoft Edge 无头模式）驱动本地 `dist/` 静态服务（`http://127.0.0.1:4321`）。
- **测试视口（10 档）**：`320px`、`360px`、`375px`、`390px`、`414px`、`430px`、`768px`、`1024px`、`1440px`、`1920px`。
- **测试页面**：`/`、`/brands/edge-node/`、`/compare/`、`/plans/`、`/articles/tizi-tuijian-buying-guide/`，外加移动端抽屉开关测试（`320px`–`768px`）及 `/compare/` 交互工具校验。
- **结果记录**：
  - 首轮检测到 `/articles/tizi-tuijian-buying-guide/` 在 `320px` 与 `360px` 下因 Markdown 表格溢出导致 `scrollWidth: 374`；修复 `ArticleLayout.astro` 表格横向滚动与长链接折行后重新构建并复测。
  - **最终复测结果**：58 项测试全部通过，**横向溢出：0**，**可见破图：0**，移动端导航抽屉展开（`aria-hidden="false"`）与关闭（`aria-hidden="true"`）正常，`/compare/` 对比矩阵与预算/有效流量计算器输出正常。
