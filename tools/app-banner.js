/* GIF Sticker – "get the app" banner. Android phones only (not iPhone/iPad, not desktop). Text in the page language; Play link with hl = page language. */
(function () {
  try {
    var ua = navigator.userAgent || '';
    var ANDROID = /Android/i.test(ua) && /Mobile/i.test(ua);
    var CLOSED = 0; try { var t0 = +localStorage.getItem('gst_banner_closed') || 0; CLOSED = Date.now() - t0 < 7 * 864e5; } catch (e) {}
  } catch (e) { return; }
  var HL = (document.documentElement.lang || 'en'), l = HL.toLowerCase(), k = l.split('-')[0];
  if (l === 'zh-tw' || l === 'zh-hant') k = 'zt';
  var T = {
    en: ['Make your own stickers', 'Free app for Android', 'Get it on'],
    ar: ['اصنع ستيكراتك بنفسك', 'تطبيق مجاني لأندرويد', 'حمّله من'],
    nl: ['Maak je eigen stickers', 'Gratis app voor Android', 'Download via'],
    de: ['Mach deine eigenen Sticker', 'Kostenlose App für Android', 'Jetzt bei'],
    fr: ['Crée tes propres stickers', 'Appli gratuite pour Android', 'Disponible sur'],
    it: ['Crea i tuoi sticker', 'App gratuita per Android', 'Disponibile su'],
    es: ['Crea tus propios stickers', 'App gratis para Android', 'Disponible en'],
    pt: ['Crie suas próprias figurinhas', 'App grátis para Android', 'Disponível no'],
    tr: ['Kendi çıkartmalarını yap', 'Android için ücretsiz uygulama', 'Hemen indir:'],
    id: ['Bikin stiker sendiri', 'Aplikasi gratis untuk Android', 'Download di'],
    ms: ['Buat pelekat sendiri', 'Aplikasi percuma untuk Android', 'Dapatkan di'],
    ru: ['Создавай свои стикеры', 'Бесплатное приложение для Android', 'Скачать в'],
    uk: ['Створюй власні стікери', 'Безкоштовний застосунок для Android', 'Завантажити в'],
    pl: ['Twórz własne naklejki', 'Darmowa aplikacja na Androida', 'Pobierz z'],
    ro: ['Creează-ți stickerele', 'Aplicație gratuită pentru Android', 'Descarcă din'],
    cs: ['Vytvoř si vlastní samolepky', 'Aplikace zdarma pro Android', 'Stáhnout z'],
    sk: ['Vytvor si vlastné nálepky', 'Aplikácia zadarmo pre Android', 'Stiahnuť z'],
    hu: ['Készítsd el a saját matricáid', 'Ingyenes Android-alkalmazás', 'Letöltés:'],
    bg: ['Направи свои стикери', 'Безплатно приложение за Android', 'Изтегли от'],
    el: ['Φτιάξε τα δικά σου αυτοκόλλητα', 'Δωρεάν εφαρμογή για Android', 'Κατέβασε από'],
    sv: ['Gör dina egna stickers', 'Gratis app för Android', 'Hämta på'],
    da: ['Lav dine egne stickers', 'Gratis app til Android', 'Hent på'],
    no: ['Lag dine egne stickers', 'Gratis app for Android', 'Last ned på'],
    nb: ['Lag dine egne stickers', 'Gratis app for Android', 'Last ned på'],
    fi: ['Tee omat tarrasi', 'Ilmainen sovellus Androidille', 'Lataa'],
    fa: ['استیکرهای خودت را بساز', 'برنامه رایگان اندروید', 'دانلود از'],
    ur: ['اپنے اسٹیکرز خود بنائیں', 'اینڈرائیڈ کے لیے مفت ایپ', 'ڈاؤن لوڈ کریں'],
    hi: ['अपने स्टिकर खुद बनाएं', 'Android के लिए फ्री ऐप', 'डाउनलोड करें'],
    bn: ['নিজের স্টিকার বানান', 'Android-এর জন্য ফ্রি অ্যাপ', 'ডাউনলোড করুন'],
    pa: ['ਆਪਣੇ ਸਟਿੱਕਰ ਖੁਦ ਬਣਾਓ', 'Android ਲਈ ਮੁਫ਼ਤ ਐਪ', 'ਡਾਊਨਲੋਡ ਕਰੋ'],
    gu: ['તમારા સ્ટીકર જાતે બનાવો', 'Android માટે મફત એપ', 'ડાઉનલોડ કરો'],
    mr: ['तुमचे स्टिकर स्वतः बनवा', 'Android साठी मोफत अ‍ॅप', 'डाउनलोड करा'],
    ne: ['आफ्नै स्टिकर बनाउनुहोस्', 'Android का लागि निःशुल्क एप', 'डाउनलोड गर्नुहोस्'],
    ta: ['உங்கள் ஸ்டிக்கர்களை நீங்களே செய்யுங்கள்', 'Android-க்கு இலவச ஆப்', 'பதிவிறக்குங்கள்'],
    te: ['మీ స్టిక్కర్లు మీరే చేయండి', 'Android కోసం ఉచిత యాప్', 'డౌన్‌లోడ్ చేయండి'],
    kn: ['ನಿಮ್ಮ ಸ್ಟಿಕ್ಕರ್ ನೀವೇ ಮಾಡಿ', 'Android ಗೆ ಉಚಿತ ಆ್ಯಪ್', 'ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ'],
    ml: ['സ്വന്തം സ്റ്റിക്കറുകൾ ഉണ്ടാക്കൂ', 'Android-നുള്ള സൗജന്യ ആപ്പ്', 'ഡൗൺലോഡ് ചെയ്യൂ'],
    th: ['ทำสติ๊กเกอร์ของคุณเอง', 'แอปฟรีสำหรับ Android', 'ดาวน์โหลดที่'],
    vi: ['Tự làm sticker của bạn', 'Ứng dụng miễn phí cho Android', 'Tải trên'],
    fil: ['Gumawa ng sariling sticker', 'Libreng app para sa Android', 'I-download sa'],
    ja: ['自分だけのスタンプを作ろう', 'Android用無料アプリ', 'ダウンロード'],
    ko: ['나만의 스티커 만들기', 'Android용 무료 앱', '다운로드'],
    zh: ['制作你自己的贴纸', '免费安卓应用', '下载'],
    zt: ['製作你自己的貼圖', '免費 Android 應用程式', '下載'],
    sw: ['Tengeneza vibandiko vyako', 'Programu bure ya Android', 'Pakua kwenye'],
    kk: ['Өз стикерлеріңді жаса', 'Android-қа тегін қосымша', 'Жүктеу:'],
    uz: ['O‘z stikerlaringizni yarating', 'Android uchun bepul ilova', 'Yuklab olish:'],
    az: ['Öz stikerlərini yarat', 'Android üçün pulsuz tətbiq', 'Yüklə:']
  };
  var t = T[k] || T.en, rtl = /^(ar|fa|ur)$/.test(k);
  var hl = k === 'zt' ? 'zh-TW' : k === 'zh' ? 'zh-CN' : HL;
  var LST = { nl: 'nl-stickers-maken', de: 'de-sticker-erstellen', fr: 'fr-creer-sticker', it: 'it-creare-sticker', es: 'es-crear-stickers', en: 'gb-sticker-maker' };
  /* one language = many countries: a country listing only for that country */
  if (l !== 'es-es') delete LST.es;
  if (!/^en-gb/i.test(navigator.language || '')) delete LST.en;
  var LANGURL = 'https://play.google.com/store/apps/details?id=com.whatsappstickers.stickermakerforwhatsapp&hl=' + encodeURIComponent(k === 'zt' ? 'zh-TW' : k === 'zh' ? 'zh-CN' : HL) + '&referrer=utm_source%3Dsite%26utm_medium%3Dlang%26utm_campaign%3Dlang-' + encodeURIComponent(l);
  var url = 'https://play.google.com/store/apps/details?id=com.whatsappstickers.stickermakerforwhatsapp' + (LST[k] ? '&listing=' + LST[k] : '') + '&hl=' + encodeURIComponent(hl) + '&referrer=utm_source%3Dsite%26utm_medium%3Dbanner%26utm_campaign%3D' + encodeURIComponent(l);
  var css = '#gstb{position:fixed;left:8px;right:8px;bottom:calc(8px + env(safe-area-inset-bottom,0px));z-index:50;display:flex;align-items:center;gap:10px;background:#141B33;color:#EEF1F8;border:1px solid #26304D;border-radius:14px;padding:10px 12px;font:14px/1.3 system-ui,sans-serif;transform:translateY(140%);transition:transform .35s ease}#gstb.on{transform:none}#gstb img.i{width:44px;height:44px;border-radius:10px;flex:none}#gstb .tx{flex:1;min-width:0}#gstb b{display:block;font-weight:600}#gstb small{color:#A9B3CC;font-size:12px}#gstb a.g{display:flex;align-items:center;gap:6px;background:#000;color:#fff;border:1px solid #5f6368;border-radius:8px;padding:6px 10px;text-decoration:none;flex:none}#gstb a.g span{display:flex;flex-direction:column;font-size:9px;line-height:1.1}#gstb a.g span em{font-style:normal;font-size:13px;font-weight:600}#gstb button{background:none;border:0;color:#A9B3CC;font-size:18px;padding:4px;cursor:pointer}';
  var pl = '<svg width="20" height="22" viewBox="0 0 20 22" aria-hidden="true"><path d="M1 1l10 10L1 21c-.4-.2-.6-.6-.6-1.1V2.1C.4 1.6.6 1.2 1 1z" fill="#00d7fe"/><path d="M14.3 7.7L11 11 1 1c.2-.1.5-.1.8.1l12.5 6.6z" fill="#00f076"/><path d="M14.3 14.3L1.8 20.9c-.3.2-.6.2-.8.1l10-10 3.3 3.3z" fill="#ff3a44"/><path d="M18.4 10l-4.1-2.3L11 11l3.3 3.3 4.1-2.3c.8-.5.8-1.5 0-2z" fill="#ffd500"/></svg>';
  function show() {
    if (document.getElementById('gstb')) return;
    var s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
    var d = document.createElement('div'); d.id = 'gstb'; d.setAttribute('role', 'region'); d.setAttribute('aria-label', 'app'); if (rtl) d.dir = 'rtl';
    d.innerHTML = '<img class="i" src="/img/app-icon-180.png" alt="GIF Sticker" width="44" height="44"><div class="tx"><b></b><small></small></div><a class="g" rel="noopener" target="_blank">' + pl + '<span><i></i><em>Google Play</em></span></a><button type="button" aria-label="close">✕</button>';
    d.querySelector('b').textContent = t[0]; d.querySelector('small').textContent = t[1]; d.querySelector('a.g i').textContent = t[2]; d.querySelector('a.g i').style.fontStyle = 'normal';
    var a = d.querySelector('a.g'); a.href = url.replace('utm_campaign%3D', 'utm_campaign%3Dbanner-');
    a.addEventListener('click', function () { try { gtag('event', 'play_click', { page: location.pathname, place: 'banner' }); } catch (e) {} });
    d.querySelector('button').onclick = function () { d.classList.remove('on'); try { localStorage.setItem('gst_banner_closed', String(Date.now())); } catch (e) {} };
    document.body.appendChild(d); requestAnimationFrame(function () { d.classList.add('on'); });
  }
  var D = { en: 'Turn any GIF or video into an animated WhatsApp sticker in seconds.', ar: 'حوّل أي GIF أو فيديو إلى ستيكر متحرك للواتساب في ثواني.', nl: 'Maak van elke GIF of video in een paar seconden een bewegende WhatsApp-sticker.', de: 'Mach aus jedem GIF oder Video in Sekunden einen animierten WhatsApp-Sticker.', fr: 'Transforme n’importe quel GIF ou vidéo en sticker animé pour WhatsApp, en quelques secondes.', it: 'Trasforma qualsiasi GIF o video in uno sticker animato per WhatsApp in pochi secondi.', es: 'Convierte cualquier GIF o video en un sticker animado para WhatsApp en segundos.', pt: 'Transforme qualquer GIF ou vídeo em figurinha animada para WhatsApp em segundos.', tr: 'Herhangi bir GIF ya da videoyu saniyeler içinde hareketli WhatsApp çıkartmasına çevir.', id: 'Ubah GIF atau video apa pun jadi stiker WA bergerak dalam hitungan detik.', ru: 'Превращай любой GIF или видео в анимированный стикер для WhatsApp за секунды.', pl: 'Zamień dowolny GIF lub film w animowaną naklejkę do WhatsApp w kilka sekund.', fa: 'هر گیف یا ویدیو را در چند ثانیه به استیکر متحرک واتساپ تبدیل کن.', ur: 'کسی بھی GIF یا ویڈیو کو چند سیکنڈ میں واٹس ایپ کا متحرک اسٹیکر بنائیں۔', hi: 'किसी भी GIF या वीडियो को सेकंडों में WhatsApp का एनिमेटेड स्टिकर बनाएं।' };
Object.assign(D, { it: D.it, ms: 'Tukar mana-mana GIF atau video jadi pelekat WhatsApp bergerak dalam beberapa saat.', uk: 'Перетвори будь-який GIF чи відео на анімований стікер для WhatsApp за секунди.', ro: 'Transformă orice GIF sau video într-un sticker animat pentru WhatsApp în câteva secunde.', cs: 'Udělej z jakéhokoli GIFu nebo videa animovanou samolepku pro WhatsApp během pár vteřin.', sk: 'Sprav z akéhokoľvek GIFu alebo videa animovanú nálepku pre WhatsApp za pár sekúnd.', hu: 'Bármilyen GIF-ből vagy videóból pár másodperc alatt mozgó WhatsApp-matricát készíthetsz.', bg: 'Превърни всеки GIF или видео в анимиран стикер за WhatsApp за секунди.', el: 'Κάνε οποιοδήποτε GIF ή βίντεο κινούμενο αυτοκόλλητο για WhatsApp σε δευτερόλεπτα.', sv: 'Gör om vilken GIF eller video som helst till en rörlig WhatsApp-sticker på några sekunder.', da: 'Lav enhver GIF eller video om til en animeret WhatsApp-sticker på få sekunder.', no: 'Gjør hvilken som helst GIF eller video om til en animert WhatsApp-sticker på sekunder.', nb: 'Gjør hvilken som helst GIF eller video om til en animert WhatsApp-sticker på sekunder.', fi: 'Tee mistä tahansa GIFistä tai videosta liikkuva WhatsApp-tarra sekunneissa.', bn: 'যেকোনো GIF বা ভিডিও থেকে কয়েক সেকেন্ডে WhatsApp-এর অ্যানিমেটেড স্টিকার বানান।', pa: 'ਕਿਸੇ ਵੀ GIF ਜਾਂ ਵੀਡੀਓ ਨੂੰ ਸਕਿੰਟਾਂ ਵਿੱਚ WhatsApp ਦਾ ਐਨੀਮੇਟਡ ਸਟਿੱਕਰ ਬਣਾਓ।', gu: 'કોઈપણ GIF કે વીડિયોને સેકન્ડોમાં WhatsApp એનિમેટેડ સ્ટીકર બનાવો.', mr: 'कोणताही GIF किंवा व्हिडिओ काही सेकंदांत WhatsApp चा अ‍ॅनिमेटेड स्टिकर बनवा.', ne: 'कुनै पनि GIF वा भिडियोलाई केही सेकेन्डमै WhatsApp एनिमेटेड स्टिकर बनाउनुहोस्।', ta: 'எந்த GIF அல்லது வீடியோவையும் சில நொடிகளில் WhatsApp அனிமேட்டட் ஸ்டிக்கராக மாற்றுங்கள்.', te: 'ఏ GIF లేదా వీడియోనైనా క్షణాల్లో WhatsApp యానిమేటెడ్ స్టిక్కర్‌గా మార్చండి.', kn: 'ಯಾವುದೇ GIF ಅಥವಾ ವಿಡಿಯೋವನ್ನು ಕ್ಷಣಗಳಲ್ಲಿ WhatsApp ಅನಿಮೇಟೆಡ್ ಸ್ಟಿಕ್ಕರ್ ಮಾಡಿ.', ml: 'ഏത് GIF-ഉം വീഡിയോയും നിമിഷങ്ങൾക്കുള്ളിൽ WhatsApp ആനിമേറ്റഡ് സ്റ്റിക്കറാക്കൂ.', th: 'เปลี่ยน GIF หรือวิดีโอเป็นสติ๊กเกอร์ดุ๊กดิ๊กสำหรับ WhatsApp ได้ในไม่กี่วินาที', vi: 'Biến bất kỳ GIF hay video nào thành sticker động cho WhatsApp chỉ trong vài giây.', fil: 'Gawing animated na WhatsApp sticker ang kahit anong GIF o video sa ilang segundo.', ja: 'どんなGIFや動画も、数秒でWhatsApp用の動くスタンプに。', ko: '어떤 GIF나 동영상도 몇 초 만에 WhatsApp 움직이는 스티커로.', zh: '几秒钟就能把任何 GIF 或视频变成 WhatsApp 动态贴纸。', zt: '幾秒鐘就能把任何 GIF 或影片變成 WhatsApp 動態貼圖。', sw: 'Geuza GIF au video yoyote kuwa kibandiko kinachotembea cha WhatsApp kwa sekunde chache.', kk: 'Кез келген GIF не видеоны бірнеше секундта WhatsApp-қа арналған қозғалмалы стикерге айналдыр.', uz: 'Istalgan GIF yoki videoni bir necha soniyada WhatsApp uchun harakatli stikerga aylantiring.', az: 'İstənilən GIF və ya videonu bir neçə saniyəyə WhatsApp üçün hərəkətli stikerə çevir.' });
  function card() {
    var host = document.querySelector('article') || document.querySelector('main'); if (!host || document.getElementById('gstc')) return;
    var hs = host.querySelectorAll('h2'), at = hs[1] || hs[0] || null;
    if (!at) { var ps = host.querySelectorAll('p'); at = ps[2] || ps[ps.length - 1] || null; if (at) at = at.nextSibling || at; }
    if (!at || !at.parentNode) return;
    var c = document.createElement('a'); c.id = 'gstc'; c.href = url.replace('banner', 'native').replace('utm_campaign%3D', 'utm_campaign%3Dnative-'); c.target = '_blank'; c.rel = 'noopener'; if (rtl) c.dir = 'rtl';
    c.style.cssText = 'display:flex;align-items:center;gap:12px;margin:22px 0;padding:14px;border:1px solid var(--ln,#DCE1EC);border-radius:14px;background:var(--card,#fff);color:inherit;text-decoration:none';
    c.innerHTML = '<img src="/img/app-icon-180.png" alt="" width="56" height="56" style="width:56px;height:56px;border-radius:12px;flex:none"><span style="flex:1;min-width:0"><b style="display:block;font-size:15px"></b><span class="d" style="display:block;font-size:13px;opacity:.8;margin:2px 0 6px"></span><span style="display:inline-flex;align-items:center;gap:6px;background:#000;color:#fff;border-radius:8px;padding:5px 10px;font-size:12px;font-weight:600">' + pl.replace('width="20" height="22"', 'width="14" height="16"') + 'Google Play</span></span>';
    c.querySelector('b').textContent = t[0];
    var LL = { en: 'Google Play in English', nl: 'Play Store in het Nederlands', de: 'Play Store auf Deutsch', fr: 'Play Store en français', it: 'Play Store in italiano', es: 'Play Store en español', ar: 'المتجر بالعربي', tr: 'Play Store Türkçe', pt: 'Play Store em português', id: 'Play Store bahasa Indonesia' };
    if (LST[k] && LL[k]) { var sm = document.createElement('a'); sm.href = LANGURL; sm.target = '_blank'; sm.rel = 'noopener'; sm.textContent = LL[k]; sm.style.cssText = 'display:block;text-align:center;font-size:12px;margin:-14px 0 18px'; sm.addEventListener('click', function () { try { gtag('event', 'play_click', { page: location.pathname, place: 'lang' }); } catch (e) {} }); setTimeout(function () { c.parentNode && c.parentNode.insertBefore(sm, c.nextSibling); }, 0); } c.querySelector('.d').textContent = D[k] || t[1];
    c.addEventListener('click', function () { try { gtag('event', 'play_click', { page: location.pathname, place: 'native' }); } catch (e) {} });
    at.parentNode.insertBefore(c, at);
  }
  function topbar() {
    if (document.getElementById('gstt')) return;
    var s2 = document.createElement('style');
    s2.textContent = '#gstt{position:fixed;top:0;left:0;right:0;z-index:60;display:flex;align-items:center;gap:10px;background:#16A34A;color:#fff;padding:7px 12px;padding-top:calc(7px + env(safe-area-inset-top,0px));font:600 14px/1.2 system-ui,sans-serif;text-decoration:none}#gstt img{width:30px;height:30px;border-radius:7px;flex:none}#gstt span{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#gstt b{display:flex;align-items:center;gap:5px;background:#000;border-radius:8px;padding:6px 10px;font-size:13px;flex:none}body{padding-top:46px!important}header,.bar,.hd,.top{top:46px!important}';
    document.head.appendChild(s2);
    var a = document.createElement('a'); a.id = 'gstt'; a.href = url.replace('banner', 'topbar').replace('utm_campaign%3D', 'utm_campaign%3Dtopbar-'); a.target = '_blank'; a.rel = 'noopener'; if (rtl) a.dir = 'rtl';
    a.innerHTML = '<img src="/img/app-icon-180.png" alt="" width="30" height="30"><span></span><b>' + pl.replace('width="20" height="22"', 'width="14" height="16"') + 'Google Play</b>';
    a.querySelector('span').textContent = t[0];
    a.addEventListener('click', function () { try { gtag('event', 'play_click', { page: location.pathname, place: 'topbar' }); } catch (e) {} });
    document.body.insertBefore(a, document.body.firstChild);
  }
  if (document.body) topbar(); else document.addEventListener('DOMContentLoaded', topbar);
  if (!ANDROID) return;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', card); else card();
  var done = 0; function go() { if (done || CLOSED) return; done = 1; show(); }
  setTimeout(go, 5000);
  addEventListener('scroll', function () { if (scrollY > 400) go(); }, { passive: true });
})();
