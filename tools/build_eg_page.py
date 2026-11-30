"""Egyptian-dialect version of ar/video-to-sticker → /ar-eg/video-to-sticker/ + hreflang ar-EG across the cluster."""
import json, re, html, os

SITE = "https://gifsticker.me"
URL = f"{SITE}/ar-eg/video-to-sticker/"
T = "ازاي تعمل استيكر واتساب بصوت من فيديو 🔊 متحرك ومجاني"
D = "ازاي تعمل استيكر واتس بصوت من أي فيديو: قص اللقطة، خلّي صوتها أو حط صوتك، وضيفه للواتساب. ومعاه 46 صوت مجاني للاستيكرات."
H1 = "ازاي تعمل استيكر واتساب بصوت من فيديو"
LEAD = "أي فيديو على موبايلك ممكن يبقى استيكر متحرك، ودلوقتي كمان بصوت. ضحكة صاحبك، إفيه من القعدة، أو رد فعل يموّت من الضحك، كله يبقى استيكر تبعته في الجروب."
STEPS_VID = [
    ("دوس + واختار متحرك", "ابدأ باكدج استيكرات متحركة جديدة من التطبيق."),
    ("اختار الفيديو", "اختار أي مقطع من الاستوديو أو من التيك توك اللي نزلته."),
    ("قص اللقطة", "خد لحد 8 ثواني، واللقطة دي هتتكرر في الشات."),
    ("ظبّط الكادر والسرعة", "قص الكادر على الحركة، وغيّر السرعة من 0.5x لحد 2x."),
    ("ضيفه للواتساب", "دوس إضافة والباكدج تروح للواتساب على طول."),
]
STEPS_SND = [
    ("افتح أي شات", "دوس على أيقونة الاستيكرات جنب مكان الكتابة، واختار «إنشاء ملصق»."),
    ("اختار الفيديو", "حدد المقطع من موبايلك، والواتساب هيحوّله لاستيكر متحرك."),
    ("دوس على زرار الصوت 🔊", "سيب صوت الفيديو زي ما هو، أو اختار مؤثر، أو ملف صوت، أو سجّل بصوتك."),
    ("ابعته", "اللي بيستلمه يدوس على الاستيكر عشان يسمعه، والصوت بيشتغل 3 مرات ويقف."),
]
FAQ = [
    ("ازاي اعمل استيكر واتس بصوت؟", "افتح أي شات، دوس على الاستيكرات واختار «إنشاء ملصق»، اختار فيديو، وبعدين دوس على زرار الصوت وسيب صوت الفيديو أو حط صوتك. الميزة لسه نازلة على دفعات."),
    ("ليه زرار الصوت مش ظاهر عندي؟", "عشان الميزة جديدة وبتنزل للناس بالتدريج، وبدأت في نسخ الواتساب التجريبية. حدّث الواتساب، ولو لسه مش ظاهر يبقى لسه موصلش لحسابك."),
    ("ازاي اعمل استيكر فيديو للواتس اب؟", "من تطبيقنا: اختار الفيديو، قص لحد 8 ثواني، ظبّط الكادر والسرعة، وضيف الباكدج للواتساب بدوسة واحدة."),
    ("فين ألاقي أصوات للاستيكرات؟", "في التطبيق فيه مكتبة 46 صوت مجاني: ضحك، تسقيف، مفاجأة، مناسبات وغيرهم، وتقدر تسمعهم كلهم في صفحة الاستيكرات الصوتية."),
]

def main():
    tpl = open("ar/video-to-sticker/index.html", encoding="utf-8").read()
    he = tpl.index("</head>"); head = tpl[:he]; body = tpl[he:]
    head = head.replace('<html lang="ar" dir="rtl">', '<html lang="ar-EG" dir="rtl">')
    # alternates: reuse existing cluster + ar-EG
    alts = re.search(r'((?:<link rel="alternate"[^>]*>)+)<link rel="canonical"[^>]*>', head)
    cluster = alts.group(1)
    if 'hreflang="ar-EG"' not in cluster:
        cluster = cluster.replace('<link rel="alternate" hreflang="x-default"', f'<link rel="alternate" hreflang="ar-EG" href="{URL}"><link rel="alternate" hreflang="x-default"')
    head = head[:alts.start()] + cluster + f'<link rel="canonical" href="{URL}">' + head[alts.end():]
    t, d = html.escape(T), html.escape(D)
    head = re.sub(r"<title>[^<]*</title>", f"<title>{t}</title>", head, count=1)
    head = re.sub(r'<meta name="description" content="[^"]*">', f'<meta name="description" content="{d}">', head, count=1)
    head = re.sub(r'<meta property="og:url" content="[^"]*">', f'<meta property="og:url" content="{URL}">', head, count=1)
    head = re.sub(r'<meta property="og:title" content="[^"]*">', f'<meta property="og:title" content="{t}">', head, count=1)
    head = re.sub(r'<meta property="og:description" content="[^"]*">', f'<meta property="og:description" content="{d}">', head, count=1)
    blocks = list(re.finditer(r'<script type="application/ld\+json">(.*?)</script>', head, re.S))
    for m in reversed(blocks):
        j = json.loads(m.group(1))
        if j.get("@type") == "FAQPage":
            head = head[:m.start()] + head[m.end():]
            continue
        if "@graph" in j:
            keep = [n for n in j["@graph"] if n.get("@type") in ("WebSite", "Organization", "Person", "MobileApplication")]
            keep += [
                {"@type": "WebPage", "@id": URL + "#page", "url": URL, "name": T, "description": D, "inLanguage": "ar-EG", "isPartOf": {"@id": f"{SITE}/#site"}, "dateModified": "2026-11-30"},
                {"@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "الرئيسية", "item": f"{SITE}/ar/"}, {"@type": "ListItem", "position": 2, "name": "استيكر بصوت من فيديو", "item": URL}]},
                {"@type": "HowTo", "name": "ازاي تعمل استيكر واتساب بصوت", "inLanguage": "ar-EG", "step": [{"@type": "HowToStep", "position": i + 1, "name": a, "text": b} for i, (a, b) in enumerate(STEPS_SND)]},
                {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in FAQ]},
            ]
            j["@graph"] = keep
            head = head[:m.start()] + '<script type="application/ld+json">' + json.dumps(j, ensure_ascii=False) + "</script>" + head[m.end():]
    ms, me = body.index("<main"), body.index("</main>") + len("</main>")
    li = lambda st: "".join(f"<li><h3>{html.escape(a)}</h3><p>{html.escape(b)}</p></li>" for a, b in st)
    faq = "".join(f"<h3>{html.escape(q)}</h3><p>{html.escape(a)}</p>" for q, a in FAQ)
    play = "https://play.google.com/store/apps/details?id=com.whatsappstickers.stickermakerforwhatsapp&amp;hl=ar&amp;gl=EG&amp;referrer=utm_source%3Dwebsite%26utm_medium%3Dar-eg%26utm_campaign%3Dvideo-to-sticker"
    main = (f'<main><article class="page" id="ar-eg" dir="rtl" style="text-align:right"><div class="w doc"><nav class="bc" aria-label="Breadcrumb"><a href="/ar/">الرئيسية</a> › <span>استيكر بصوت من فيديو</span></nav>'
            f'<h1>{html.escape(H1)}</h1><p class="lead">{html.escape(LEAD)}</p>'
            f'<h2>🎬 ازاي تحوّل الفيديو لاستيكر متحرك</h2><ol class="hs">{li(STEPS_VID)}</ol>'
            f'<h2>🔊 ازاي تعمل استيكر واتس بصوت</h2><p>الجديد إن الاستيكرات بقت <b>بصوت</b>. تقدر تعمل استيكر بصوت مصري من أي فيديو عندك، أو تسجّل بصوتك على طول.</p><ol class="hs">{li(STEPS_SND)}</ol>'
            '<p>⚠️ ميزة الاستيكرات الصوتية لسه بتنزل بالتدريج. لو زرار 🔊 مش ظاهر عندك، حدّث الواتساب أو استنى لحد ما توصلك.</p>'
            '<h2>جهّز الاستيكر الصوتي من تطبيقنا</h2><p>في تطبيق GIF Sticker Maker Studio تقدر تقص الصوت من <b>أي فيديو</b> أو ملف صوت، أو تختار من <b>مكتبة 46 صوت مجاني</b> (ضحك، تسقيف، مفاجأة، مناسبات)، وتكتب عليه بالعربي وتحط إيموجي، وتحفظه 512×512 جاهز للواتساب. اسمع الأصوات كلها في <a href="/ar/sound-stickers/">صفحة الاستيكرات الصوتية</a>.</p>'
            '<h2>أنهي فيديو يطلع أحلى استيكر؟</h2><p>اللقطة اللي فيها شخص واحد واضح ورد فعل قوي بتطلع أحلى. ولو الخلفية زحمة شيلها بسهولة بـ<a href="/ai-background-removal/">إزالة الخلفية بالذكاء الاصطناعي</a>. وعندنا كمان <a href="/ar/funny-stickers/">استيكرات مضحكة</a> لو بتدوّر على أفكار.</p>'
            f'<h2>أسئلة بتتسأل كتير</h2>{faq}'
            f'<div class=cta><h2>اعمل أول استيكر بصوت دلوقتي</h2><a class="gpb" href="{play}"><img src="/img/google-play-badge-en.png" width="646" height="250" alt="Get it on Google Play" loading="lazy" decoding="async"></a></div>'
            '<p style="margin-top:24px"><small>التطبيق مش تابع لشركة WhatsApp LLC ولا معتمد منها.</small></p></div></article></main>')
    os.makedirs("ar-eg/video-to-sticker", exist_ok=True)
    open("ar-eg/video-to-sticker/index.html", "w", encoding="utf-8").write(head + body[:ms] + main + body[me:])
    # add ar-EG alternate to every page in the video-to-sticker cluster
    for p in ["", "ar/", "pt/", "es/", "tr/", "id/"]:
        f = p + "video-to-sticker/index.html"; s = open(f, encoding="utf-8").read()
        if 'hreflang="ar-EG"' in s: continue
        s = s.replace('<link rel="alternate" hreflang="x-default"', f'<link rel="alternate" hreflang="ar-EG" href="{URL}"><link rel="alternate" hreflang="x-default"', 1)
        open(f, "w", encoding="utf-8").write(s)
    sm = open("sitemap.xml", encoding="utf-8").read()
    if URL not in sm:
        sm = sm.replace("</urlset>", f"<url><loc>{URL}</loc><lastmod>2026-11-30</lastmod></url></urlset>")
        open("sitemap.xml", "w", encoding="utf-8").write(sm)
    print(URL)

if __name__ == "__main__":
    main()
