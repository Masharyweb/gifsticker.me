/* GIF Sticker – free tools hub on the home page: tabs (sticker maker, WhatsApp without saving number). */
(function () {
  var root = document.getElementById('gst-tools'); if (!root) return;
  var HL = (document.documentElement.lang || 'en').toLowerCase(), L = HL === 'zh-tw' ? 'zt' : HL === 'fil' ? 'fil' : HL.slice(0, 2);
  var G = window.GST || {}, t = G[L] || G.en;
  var rtl = L === 'ar' || L === 'fa' || L === 'ur';
  var APP = 'https://play.google.com/store/apps/details?id=com.whatsappstickers.stickermakerforwhatsapp&hl=' + encodeURIComponent(HL === 'zh-tw' ? 'zh-TW' : HL === 'zh' ? 'zh-CN' : HL) + '&referrer=utm_source%3Dsite%26utm_medium%3Dtools_';
  // default dialing code: Gulf by time zone, otherwise by page language
  var TZ = { 'Asia/Kuwait': '965', 'Asia/Riyadh': '966', 'Asia/Dubai': '971', 'Asia/Qatar': '974', 'Asia/Bahrain': '973', 'Asia/Muscat': '968', 'Africa/Cairo': '20', 'Asia/Baghdad': '964', 'Asia/Amman': '962', 'Asia/Beirut': '961', 'Africa/Casablanca': '212', 'Africa/Algiers': '213', 'Africa/Tunis': '216', 'Europe/Istanbul': '90', 'Asia/Karachi': '92', 'Asia/Kolkata': '91', 'Asia/Calcutta': '91', 'Asia/Jakarta': '62', 'Europe/Amsterdam': '31', 'Europe/Berlin': '49', 'Europe/Paris': '33', 'Europe/Madrid': '34', 'Europe/Rome': '39', 'Europe/London': '44', 'America/Sao_Paulo': '55', 'America/Mexico_City': '52', 'Europe/Moscow': '7', 'Asia/Tehran': '98', 'Asia/Dhaka': '880', 'Asia/Kuala_Lumpur': '60', 'Asia/Bangkok': '66', 'Asia/Ho_Chi_Minh': '84', 'Asia/Tokyo': '81', 'Asia/Seoul': '82', 'Asia/Shanghai': '86', 'Asia/Taipei': '886', 'Europe/Warsaw': '48', 'Europe/Kiev': '380', 'Europe/Kyiv': '380', 'Asia/Manila': '63', 'Africa/Lagos': '234', 'Africa/Nairobi': '254' };
  var BYL = { ar: '966', tr: '90', es: '34', pt: '55', id: '62', nl: '31', de: '49', fr: '33', ru: '7', hi: '91', ur: '92', fa: '98', it: '39', ja: '81', ko: '82', zh: '86', zt: '886', vi: '84', th: '66', ms: '60', pl: '48', uk: '380', bn: '880', en: '1', az: '994', bg: '359', cs: '420', da: '45', el: '30', fi: '358', fil: '63', gu: '91', hu: '36', kk: '7', kn: '91', ml: '91', mr: '91', ne: '977', no: '47', pa: '91', ro: '40', sk: '421', sv: '46', sw: '254', ta: '91', te: '91' };
  var tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
  var cc = TZ[tz] || BYL[L] || '1';
  var css = '#gst-tools{display:block;width:100%;min-width:0;max-width:980px;margin:8px auto 18px;padding:0 16px;overflow-x:clip}#gst-tools .tb{max-width:100%}#gst-tools *{box-sizing:border-box}#gst-tools [hidden]{display:none!important}'
    + '#gst-tools .gh{text-align:center;margin:6px 0 12px}#gst-tools .gh h2{margin:0 0 4px;font-size:clamp(22px,4vw,30px)}#gst-tools .gh p{margin:0;color:var(--mut)}'
    + '#gst-tools .tb{display:flex;gap:8px;overflow-x:auto;padding:4px 2px 12px;scrollbar-width:none}#gst-tools .tb::-webkit-scrollbar{display:none}'
    + '#gst-tools .tb button{flex:0 0 auto;min-height:44px;padding:0 18px;border-radius:999px;border:1px solid var(--ln);background:var(--card);color:var(--ink);font-family:inherit;font-weight:700;font-size:15px;cursor:pointer;white-space:nowrap}'
    + '#gst-tools .tb button.on{background:var(--ac);border-color:var(--ac);color:#fff;box-shadow:0 6px 16px rgba(37,99,235,.25)}'
    + '#gst-tools #smk{padding:0;max-width:none}#gst-tools .wa{background:var(--card);border:1px solid var(--ln);border-radius:22px;padding:18px;max-width:640px;margin:0 auto}'
    + '#gst-tools .wa h3{margin:0 0 4px;font-size:20px}#gst-tools .wa .s{margin:0 0 12px;color:var(--mut);font-size:14px}'
    + '#gst-tools .r{display:flex;gap:8px;margin:10px 0}#gst-tools .r>*{min-width:0}#gst-tools .wa input{flex:1;min-height:48px;border:1px solid var(--ln);border-radius:14px;padding:0 12px;font-family:inherit;font-size:16px;background:var(--bg);color:var(--ink)}'
    + '#gst-tools .wa input.cc{flex:0 0 96px;direction:ltr;text-align:center}#gst-tools .wa input.ph{direction:ltr}'
    + '#gst-tools .b{display:flex;align-items:center;justify-content:center;min-height:50px;border-radius:14px;border:1px solid var(--ln);background:var(--card);color:var(--ink);font-family:inherit;font-weight:700;font-size:15px;cursor:pointer;width:100%;text-decoration:none}'
    + '#gst-tools .b.g{background:#128C3E;border-color:#128C3E;color:#fff}#gst-tools .m{min-height:20px;font-size:13px;color:var(--mut);margin-top:6px;text-align:center}'
    + '#gst-tools .qr{display:flex;justify-content:center;margin-top:10px}#gst-tools .qr canvas,#gst-tools .qr img{background:#fff;padding:8px;border-radius:12px;border:1px solid var(--ln);max-width:220px;width:100%;height:auto}'
    + '#gst-tools .ap{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:14px;padding:12px;border-radius:16px;background:linear-gradient(90deg,rgba(18,140,62,.12),rgba(37,99,235,.12));font-weight:700;font-size:14px;color:var(--ink);text-decoration:none}#gst-tools .ap span{background:#128C3E;color:#fff;padding:8px 12px;border-radius:10px;white-space:nowrap}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  root.setAttribute('dir', rtl ? 'rtl' : 'ltr');
  root.innerHTML = '<div class="gh"><h2>' + t.title + '</h2><p>' + t.sub + '</p></div>'
    + '<div class="tb" role="tablist"><button role="tab" data-k="sticker">🖼️ ' + t.ts + '</button><button role="tab" data-k="whatsapp">💬 ' + t.tw + '</button><button role="tab" data-k="fancy">🔤 ' + ((t.ftx && t.ftx.tab) || 'Fancy text') + '</button></div>'
    + '<div data-p="sticker"><div id="smk"></div></div>'
    + '<div data-p="fancy" hidden><div id="ftx"></div></div>'
    + '<div data-p="whatsapp" hidden><div class="wa"><h3>' + t.h + '</h3><p class="s">' + t.s + '</p>'
    + '<div class="r"><input class="cc" inputmode="tel" value="+' + cc + '" aria-label="code"><input class="ph" inputmode="tel" placeholder="' + t.num + '" aria-label="phone"></div>'
    + '<div class="r"><input class="ms" placeholder="' + t.msg + '" aria-label="message"></div>'
    + '<a class="b g" data-a="open" href="#" target="_blank" rel="noopener">' + t.open + '</a>'
    + '<div class="r"><button class="b" data-a="copy">📋 ' + t.copy + '</button><button class="b" data-a="qr">🔳 ' + t.qr + '</button></div>'
    + '<div class="m"></div><div class="qr"></div>'
    + '<a class="ap" href="' + APP + 'wa" target="_blank" rel="noopener">' + t.app + ' <span>📲 ' + (rtl ? '←' : '→') + '</span></a></div></div>';
  var GD = {"de": ["/de/whatsapp-tools-guide/", "Anleitung"], "fr": ["/fr/whatsapp-tools-guide/", "Guide"], "it": ["/it/whatsapp-tools-guide/", "Guida"], "ru": ["/ru/whatsapp-tools-guide/", "Инструкция"], "pl": ["/pl/whatsapp-tools-guide/", "Poradnik"], "uk": ["/uk/whatsapp-tools-guide/", "Інструкція"], "ro": ["/ro/whatsapp-tools-guide/", "Ghid"], "cs": ["/cs/whatsapp-tools-guide/", "Návod"], "sk": ["/sk/whatsapp-tools-guide/", "Návod"], "hu": ["/hu/whatsapp-tools-guide/", "Útmutató"], "el": ["/el/whatsapp-tools-guide/", "Οδηγός"], "sv": ["/sv/whatsapp-tools-guide/", "Guide"], "da": ["/da/whatsapp-tools-guide/", "Guide"], "no": ["/no/whatsapp-tools-guide/", "Guide"], "fi": ["/fi/whatsapp-tools-guide/", "Ohje"], "hi": ["/hi/whatsapp-tools-guide/", "गाइड"], "ur": ["/ur/whatsapp-tools-guide/", "رہنمائی"], "fa": ["/fa/whatsapp-tools-guide/", "راهنما"], "bn": ["/bn/whatsapp-tools-guide/", "গাইড"], "ms": ["/ms/whatsapp-tools-guide/", "Panduan"], "vi": ["/vi/whatsapp-tools-guide/", "Hướng dẫn"], "th": ["/th/whatsapp-tools-guide/", "คู่มือ"], "ja": ["/ja/whatsapp-tools-guide/", "ガイド"], "ko": ["/ko/whatsapp-tools-guide/", "가이드"], "zh": ["/zh/whatsapp-tools-guide/", "指南"], "fil": ["/fil/whatsapp-tools-guide/", "Gabay"], "sw": ["/sw/whatsapp-tools-guide/", "Mwongozo"], "az": ["/az/whatsapp-tools-guide/", "Bələdçi"], "bg": ["/bg/whatsapp-tools-guide/", "Ръководство"], "kk": ["/kk/whatsapp-tools-guide/", "Нұсқаулық"], "uz": ["/uz/whatsapp-tools-guide/", "Qo‘llanma"], "ne": ["/ne/whatsapp-tools-guide/", "गाइड"], "mr": ["/mr/whatsapp-tools-guide/", "मार्गदर्शक"], "gu": ["/gu/whatsapp-tools-guide/", "માર્ગદર્શિકા"], "pa": ["/pa/whatsapp-tools-guide/", "ਗਾਈਡ"], "ta": ["/ta/whatsapp-tools-guide/", "வழிகாட்டி"], "te": ["/te/whatsapp-tools-guide/", "గైడ్"], "kn": ["/kn/whatsapp-tools-guide/", "ಮಾರ್ಗದರ್ಶಿ"], "ml": ["/ml/whatsapp-tools-guide/", "ഗൈഡ്"], "ar": ["/ar/blog/free-tools/", "الشرح"], "en": ["/blog/free-tools/", "Guide"], "tr": ["/tr/blog/free-tools/", "Rehber"], "es": ["/es/blog/free-tools/", "Guía"], "pt": ["/pt/blog/free-tools/", "Guia"], "id": ["/id/blog/free-tools/", "Panduan"], "nl": ["/nl/blog/free-tools/", "Handleiding"], "zt": ["/zh-tw/whatsapp-tools-guide/", "教學"]}, gd = GD[L] || GD.en;
  root.insertAdjacentHTML('beforeend', '<p style="text-align:center;margin:14px 0 0"><a href="' + gd[0] + '" style="color:var(--ac);font-weight:700">📖 ' + gd[1] + '</a></p>');
  // single-tool mode: <section id="gst-tools" data-only="whatsapp"> shows only the link tool inside an article
  var ONLY = root.dataset.only || '';
  if (ONLY) {
    root.style.cssText = '--ac:#2563EB;padding:0;margin:14px 0 22px;max-width:none';
    ['.gh', '.tb', '.wa h3', '.wa .s'].forEach(function (q) { var e = root.querySelector(q); if (e) e.hidden = true; });
    root.lastElementChild.hidden = true;
    root.querySelector('.ap').insertAdjacentHTML('afterbegin', '<img src="/img/app-icon-192.png" width="40" height="40" alt="GIF Sticker" style="border-radius:10px;flex:0 0 auto">');
  }
  var $ = function (s) { return root.querySelector(s); };
  function track(e, p) { try { (window.dataLayer = window.dataLayer || []).push({ event: e, tool: p || '' }); } catch (x) {} }
  function show(k, push) {
    root.querySelectorAll('[data-k]').forEach(function (b) { var on = b.dataset.k === k; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); if (on && (push || location.hash)) { try { b.scrollIntoView({ block: 'nearest', inline: 'center' }); } catch (e) {} } });
    root.querySelectorAll('[data-p]').forEach(function (p) { p.hidden = p.dataset.p !== k; });
    if (push) { try { history.replaceState(null, '', '#' + k); } catch (e) {} track('tool_tab', k); }
  }
  root.querySelectorAll('[data-k]').forEach(function (b) { b.onclick = function () { show(b.dataset.k, true); }; });
  // the quick sticker maker at the top of the page replaces the old sticker tab
  var QMP = !!document.getElementById('qm'); if (QMP) { root.querySelector('[data-k=sticker]').remove(); root.querySelector('[data-p=sticker]').remove(); }
  var KS = QMP ? ['whatsapp', 'fancy'] : ['sticker', 'whatsapp', 'fancy'], h0 = location.hash.slice(1);
  show(ONLY || (KS.indexOf(h0) >= 0 ? h0 : (KS.indexOf(root.dataset.def) >= 0 ? root.dataset.def : KS[0])), false);
  window.addEventListener('hashchange', function () { var h = location.hash.slice(1); if (!ONLY && KS.indexOf(h) >= 0) show(h, false); });
  // WhatsApp link
  var msg = $('.m');
  function link() {
    var c = $('.cc').value.replace(/\D/g, ''), n = $('.ph').value.replace(/\D/g, '').replace(/^0+/, '');
    if (n.indexOf(c) === 0 && n.length > 9) c = '';
    var num = c + n; if (num.length < 7 || num.length > 15) return null;
    var m = $('.ms').value.trim();
    return 'https://wa.me/' + num + (m ? '?text=' + encodeURIComponent(m) : '');
  }
  function upd() { var u = link(); $('[data-a=open]').href = u || '#'; return u; }
  root.addEventListener('input', function () { upd(); msg.textContent = ''; $('.qr').innerHTML = ''; });
  $('[data-a=open]').onclick = function (e) { var u = upd(); if (!u) { e.preventDefault(); msg.textContent = '⚠️ ' + t.bad; return; } track('wa_open'); };
  $('[data-a=copy]').onclick = function () {
    var u = upd(); if (!u) { msg.textContent = '⚠️ ' + t.bad; return; }
    var done = function () { msg.textContent = t.copied; track('wa_copy'); };
    try { navigator.clipboard.writeText(u).then(done, function () { prompt('', u); }); } catch (e) { prompt('', u); }
  };
  $('[data-a=qr]').onclick = function () {
    var u = upd(); if (!u) { msg.textContent = '⚠️ ' + t.bad; return; }
    var box = $('.qr'); track('wa_qr');
    function draw() { var q = window.qrcode(0, 'M'); q.addData(u); q.make(); box.innerHTML = q.createImgTag(6, 8); var img = box.querySelector('img'); if (img) img.alt = 'QR'; }
    if (window.qrcode) return draw();
    var s = document.createElement('script'); s.src = 'https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.min.js'; s.onload = draw; document.head.appendChild(s);
  };
  // sticker maker
  // speed: load the heavy tools on the first interaction, not during page load
  var lt = 0; function loadTools() { if (lt) return; lt = 1;
    var fx = document.createElement('script'); fx.src = '/tools/fancy-text.js?v=4'; fx.defer = true; document.head.appendChild(fx);
    if (QMP) return; var sm = document.createElement('script'); sm.src = '/tools/sticker-maker.js?v=6'; sm.defer = true; document.head.appendChild(sm); }
  if (!ONLY) ['scroll', 'touchstart', 'mousemove', 'keydown', 'click', 'focusin'].forEach(function (e) { addEventListener(e, loadTools, { once: true, passive: true }); });
})();
