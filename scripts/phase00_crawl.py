import csv
import json
import re
import ssl
import time
import urllib.error
import urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlparse

CTX = ssl.create_default_context()
HEADERS = {"User-Agent": "Mozilla/5.0 (compatible; TuijianTiziResearch/1.0)"}
OUT_DIR = Path("reports")
OUT_DIR.mkdir(parents=True, exist_ok=True)


class PageParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.in_title = False
        self.title = []
        self.meta_desc = ""
        self.canonical = ""
        self.in_h1 = False
        self.in_h2 = False
        self.in_h3 = False
        self.in_script_ld = False
        self.in_style_or_script = False
        self.cur_text = []
        self.h1s = []
        self.h2s = []
        self.h3s = []
        self.ld_jsons = []
        self.links = []
        self.body_text = []
        self.imgs = []

    def handle_starttag(self, tag, attrs):
        attr_dict = dict(attrs)
        if tag == "title":
            self.in_title = True
        elif tag == "meta":
            name = (attr_dict.get("name") or "").lower()
            if name == "description":
                self.meta_desc = attr_dict.get("content", "").strip()
        elif tag == "link":
            rel = (attr_dict.get("rel") or "").lower()
            if "canonical" in rel:
                self.canonical = attr_dict.get("href", "").strip()
        elif tag == "h1":
            self.in_h1 = True
            self.cur_text = []
        elif tag == "h2":
            self.in_h2 = True
            self.cur_text = []
        elif tag == "h3":
            self.in_h3 = True
            self.cur_text = []
        elif tag == "script":
            stype = (attr_dict.get("type") or "").lower()
            if stype == "application/ld+json":
                self.in_script_ld = True
                self.cur_text = []
            self.in_style_or_script = True
        elif tag == "style":
            self.in_style_or_script = True
        elif tag == "a":
            href = attr_dict.get("href")
            if href:
                self.links.append(href)
        elif tag == "img":
            src = attr_dict.get("src")
            alt = attr_dict.get("alt", "")
            if src:
                self.imgs.append({"src": src, "alt": alt})

    def handle_endtag(self, tag):
        if tag == "title":
            self.in_title = False
        elif tag == "h1":
            self.in_h1 = False
            t = " ".join("".join(self.cur_text).split())
            if t:
                self.h1s.append(t)
        elif tag == "h2":
            self.in_h2 = False
            t = " ".join("".join(self.cur_text).split())
            if t:
                self.h2s.append(t)
        elif tag == "h3":
            self.in_h3 = False
            t = " ".join("".join(self.cur_text).split())
            if t:
                self.h3s.append(t)
        elif tag == "script":
            if self.in_script_ld:
                self.ld_jsons.append("".join(self.cur_text).strip())
                self.in_script_ld = False
            self.in_style_or_script = False
        elif tag == "style":
            self.in_style_or_script = False

    def handle_data(self, data):
        if self.in_title:
            self.title.append(data)
        if self.in_h1 or self.in_h2 or self.in_h3 or self.in_script_ld:
            self.cur_text.append(data)
        if not self.in_style_or_script and not self.in_title:
            stripped = data.strip()
            if stripped:
                self.body_text.append(stripped)


def fetch_url(url: str, timeout: int = 15):
    req = urllib.request.Request(url, headers=HEADERS)
    try:
        with urllib.request.urlopen(req, timeout=timeout, context=CTX) as resp:
            raw = resp.read().decode("utf-8", "ignore")
            return resp.status, raw, ""
    except urllib.error.HTTPError as e:
        return e.code, "", str(e)
    except Exception as e:
        return 0, "", str(e)


def parse_sitemap(sitemap_url: str):
    status, raw, err = fetch_url(sitemap_url)
    if status != 200:
        return []
    entries = []
    for block in re.findall(r"<url>(.*?)</url>", raw, re.S):
        loc_m = re.search(r"<loc>(.*?)</loc>", block)
        mod_m = re.search(r"<lastmod>(.*?)</lastmod>", block)
        if loc_m:
            entries.append({
                "url": loc_m.group(1).strip(),
                "lastmod": mod_m.group(1).strip() if mod_m else "",
            })
    return entries


def classify_vpsknow_page(url: str, title: str):
    path = urlparse(url).path
    if path == "/":
        return "首页"
    if "airport-recommendations" in path:
        return "机场推荐主页面"
    if "/reviews/airports/" in path:
        return "独立机场评测" if path.count("/") > 3 else "机场测评目录"
    if "/reviews/" in path:
        return "其他评测"
    if "/guides/" in path:
        return "使用指南"
    if "/blog/" in path:
        return "博客/风险/专题"
    if any(k in path for k in ["budget", "value", "premium", "payg", "trial", "residential", "plans"]):
        return "套餐/线路分类"
    if "faq" in path:
        return "FAQ"
    return "站点/专题页"


def crawl_one(entry: dict, domain: str):
    url = entry["url"]
    time.sleep(0.15)
    status, raw, err = fetch_url(url)
    if status != 200:
        return {
            "url": url,
            "status": status,
            "error": err,
            "title": "",
            "meta_description": "",
            "h1": "",
            "h2_sample": "",
            "h3_sample": "",
            "canonical": "",
            "page_type": classify_vpsknow_page(url, ""),
            "lastmod": entry.get("lastmod", ""),
            "internal_links": 0,
            "ld_types": "",
            "text_len": 0,
        }
    parser = PageParser()
    parser.feed(raw)
    title = " ".join("".join(parser.title).split())
    internal = sum(1 for l in parser.links if l.startswith("/") or domain in l)
    ld_types = []
    for ld in parser.ld_jsons:
        try:
            obj = json.loads(ld)
            if isinstance(obj, dict):
                if "@type" in obj:
                    ld_types.append(str(obj["@type"]))
                if "@graph" in obj and isinstance(obj["@graph"], list):
                    for item in obj["@graph"]:
                        if isinstance(item, dict) and "@type" in item:
                            ld_types.append(str(item["@type"]))
        except Exception:
            pass
    body_str = " ".join(parser.body_text)
    return {
        "url": url,
        "status": status,
        "error": "",
        "title": title,
        "meta_description": parser.meta_desc,
        "h1": " | ".join(parser.h1s),
        "h2_sample": " | ".join(parser.h2s[:8]),
        "h3_sample": " | ".join(parser.h3s[:8]),
        "canonical": parser.canonical,
        "page_type": classify_vpsknow_page(url, title),
        "lastmod": entry.get("lastmod", ""),
        "internal_links": internal,
        "ld_types": ", ".join(sorted(set(ld_types))),
        "text_len": len(body_str),
    }


def main():
    vps_entries = parse_sitemap("https://vpsknow.com/sitemap.xml")
    print(f"VPSKnow sitemap URLs: {len(vps_entries)}")

    results = []
    with ThreadPoolExecutor(max_workers=4) as ex:
        futs = [ex.submit(crawl_one, e, "vpsknow.com") for e in vps_entries]
        for fut in as_completed(futs):
            results.append(fut.result())

    results.sort(key=lambda x: x["url"])

    csv_path = OUT_DIR / "competitor-url-inventory.csv"
    fields = [
        "url", "status", "error", "page_type", "title", "meta_description",
        "h1", "h2_sample", "h3_sample", "canonical", "lastmod",
        "internal_links", "ld_types", "text_len"
    ]
    with csv_path.open("w", newline="", encoding="utf-8-sig") as f:
        w = csv.DictWriter(f, fieldnames=fields)
        w.writeheader()
        w.writerows(results)

    ok = sum(1 for r in results if r["status"] == 200)
    fail = len(results) - ok
    print(f"VPSKnow crawl done: {ok} OK, {fail} failed. Saved {csv_path}")

    # Also collect sitemaps from fanqiangjichang.cc and jichangssr.vip
    fq_entries = parse_sitemap("https://fanqiangjichang.cc/sitemap.xml")
    jc_entries = parse_sitemap("https://jichangssr.vip/sitemap.xml")
    print(f"fanqiangjichang.cc: {len(fq_entries)} URLs, jichangssr.vip: {len(jc_entries)} URLs")
    (OUT_DIR / "ref_sitemaps.json").write_text(
        json.dumps({"fanqiangjichang": fq_entries, "jichangssr": jc_entries}, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )


if __name__ == "__main__":
    main()
