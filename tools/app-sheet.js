/* GIF Sticker – "get the app" sheet. Android only (never iPhone, iPad or desktop).
   Small bottom card, page stays readable and scrollable. Never on load, at most 2 per visit, message follows the page topic. */
(function () {
  'use strict';
  var ua = navigator.userAgent || '', ud = navigator.userAgentData;
  if (!(/Android/i.test(ua) || (ud && ud.platform === 'Android'))) return;
  var lang = (document.documentElement.lang || 'en').toLowerCase(), k = lang.split('-')[0];
  // topic -> [first title, first line, second title, second line]
  var M = { ar: {
    cta: 'حمّل التطبيق', free: 'مجاني لأندرويد', close: 'إغلاق',
    nosound: ['ملصقك بدون صوت؟', 'اختر فيديو واصنع ملصقًا يعمل صوته داخل المحادثة.', 'هل ما زال زر الصوت غير ظاهر؟', 'اصنع ملصقًا بصوت الآن دون انتظاره.'],
    sound: ['اصنع ملصقات بصوت', 'اختر فيديو، وقصّ اللحظة، واحتفظ بصوتها.', 'هل أعجبتك الملصقات الصوتية؟', 'اصنع ملصقًا بصوتك أو بصوت أصدقائك.'],
    video: ['حوّل الفيديو إلى ملصق', 'اختر المقطع وحدّد البداية والنهاية بنفسك.', 'هل الفيديو جاهز في هاتفك؟', 'حوّله الآن إلى ملصق متحرك مع صوته.'],
    gif: ['حوّل GIF إلى ملصق متحرك', 'بضغطات قليلة ومن هاتفك مباشرة.', 'هل لديك صورة GIF تحبها؟', 'أضفها إلى ملصقاتك في ثوانٍ.'],
    funny: ['اصنع ملصقات مضحكة وميمز', 'من صورك ومقاطع أصدقائك.', 'هل تريد ملصقًا لا يملكه أحد غيرك؟', 'اصنعه من مقطع في هاتفك.'],
    occasion: ['ملصقات المناسبة باسمك', 'اكتب الاسم والتهنئة وأرسلها لأحبابك.', 'هل تجهّز تهنئتك؟', 'اصنع ملصق تهنئة متحركًا بصوتك.'],
    photo: ['حوّل صورتك إلى ملصق', 'أزل الخلفية واكتب ما تريد عليها.', 'هل اخترت الصورة؟', 'اصنع منها ملصقًا بدون خلفية الآن.'],
    status: ['احفظ الحالات واصنع منها ملصقات', 'كل شيء في تطبيق واحد.', 'هل أعجبتك حالة؟', 'احفظها وحوّلها إلى ملصق متحرك.'],
    live: ['اجعل شاشتك تتحرك', 'ضع أي GIF خلفية أو أداة على الشاشة.', 'هل اخترت صورة GIF؟', 'ضعها على شاشة هاتفك الآن.'],
    any: ['اصنع ملصقاتك بنفسك', 'من أي فيديو أو صورة أو GIF.', 'هل تريد تجربتها بنفسك؟', 'اصنع أول ملصق متحرك لك الآن.']
  } };
  var T = M[k]; if (!T) return;
  var p = location.pathname, topic =
    /sound-button-missing/.test(p) ? 'nosound' :
    /sound|audio|voice|avec-son/.test(p) ? 'sound' :
    /occasions|eid|ramadan|new-year|christmas|birthday|noel|annee|kerst|national-day/.test(p) ? 'occasion' :
    /status/.test(p) ? 'status' :
    /wallpaper|widget/.test(p) ? 'live' :
    /video/.test(p) ? 'video' :
    /background|photo|text-|arabic-text/.test(p) ? 'photo' :
    /funny|sticker-ideas|love|quick-reply/.test(p) ? 'funny' :
    /gif/.test(p.replace('/gifsticker', '')) ? 'gif' : 'any';
  var now = Date.now(), ls = function (key, v) { try { if (v === undefined) return localStorage.getItem(key); localStorage.setItem(key, v); } catch (e) { return null; } },
      ss = function (key, v) { try { if (v === undefined) return sessionStorage.getItem(key); sessionStorage.setItem(key, v); } catch (e) { return null; } };
  if (now < (+ls('gst_sheet_quiet') || 0)) return;
  var shown = +ss('gst_sheet_n') || 0, el, stage = 0, t0 = now, tShown = 0;
  function ev(name, x) { try { gtag('event', name, { page: p, place: 'sheet-' + topic + '-' + x }); } catch (e) {} }
  function play(s) {
    return 'https://play.google.com/store/apps/details?id=com.whatsappstickers.stickermakerforwhatsapp&hl=' + k +
      '&referrer=utm_source%3Dsite%26utm_medium%3Dsheet%26utm_campaign%3Dsheet-' + topic + '-' + s + '-' + k;
  }
  var css = '#gsh{--b:#fff;--f:#10162A;--m:#5A6480;--l:#E4E8F2;position:fixed;z-index:70;left:10px;right:10px;bottom:calc(10px + env(safe-area-inset-bottom,0px));max-width:460px;margin:auto;box-sizing:border-box;padding:14px;border-radius:22px;background:var(--b);color:var(--f);border:1px solid var(--l);box-shadow:0 12px 40px rgba(16,22,42,.22);font:14px/1.45 B,system-ui,sans-serif;transform:translateY(130%);opacity:0;transition:transform .45s cubic-bezier(.2,.9,.3,1.1),opacity .25s}' +
    '#gsh.on{transform:none;opacity:1}#gsh *{box-sizing:border-box}#gsh .r{display:flex;align-items:center;gap:12px}#gsh .v{position:relative;width:76px;height:76px;flex:none;border-radius:18px;background:linear-gradient(135deg,#E9F9EF,#E8EEFF)}#gsh video{width:76px;height:76px;object-fit:contain;display:block;border-radius:18px}#gsh .v i{position:absolute;bottom:-5px;inset-inline-end:-5px;width:26px;height:26px;border-radius:50%;background:#16A34A;color:#fff;display:grid;place-items:center;border:2px solid var(--b)}' +
    '#gsh .x{flex:1;min-width:0;padding-inline-end:26px}#gsh b{display:block;font-size:17px;line-height:1.35;font-weight:700}#gsh p{margin:3px 0 0;color:var(--m);font-size:14px}#gsh .g{display:flex;align-items:center;justify-content:center;gap:9px;margin-top:12px;min-height:48px;border-radius:14px;background:#15803D;color:#fff;text-decoration:none;font-size:16px;font-weight:700}#gsh .g small{font-weight:500;font-size:12.5px;opacity:.92}#gsh .g:active{background:#166534}' +
    '#gsh .c{position:absolute;top:4px;inset-inline-end:4px;width:44px;height:44px;border:0;background:none;color:var(--m);display:grid;place-items:center;cursor:pointer}#gsh a:focus-visible,#gsh button:focus-visible{outline:3px solid #2F5FE0;outline-offset:2px;border-radius:14px}' +
    '@media(prefers-color-scheme:dark){#gsh{--b:#171E35;--f:#F2F5FC;--m:#AEB8D2;--l:#2B3554}#gsh .v{background:#222B48}}@media(prefers-reduced-motion:reduce){#gsh{transition:none}}';
  var tri = '<svg width="18" height="20" viewBox="0 0 20 22" aria-hidden="true"><path d="M2 2v18c0 .9 1 1.400 1.700.9l14.600-9c.700-.4.700-1.400 0-1.800l-14.600-9C3 .6 2 1.100 2 2z" fill="#fff"/></svg>';
  var vid = { nosound: 'eg-hamoot-men-eldehk', sound: 'eg-hamoot-men-eldehk', occasion: 'eg-sabah-elfoll' }[topic] || 'eg-eh-da';
  function build() {
    var s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
    el = document.createElement('div'); el.id = 'gsh'; el.setAttribute('role', 'complementary'); el.setAttribute('aria-label', T.cta); if (/^(ar|fa|ur)$/.test(k)) el.dir = 'rtl';
    el.innerHTML = '<div class="r"><div class="v"><video muted loop playsinline autoplay width="76" height="76" poster="/stickers/feed/' + vid + '-poster.webp" src="/stickers/feed/' + vid + '.mp4" aria-hidden="true"></video><i><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4z" fill="#fff"/><path d="M15.500 8.500a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg></i></div><div class="x"><b></b><p></p></div></div><a class="g" target="_blank" rel="noopener">' + tri + '<span></span><small></small></a><button class="c" type="button"><svg width="16" height="16" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19"/></svg></button>';
    el.querySelector('.g span').textContent = T.cta; el.querySelector('.g small').textContent = '· ' + T.free;
    var c = el.querySelector('.c'); c.setAttribute('aria-label', T.close); c.onclick = close;
    el.querySelector('.g').addEventListener('click', function () { ev('play_click', stage); ls('gst_sheet_quiet', String(Date.now() + 14 * 864e5)); el.classList.remove('on'); });
    document.body.appendChild(el);
  }
  function show(n) {
    if (shown >= 2) return; if (!el) build();
    stage = n; shown++; ss('gst_sheet_n', String(shown)); tShown = Date.now();
    var m = T[topic]; el.querySelector('b').textContent = m[n === 1 ? 0 : 2]; el.querySelector('p').textContent = m[n === 1 ? 1 : 3]; el.querySelector('.g').href = play(n);
    el.hidden = false; requestAnimationFrame(function () { requestAnimationFrame(function () { el.classList.add('on'); }); }); ev('sheet_view', n);
  }
  function close() { el.classList.remove('on'); setTimeout(function () { el.hidden = !el.classList.contains('on'); }, 450); ev('sheet_close', stage); tShown = Date.now(); if (stage === 2) ls('gst_sheet_quiet', String(Date.now() + 3 * 864e5)); }
  function depth() { var h = document.documentElement.scrollHeight - innerHeight; return h > 0 ? scrollY / h : 1; }
  // 1st: after 8 s, or 4 s once the reader has scrolled a screen. 2nd: long reading, at least 40 s after the 1st was closed.
  var iv = setInterval(function () {
    if (document.hidden) return; var n = Date.now(), open = el && el.classList.contains('on');
    if (stage === 0) { if (n - t0 > 8000 || (n - t0 > 4000 && scrollY > innerHeight * .8)) show(shown ? 2 : 1); }
    else if (stage === 1 && !open && n - tShown > 40000 && depth() > .35) show(2);
    if (stage === 2 || shown >= 2) clearInterval(iv);
  }, 500);
})();
