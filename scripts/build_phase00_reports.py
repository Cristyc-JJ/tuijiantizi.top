import csv
import json
from pathlib import Path

OUT_DIR = Path("reports")

def main():
    # 1. Build brand_refs_digest.txt
    refs = json.loads((OUT_DIR / "raw_brand_refs.json").read_text(encoding="utf-8"))
    out = []
    for r in refs:
        u = r["url"]
        if "/airports/" in u or "edgenova" in u or u.endswith("/brands/"):
            out.append(f"=== {u} ===\nTITLE: {r.get('title','')}\n{r.get('text','')[:3500]}\n")
    (OUT_DIR / "brand_refs_digest.txt").write_text("\n".join(out), encoding="utf-8")
    print(f"Wrote reports/brand_refs_digest.txt ({len(out)} sections)")

    # 2. Build competitor-keyword-map.csv from competitor-url-inventory.csv
    rows = list(csv.DictReader((OUT_DIR / "competitor-url-inventory.csv").open(encoding="utf-8-sig")))
    kw_rows = []
    for r in rows:
        url = r["url"]
        ptype = r["page_type"]
        title = r["title"]
        h1 = r["h1"]
        # Derive observed topic/keyword and conversion to tuijiantizi.top
        if "airport-recommendations" in url:
            comp_kw = "机场推荐"
            intent = "商业对比/榜单"
            our_kw = "梯子推荐 / 2026–2027梯子推荐"
            our_target = "/ , /rankings/"
        elif "/reviews/airports/" in url:
            comp_kw = h1.split("：")[0] if h1 else title.split("|")[0].strip()
            intent = "品牌评测/商业决策"
            our_kw = "梯子品牌深度分析"
            our_target = "/brands/<slug>/"
        elif "/guides/" in url:
            comp_kw = h1.split("：")[0] if h1 else title.split("|")[0].strip()
            intent = "教程/科普/选购"
            our_kw = "梯子选购指南 / 客户端教程"
            our_target = "/guides/ , /articles/<slug>/"
        elif "faq" in url:
            comp_kw = "机场FAQ"
            intent = "问答/AEO"
            our_kw = "梯子常见问题"
            our_target = "/faq/"
        else:
            comp_kw = h1.split("：")[0] if h1 else title.split("|")[0].strip()
            intent = "信息/导航"
            our_kw = "梯子推荐辅助专题"
            our_target = "/articles/"
        kw_rows.append({
            "competitor_url": url,
            "page_type": ptype,
            "observed_title": title,
            "observed_h1": h1,
            "competitor_topic": comp_kw,
            "search_intent": intent,
            "tuijiantizi_keyword_direction": our_kw,
            "tuijiantizi_target_url": our_target,
        })

    kw_path = OUT_DIR / "competitor-keyword-map.csv"
    with kw_path.open("w", newline="", encoding="utf-8-sig") as f:
        w = csv.DictWriter(f, fieldnames=list(kw_rows[0].keys()))
        w.writeheader()
        w.writerows(kw_rows)
    print(f"Wrote {kw_path} ({len(kw_rows)} rows)")


if __name__ == "__main__":
    main()
