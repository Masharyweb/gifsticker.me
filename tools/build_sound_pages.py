"""Builds /sound-stickers/ pages (en, ar, pt, es, tr, id) from each language's video-to-sticker page."""
import json, re, html

SITE = "https://gifsticker.me"
LANGS = {"en": "", "ar": "ar/", "pt": "pt/", "es": "es/", "tr": "tr/", "id": "id/"}
HREF = {"en": "en", "ar": "ar", "pt": "pt-BR", "es": "es", "tr": "tr", "id": "id"}
PLAY = "https://play.google.com/store/apps/details?id=com.whatsappstickers.stickermakerforwhatsapp&amp;hl={hl}&amp;referrer=utm_source%3Dwebsite%26utm_medium%3D{m}%26utm_campaign%3Dsound-stickers"

C = {
"en": dict(
 title="WhatsApp Sound Stickers: How to Make Stickers with Sound 🔊",
 desc="How to make WhatsApp stickers with sound: pick a video, add the original audio, a sound effect or your voice. Plus 46 free sounds for your sound stickers.",
 crumb="Sound stickers", h1="WhatsApp sound stickers: how to make a sticker with sound",
 lead="WhatsApp stickers can now play sound. Turn a funny clip into an animated sticker that laughs, claps or says something in your own voice.",
 how_h="How to make a sound sticker in WhatsApp",
 steps=[("Open any chat","Tap the sticker icon next to the message box and choose “Create sticker”."),("Pick a video","Choose a clip from your phone and WhatsApp turns it into an animated sticker."),("Tap the sound button 🔊","Keep the video's original sound, pick a sound effect, import an audio file or record your voice."),("Send it","Your friend taps the sticker to hear it. The sound is muted until tapped and plays 3 times.")],
 note="⚠️ Sound stickers are rolling out gradually, starting with WhatsApp beta. If you don't see the 🔊 button yet, update WhatsApp or wait until it reaches your account.",
 app_h="Prepare your sound sticker with our app",
 app_p="In GIF Sticker Maker Studio you trim the sound from <b>any video</b> or audio file with a waveform, or pick a sound from our <b>free sound library</b>. Add text and emoji, then save a 512×512 sticker clip with sound, ready to use in WhatsApp's sticker maker.",
 lib_h="Free sounds for WhatsApp stickers", lib_p="46 short sounds, free to use (CC0 public domain). Tap to listen.",
 cats={"laugh":"Laughs","applause":"Applause","surprise":"Surprise","funny":"Funny","love":"Love","party":"Party","animals":"Animals","cry":"Crying"},
 faq=[("Can WhatsApp stickers have sound?","Yes. WhatsApp has started rolling out sound stickers: you make a sticker from a video and add sound to it. They play when the receiver taps them."),("Why don't I see the sound button?","The feature reaches users in waves. Update WhatsApp; if the button still isn't there, it hasn't reached your account yet."),("How long can a sound sticker be?","Keep it short. Our app saves sound sticker clips of up to 5 seconds, and the sound plays 3 times after a tap."),("Are these sounds free?","Yes. All 46 sounds are CC0 public domain from BigSoundBank, free for personal and commercial use.")],
 cta="Make your first sound sticker", hl="en", play="Listen"),
"ar": dict(
 title="ملصقات صوتية واتساب: طريقة عمل ملصق بصوت 🔊",
 desc="طريقة عمل ملصقات واتساب صوتية: اختر فيديو، وأضف صوته الأصلي أو مؤثر صوتي أو صوتك. ومعها 46 صوت مجاني للملصقات الصوتية.",
 crumb="ملصقات صوتية", h1="ملصقات واتساب الصوتية: كيف تسوي ملصق بصوت",
 lead="ملصقات واتساب صارت تشتغل بصوت. حوّل مقطع مضحك إلى ملصق متحرك يضحك أو يصفّق أو يتكلم بصوتك.",
 how_h="كيف تسوي ملصق صوتي في واتساب",
 steps=[("افتح أي محادثة","اضغط أيقونة الملصقات جنب خانة الكتابة، واختر «إنشاء ملصق»."),("اختر الفيديو","اختر مقطع من جوالك، وواتساب يحوّله لملصق متحرك."),("اضغط زر الصوت 🔊","خلّ صوت الفيديو الأصلي، أو اختر مؤثر صوتي، أو ملف صوتي، أو سجّل بصوتك."),("أرسله","صاحبك يضغط على الملصق عشان يسمعه. الصوت مكتوم لين يضغط عليه، ويشتغل 3 مرات.")],
 note="⚠️ الملصقات الصوتية توصل للناس تدريجياً، وبدأت في نسخ واتساب التجريبية. إذا ما شفت زر 🔊 عندك، حدّث واتساب أو انتظر لين توصلك.",
 app_h="جهّز ملصقك الصوتي بتطبيقنا",
 app_p="في تطبيق GIF Sticker Maker Studio تقص الصوت من <b>أي فيديو</b> أو ملف صوتي بموجة صوت، أو تختار صوت من <b>مكتبة الأصوات المجانية</b>. تضيف كتابة عربية وإيموجي، وتحفظ مقطع الملصق بمقاس 512×512 ومعه الصوت، جاهز تستخدمه في صانع ملصقات واتساب.",
 lib_h="أصوات مجانية لملصقات واتساب", lib_p="46 صوت قصير مجاني (ملكية عامة CC0). اضغط عشان تسمع.",
 cats={"laugh":"ضحك","applause":"تصفيق","surprise":"مفاجأة","funny":"مضحك","love":"حب","party":"مناسبات","animals":"حيوانات","cry":"بكاء"},
 faq=[("هل ملصقات واتساب صار فيها صوت؟","نعم. واتساب بدأ يطلق الملصقات الصوتية: تسوي ملصق من فيديو وتضيف له صوت، ويشتغل لما المستلم يضغط عليه."),("ليش ما يطلع لي زر الصوت؟","الميزة توصل للمستخدمين على دفعات. حدّث واتساب، وإذا ما طلع الزر فهي للحين ما وصلت لحسابك."),("كم مدة الملصق الصوتي؟","خله قصير. تطبيقنا يحفظ مقطع الملصق الصوتي حتى 5 ثواني، والصوت يشتغل 3 مرات بعد الضغط."),("هل الأصوات مجانية؟","نعم. الـ46 صوت كلها ملكية عامة CC0 من BigSoundBank، مجانية للاستخدام الشخصي والتجاري.")],
 cta="اصنع أول ملصق صوتي", hl="ar", play="اسمع"),
"pt": dict(
 title="Figurinha com Áudio no WhatsApp: Como Fazer 🔊",
 desc="Como fazer figurinha com áudio no WhatsApp: escolha um vídeo e adicione o som original, um efeito ou a sua voz. Mais 46 sons grátis para figurinhas com som.",
 crumb="Figurinhas com áudio", h1="Figurinha com áudio no WhatsApp: como fazer figurinha com som",
 lead="Sim, existe figurinha com som! Agora as figurinhas do WhatsApp podem tocar áudio. Transforme um vídeo engraçado numa figurinha que ri, aplaude ou fala com a sua voz.",
 how_h="Como fazer figurinha com áudio no WhatsApp",
 steps=[("Abra uma conversa","Toque no ícone de figurinhas ao lado da caixa de mensagem e escolha “Criar figurinha”."),("Escolha um vídeo","Selecione um vídeo do celular e o WhatsApp transforma em figurinha animada."),("Toque no botão de som 🔊","Mantenha o áudio original, escolha um efeito, importe um arquivo de áudio ou grave sua voz."),("Envie","Quem recebe toca na figurinha para ouvir. O som fica mudo até o toque e toca 3 vezes.")],
 note="⚠️ As figurinhas com áudio estão chegando aos poucos, começando pelo WhatsApp Beta. Se o botão 🔊 ainda não aparece, atualize o WhatsApp ou aguarde.",
 app_h="Prepare sua figurinha com som no nosso app",
 app_p="No GIF Sticker Maker Studio você corta o som de <b>qualquer vídeo</b> ou arquivo de áudio com a forma de onda, ou escolhe um som da nossa <b>biblioteca grátis</b>. Adicione texto e emoji e salve o clipe 512×512 com áudio, pronto para o criador de figurinhas do WhatsApp.",
 lib_h="Sons grátis para figurinhas do WhatsApp", lib_p="46 sons curtos grátis (domínio público CC0). Toque para ouvir.",
 cats={"laugh":"Risadas","applause":"Aplausos","surprise":"Surpresa","funny":"Engraçado","love":"Amor","party":"Festa","animals":"Animais","cry":"Choro"},
 faq=[("Existe figurinha com som no WhatsApp?","Sim. O WhatsApp começou a liberar figurinhas com áudio: você cria a figurinha a partir de um vídeo e adiciona som. Ela toca quando a pessoa toca nela."),("Por que não aparece o botão de som?","O recurso chega em etapas. Atualize o WhatsApp; se o botão não aparecer, ainda não chegou à sua conta."),("Qual a duração da figurinha com áudio?","Curta. Nosso app salva clipes de até 5 segundos, e o som toca 3 vezes depois do toque."),("Os sons são grátis?","Sim. Os 46 sons são de domínio público CC0 (BigSoundBank), grátis para uso pessoal e comercial.")],
 cta="Crie sua primeira figurinha com áudio", hl="pt-BR", play="Ouvir"),
"es": dict(
 title="Stickers con Sonido para WhatsApp: Cómo Hacerlos 🔊",
 desc="Cómo hacer stickers con sonido para WhatsApp: elige un video y añade el audio original, un efecto o tu voz. Además 46 sonidos gratis para tus stickers.",
 crumb="Stickers con sonido", h1="Stickers con sonido para WhatsApp: cómo hacer un sticker con audio",
 lead="Los stickers de WhatsApp ya pueden tener sonido. Convierte un video gracioso en un sticker animado que ríe, aplaude o habla con tu voz.",
 how_h="Cómo hacer stickers con sonido en WhatsApp",
 steps=[("Abre un chat","Toca el icono de stickers junto al cuadro de mensaje y elige “Crear sticker”."),("Elige un video","Selecciona un clip de tu teléfono y WhatsApp lo convierte en sticker animado."),("Toca el botón de sonido 🔊","Deja el audio original, elige un efecto, importa un archivo de audio o graba tu voz."),("Envíalo","Quien lo recibe toca el sticker para oírlo. Está silenciado hasta el toque y suena 3 veces.")],
 note="⚠️ Los stickers con sonido llegan poco a poco, empezando por WhatsApp Beta. Si aún no ves el botón 🔊, actualiza WhatsApp o espera.",
 app_h="Prepara tu sticker con sonido en nuestra app",
 app_p="En GIF Sticker Maker Studio recortas el sonido de <b>cualquier video</b> o archivo de audio con la forma de onda, o eliges un sonido de nuestra <b>biblioteca gratis</b>. Añade texto y emoji y guarda el clip 512×512 con audio, listo para el creador de stickers de WhatsApp.",
 lib_h="Sonidos gratis para stickers de WhatsApp", lib_p="46 sonidos cortos gratis (dominio público CC0). Toca para escuchar.",
 cats={"laugh":"Risas","applause":"Aplausos","surprise":"Sorpresa","funny":"Divertido","love":"Amor","party":"Fiesta","animals":"Animales","cry":"Llanto"},
 faq=[("¿Se pueden hacer stickers con audio en WhatsApp?","Sí. WhatsApp empezó a lanzar los stickers con sonido: creas el sticker desde un video y le añades audio. Suena cuando la otra persona lo toca."),("¿Por qué no veo el botón de sonido?","La función llega por etapas. Actualiza WhatsApp; si no aparece, aún no llegó a tu cuenta."),("¿Cuánto dura un sticker con sonido?","Poco. Nuestra app guarda clips de hasta 5 segundos y el sonido se reproduce 3 veces tras tocarlo."),("¿Los sonidos son gratis?","Sí. Los 46 sonidos son de dominio público CC0 (BigSoundBank), gratis para uso personal y comercial.")],
 cta="Crea tu primer sticker con sonido", hl="es", play="Escuchar"),
"tr": dict(
 title="WhatsApp Sesli Sticker Yapma: Sesli Çıkartma Nasıl Yapılır 🔊",
 desc="WhatsApp sesli sticker yapma: bir video seç, orijinal sesi, bir efekt ya da kendi sesini ekle. Sesli çıkartmalar için 46 ücretsiz ses.",
 crumb="Sesli sticker", h1="WhatsApp sesli sticker yapma: sesli çıkartma nasıl yapılır",
 lead="WhatsApp çıkartmaları artık ses çalabiliyor. Komik bir videoyu gülen, alkışlayan ya da senin sesinle konuşan hareketli bir sticker'a dönüştür.",
 how_h="WhatsApp'ta sesli sticker nasıl yapılır",
 steps=[("Bir sohbet aç","Mesaj kutusunun yanındaki çıkartma simgesine dokun ve “Çıkartma oluştur”u seç."),("Video seç","Telefonundan bir video seç, WhatsApp onu hareketli çıkartmaya çevirir."),("Ses düğmesine dokun 🔊","Videonun orijinal sesini bırak, bir efekt seç, ses dosyası ekle ya da sesini kaydet."),("Gönder","Alıcı duymak için çıkartmaya dokunur. Ses dokunana kadar kapalıdır ve 3 kez çalar.")],
 note="⚠️ Sesli çıkartmalar WhatsApp Beta'dan başlayarak kademeli geliyor. 🔊 düğmesini görmüyorsan WhatsApp'ı güncelle ya da bekle.",
 app_h="Sesli sticker'ını uygulamamızla hazırla",
 app_p="GIF Sticker Maker Studio'da <b>herhangi bir videodan</b> ya da ses dosyasından sesi dalga formuyla kesebilir veya <b>ücretsiz ses kütüphanemizden</b> seçebilirsin. Yazı ve emoji ekle, sesli 512×512 klibi kaydet ve WhatsApp'ın çıkartma oluşturucusunda kullan.",
 lib_h="WhatsApp çıkartmaları için ücretsiz sesler", lib_p="46 kısa ücretsiz ses (CC0 kamu malı). Dinlemek için dokun.",
 cats={"laugh":"Kahkaha","applause":"Alkış","surprise":"Sürpriz","funny":"Komik","love":"Aşk","party":"Parti","animals":"Hayvanlar","cry":"Ağlama"},
 faq=[("WhatsApp'ta sesli sticker var mı?","Evet. WhatsApp sesli çıkartmaları kademeli olarak sunmaya başladı: videodan çıkartma yapıp ses ekliyorsun, alıcı dokununca çalıyor."),("Ses düğmesi neden görünmüyor?","Özellik kullanıcılara aşamalı geliyor. WhatsApp'ı güncelle; hâlâ yoksa henüz hesabına gelmemiştir."),("Sesli sticker ne kadar uzun olabilir?","Kısa tut. Uygulamamız 5 saniyeye kadar klip kaydeder, ses dokunduktan sonra 3 kez çalar."),("Sesler ücretsiz mi?","Evet. 46 sesin hepsi BigSoundBank'tan CC0 kamu malı, kişisel ve ticari kullanım için ücretsiz.")],
 cta="İlk sesli sticker'ını yap", hl="tr", play="Dinle"),
"id": dict(
 title="Stiker WA Suara: Cara Membuat Stiker WhatsApp Bersuara 🔊",
 desc="Cara membuat stiker WA ada suara: pilih video, tambahkan suara asli, efek suara, atau suaramu sendiri. Plus 46 suara gratis untuk stiker bersuara.",
 crumb="Stiker suara", h1="Stiker WA suara: cara membuat stiker WhatsApp bersuara",
 lead="Stiker WhatsApp sekarang bisa ada suaranya. Ubah video lucu jadi stiker bergerak yang tertawa, bertepuk tangan, atau bicara dengan suaramu.",
 how_h="Cara membuat stiker suara di WhatsApp",
 steps=[("Buka obrolan","Ketuk ikon stiker di samping kolom pesan lalu pilih “Buat stiker”."),("Pilih video","Pilih klip dari HP, WhatsApp mengubahnya jadi stiker bergerak."),("Ketuk tombol suara 🔊","Pakai suara asli video, pilih efek, impor file audio, atau rekam suaramu."),("Kirim","Penerima mengetuk stiker untuk mendengarnya. Suara mati sampai diketuk dan diputar 3 kali.")],
 note="⚠️ Stiker suara dirilis bertahap, dimulai dari WhatsApp Beta. Kalau tombol 🔊 belum muncul, perbarui WhatsApp atau tunggu.",
 app_h="Siapkan stiker suaramu dengan aplikasi kami",
 app_p="Di GIF Sticker Maker Studio kamu bisa memotong suara dari <b>video apa pun</b> atau file audio dengan gelombang suara, atau memilih dari <b>pustaka suara gratis</b>. Tambahkan teks dan emoji, lalu simpan klip 512×512 bersuara, siap dipakai di pembuat stiker WhatsApp.",
 lib_h="Suara gratis untuk stiker WA", lib_p="46 suara pendek gratis (domain publik CC0). Ketuk untuk mendengar.",
 cats={"laugh":"Tawa","applause":"Tepuk tangan","surprise":"Kejutan","funny":"Lucu","love":"Cinta","party":"Pesta","animals":"Hewan","cry":"Tangis"},
 faq=[("Apakah stiker WA bisa ada suaranya?","Bisa. WhatsApp mulai merilis stiker suara: kamu buat stiker dari video dan tambahkan suara, yang diputar saat penerima mengetuknya."),("Kenapa tombol suara tidak muncul?","Fitur ini datang bertahap. Perbarui WhatsApp; kalau belum ada, berarti belum sampai ke akunmu."),("Berapa lama stiker suara?","Singkat saja. Aplikasi kami menyimpan klip hingga 5 detik, dan suara diputar 3 kali setelah diketuk."),("Apakah suaranya gratis?","Ya. Semua 46 suara berlisensi CC0 domain publik dari BigSoundBank, gratis untuk pribadi dan komersial.")],
 cta="Buat stiker suara pertamamu", hl="id", play="Dengar"),
}

SOUNDS = json.load(open("sounds/sounds.json", encoding="utf-8"))

def url(l): return f"{SITE}/{LANGS[l]}sound-stickers/"

def build(l):
    c = C[l]; pre = LANGS[l]
    tpl = open(f"{pre}video-to-sticker/index.html", encoding="utf-8").read()
    head_end = tpl.index("</head>")
    head = tpl[:head_end]
    alts = "".join(f'<link rel="alternate" hreflang="{HREF[k]}" href="{url(k)}">' for k in LANGS) + f'<link rel="alternate" hreflang="x-default" href="{url("en")}"><link rel="canonical" href="{url(l)}">'
    head = re.sub(r'(<link rel="alternate"[^>]*>)+<link rel="canonical"[^>]*>', alts, head, 1)
    T = html.escape(c["title"]); D = html.escape(c["desc"])
    head = re.sub(r"<title>[^<]*</title>", f"<title>{T}</title>", head, 1)
    head = re.sub(r'<meta name="description" content="[^"]*">', f'<meta name="description" content="{D}">', head, 1)
    head = re.sub(r'<meta property="og:url" content="[^"]*">', f'<meta property="og:url" content="{url(l)}">', head, 1)
    head = re.sub(r'<meta property="og:title" content="[^"]*">', f'<meta property="og:title" content="{T}">', head, 1)
    head = re.sub(r'<meta property="og:description" content="[^"]*">', f'<meta property="og:description" content="{D}">', head, 1)
    # JSON-LD
    m = re.search(r'<script type="application/ld\+json">(.*?)</script>', head, re.S)
    g = json.loads(m.group(1))
    keep = [n for n in g["@graph"] if n.get("@type") in ("WebSite", "Organization", "Person", "MobileApplication")]
    home = f"{SITE}/{pre}"
    keep += [
        {"@type": "WebPage", "@id": url(l) + "#page", "url": url(l), "name": c["title"], "description": c["desc"], "inLanguage": HREF[l], "isPartOf": {"@id": f"{SITE}/#site"}, "dateModified": "2026-11-30"},
        {"@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "GIF Sticker Maker Studio", "item": home}, {"@type": "ListItem", "position": 2, "name": c["crumb"], "item": url(l)}]},
        {"@type": "HowTo", "name": c["how_h"], "inLanguage": HREF[l], "step": [{"@type": "HowToStep", "position": i + 1, "name": a, "text": b} for i, (a, b) in enumerate(c["steps"])]},
        {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in c["faq"]]},
    ]
    g["@graph"] = keep
    head = head[:m.start()] + '<script type="application/ld+json">' + json.dumps(g, ensure_ascii=False) + "</script>" + head[m.end():]
    head = head.replace("</style>", ".snd{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px;margin-top:14px}.snd button{font:600 15px F,system-ui,sans-serif;display:flex;align-items:center;gap:8px;justify-content:center;min-height:52px;border-radius:14px;border:1.5px solid var(--ln);background:var(--card);color:var(--ink);cursor:pointer;padding:8px}.snd button.on{border-color:var(--ac);background:#E3EAFF;color:#1E3A8A}.sc{margin-top:18px;font-size:19px}</style>", 1)
    body = tpl[head_end:]
    ms, me = body.index("<main"), body.index("</main>") + len("</main>")
    ar = l == "ar"
    cat_of = {k["id"]: k for k in SOUNDS["cats"]}
    lib = ""
    for k in SOUNDS["cats"]:
        items = [s for s in SOUNDS["sounds"] if s["cat"] == k["id"]]
        lib += f'<h3 class="sc">{k["emoji"]} {html.escape(c["cats"][k["id"]])}</h3><div class="snd">'
        for s in items:
            name = s["ar"] if ar else s["en"]
            lib += f'<button type="button" data-f="/sounds/{s["file"]}" aria-label="{c["play"]}: {html.escape(name)}">▶ {html.escape(name)}</button>'
        lib += "</div>"
    steps = "".join(f"<li><h3>{html.escape(a)}</h3><p>{html.escape(b)}</p></li>" for a, b in c["steps"])
    faq = "".join(f"<h3>{html.escape(q)}</h3><p>{html.escape(a)}</p>" for q, a in c["faq"])
    dirattr = ' dir="rtl" style="text-align:right"' if ar else ""
    play = PLAY.format(hl=c["hl"], m=l)
    main = (f'<main><article class="page" id="sound-stickers"{dirattr}><div class="w doc"><nav class="bc" aria-label="Breadcrumb"><a href="/{pre}">{"الرئيسية" if ar else "Home"}</a> › <span>{html.escape(c["crumb"])}</span></nav>'
            f'<h1>{html.escape(c["h1"])}</h1><p class="lead">{html.escape(c["lead"])}</p>'
            f'<h2>🔊 {html.escape(c["how_h"])}</h2><ol class="hs">{steps}</ol><p>{html.escape(c["note"])}</p>'
            f'<h2>{html.escape(c["app_h"])}</h2><p>{c["app_p"]}</p>'
            f'<h2>🎵 {html.escape(c["lib_h"])}</h2><p>{html.escape(c["lib_p"])}</p>{lib}'
            f'<p style="margin-top:12px"><small>Sounds: <a href="https://bigsoundbank.com" rel="noopener">BigSoundBank</a> (CC0)</small></p>'
            f'<h2>{"أسئلة شائعة" if ar else ("FAQ" if l=="en" else "FAQ")}</h2>{faq}'
            f'<div class=cta><h2>{html.escape(c["cta"])}</h2><a class="gpb" href="{play}"><img src="/img/google-play-badge-en.png" width="646" height="250" alt="Get it on Google Play" loading="lazy" decoding="async"></a></div>'
            '</div></article></main>'
            '<script>(()=>{let a=null,b=null;document.querySelectorAll(".snd button").forEach(x=>x.onclick=()=>{if(a){a.pause();b&&b.classList.remove("on")}if(b===x){a=null;b=null;return}a=new Audio(x.dataset.f);b=x;x.classList.add("on");a.onended=()=>x.classList.remove("on");a.play()})})()</script>')
    body = body[:ms] + main + body[me:]
    out = head + body
    import os
    os.makedirs(f"{pre}sound-stickers", exist_ok=True)
    open(f"{pre}sound-stickers/index.html", "w", encoding="utf-8").write(out)
    return url(l)

if __name__ == "__main__":
    for l in LANGS: print(build(l))
