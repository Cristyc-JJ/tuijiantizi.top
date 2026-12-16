import ssl
import urllib.request
from pathlib import Path

CTX = ssl.create_default_context()
HEADERS = {"User-Agent": "Mozilla/5.0"}
OUT = Path("public/logos/brands")
OUT.mkdir(parents=True, exist_ok=True)

MAP = {
    "edge-node": "https://jichangssr.vip/images/brands/edgenova.webp",
    "jilianyun": "https://jichangssr.vip/images/brands/jiliancloud.webp",
    "guangnianti": "https://jichangssr.vip/images/brands/lightyear.webp",
    "sujie": "https://jichangssr.vip/images/brands/speedworld.webp",
    "kuaili": "https://jichangssr.vip/images/brands/kuaili.webp",
    "kexinyun": "https://jichangssr.vip/images/brands/kosing.webp",
    "yunjiexian": "https://jichangssr.vip/images/brands/yunjiexian.webp",
    "dalaoyun": "https://jichangssr.vip/images/brands/dalaoyun.webp",
    "huanqiuti": "https://jichangssr.vip/images/brands/huanqiuti.webp",
    "shandianshu": "https://jichangssr.vip/images/brands/shandianshu.webp",
    "liulianyun": "https://jichangssr.vip/images/brands/liulianyun.webp",
    "shenxing": "https://jichangssr.vip/images/brands/shenxing.webp",
}

for slug, url in MAP.items():
    req = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(req, timeout=15, context=CTX) as r:
        data = r.read()
        target = OUT / f"{slug}.webp"
        target.write_bytes(data)
        print(slug, r.status, len(data), "->", target)
