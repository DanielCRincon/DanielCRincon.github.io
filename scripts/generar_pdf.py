"""Genera los PDF del CV (cv/*.pdf) y la imagen para compartir (og-image.png) desde data/content.json.

Uso: pip install playwright && playwright install chromium && python scripts/generar_pdf.py
Ejecutar después de cada cambio en data/content.json.
"""
import base64, json, pathlib
from html import escape as e
from playwright.sync_api import sync_playwright

R = pathlib.Path(__file__).resolve().parent.parent
D = json.loads((R / "data/content.json").read_text(encoding="utf-8"))
FONT = base64.b64encode((R / "fonts/archivo.woff2").read_bytes()).decode()
FACE = f"@font-face{{font-family:Archivo;src:url(data:font/woff2;base64,{FONT}) format('woff2');font-weight:100 900;font-stretch:62% 125%}}"
CSS = FACE + """
@page{size:A4;margin:13mm 15mm 13mm}@page:first{margin-top:0}
*{box-sizing:border-box;margin:0;padding:0}
body{word-spacing:.07em;font:400 9.3pt/1.42 Archivo;color:#101B3B;-webkit-print-color-adjust:exact}
header{background:#173A8C;color:#fff;margin:0 0 6mm;padding:13mm 7mm 7mm}
h1{font-size:29pt;font-weight:840;font-stretch:118%;letter-spacing:-.04em;line-height:1}
.role{font-size:12pt;font-weight:600;margin:2mm 0 3mm}
a{color:inherit;text-decoration:none}
h2{font-size:14pt;font-weight:750;font-stretch:110%;letter-spacing:-.01em;margin:5.5mm 0 2mm;break-after:avoid}
.job{border-left:1.6mm solid var(--c);padding-left:3.5mm;margin-bottom:3.4mm;break-inside:avoid}
.abap{--c:#2B5FE3}.biz{--c:#8CA0C4}.dev{--c:#0B8A74}
.r{display:flex;justify-content:space-between;gap:6mm}
h3{font-size:10.3pt;font-weight:700}.r span{color:#4A5674;white-space:nowrap}
.co{font-weight:550;color:#4A5674}
.job ul{padding-left:4mm;margin-top:.8mm}
p+p{margin-top:1.4mm}
dl div{display:grid;grid-template-columns:38mm 1fr;padding:.9mm 0;border-bottom:.2mm solid #C5D3E8;break-inside:avoid}dt{font-weight:700}
.two{display:grid;grid-template-columns:1fr 1fr;gap:8mm}.two li{list-style:none;margin-bottom:1mm}.two b{font-weight:650}
"""

def cv(lang):
    t = D[lang]
    # Los cargos anteriores a la tecnología solo van en la página.
    jobs = [j for j in t["jobs"] if not j["company"].startswith("Inversiones del Nordeste")]
    j_html = "".join(f"""<div class="job {j['kind']}"><div class="r"><h3>{e(j['title'])}</h3><span>{e(j['date'])}</span></div>
<p class="co">{e(j['company'])}, {e(j['location'])}</p><ul>{''.join(f'<li>{e(x)}</li>' for x in j['description'])}</ul></div>""" for j in jobs)
    li = lambda a, b: f"<li><b>{e(a)}</b><br>{e(b)}</li>"
    return f"""<!DOCTYPE html><html lang="{lang}"><meta charset="utf-8"><title>{e(t['meta']['title'])}</title><style>{CSS}</style>
<header><h1>Daniel Cabrera Rincón</h1><p class="role">{e(t['hero']['role'])}</p>
<p>danielcabrerarincon@gmail.com &nbsp; +57 322 253 9049 &nbsp; {e(t['contact']['place'])}<br><a href="https://linkedin.com/in/daniel-cabrera-ia">linkedin.com/in/daniel-cabrera-ia</a> &nbsp; <a href="https://github.com/DanielCRincon">github.com/DanielCRincon</a> &nbsp; <a href="https://danielcrincon.github.io">danielcrincon.github.io</a></p></header>
{''.join(f'<p>{e(p)}</p>' for p in t['hero']['p'])}
<h2>{e(t['xp']['title'])}</h2>{j_html}
<h2>{e(t['skills']['title'])}</h2><dl>{''.join(f'<div><dt>{e(a)}</dt><dd>{e(b)}</dd></div>' for a, b in t['skills']['rows'])}</dl>
<div class="two"><div><h2>{e(t['edu']['degrees'])}</h2><ul>{''.join(li(a, f'{b}, {y}') for y, a, b in t['edu']['rows'])}</ul></div>
<div><h2>{e(t['edu']['certs'])}</h2><ul>{''.join(f'<li><b>{e(a)}</b>, {e(b)}</li>' for a, b in t['edu']['certRows'])}</ul></div></div></html>"""

OG = f"""<style>{FACE}*{{margin:0;box-sizing:border-box}}body{{width:1200px;height:630px;background:#173A8C;color:#fff;font-family:Archivo;padding:64px 72px;display:flex;flex-direction:column;justify-content:space-between}}
h1{{font-size:138px;font-weight:840;font-stretch:118%;letter-spacing:-.045em;line-height:.87}}p{{font-size:36px;font-weight:600}}</style><h1>Daniel<br>Cabrera<br>Rincón</h1><p>{e(D['es']['hero']['role'])}</p>"""

with sync_playwright() as p:
    b = p.chromium.launch()
    (R / "cv").mkdir(exist_ok=True)
    for lang in D:
        g = b.new_page(); g.set_content(cv(lang)); g.evaluate("document.fonts.ready")
        g.pdf(path=str(R / f"cv/Daniel_Cabrera_Rincon_CV_{lang.upper()}.pdf"), prefer_css_page_size=True, print_background=True, tagged=True)
    g = b.new_page(viewport={"width": 1200, "height": 630}); g.set_content(OG); g.evaluate("document.fonts.ready"); g.wait_for_timeout(300)
    g.screenshot(path=str(R / "og-image.png")); b.close()
