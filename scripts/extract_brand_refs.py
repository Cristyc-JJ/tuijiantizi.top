import json
import re
import ssl
import urllib.request
from html.parser import HTMLParser
from pathlib import Path

CTX = ssl.create_default_context()
HEADERS = {"User-Agent": "Mozilla/5.0 (compatible; TuijianTiziResearch/1.0)"}


class TextExtractor(HTMLParser):
    def __init__(self):
        super().__init__()
        self.skip = False
        self.chunks = []
        self.title = ""
        self.in_title = False

    def handle_starttag(self, tag, attrs):
        if tag in ("script", "style", "noscript", "svg"):
            self.skip = True
        elif tag == "title":
            self.in_title = True

    def handle_endtag(self, tag):
        if tag in ("script", "style", "noscript", "svg"):
            self.skip = False
        elif tag == "title":
            self.in_title = False
        elif tag in ("p", "div", "li", "tr", "h1", "h2", "h3", "h4", "td", "th", "br"):
            self.chunks.append("\n")

    def handle_data(self, data):
        if self.in_title:
            self.title += data
        elif not self.skip:
            s = " ".join(data.split())
            if s:
                self.chunks.append(s + " ")


def fetch_text(url: str):
    try:
        req = urllib.request.Request(url, headers=HEADERS)
        with urllib.request.urlopen(req, timeout=15, context=CTX) as r:
            html = r.read().decode("utf-8", "ignore")
            p = TextExtractor()
            p.feed(html)
            text = re.sub(r"\n{2,}", "\n", "".join(p.chunks)).strip()
            return {"url": url, "status": r.status, "title": p.title.strip(), "text": text[:12000]}
    except Exception as e:
        return {"url": url, "status": 0, "error": str(e), "text": ""}


def main():
    refs = json.loads(Path("reports/ref_sitemaps.json").read_text(encoding="utf-8"))
    fq_urls = [u["url"] for u in refs["fanqiangjichang"] if "/brands/" in u["url"] or u["url"].endswith("/")]
    jc_urls = [u["url"] for u in refs["jichangssr"] if "/airports/" in u["url"] or u["url"].endswith("/")]
    target_urls = list(dict.fromkeys([
        "https://vpsknow.com/airport-recommendations",
        "https://vpsknow.com/reviews/airports/edgenova-airport-review/",
        *fq_urls[:20],
        *jc_urls[:25],
    ]))
    print(f"Fetching {len(target_urls)} reference pages...")
    out = [fetch_text(u) for u in target_urls]
    Path("reports/raw_brand_refs.json").write_text(
        json.dumps(out, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    print("Saved reports/raw_brand_refs.json")


if __name__ == "__main__":
    main()
