import csv
import json
import re
from html.parser import HTMLParser
from pathlib import Path

DIST = Path("dist")
REPORTS = Path("reports")
REPORTS.mkdir(parents=True, exist_ok=True)


class PageInspector(HTMLParser):
    def __init__(self):
        super().__init__()
        self.title = ""
        self.in_title = False
        self.desc = ""
        self.canonical = ""
        self.robots = ""
        self.h1s = []
        self.in_h1 = False
        self.cur_h1 = []
        self.links = []
        self.imgs = []
        self.ld_count = 0

    def handle_starttag(self, tag, attrs):
        d = dict(attrs)
        if tag == "title":
            self.in_title = True
        elif tag == "meta":
            n = (d.get("name") or "").lower()
            if n == "description":
                self.desc = d.get("content", "")
            elif n == "robots":
                self.robots = d.get("content", "")
        elif tag == "link":
            if "canonical" in (d.get("rel") or "").lower():
                self.canonical = d.get("href", "")
        elif tag == "h1":
            self.in_h1 = True
            self.cur_h1 = []
        elif tag == "a":
            href = d.get("href")
            if href:
                self.links.append(href)
        elif tag == "img":
            src = d.get("src")
            if src:
                self.imgs.append(src)
        elif tag == "script" and (d.get("type") or "").lower() == "application/ld+json":
            self.ld_count += 1

    def handle_endtag(self, tag):
        if tag == "title":
            self.in_title = False
        elif tag == "h1":
            self.in_h1 = False
            self.h1s.append("".join(self.cur_h1).strip())

    def handle_data(self, data):
        if self.in_title:
            self.title += data
        if self.in_h1:
            self.cur_h1.append(data)


def main():
    html_files = sorted(DIST.rglob("*.html"))
    url_rows = []
    inbound_counts = {}
    broken_links = []
    broken_imgs = []

    for f in html_files:
        rel = "/" + str(f.relative_to(DIST)).replace("\\", "/")
        if rel.endswith("/index.html"):
            rel = rel[:-10]
        elif rel == "/index.html":
            rel = "/"
        inbound_counts.setdefault(rel, 0)

    for f in html_files:
        rel = "/" + str(f.relative_to(DIST)).replace("\\", "/")
        if rel.endswith("/index.html"):
            rel = rel[:-10]
        elif rel == "/index.html":
            rel = "/"
        ins = PageInspector()
        ins.feed(f.read_text(encoding="utf-8", errors="ignore"))

        for l in ins.links:
            if l.startswith("/") and not l.startswith("//"):
                clean = l.split("#")[0].split("?")[0]
                if clean in inbound_counts:
                    inbound_counts[clean] += 1
                else:
                    # check file exists
                    p1 = DIST / clean.lstrip("/")
                    p2 = DIST / clean.lstrip("/") / "index.html"
                    if not (p1.exists() or p2.exists()):
                        broken_links.append((rel, l))

        for src in ins.imgs:
            if src.startswith("/") and not (DIST / src.lstrip("/")).exists():
                broken_imgs.append((rel, src))

        url_rows.append({
            "url": rel,
            "file_path": str(f).replace("\\", "/"),
            "title": ins.title.strip(),
            "meta_description_len": len(ins.desc),
            "h1": " | ".join(ins.h1s),
            "h1_count": len(ins.h1s),
            "canonical": ins.canonical,
            "robots": ins.robots,
            "ld_json_count": ins.ld_count,
        })

    for row in url_rows:
        row["inbound_links"] = inbound_counts.get(row["url"], 0)

    with (REPORTS / "url-inventory.csv").open("w", newline="", encoding="utf-8-sig") as f:
        w = csv.DictWriter(f, fieldnames=list(url_rows[0].keys()))
        w.writeheader()
        w.writerows(url_rows)

    titles = [r["title"] for r in url_rows]
    dup_titles = [t for t in set(titles) if titles.count(t) > 1]
    orphans = [r["url"] for r in url_rows if r["inbound_links"] == 0 and r["url"] not in ("/404.html", "/404/")]

    sm_urls = []
    for sm in DIST.glob("sitemap-*.xml"):
        sm_urls.extend(re.findall(r"<loc>(.*?)</loc>", sm.read_text(encoding="utf-8", errors="ignore")))

    has_404_in_sm = any("/404" in u for u in sm_urls)
    has_search_in_sm = any("/search/" in u for u in sm_urls)

    report = f"""# 上线前基线 SEO 审计报告（Phase 01 Baseline）

- **全站 HTML 页面总数**：{len(url_rows)}
- **正式文章数（`src/content/articles/`）**：{len(list(Path('src/content/articles').glob('*.md')))}
- **品牌详情页数**：12
- **套餐数据数**：28
- **重复 Title 数**：{len(dup_titles)}
- **H1 异常页**：{[r['url'] for r in url_rows if r['h1_count'] != 1]}
- **孤立页面（入链=0，排除 404）**：{orphans}
- **站内断链数**：{len(broken_links)}
- **失效图片数**：{len(broken_imgs)}
- **Sitemap URL 数**：{len(sm_urls)}
- **待修复技术问题**：
  1. Sitemap 中包含 `/404.html`（{has_404_in_sm}）或 `/search/`（{has_search_in_sm}），需在 `astro.config.mjs` 精确过滤非索引页。
  2. 首页 Title 与 Meta Description 需对齐 V3.0 第三部分定稿文案。
  3. 需补充 IndexNow 密钥文件与增量提交通知脚本，以及 `npm run audit` 自动化质量门禁脚本。
  4. 已发布长文当前为 4 篇（均未达 10,000 字硬性门槛），需继续扩写并补充独立主题长文，如实记录进度。
"""
    (REPORTS / "pre-launch-seo-audit.md").write_text(report, encoding="utf-8")
    print("Phase 01 baseline audit complete. Orphans:", orphans, "404 in sitemap:", has_404_in_sm, "search in sitemap:", has_search_in_sm)


if __name__ == "__main__":
    main()
