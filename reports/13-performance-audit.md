# 13 性能审计报告

- **工程轻量度**：纯静态 HTML + 统一 CSS Design Tokens + 原生轻量交互 JS（无大型 3D 引擎或重型前端框架运行时）。
- **静态资源**：Logo 全部为本地轻量 SVG（15 个文件），无需外部图片请求。
- **构建产物**：`vite` 打包耗时约 1.14s，`astro build` 总耗时约 1.75s，Pagefind 索引构建 0.163s。
- **未测事项声明**：尚未在 Cloudflare Pages 线上环境运行 Lighthouse 实验室跑分，亦无真实用户 CrUX 数据（LCP / CLS / INP 目标待部署上线后实测验证）。
