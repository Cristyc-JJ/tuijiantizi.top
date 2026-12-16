# 原创品牌与视觉设计方案（Phase 00 -> Phase 01）

> 品牌名称：推荐梯子榜  
> 域名：`tuijiantizi.top`  
> 视觉主题：**精密榜单编辑部（Precision Ranking Editorial）**

---

## 一、设计原则与去重边界

- **拒绝套用模板**：不复用任何旧博客的 Hero、卡片栅格、深浅拼接模块、彩虹标签或 SaaS 仪表盘样式。
- **单一主强调色**：全站以暖白纸张底色（`#F5F5EF`）、纯白信息面（`#FFFFFF`）、墨黑正文（`#202723`）和深松绿品牌强调色（`#176B52`）构成，辅以极细实线边框（`#DCE4DD`）和等宽数字排版（`tabular-nums`）。
- **禁止 Emoji**：全站所有图标统一使用原创线性 SVG 图标。

---

## 二、Design Tokens 规范

```css
:root {
  --page-bg: #F5F5EF;
  --surface: #FFFFFF;
  --surface-secondary: #EEF2ED;
  --text-primary: #202723;
  --text-secondary: #58665E;
  --primary: #176B52;
  --primary-hover: #10533F;
  --primary-soft: #E4EEE8;
  --border: #DCE4DD;
  --muted: #87938B;
  --warning: #9A5B13;
  --warning-soft: #FBF4E8;
  --danger: #9B2C2C;
  --danger-soft: #FDF2F2;
}
```

---

## 三、原创 Logo 与全站统一组件

1. **原创 Logo 家族**（不自行添加英文品牌名称）：
   - 将“上升阶梯 + 排名序列 + 连接路径 + 推荐梯子榜中文标识”结合。
   - 输出：`public/logos/brand-logo-horizontal.svg`（横版）、`public/logos/brand-icon.svg`（方形图标）、`public/favicon.svg`、`public/logos/brand-logo-mobile.svg`（移动端紧凑版）、`public/images/og-cover.svg`（OG 分享图）。
2. **全站统一布局架构**：
   - 桌面端：顶部精简 Header（品牌标识 + 高频栏目 + Pagefind 搜索触发 + 边缘节点直达） + 左侧分组导航 Sidebar（6 大分组：年度推荐、分类榜单、品牌与套餐、购买决策、知识与教程、资料更新，含边缘节点置顶入口） + 右侧主体内容区（文章页额外配右侧 ArticleTOC）。
   - 移动端：Header + 可展开/关闭的导航抽屉（Drawer）+ 纵向品牌卡片适配（彻底避免表格横向溢出）。
3. **TOP 01 边缘节点专属编辑位**：
   - 大型立体浮雕编号 `01` + 品牌 SVG 标识 + 深松绿细边框 + 浅松绿（`#E4EEE8`）强调区 + 套餐摘要 + 核验边界提示 + 完整档案与注册入口（`rel="sponsored noopener noreferrer"`）。
   - 明确声明：TOP 01 表示本站商业重点推荐位置，不代表经过客观性能测试得出的第一名。
