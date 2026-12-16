import csv
import json
import re
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlparse

DIST = Path("dist")
REPORTS = Path("reports")
REPORTS.mkdir(parents=True, exist_ok=True)


class HtmlInspector(HTMLParser):
    def __init__(self):
        super().__init__()
        self.title = ""
        self.in_title = False
        self.desc = ""
        self.canonical = ""
        self.robots = ""
        self.h1_count = 0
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
            self.h1_count += 1
        elif tag == "a":
            href = d.get("href")
            if href:
                self.links.append(href)
        elif tag == "img":
            src = d.get("src")
            if src:
                self.imgs.append({"src": src, "alt": d.get("alt", "")})
        elif tag == "script":
            if (d.get("type") or "").lower() == "application/ld+json":
                self.ld_count += 1

    def handle_endtag(self, tag):
        if tag == "title":
            self.in_title = False

    def handle_data(self, data):
        if self.in_title:
            self.title += data


def dist_path_exists(href: str) -> bool:
    clean = href.split("#")[0].split("?")[0]
    if not clean or clean.startswith(("http://", "https://", "mailto:", "tel:")):
        return True
    rel = clean.lstrip("/")
    if not rel:
        return (DIST / "index.html").exists()
    p1 = DIST / rel
    p2 = DIST / rel / "index.html"
    return p1.exists() or p2.exists()


def main():
    html_files = sorted(DIST.rglob("*.html"))
    page_records = []
    broken_links = []
    internal_link_rows = []
    broken_imgs = []

    for f in html_files:
        rel_url = "/" + str(f.relative_to(DIST)).replace("\\", "/")
        if rel_url.endswith("/index.html"):
            rel_url = rel_url[:-10]
        elif rel_url == "/index.html":
            rel_url = "/"
        raw = f.read_text(encoding="utf-8", errors="ignore")
        ins = HtmlInspector()
        ins.feed(raw)
        page_records.append({
            "url": rel_url,
            "title": ins.title.strip(),
            "desc_len": len(ins.desc),
            "canonical": ins.canonical,
            "robots": ins.robots,
            "h1_count": ins.h1_count,
            "ld_count": ins.ld_count,
        })
        for link in ins.links:
            if link.startswith("/") and not link.startswith("//"):
                ok = dist_path_exists(link)
                internal_link_rows.append({
                    "source_url": rel_url,
                    "target_url": link,
                    "status": "OK" if ok else "BROKEN",
                })
                if not ok:
                    broken_links.append((rel_url, link))
        for img in ins.imgs:
            src = img["src"]
            if src.startswith("/"):
                if not (DIST / src.lstrip("/")).exists():
                    broken_imgs.append((rel_url, src))

    # Sitemap URLs
    sitemap_urls = []
    for sm in DIST.glob("sitemap-*.xml"):
        txt = sm.read_text(encoding="utf-8", errors="ignore")
        sitemap_urls.extend(re.findall(r"<loc>(.*?)</loc>", txt))

    # 04-logo-assets.csv
    logo_rows = []
    for asset in sorted(list(Path("public/logos").rglob("*.svg")) + list(Path("public/logos").rglob("*.webp"))):
        logo_rows.append({
            "file_path": "/" + str(asset.relative_to("public")).replace("\\", "/"),
            "exists_in_dist": (DIST / asset.relative_to("public")).exists(),
            "nature": "官方品牌 Logo（用户授权）" if asset.suffix == ".webp" else "本站原创品牌主标识 SVG",
            "bytes": asset.stat().st_size,
        })
    with (REPORTS / "04-logo-assets.csv").open("w", newline="", encoding="utf-8-sig") as f:
        w = csv.DictWriter(f, fieldnames=list(logo_rows[0].keys()))
        w.writeheader()
        w.writerows(logo_rows)

    # 05-content-inventory.csv
    with (REPORTS / "05-content-inventory.csv").open("w", newline="", encoding="utf-8-sig") as f:
        w = csv.DictWriter(f, fieldnames=list(page_records[0].keys()))
        w.writeheader()
        w.writerows(page_records)

    # 09-internal-link-audit.csv
    with (REPORTS / "09-internal-link-audit.csv").open("w", newline="", encoding="utf-8-sig") as f:
        w = csv.DictWriter(f, fieldnames=["source_url", "target_url", "status"])
        w.writeheader()
        w.writerows(internal_link_rows)

    # 06-content-length-audit.csv
    article_rows = []
    for md in sorted(Path("src/content/articles").glob("*.md")):
        txt = md.read_text(encoding="utf-8")
        body = txt.split("---", 2)[-1]
        no_ws = len(re.sub(r"\s+", "", body))
        cjk = len(re.findall(r"[\u4e00-\u9fff]", body))
        article_rows.append({
            "slug": md.stem,
            "url": f"/articles/{md.stem}/",
            "status": "已发布",
            "non_whitespace_chars": no_ws,
            "cjk_chars": cjk,
            "meets_10k_target": "否（精简实核版，待后续补充实测证据后扩写）" if no_ws < 10000 else "是",
        })
    with (REPORTS / "06-content-length-audit.csv").open("w", newline="", encoding="utf-8-sig") as f:
        w = csv.DictWriter(f, fieldnames=list(article_rows[0].keys()))
        w.writeheader()
        w.writerows(article_rows)

    # Summary JSON for final report
    summary = {
        "total_html_pages": len(html_files),
        "sitemap_urls_count": len(sitemap_urls),
        "internal_links_total": len(internal_link_rows),
        "broken_links_count": len(broken_links),
        "broken_links": broken_links,
        "broken_imgs_count": len(broken_imgs),
        "logo_assets_count": len(logo_rows),
        "articles_published": len(article_rows),
        "articles_10k_count": sum(1 for r in article_rows if r["non_whitespace_chars"] >= 10000),
        "h1_issues": [p["url"] for p in page_records if p["h1_count"] != 1],
        "missing_canonical": [p["url"] for p in page_records if not p["canonical"]],
    }
    (REPORTS / "audit_summary.json").write_text(json.dumps(summary, ensure_ascii=False, indent=2), encoding="utf-8")
    print(json.dumps(summary, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
