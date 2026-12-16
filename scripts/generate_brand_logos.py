from pathlib import Path

OUT = Path("public/logos/brands")
OUT.mkdir(parents=True, exist_ok=True)

BRANDS = [
    ("edge-node", "边缘节点", "EN", True),
    ("jilianyun", "极连云", "JL", False),
    ("guangnianti", "光年梯", "GN", False),
    ("sujie", "速界", "SJ", False),
    ("kuaili", "快狸", "KL", False),
    ("kexinyun", "可信云", "KX", False),
    ("yunjiexian", "云界线", "YJ", False),
    ("dalaoyun", "大佬云", "DL", False),
    ("huanqiuti", "环球梯", "HQ", False),
    ("shandianshu", "闪电鼠", "SD", False),
    ("liulianyun", "榴莲云", "LL", False),
    ("shenxing", "神行加速", "SX", False),
]

for idx, (slug, name, abbr, is_top) in enumerate(BRANDS, 1):
    bg1 = "#FFF5F1" if is_top else "#FFFFFF"
    bg2 = "#FFE8DF" if is_top else "#E2E8F0"
    fg = "#E84917" if is_top else "#1E293B"
    border = "#FF5E2B" if is_top else "rgba(148,163,184,0.5)"
    num = f"{idx:02d}"
    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64" fill="none" role="img" aria-label="{name} 液态水晶标识">
  <defs>
    <linearGradient id="g_{slug}" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="{bg1}"/>
      <stop offset="100%" stop-color="{bg2}"/>
    </linearGradient>
  </defs>
  <rect x="1.5" y="1.5" width="61" height="61" rx="14" fill="url(#g_{slug})" stroke="{border}" stroke-width="1.8"/>
  <path d="M8 10H56" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round"/>
  <text x="32" y="40" text-anchor="middle" fill="{fg}" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="22" font-weight="800" letter-spacing="1">{abbr}</text>
  <text x="54" y="16" text-anchor="end" fill="{fg}" fill-opacity="0.7" font-family="ui-monospace, monospace" font-size="9.5" font-weight="700">{num}</text>
</svg>
'''
    (OUT / f"{slug}.svg").write_text(svg, encoding="utf-8")

print(f"Updated {len(BRANDS)} brand SVG logos to bright crystal palette")
