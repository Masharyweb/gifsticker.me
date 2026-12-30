/* GIF Sticker – fancy text for WhatsApp: WhatsApp formatting, Unicode font styles, Arabic decorations. Mounts into #ftx. */
(function () {
  var host = document.getElementById('ftx'); if (!host) return;
  var HL = (document.documentElement.lang || 'en').toLowerCase(), L = HL === 'zh-tw' ? 'zt' : HL === 'fil' ? 'fil' : HL.slice(0, 2);
  var G = window.GST || {}, t = (G[L] && G[L].ftx) || (G.en && G.en.ftx);
  var rtl = L === 'ar' || L === 'fa' || L === 'ur';
  function map(str, A, a, d) { // Latin letter/digit offsets into Unicode math alphabets
    var out = '';
    for (var ch of str) {
      var c = ch.codePointAt(0);
      if (c >= 65 && c <= 90 && A) out += typeof A === 'function' ? A(ch) : String.fromCodePoint(A + c - 65);
      else if (c >= 97 && c <= 122 && a) out += typeof a === 'function' ? a(ch) : String.fromCodePoint(a + c - 97);
      else if (c >= 48 && c <= 57 && d) out += String.fromCodePoint(d + c - 48);
      else out += ch;
    }
    return out;
  }
  var SC = { B: 0x212C, E: 0x2130, F: 0x2131, H: 0x210B, I: 0x2110, L: 0x2112, M: 0x2133, R: 0x211B, e: 0x212F, g: 0x210A, o: 0x2134 };
  var DS = { C: 0x2102, H: 0x210D, N: 0x2115, P: 0x2119, Q: 0x211A, R: 0x211D, Z: 0x2124 };
  var FR = { C: 0x212D, H: 0x210C, I: 0x2111, R: 0x211C, Z: 0x2128 };
  function ex(base, table) { return function (ch) { return table[ch] ? String.fromCodePoint(table[ch]) : String.fromCodePoint(base + ch.charCodeAt(0) - (ch < 'a' ? 65 : 97)); }; }
  var small = 'ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀsᴛᴜᴠᴡxʏᴢ';
  function comb(s, m) { var o = ''; for (var ch of s) o += ch === ' ' ? ' ' : ch + m; return o; }
  var isAr = function (s) { return /[؀-ۿ]/.test(s); };
  // Arabic: stretch letters that connect to the next one with tatweel
  var NOJOIN = 'اأإآدذرزوؤةىء';
  function stretch(s, n) { var o = '', a = Array.from(s); for (var i = 0; i < a.length; i++) { o += a[i]; var nx = a[i + 1]; if (/[ؠ-ي]/.test(a[i]) && nx && /[ؠ-ي]/.test(nx) && NOJOIN.indexOf(a[i]) < 0) o += 'ـ'.repeat(n); } return o; }
  function harakat(s, h) { var o = '', a = Array.from(s); for (var i = 0; i < a.length; i++) { o += a[i]; if (/[ؠ-ي]/.test(a[i])) o += h[i % h.length]; } return o; }
  function between(s, sep) { var o = '', a = Array.from(s); for (var i = 0; i < a.length; i++) { o += a[i]; var nx = a[i + 1]; if (/[ؠ-ي]/.test(a[i]) && nx && /[ؠ-ي]/.test(nx) && NOJOIN.indexOf(a[i]) < 0) o += sep; } return o; }
  var FL = { a: 'ɐ', b: 'q', c: 'ɔ', d: 'p', e: 'ǝ', f: 'ɟ', g: 'ƃ', h: 'ɥ', i: 'ᴉ', j: 'ɾ', k: 'ʞ', l: 'l', m: 'ɯ', n: 'u', o: 'o', p: 'd', q: 'b', r: 'ɹ', s: 's', t: 'ʇ', u: 'n', v: 'ʌ', w: 'ʍ', x: 'x', y: 'ʎ', z: 'z', '?': '¿', '!': '¡', '.': '˙' };
  function flip(s) { return Array.from(s.toLowerCase()).reverse().map(function (c) { return FL[c] || c; }).join(''); }
  var SU = 'ᵃᵇᶜᵈᵉᶠᵍʰⁱʲᵏˡᵐⁿᵒᵖqʳˢᵗᵘᵛʷˣʸᶻ';
  function sup(s) { return Array.from(s.toLowerCase()).map(function (c) { var k = c.charCodeAt(0) - 97; return k >= 0 && k < 26 ? SU[k] : c; }).join(''); }
  var styles = [
    ['wa', function (s) { return '*' + s + '*'; }, 'WhatsApp *'],
    ['wa', function (s) { return '_' + s + '_'; }, 'WhatsApp _'],
    ['wa', function (s) { return '~' + s + '~'; }, 'WhatsApp ~'],
    ['wa', function (s) { return '```' + s + '```'; }, 'WhatsApp ```'],
    ['ar', function (s) { return stretch(s, 1); }],
    ['ar', function (s) { return stretch(s, 3); }],
    ['ar', function (s) { return harakat(s, ['َ', 'ِ', 'ُ', 'ّ']); }],
    ['ar', function (s) { return harakat(stretch(s, 1), ['ً', 'ٌ', 'ٍ']); }],
    ['ar', function (s) { return '﴿ ' + s + ' ﴾'; }],
    ['ar', function (s) { return '❀ ' + stretch(s, 1) + ' ❀'; }],
    ['ar', function (s) { return '꧁ ' + s + ' ꧂'; }],
    ['ar', function (s) { return '♡ ' + harakat(s, ['ٰ']) + ' ♡'; }],
    ['la', function (s) { return map(s, 0x1D400, 0x1D41A, 0x1D7CE); }],
    ['la', function (s) { return map(s, 0x1D434, function (c) { return c === 'h' ? 'ℎ' : String.fromCodePoint(0x1D44E + c.charCodeAt(0) - 97); }); }],
    ['la', function (s) { return map(s, 0x1D468, 0x1D482); }],
    ['la', function (s) { return map(s, ex(0x1D49C, SC), ex(0x1D4B6, SC)); }],
    ['la', function (s) { return map(s, 0x1D4D0, 0x1D4EA); }],
    ['la', function (s) { return map(s, ex(0x1D504, FR), 0x1D51E); }],
    ['la', function (s) { return map(s, ex(0x1D538, DS), 0x1D552, 0x1D7D8); }],
    ['la', function (s) { return map(s, 0x1D5D4, 0x1D5EE, 0x1D7EC); }],
    ['la', function (s) { return map(s, 0x1D670, 0x1D68A, 0x1D7F6); }],
    ['la', function (s) { return map(s, 0x24B6, 0x24D0); }],
    ['la', function (s) { return map(s, 0x1F150, 0x1F150 + 0); }],
    ['la', function (s) { return map(s, 0xFF21, 0xFF41, 0xFF10); }],
    ['la', function (s) { return map(s, function (c) { return small[c.charCodeAt(0) - 65]; }, function (c) { return small[c.charCodeAt(0) - 97]; }); }],
    ['la', function (s) { return comb(s, '̶'); }],
    ['la', function (s) { return comb(s, '̲'); }],
    ['ar', function (s) { return stretch(s, 2); }],
    ['ar', function (s) { return between(s, 'ـ۪ـ'); }],
    ['ar', function (s) { return between(s, 'ـ꯭ـ'); }],
    ['ar', function (s) { return between(s, 'ـ͜ـ'); }],
    ['ar', function (s) { return between(s, 'ـٰـ'); }],
    ['ar', function (s) { return between(s, 'ـ༄ـ'); }],
    ['ar', function (s) { return between(s, 'ـ♡ـ'); }],
    ['ar', function (s) { return harakat(s, ['ٌ']); }],
    ['ar', function (s) { return harakat(s, ['ْ', 'َ']); }],
    ['ar', function (s) { return harakat(stretch(s, 2), ['ّ', 'ٰ']); }],
    ['ar', function (s) { return '۞ ' + s + ' ۞'; }],
    ['ar', function (s) { return '༺ ' + stretch(s, 1) + ' ༻'; }],
    ['ar', function (s) { return '꧁༒ ' + s + ' ༒꧂'; }],
    ['ar', function (s) { return '❥ ' + harakat(s, ['ّ']) + ' ❥'; }],
    ['ar', function (s) { return '✿ ' + between(s, 'ـ۪ـ') + ' ✿'; }],
    ['ar', function (s) { return '『 ' + s + ' 』'; }],
    ['ar', function (s) { return '⚘ ' + stretch(s, 2) + ' ⚘'; }],
    ['ar', function (s) { return '﷽ ' + s; }],
    ['la', function (s) { return map(s, 0x1D608, 0x1D622); }],
    ['la', function (s) { return map(s, 0x1D63C, 0x1D656); }],
    ['la', function (s) { return map(s, 0x1D5A0, 0x1D5BA, 0x1D7E2); }],
    ['la', function (s) { return map(s, ex(0x1D56C, {}), 0x1D586); }],
    ['la', function (s) { return map(s, 0x1F130, 0x1F130); }],
    ['la', function (s) { return map(s, 0x1F170, 0x1F170); }],
    ['la', function (s) { return Array.from(map(s, 0x1F1E6, 0x1F1E6)).join('\u200B'); }],
    ['la', function (s) { return map(s, 0x249C, 0x249C); }],
    ['la', function (s) { return flip(s); }],
    ['la', function (s) { return Array.from(s).join(' '); }],
    ['la', function (s) { return sup(s); }],
    ['la', function (s) { return comb(s, '̸'); }],
    ['la', function (s) { return comb(s, '̴'); }],
    ['la', function (s) { return comb(s, '̳'); }],
    ['la', function (s) { return comb(s, '͛'); }],
    ['la', function (s) { return comb(s, '҉'); }],
    ['la', function (s) { return Array.from(s).join('♥'); }],
    ['la', function (s) { return Array.from(s).join('⋆'); }],
    ['all', function (s) { return '꧁ ' + s + ' ꧂'; }],
    ['all', function (s) { return '♡ ' + s + ' ♡'; }],
    ['all', function (s) { return '✿ ' + s + ' ✿'; }],
    ['all', function (s) { return '»»—— ' + s + ' ——««'; }],
    ['all', function (s) { return '▄︻デ ' + s + ' ══━一'; }],
    ['all', function (s) { return '(っ◔◡◔)っ ♥ ' + s + ' ♥'; }],
    ['all', function (s) { return '˜”*°•.˜”*°• ' + s + ' •°*”˜.•°*”˜'; }],
    ['all', function (s) { return '·.¸¸.·♩♪♫ ' + s + ' ♫♪♩·.¸¸.·'; }],
    ['all', function (s) { return '🌸 ' + s + ' 🌸'; }],
    ['all', function (s) { return '👑 ' + s + ' 👑'; }],
    ['all', function (s) { return '🔥 ' + s + ' 🔥'; }],
    ['all', function (s) { return '✨ ' + s + ' ✨'; }],
    ['all', function (s) { return '«« ' + s + ' »»'; }],
    ['all', function (s) { return '┊ ' + s + ' ┊'; }],
    ['all', function (s) { return '⊱ ' + s + ' ⊰'; }],
    ['all', function (s) { return '♛ ' + s + ' ♛'; }],
    ['all', function (s) { return '★彡 ' + s + ' 彡★'; }],
    ['all', function (s) { return '•°¯`•• ' + s + ' ••´¯°•'; }],
    ['all', function (s) { return '【 ' + s + ' 】'; }],
    ['all', function (s) { return '✦ ' + s + ' ✦'; }]
  ];
  var css = '#ftx{max-width:640px;margin:0 auto}#ftx .fb{background:var(--card);border:1px solid var(--ln);border-radius:22px;padding:18px}#ftx h3{margin:0 0 4px;font-size:20px}#ftx .s{margin:0 0 12px;color:var(--mut);font-size:14px}'
    + '#ftx textarea{width:100%;min-height:64px;border:1px solid var(--ln);border-radius:14px;padding:10px 12px;font-family:inherit;font-size:17px;background:var(--bg);color:var(--ink);resize:vertical}'
    + '#ftx .pv{display:none;margin-top:12px;padding:14px;border-radius:16px;border:2px solid var(--ac);background:var(--card);text-align:center}#ftx .pv.on{display:block}#ftx .pv div{font-size:26px;line-height:1.5;overflow-wrap:anywhere;color:var(--ink);margin-bottom:10px}#ftx .pv button{min-height:46px;padding:0 26px;border-radius:12px;border:0;background:#128C3E;color:#fff;font-family:inherit;font-weight:800;font-size:16px;cursor:pointer}#ftx .it.sel{border-color:var(--ac);box-shadow:0 0 0 2px rgba(37,99,235,.25)}#ftx .it span{cursor:pointer}#ftx .ls{display:flex;flex-direction:column;gap:10px;margin-top:12px}#ftx .gr{border:1px solid var(--ln);border-radius:16px;overflow:hidden;background:var(--card)}#ftx .gh{display:flex;align-items:center;justify-content:space-between;width:100%;min-height:52px;padding:0 14px;border:0;background:var(--card);color:var(--ink);font-family:inherit;font-weight:800;font-size:16px;cursor:pointer}#ftx .gh i{font-style:normal;transition:transform .2s;color:var(--ac)}#ftx .gr.open .gh i{transform:rotate(180deg)}#ftx .gb{display:none;flex-direction:column;gap:8px;padding:0 10px 10px;max-height:340px;overflow-y:auto;overscroll-behavior:contain}#ftx .gr.open .gb{display:flex}#ftx .it{display:flex;align-items:center;gap:8px;border:1px solid var(--ln);border-radius:14px;padding:10px 12px;background:var(--bg)}'
    + '#ftx .it span{flex:1;min-width:0;font-size:18px;overflow-wrap:anywhere;color:var(--ink)}#ftx .it small{display:block;font-size:11px;color:var(--mut)}#ftx .it button{flex:0 0 auto;min-height:38px;padding:0 14px;border-radius:10px;border:1px solid var(--ac);background:var(--card);color:var(--ac);font-family:inherit;font-weight:700;cursor:pointer}'
    + '#ftx .it button.ok{background:#128C3E;border-color:#128C3E;color:#fff}#ftx .ap{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:14px;padding:12px;border-radius:16px;background:linear-gradient(90deg,rgba(18,140,62,.12),rgba(37,99,235,.12));font-weight:700;font-size:14px;color:var(--ink);text-decoration:none}#ftx .ap span{background:#128C3E;color:#fff;padding:8px 12px;border-radius:10px;white-space:nowrap}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var APP = 'https://play.google.com/store/apps/details?id=com.whatsappstickers.stickermakerforwhatsapp&referrer=utm_source%3Dsite%26utm_medium%3Dtools_fancy';
  host.innerHTML = '<div class="fb"><h3>' + t.h + '</h3><p class="s">' + t.s + '</p><textarea dir="auto" maxlength="200" placeholder="' + t.ph + '"></textarea><div class="pv"><div dir="auto"></div><button>📋 ' + t.copy + '</button></div><div class="ls"></div>'
    + '<a class="ap" href="' + APP + '" target="_blank" rel="noopener">' + t.app + ' <span>📲 ' + (rtl ? '←' : '→') + '</span></a></div>';
  var ta = host.querySelector('textarea'), ls = host.querySelector('.ls'), pv = host.querySelector('.pv'), sel = -1;
  ta.value = t.def;
  function track(e, p) { try { (window.dataLayer = window.dataLayer || []).push({ event: e, tool: p || '' }); } catch (x) {} }
  var GROUPS = [['wa', '💬 ' + t.wa], ['ar', '✍️ ' + (t.g_ar || 'Arabic')], ['la', '🅰️ ' + (t.g_la || 'Fonts')], ['all', '✨ ' + (t.g_fr || 'Frames')]];
  var openG = host.dataset.open || null; // data-open="la": start on the font styles
  function render() {
    var s = ta.value.trim() || t.def, ar = isAr(s), seen = {}, html = '';
    if (openG === null || (openG === 'ar' && !ar) || (openG === 'la' && ar)) openG = 'wa';
    GROUPS.forEach(function (g) {
      if (g[0] === 'ar' && !ar) return; if (g[0] === 'la' && ar) return;
      var items = '';
      styles.forEach(function (st, i) {
        if (st[0] !== g[0]) return;
        var v; try { v = st[1](s); } catch (e) { return; } if (!v || seen[v]) return; seen[v] = 1;
        items += '<div class="it' + (i === sel ? ' sel' : '') + '" data-s="' + i + '"><span dir="auto">' + v.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</span><button data-i="' + i + '">' + t.copy + '</button></div>';
      });
      if (!items) return;
      html += '<div class="gr' + (openG === g[0] ? ' open' : '') + '" data-g="' + g[0] + '"><button class="gh" aria-expanded="' + (openG === g[0]) + '">' + g[1] + ' <i>▼</i></button><div class="gb">' + items + '</div></div>';
    });
    ls.innerHTML = html;
    if (sel >= 0) { var v; try { v = styles[sel][1](s); } catch (e) {} pv.firstChild.textContent = v || s; pv.classList.add('on'); }
  }
  ls.addEventListener('click', function (e) {
    var h = e.target.closest('.gh'); if (h) { var gr = h.parentNode, k = gr.dataset.g; openG = gr.classList.contains('open') ? '' : k; ls.querySelectorAll('.gr').forEach(function (x) { var on = x.dataset.g === openG; x.classList.toggle('open', on); x.querySelector('.gh').setAttribute('aria-expanded', on); }); track('fancy_group', k); return; }
    var it = e.target.closest('.it'); if (it && !e.target.closest('button')) { sel = +it.dataset.s; ls.querySelectorAll('.it').forEach(function (x) { x.classList.toggle('sel', x === it); }); pv.firstChild.textContent = it.querySelector('span').textContent; pv.classList.add('on'); try { pv.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (x) {} track('fancy_pick', it.dataset.s); return; }
    var b = e.target.closest('button[data-i]'); if (!b) return;
    var v = b.parentNode.querySelector('span').textContent;
    var ok = function () { b.textContent = t.copied; b.classList.add('ok'); setTimeout(function () { b.textContent = t.copy; b.classList.remove('ok'); }, 1500); track('fancy_copy', b.dataset.i); };
    try { navigator.clipboard.writeText(v).then(ok, function () { prompt('', v); }); } catch (x) { prompt('', v); }
  });
  pv.querySelector('button').onclick = function () {
    var b = this, v = pv.firstChild.textContent;
    var ok = function () { b.textContent = '✅ ' + t.copied; setTimeout(function () { b.textContent = '📋 ' + t.copy; }, 1500); track('fancy_copy_pv', String(sel)); };
    try { navigator.clipboard.writeText(v).then(ok, function () { prompt('', v); }); } catch (x) { prompt('', v); }
  };
  ta.addEventListener('input', render); render();
})();
