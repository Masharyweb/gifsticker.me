"""Builds localized /{path}/video-to-sticker/ pages (video + sound) from tools/vts_content.py,
then rewrites the hreflang cluster on every video-to-sticker page and updates sitemap.xml."""
import json, re, html, os, sys
sys.path.insert(0, "tools")
from vts_content import C
SITE = "https://gifsticker.me"
BASE = [("en",""),("tr","tr/"),("ar","ar/"),("es","es/"),("pt-BR","pt/"),("id","id/"),("ar-EG","ar-eg/")]
PKG = "com.whatsappstickers.stickermakerforwhatsapp"
E = html.escape

def cluster():
    out = [(h, f"{SITE}/{p}video-to-sticker/") for h, p in BASE]
    for path, k in C.items():
        for h in k["hreflangs"]:
            out.append((h, f"{SITE}/{path}/video-to-sticker/"))
    out.append(("x-default", f"{SITE}/video-to-sticker/"))
    return "".join(f'<link rel="alternate" hreflang="{h}" href="{u}">' for h, u in out)

def build(path, k, alts):
    url = f"{SITE}/{path}/video-to-sticker/"
    tf = f"{k['tpl']}/index.html" if os.path.exists(f"{k['tpl']}/index.html") else f"{k['tpl']}/faq/index.html"
    tpl = open(tf, encoding="utf-8").read()
    he = tpl.index("</head>"); head, body = tpl[:he], tpl[he:]
    d = ' dir="rtl"' if k["rtl"] else ""
    head = re.sub(r"<html[^>]*>", f'<html lang="{k["lang"]}"{d}>', head, count=1)
    head = re.sub(r'(<link rel="alternate"[^>]*>)+', "", head)
    head = re.sub(r'<link rel="canonical"[^>]*>', alts + f'<link rel="canonical" href="{url}">', head, count=1)
    t, ds = E(k["t"]), E(k["d"])
    head = re.sub(r"<title>[^<]*</title>", f"<title>{t}</title>", head, count=1)
    for a, v in [('name="description"', ds), ('property="og:url"', url), ('property="og:title"', t), ('property="og:description"', ds), ('name="twitter:title"', t), ('name="twitter:description"', ds)]:
        head = re.sub(rf'<meta {a} content="[^"]*">', f'<meta {a} content="{v}">', head, count=1)
    keep = []
    for m in re.finditer(r'<script type="application/ld\+json">(.*?)</script>', head, re.S):
        j = json.loads(m.group(1))
        for n in j.get("@graph", [j]):
            if n.get("@type") in ("WebSite", "Organization", "Person", "MobileApplication"): keep.append(n)
    head = re.sub(r'<script type="application/ld\+json">.*?</script>', "", head, flags=re.S)
    home = f"{SITE}/{k['tpl']}/"
    keep += [
        {"@type": "WebPage", "@id": url + "#page", "url": url, "name": k["t"], "description": k["d"], "inLanguage": k["lang"], "isPartOf": {"@id": f"{SITE}/#site"}, "dateModified": "2026-11-30"},
        {"@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": k["home"], "item": home}, {"@type": "ListItem", "position": 2, "name": k["bc"], "item": url}]},
        {"@type": "HowTo", "name": k["h2s"].lstrip("🔊 "), "inLanguage": k["lang"], "step": [{"@type": "HowToStep", "position": i + 1, "name": a, "text": b} for i, (a, b) in enumerate(k["s"])]},
        {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in k["f"]]},
    ]
    head += '<script type="application/ld+json">' + json.dumps({"@context": "https://schema.org", "@graph": keep}, ensure_ascii=False) + "</script>"
    li = lambda st: "".join(f"<li><h3>{E(a)}</h3><p>{E(b)}</p></li>" for a, b in st)
    faq = "".join(f"<h3>{E(q)}</h3><p>{E(a)}</p>" for q, a in k["f"])
    gl = f"&amp;gl={k['gl']}" if k.get("gl") else ""
    play = f"https://play.google.com/store/apps/details?id={PKG}&amp;hl={k['hl']}{gl}&amp;referrer=utm_source%3Dwebsite%26utm_medium%3D{path}%26utm_campaign%3Dvideo-to-sticker"
    st = ' dir="rtl" style="text-align:right"' if k["rtl"] else ""
    main = (f'<main><article class="page" id="vts-{path}"{st}><div class="w doc"><nav class="bc" aria-label="Breadcrumb"><a href="/{k["tpl"]}/">{E(k["home"])}</a> › <span>{E(k["bc"])}</span></nav>'
            f'<h1>{E(k["h1"])}</h1><p class="lead">{E(k["lead"])}</p>'
            f'<h2>{E(k["h2v"])}</h2><ol class="hs">{li(k["v"])}</ol>'
            f'<h2>{E(k["h2s"])}</h2><ol class="hs">{li(k["s"])}</ol><p>{E(k["note"])}</p>'
            f'<p>🎵 <a href="{k["snd"]}">46 × CC0 🔊</a></p>'
            f'<h2>{E(k["h2f"])}</h2>{faq}'
            f'<div class=cta><h2>{E(k["cta"])}</h2><a class="gpb" href="{play}"><img src="/img/google-play-badge-en.png" width="646" height="250" alt="Get it on Google Play" loading="lazy" decoding="async"></a></div>'
            f'<p style="margin-top:24px"><small>{E(k["disc"])}</small></p></div></article></main>')
    if "</main>" not in body:
        en = open("index.html", encoding="utf-8").read(); body = body[:body.index("<main")] + en[en.index("<main"):]
    ms, me = body.index("<main"), body.index("</main>") + 7
    os.makedirs(f"{path}/video-to-sticker", exist_ok=True)
    open(f"{path}/video-to-sticker/index.html", "w", encoding="utf-8").write(head + body[:ms] + main + body[me:])
    return url

def main():
    alts = cluster(); urls = []
    for path, k in C.items(): urls.append(build(path, k, alts))
    for _, p in BASE:
        f = p + "video-to-sticker/index.html"; s = open(f, encoding="utf-8").read()
        s = re.sub(r'(<link rel="alternate"[^>]*>)+', alts, s, count=1)
        open(f, "w", encoding="utf-8").write(s)
    sm = open("sitemap.xml", encoding="utf-8").read()
    add = "".join(f"<url><loc>{u}</loc><lastmod>2026-11-30</lastmod></url>" for u in urls if u not in sm)
    open("sitemap.xml", "w", encoding="utf-8").write(sm.replace("</urlset>", add + "</urlset>"))
    print("\n".join(urls)); print(len(urls))

main()
