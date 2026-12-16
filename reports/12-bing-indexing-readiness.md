# 12 Bing 收录与 IndexNow 准备报告

- **验收状态**：**待人工核验（本地技术准备已完成，未在未授权前提交）**
- **IndexNow 密钥文件**：已创建 `public/a8f4c2e91b7d40328e5f1a9c3b6d7e24.txt`（上线后可通过 `https://tuijiantizi.top/a8f4c2e91b7d40328e5f1a9c3b6d7e24.txt` 访问）。
- **增量提交脚本**：`scripts/submit_indexnow.mjs` 已就绪，默认 Dry-Run，拒绝提交 `127.0.0.1`，仅在传入 `--confirm-production` 时比对 `reports/indexnow_submitted.json` 提交新增/变更 URL。
- **上线后人工操作步骤**：
  1. 部署至 Cloudflare Pages 并绑定 `tuijiantizi.top`；
  2. 登录 Bing Webmaster Tools，通过 DNS TXT 或 Meta 标签验证站点所有权；
  3. 提交 `https://tuijiantizi.top/sitemap-index.xml`；
  4. 执行 `node scripts/submit_indexnow.mjs --confirm-production` 推送首批正式 URL。
