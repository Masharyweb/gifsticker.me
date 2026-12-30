/* Quick sticker maker: video, GIF or photo -> WhatsApp-size sticker (512x512 WebP). Runs in the browser, nothing is uploaded. */
(function () {
  var root = document.getElementById('qm'); if (!root) return;
  var ar = (document.documentElement.lang || 'en').toLowerCase().indexOf('ar') === 0, rtl = /^(ar|fa|ur)/.test((document.documentElement.lang || '').toLowerCase());
  var T = ar ? {
    pick: 'اختر فيديو أو صورة', safe: 'مجاني، وملفك يبقى في جهازك', try: 'أو جرّب بمثال', drag: 'اسحب الإطار إلى اللحظة التي تعجبك', len: ['قصير', 'وسط', 'طويل'],
    fill: 'مربع', whole: 'كامل', circle: 'دائرة', text: 'كتابة', ph: 'اكتب جملة قصيرة', upd: 'المكان', all: 'المقطع كامل داخل الملصق', pan: 'اسحب الصورة لتضبط مكانها', make: 'اصنع الملصق', making: 'نصنع ملصقك…', ready: 'ملصقك جاهز!', tap: 'اضغط الملصق لتسمعه 🔊',
    dl: 'حمّل الملصق', share: 'شارك', app: 'أضفه إلى واتساب بصوته', app0: 'أضفه إلى واتساب بضغطة', note: 'الملف المحمّل يتحرك بدون صوت. لإضافته بصوته، اختر المقطع نفسه في تطبيقنا المجاني لأندرويد.', note0: 'تطبيقنا المجاني لأندرويد يضيف الملصقات إلى واتساب مباشرة.', ios: 'الملف المحمّل يتحرك بدون صوت. تطبيقنا متوفر لأندرويد فقط.', ios0: 'تطبيقنا متوفر لأندرويد فقط.',
    again: 'اصنع ملصقاً آخر', back: 'رجوع', err: 'لم نستطع فتح هذا الملف. جرّب فيديو MP4 أو صورة أخرى.', fail: 'لم يكتمل الملصق على هذا الجهاز. جرّب مدة أقصر.', own: 'استخدم مقاطعك أو ما لديك إذن باستخدامه.', saved: 'تم حفظ الملصق في التنزيلات ✅', hi: 'شاهد هذا 😂', snd: 'الصوت', prev: 'أبكر قليلاً', next: 'بعدها قليلاً'
  } : {
    pick: 'Choose a video or photo', safe: 'Free, and your file stays on your device', try: 'or try an example', drag: 'Drag the frame to the moment you like', len: ['Short', 'Medium', 'Long'],
    fill: 'Fill', whole: 'Whole', circle: 'Circle', text: 'Text', ph: 'Write a short line', upd: 'Move', all: 'The whole clip is in your sticker', pan: 'Drag the picture to position it', make: 'Make my sticker', making: 'Making your sticker…', ready: 'Your sticker is ready!', tap: 'Tap the sticker to hear it 🔊',
    dl: 'Download sticker', share: 'Share', app: 'Add to WhatsApp with sound', app0: 'Add to WhatsApp in one tap', note: 'The downloaded file moves but has no sound. To add it with sound, pick the same clip in our free Android app.', note0: 'Our free Android app adds stickers straight to WhatsApp.', ios: 'The downloaded file moves but has no sound. Our app is for Android only.', ios0: 'Our app is for Android only.',
    again: 'Make another', back: 'Back', err: 'We could not open this file. Try an MP4 video or another photo.', fail: 'The sticker did not finish on this device. Try a shorter length.', own: 'Use your own clips, or ones you have permission to use.', saved: 'Sticker saved to your downloads ✅', hi: 'Look at this 😂', snd: 'Sound', prev: 'A little earlier', next: 'A little later'
  };
  var SV = function (d) { return '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true" style="vertical-align:middle">' + d + '</svg>'; }, Q = window.QM;
  var GIF = root.dataset.out === 'gif'; // data-out="gif": plain video to GIF converter, keeps the video's shape
  if (Q) T = { pick: Q.pick, safe: Q.safe, try: '', drag: Q.drag, len: ['2″', '4″', '6″'], fill: SV('<rect x="4" y="4" width="16" height="16" rx="3" fill="currentColor"/>'), whole: SV('<rect x="2" y="7" width="20" height="10" rx="2"/>'), circle: SV('<circle cx="12" cy="12" r="9"/>'), text: '', ph: Q.ph, upd: '', all: '', pan: '↔', make: Q.make, making: Q.making, ready: Q.ready, tap: Q.tap + ' 🔊', dl: Q.dl, share: '', app: Q.app, app0: Q.app0, note: Q.n1 + ' ' + Q.n2, note0: '', ios: Q.n1, ios0: '', again: Q.pick, back: '←', err: Q.err, fail: Q.err, own: Q.own, saved: '✅', hi: '😂', snd: '🔊', prev: '−', next: '+' };
  var PLAY = root.dataset.play, IOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var NAME = GIF ? 'gifsticker.gif' : 'sticker-gifsticker.webp';
  var LENS = [2, 4, 6], COLORS = ['#ffffff', '#ffd400', '#111111', '#ff5fa2'];
  var css = '#qm{direction:' + (rtl ? 'rtl' : 'ltr') + ';scroll-margin-top:60px;width:100%;max-width:440px;margin:0 auto;font-family:inherit}#qm *{box-sizing:border-box}#qm [hidden]{display:none!important}'
    + '#qm .cd{background:#fff;border-radius:26px;padding:18px;box-shadow:0 6px 28px rgba(15,23,42,.10);display:flex;flex-direction:column;gap:14px;color:#0F172A}'
    + '#qm button,#qm a.b{font:inherit;font-weight:800;border:0;cursor:pointer;text-decoration:none;text-align:center;-webkit-tap-highlight-color:transparent}'
    + '#qm .b{display:flex;align-items:center;justify-content:center;gap:8px;min-height:56px;border-radius:18px;padding:8px 16px;font-size:18px;background:#2563EB;color:#fff;width:100%}#qm .b:active{transform:scale(.98)}#qm .b.gr{background:#15803D}#qm .b.lt{background:#EAF0FF;color:#1D4ED8}#qm .b.tx{background:none;color:#475569;min-height:44px;font-size:16px}'
    + '#qm .pk{min-height:190px;flex-direction:column;border-radius:22px;background:#2563EB;font-size:22px;gap:12px}#qm .pk i{font-style:normal;width:74px;height:74px;border-radius:50%;background:#fff;color:#2563EB;font-size:46px;line-height:70px;font-weight:500}#qm .mu{margin:0;text-align:center;color:#475569;font-size:15px;line-height:1.5}'
    + '#qm .ex{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}#qm .ex button{padding:0;border-radius:18px;overflow:hidden;background:#EEF2FF;aspect-ratio:1;position:relative}#qm .ex video{width:100%;height:100%;object-fit:cover;display:block;pointer-events:none}'
    + '#qm .qst{position:relative;width:100%;max-width:300px;height:auto;aspect-ratio:1;flex:0 0 auto;margin:0 auto;border-radius:22px;overflow:hidden;background:repeating-conic-gradient(#e7eaf2 0 25%,#fff 0 50%) 0 0/24px 24px}#qm .qst>*{position:absolute;inset:0;width:100%;height:100%;display:block}#qm .qst video,#qm .qst img{object-fit:cover}#qm .qst.w video,#qm .qst.w img{object-fit:contain}#qm .qst.c video,#qm .qst.c img{border-radius:50%}#qm .qst canvas{pointer-events:none}'
    + '#qm .qst .so{inset:auto auto 10px 10px;width:46px;height:46px;border-radius:50%;background:rgba(15,23,42,.72);color:#fff;font-size:20px}'
    + '#qm .tl{display:flex;gap:6px;align-items:center;direction:ltr}#qm .tl>button{flex:0 0 40px;height:60px;border-radius:14px;background:#EAF0FF;color:#1D4ED8;font-size:18px;padding:0}#qm .sp{position:relative;flex:1;min-width:0;height:60px;border-radius:14px;overflow:hidden;background:#CBD5E1;touch-action:none;cursor:grab}#qm .sp canvas{width:100%;height:100%;display:block}#qm .wi{position:absolute;top:0;bottom:0;left:0;border:4px solid #FACC15;border-radius:14px;box-shadow:0 0 0 999px rgba(15,23,42,.5)}#qm .wi:after{content:"";position:absolute;left:50%;top:50%;width:4px;height:22px;margin:-11px 0 0 -2px;border-radius:2px;background:#FACC15}'
    + '#qm .sg{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:6px;background:#F1F5F9;border-radius:16px;padding:5px}#qm .sg button{min-height:44px;border-radius:12px;background:none;color:#475569;font-size:15px;padding:4px}#qm .sg button.on{background:#fff;color:#1D4ED8;box-shadow:0 1px 5px rgba(15,23,42,.14)}'
    + '#qm .tb{display:flex;flex-direction:column;gap:10px}#qm input[type=text]{width:100%;font:inherit;font-size:17px;padding:12px 14px;border-radius:14px;border:2px solid #CBD5E1;background:#fff;color:#0F172A}#qm .cs{display:flex;gap:10px;align-items:center}#qm .cs button{width:40px;height:40px;border-radius:50%;border:3px solid #CBD5E1;padding:0}#qm .cs button.on{border-color:#2563EB;box-shadow:0 0 0 2px #fff inset}#qm .cs .ud{width:auto;height:40px;border:0;border-radius:12px;background:#EAF0FF;color:#1D4ED8;padding:0 14px;font-size:14px;margin-inline-start:auto;white-space:nowrap}'
    + '#qm .pr{height:12px;border-radius:8px;background:#E2E8F0;overflow:hidden}#qm .pr b{display:block;height:100%;width:3%;background:#2563EB;transition:width .2s}'
    + '#qm .ch{background:#EFE7DC;border-radius:22px;padding:16px;display:flex;flex-direction:column;gap:10px}#qm .bu{align-self:flex-start;background:#fff;border-radius:16px;padding:9px 14px;font-size:15px}#qm .rs{align-self:flex-end;width:190px;height:190px;padding:0!important;background:none!important}#qm .rs img{width:100%;height:100%;display:block;object-fit:contain}#qm .r{font-weight:800;margin:0;text-align:center;font-size:24px}#qm .er{margin:0;text-align:center;color:#B91C1C;font-weight:700}@keyframes qmp{50%{transform:scale(1.03)}}#qm .pk i{animation:qmp 1.8s infinite}@media(prefers-reduced-motion:reduce){#qm .pk i{animation:none}}';
  var se = document.createElement('style'); se.textContent = css; document.head.appendChild(se);
  var EX = (root.dataset.ex || '').split(',').filter(Boolean);
  root.innerHTML = '<input type="file" accept="video/*,image/*" hidden>'
    + '<div class="cd" data-s="1"><button class="b pk" data-a="pick"><i aria-hidden="true">+</i>' + T.pick + '</button><p class="mu">🔒 ' + T.safe + '</p><p class="er" data-e hidden></p>' + (EX.length ? (T.try ? '<p class="mu"><b>' + T.try + '</b></p>' : '') + '<div class="ex">' + EX.map(function (u, i) { return '<button data-x="' + i + '" aria-label="▶ ' + (i + 1) + '"><video muted loop playsinline autoplay preload="metadata" src="' + u + '"></video></button>'; }).join('') + '</div>' : '') + '</div>'
    + '<div class="cd" data-s="2" hidden><div class="qst"><video playsinline loop hidden></video><img alt="" hidden><canvas width="512" height="512"></canvas><button class="so" data-a="snd" aria-label="' + T.snd + '" hidden>🔊</button></div><p class="mu" data-pan style="font-size:14px">✋ ' + T.pan + '</p>'
    + '<div data-v><p class="mu" style="margin-bottom:8px"><b data-h>' + T.drag + '</b></p><div class="tl"><button data-n="-.25" aria-label="' + T.prev + '">◀</button><div class="sp" role="slider" tabindex="0" aria-label="' + T.drag + '"><canvas width="640" height="120"></canvas><div class="wi"></div></div><button data-n=".25" aria-label="' + T.next + '">▶</button></div><div class="sg" data-g="len" style="margin-top:10px">' + T.len.map(function (l, i) { return '<button data-i="' + i + '">' + l + '</button>'; }).join('') + '</div></div>'
    + '<div class="sg" data-g="fit"><button data-i="0" aria-label="fill">' + T.fill + '</button><button data-i="1" aria-label="whole">' + T.whole + '</button><button data-i="2" aria-label="circle">' + T.circle + '</button><button data-a="text" aria-label="' + T.ph + '">✏️ ' + T.text + '</button></div>'
    + '<div class="tb" hidden><input type="text" maxlength="30" placeholder="' + T.ph + '" aria-label="' + T.ph + '"><div class="cs">' + COLORS.map(function (c, i) { return '<button data-c="' + i + '" style="background:' + c + '" aria-label="' + c + '"></button>'; }).join('') + '<button class="ud" data-a="ud" aria-label="↕">↕ ' + T.upd + '</button></div></div>'
    + '<p class="er" data-f hidden></p><button class="b" data-a="make">' + T.make + ' ✨</button><button class="b tx" data-a="back">' + T.back + '</button></div>'
    + '<div class="cd" data-s="3" hidden><div role="heading" aria-level="2" class="r" style="font-size:20px">' + T.making + '</div><div class="pr"><b></b></div></div>'
    + '<div class="cd" data-s="4" hidden><div role="heading" aria-level="2" class="r">🎉 ' + T.ready + '</div><div class="ch"><span class="bu">' + T.hi + '</span><button class="rs" data-a="play" aria-label="' + T.tap + '"><img alt=""></button></div><p class="mu" data-t><b>' + T.tap + '</b></p><a class="b gr" data-a="app" target="_blank" rel="noopener"></a><button class="b lt" data-a="dl">⬇️ ' + T.dl + '</button><button class="b lt" data-a="share" hidden>↗️ ' + T.share + '</button><p class="mu" data-o role="status"></p><button class="b tx" data-a="again">🔄 ' + T.again + '</button></div>'
    + '<p class="mu" style="margin-top:12px;font-size:14px">' + T.own + '</p>';
  var $ = function (s) { return root.querySelector(s); }, act = function (a) { return $('[data-a="' + a + '"]'); };
  var file = $('input[type=file]'), stage = $('.qst'), vid = $('.qst video'), im = $('.qst img'), ov = $('.qst canvas'), ox = ov.getContext('2d'), strip = $('.sp'), win = $('.wi'), txt = $('input[type=text]');
  var S = { kind: '', dur: 0, start: 0, len: 1, fit: 0, col: 0, top: false, px: .5, py: .5, frames: null, blob: null, url: '', src: '', tok: 0, busy: false };
  function track(e) { try { (window.dataLayer = window.dataLayer || []).push({ event: e, tool: 'quick_maker' }); } catch (x) {} }
  function step(n) { root.querySelectorAll('[data-s]').forEach(function (d) { d.hidden = +d.dataset.s !== n; }); if (n !== 1 || root.dataset.moved) { root.dataset.moved = '1'; var y = root.getBoundingClientRect().top; if (y < 50 || y > innerHeight * .4) scrollBy({ top: y - 64, behavior: 'smooth' }); } root.querySelectorAll('.ex video').forEach(function (v) { if (n === 1) { var p = v.play(); if (p) p.catch(function () {}); } else v.pause(); }); }
  function fail() { vid.pause(); vid.removeAttribute('src'); vid.load(); var e = $('[data-e]'); e.textContent = T.err; e.hidden = false; step(1); track('qm_error'); }
  function L() { return Math.min(LENS[S.len], S.dur); }
  var wait = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  function once(el, ok, ms) { return new Promise(function (res, rej) { var t = setTimeout(function () { end(rej); }, ms); function a() { end(res); } function b() { end(rej); } function end(f) { clearTimeout(t); el.removeEventListener(ok, a); el.removeEventListener('error', b); f(); } el.addEventListener(ok, a); el.addEventListener('error', b); }); }
  async function seek(v, t) { if (Math.abs(v.currentTime - t) < .001 && v.readyState >= 2) return; var p = once(v, 'seeked', 4000); v.currentTime = t; await p; if (v.requestVideoFrameCallback) await Promise.race([new Promise(function (r) { v.requestVideoFrameCallback(r); }), wait(60)]); }

  async function open(f, isUrl) {
    var tok = ++S.tok; $('[data-e]').hidden = true; $('[data-f]').hidden = true; if (S.src) URL.revokeObjectURL(S.src); S.src = ''; S.frames = null; S.start = 0; S.fit = GIF ? 1 : 0; S.top = false; S.px = S.py = .5; txt.value = ''; $('.tb').hidden = true; vid.pause();
    var type = isUrl ? 'video/mp4' : (f.type || ''), u = isUrl ? f : (S.src = URL.createObjectURL(f));
    try {
      if (/^image\//.test(type)) {
        im.src = u; await im.decode(); if (tok !== S.tok) return; S.kind = 'photo';
        if (/gif|webp/.test(type) && window.ImageDecoder) { try { S.frames = await gif(f, type); if (S.frames.length > 1) S.kind = 'gif'; else S.frames = null; } catch (e) { S.frames = null; } }
      } else {
        S.kind = 'video'; vid.loop = false; vid.preload = 'auto'; vid.src = u; vid.load(); await once(vid, 'loadeddata', 15000); if (tok !== S.tok) return;
        if (!vid.videoWidth) throw 0;
        if (!isFinite(vid.duration)) { var p = once(vid, 'durationchange', 5000); vid.currentTime = 1e7; await p; await wait(200); }
        S.dur = vid.duration; if (!isFinite(S.dur) || S.dur < .2) throw 0; S.len = S.dur < 3 ? 0 : 1;
      }
    } catch (e) { if (tok === S.tok) fail(); return; }
    if (tok !== S.tok) return;
    vid.hidden = S.kind !== 'video'; im.hidden = !vid.hidden; $('[data-v]').hidden = act('snd').hidden = S.kind !== 'video'; step(2); ui(); track('qm_open_' + S.kind);
    if (S.kind === 'video') { play(); thumbs(u, tok); }
  }
  async function gif(f, type) {
    var d = new ImageDecoder({ data: await f.arrayBuffer(), type: type }); await d.tracks.ready; await d.completed; var n = d.tracks.selectedTrack.frameCount, out = [], ms = 0, stepN = Math.max(1, Math.ceil(n / 60));
    for (var i = 0; i < n && ms < 6000; i += stepN) { var r = await d.decode({ frameIndex: i }), t = Math.max(20, (r.image.duration || 100000) / 1000) * stepN; out.push({ b: await createImageBitmap(r.image), t: t }); r.image.close(); ms += t; } d.close(); return out;
  }
  async function thumbs(u, tok) {
    var c = $('.sp canvas'), x = c.getContext('2d'); x.clearRect(0, 0, 640, 120); var v = document.createElement('video'); v.muted = true; v.playsInline = true; v.preload = 'auto'; v.src = u;
    try { await once(v, 'loadeddata', 10000); for (var i = 0; i < 8; i++) { if (tok !== S.tok) break; await seek(v, Math.min(S.dur - .05, S.dur * (i + .5) / 8)); var s = Math.max(80 / v.videoWidth, 120 / v.videoHeight), w = v.videoWidth * s, h = v.videoHeight * s; x.save(); x.beginPath(); x.rect(i * 80, 0, 80, 120); x.clip(); x.drawImage(v, i * 80 + (80 - w) / 2, (120 - h) / 2, w, h); x.restore(); } } catch (e) {} v.removeAttribute('src'); v.load();
  }
  function play() { try { vid.currentTime = S.start; } catch (e) {} vid.muted = false; var p = vid.play(); if (p) p.catch(function () { vid.muted = true; snd(); var q = vid.play(); if (q) q.catch(function () {}); }); snd(); }
  function snd() { act('snd').textContent = vid.muted ? '🔇' : '🔊'; }
  var ti = 0; (function tick() { requestAnimationFrame(tick); if (S.kind !== 'video' || S.busy || vid.paused && !vid.ended || $('[data-s="2"]').hidden && !S.hear) return; if (vid.ended || vid.currentTime >= S.start + L() - .03 || vid.currentTime < S.start - .3) { if (S.hear) { S.hear = false; vid.pause(); return; } var n = Date.now(); if (n - ti > 250) { ti = n; vid.currentTime = S.start; if (vid.ended || vid.paused) { var p = vid.play(); if (p) p.catch(function () {}); } } } })();
  function dims() { return S.kind === 'video' ? [vid.videoWidth, vid.videoHeight] : [im.naturalWidth, im.naturalHeight]; }
  function high() { var D = dims(); return GIF && S.fit === 1 && D[0] ? Math.round(512 * Math.max(.4, Math.min(2.2, D[1] / D[0]))) : 512; }
  function ui() {
    var D = dims(), sq = Math.abs(D[0] / D[1] - 1) < .03, can = S.fit !== 1 && !sq, pos = S.fit === 1 ? '50% 50%' : S.px * 100 + '% ' + S.py * 100 + '%'; vid.style.objectPosition = im.style.objectPosition = pos; $('[data-pan]').hidden = !can; stage.style.touchAction = !can ? 'auto' : D[0] > D[1] ? 'pan-y' : 'pan-x'; stage.style.cursor = can ? 'grab' : '';
    stage.className = 'qst' + (S.fit === 1 ? ' w' : S.fit === 2 ? ' c' : '');
    root.querySelectorAll('[data-g=fit] [data-i]').forEach(function (b) { b.classList.toggle('on', +b.dataset.i === S.fit); b.setAttribute('aria-pressed', +b.dataset.i === S.fit); });
    root.querySelectorAll('[data-g=len] button').forEach(function (b) { var i = +b.dataset.i; b.classList.toggle('on', i === S.len); b.setAttribute('aria-pressed', i === S.len); b.hidden = i > 0 && LENS[i - 1] >= S.dur; });
    root.querySelectorAll('[data-c]').forEach(function (b) { b.classList.toggle('on', +b.dataset.c === S.col); });
    var H = high(); stage.style.aspectRatio = '512/' + H; stage.style.maxWidth = GIF && H > 600 ? '230px' : ''; if (ov.height !== H) ov.height = H;
    act('text').classList.toggle('on', !$('.tb').hidden); ox.clearRect(0, 0, 512, H); label(ox, H);
    if (S.kind === 'video') { S.start = Math.max(0, Math.min(S.dur - L(), S.start)); var W = strip.clientWidth, w = Math.min(W, Math.max(54, W * L() / S.dur)), free = S.dur - L(); win.style.width = w + 'px'; win.style.transform = 'translateX(' + (free > .01 ? (W - w) * S.start / free : 0) + 'px)'; $('[data-h]').textContent = free > .05 ? T.drag : T.all; $('[data-h]').parentNode.hidden = !$('[data-h]').textContent; $('[data-n="-.25"]').hidden = $('[data-n=".25"]').hidden = free <= .05; strip.setAttribute('aria-valuemin', 0); strip.setAttribute('aria-valuemax', Math.max(0, free).toFixed(1)); strip.setAttribute('aria-valuenow', S.start.toFixed(1)); }
  }
  function label(x, H) {
    var t = txt.value.trim(); if (!t) return; var fs = 76, f = function () { x.font = '900 ' + fs + 'px "Baloo Bhaijaan 2",system-ui,Tahoma,sans-serif'; }; f(); while (x.measureText(t).width > 460 && fs > 24) { fs -= 2; f(); }
    x.textAlign = 'center'; x.textBaseline = 'middle'; x.direction = /[\u0590-\u08ff]/.test(t) ? 'rtl' : 'ltr'; x.lineJoin = 'round'; x.lineWidth = fs / 4.5; x.strokeStyle = S.col === 2 ? '#fff' : '#111'; var y = S.top ? fs * .8 : H - fs * .75; x.strokeText(t, 256, y); x.fillStyle = COLORS[S.col]; x.fillText(t, 256, y);
  }
  // strip dragging
  var dg = null;
  strip.addEventListener('pointerdown', function (e) { var r = strip.getBoundingClientRect(), w = win.offsetWidth, m = new DOMMatrix(getComputedStyle(win).transform).m41, x = e.clientX - r.left; dg = (x >= m && x <= m + w) ? x - m : w / 2; try { strip.setPointerCapture(e.pointerId); } catch (z) {} vid.pause(); move(e); e.preventDefault(); });
  var sk = 0; function move(e) { if (dg === null) return; var r = strip.getBoundingClientRect(), W = r.width - win.offsetWidth; S.start = W > 1 ? Math.max(0, Math.min(1, (e.clientX - r.left - dg) / W)) * (S.dur - L()) : 0; ui(); if (Date.now() - sk > 70) { sk = Date.now(); vid.currentTime = S.start; } }
  strip.addEventListener('pointermove', move); ['pointerup', 'pointercancel'].forEach(function (n) { strip.addEventListener(n, function () { if (dg === null) return; dg = null; resume(); }); });
  strip.addEventListener('keydown', function (e) { var d = { ArrowLeft: -.25, ArrowRight: .25 }[e.key]; if (d) { e.preventDefault(); S.start += d; ui(); resume(); } });
  // drag the picture to choose which part shows in the square or circle
  var pn = null;
  stage.addEventListener('pointerdown', function (e) { if (S.fit === 1 || e.target.closest('button')) return; pn = { x: e.clientX, y: e.clientY, px: S.px, py: S.py }; });
  stage.addEventListener('pointermove', function (e) { if (!pn) return; var D = dims(), b = stage.clientWidth, k = Math.max(b / D[0], b / D[1]), ex = D[0] * k - b, ey = D[1] * k - b, c = function (v) { return Math.max(0, Math.min(1, v)); }; if (ex > 2) S.px = c(pn.px - (e.clientX - pn.x) / ex); if (ey > 2) S.py = c(pn.py - (e.clientY - pn.y) / ey); try { stage.setPointerCapture(e.pointerId); } catch (z) {} ui(); });
  ['pointerup', 'pointercancel'].forEach(function (n) { stage.addEventListener(n, function () { pn = null; }); });
  function resume() { vid.currentTime = S.start; var p = vid.play(); if (p) p.catch(function () {}); }
  addEventListener('resize', function () { if (!$('[data-s="2"]').hidden) ui(); });

  // --- encoding
  var enc = null;
  async function webp(cv, q) {
    if (!enc) { var b = await new Promise(function (r) { cv.toBlob(r, 'image/webp', q); }); if (b && b.type === 'image/webp') return new Uint8Array(await b.arrayBuffer()); var m = await import('/tools/webp/webp_enc.js'); enc = await m.default({ noInitialRun: true, locateFile: function (p) { return '/tools/webp/' + p; } }); }
    var d = cv.getContext('2d').getImageData(0, 0, 512, 512), o = enc.encode(d.data, 512, 512, { quality: q * 100, target_size: 0, target_PSNR: 0, method: 2, sns_strength: 50, filter_strength: 60, filter_sharpness: 0, filter_type: 1, partitions: 0, segments: 4, pass: 1, show_compressed: 0, preprocessing: 0, autofilter: 0, partition_limit: 0, alpha_compression: 1, alpha_filtering: 1, alpha_quality: 100, lossless: 0, exact: 0, image_hint: 0, emulate_jpeg_size: 0, thread_level: 0, low_memory: 0, near_lossless: 100, use_delta_palette: 0, use_sharp_yuv: 0 });
    if (!o) throw new Error('webp'); return new Uint8Array(o);
  }
  function cc(s) { return [s.charCodeAt(0), s.charCodeAt(1), s.charCodeAt(2), s.charCodeAt(3)]; }
  function le(n, k) { var a = []; for (var i = 0; i < k; i++) a.push(n >>> (8 * i) & 255); return a; }
  function body(u) { var p = 12, out = [], n = 0, dv = new DataView(u.buffer, u.byteOffset, u.byteLength); while (p + 8 <= u.length) { var id = String.fromCharCode(u[p], u[p + 1], u[p + 2], u[p + 3]), z = dv.getUint32(p + 4, true), e = p + 8 + z + (z & 1); if (id === 'ALPH' || id === 'VP8 ' || id === 'VP8L') { var s = u.slice(p, Math.min(e, u.length)); out.push(s); n += s.length; } p = e; } return { a: out, n: n }; }
  function mux(fr) { // animated WebP container: VP8X + ANIM + one ANMF per frame
    var parts = [], n = 0, add = function (x) { parts.push(x instanceof Uint8Array ? x : new Uint8Array(x)); n += x.length; };
    add(cc('VP8X').concat(le(10, 4), [0x12, 0, 0, 0], le(511, 3), le(511, 3))); add(cc('ANIM').concat(le(6, 4), [0, 0, 0, 0], [0, 0]));
    fr.forEach(function (f) { var b = body(f.d); add(cc('ANMF').concat(le(16 + b.n, 4), le(0, 3), le(0, 3), le(511, 3), le(511, 3), le(Math.round(f.t), 3), [2])); b.a.forEach(add); });
    return new Blob([new Uint8Array(cc('RIFF').concat(le(n + 4, 4), cc('WEBP')))].concat(parts), { type: 'image/webp' });
  }
  async function togif(fr, H, P) {
    var m = await import('/tools/gifenc/gifenc.js'), k = Math.min(1, 400 / Math.max(512, H)), w = Math.round(512 * k), h = Math.round(H * k), c = document.createElement('canvas'); c.width = w; c.height = h;
    var x = c.getContext('2d', { willReadFrequently: true }), g = m.GIFEncoder(); x.imageSmoothingQuality = 'high';
    for (var i = 0; i < fr.length; i++) { x.drawImage(fr[i].b, 0, 0, w, h); var d = x.getImageData(0, 0, w, h).data, p = m.quantize(d, 128), ix = m.applyPalette(d, p); g.writeFrame(ix, w, h, { palette: p, delay: Math.round(fr[i].t) }); P(.5 + .5 * (i + 1) / fr.length); await wait(0); }
    g.finish(); return new Blob([g.bytes()], { type: 'image/gif' });
  }
  function paint(x, src, w, h) {
    var H = x.canvas.height; x.clearRect(0, 0, 512, H); if (GIF) { x.fillStyle = '#fff'; x.fillRect(0, 0, 512, H); } var s = (S.fit === 1 ? Math.min : Math.max)(512 / w, H / h); x.save(); if (S.fit === 2) { x.beginPath(); x.arc(256, 256, 256, 0, 7); x.clip(); } x.imageSmoothingQuality = 'high'; var fx = S.fit === 1 ? .5 : S.px, fy = S.fit === 1 ? .5 : S.py; x.drawImage(src, (512 - w * s) * fx, (H - h * s) * fy, w * s, h * s); x.restore(); label(x, H);
  }
  async function make() {
    if (S.busy) return; S.busy = true; $('[data-f]').hidden = true; var bar = $('.pr b'), P = function (p) { bar.style.width = Math.max(3, p * 100) + '%'; }; P(0); vid.pause(); txt.blur(); step(3); var fr = [], keep = [];
    try {
      var cv = document.createElement('canvas'); cv.width = 512; cv.height = high(); var x = cv.getContext('2d', { willReadFrequently: true });
      if (GIF && S.kind === 'photo') { keep = [{ b: await createImageBitmap(im), t: 1000 }]; paint(x, im, im.naturalWidth, im.naturalHeight); keep[0].b.close(); keep[0].b = await createImageBitmap(cv); S.blob = await togif(keep, cv.height, P); }
      else if (S.kind === 'photo') { paint(x, im, im.naturalWidth, im.naturalHeight); for (var q = .9; ; q -= .15) { var d = await webp(cv, q); if (d.length <= 100 * 1024 || q < .3) break; } S.blob = new Blob([d], { type: 'image/webp' }); }
      else {
        if (S.kind === 'gif') { for (var g = 0; g < S.frames.length; g++) { var fb = S.frames[g].b; paint(x, fb, fb.width, fb.height); keep.push({ b: await createImageBitmap(cv), t: S.frames[g].t }); P(.4 * g / S.frames.length); } }
        else { var len = L(), N = Math.max(2, Math.min(48, Math.round(len * 10))); for (var i = 0; i < N; i++) { await seek(vid, Math.min(S.dur - .04, S.start + len * i / N)); paint(x, vid, vid.videoWidth, vid.videoHeight); keep.push({ b: await createImageBitmap(cv), t: len * 1000 / N }); P(.5 * (i + 1) / N); } }
        if (GIF) S.blob = await togif(keep, cv.height, P);
        // keep under 500 KB (WhatsApp limit for animated stickers): lower quality first, then fewer frames
        var plan = [[.6, 1], [.4, 1], [.25, 1], [.25, 2], [.12, 2], [.08, 3]], probe = keep.filter(function (_, i) { return i % Math.ceil(keep.length / 4) === 0; });
        for (var k = 0; !GIF && k < plan.length; k++) {
          var est = 0; for (var pi = 0; pi < probe.length; pi++) { x.clearRect(0, 0, 512, 512); x.drawImage(probe[pi].b, 0, 0); est += (await webp(cv, plan[k][0])).length; } if (est / probe.length * keep.length / plan[k][1] > 540 * 1024 && k < plan.length - 1) continue;
          fr = []; for (var j = 0; j < keep.length; j += plan[k][1]) { x.clearRect(0, 0, 512, 512); x.drawImage(keep[j].b, 0, 0); var t = 0; for (var h = j; h < Math.min(keep.length, j + plan[k][1]); h++) t += keep[h].t; fr.push({ d: await webp(cv, plan[k][0]), t: t }); P(.5 + .5 * j / keep.length); }
          S.blob = mux(fr); if (S.blob.size <= 500 * 1024) break;
        }
      }
      keep.forEach(function (f) { f.b.close(); }); if (S.url) URL.revokeObjectURL(S.url); S.url = URL.createObjectURL(S.blob); var ri = $('.rs img'); ri.src = S.url; await ri.decode(); P(1); done();
    } catch (e) { keep.forEach(function (f) { try { f.b.close(); } catch (z) {} }); S.busy = false; step(2); var er = $('[data-f]'); er.textContent = T.fail; er.hidden = false; if (S.kind === 'video') resume(); track('qm_fail'); return; }
    S.busy = false;
  }
  function done() {
    var v = S.kind === 'video' && !GIF, a = act('app'); $('[data-t]').hidden = !v; a.hidden = IOS; a.href = PLAY; a.textContent = '💬 ' + (v ? T.app : T.app0); $('[data-o]').textContent = IOS ? (v ? T.ios : T.ios0) : (v ? T.note : T.note0);
    var ok = false; try { ok = !!(navigator.canShare && navigator.canShare({ files: [F()] })); } catch (e) {} act('share').hidden = !ok; step(4); track(GIF ? 'gif_made' : 'qm_made');
  }
  function F() { return new File([S.blob], NAME, { type: S.blob.type }); }
  root.addEventListener('click', function (e) {
    var b = e.target.closest('button,a.b'); if (!b || !root.contains(b)) return; var a = b.dataset.a;
    if (a === 'pick') file.click(); else if (b.dataset.x) open(EX[+b.dataset.x], true); else if (a === 'snd') { vid.muted = !vid.muted; snd(); }
    else if (b.dataset.n) { S.start += +b.dataset.n; ui(); resume(); } else if (b.dataset.c) { S.col = +b.dataset.c; ui(); } else if (a === 'ud') { S.top = !S.top; ui(); }
    else if (a === 'text') { var t = $('.tb'); t.hidden = !t.hidden; if (t.hidden) txt.value = ''; ui(); if (!t.hidden) txt.focus(); }
    else if (b.dataset.i) { if (b.parentNode.dataset.g === 'len') { S.len = +b.dataset.i; ui(); resume(); } else { S.fit = +b.dataset.i; ui(); } }
    else if (a === 'make') make(); else if (a === 'back' || a === 'again') { S.tok++; vid.pause(); S.hear = false; step(1); }
    else if (a === 'play' && S.kind === 'video' && !GIF) { S.hear = true; vid.muted = false; var im2 = $('.rs img'); im2.src = ''; im2.src = S.url; resume(); track('qm_listen'); }
    else if (a === 'app') track('qm_app'); else if (a === 'dl') { var l = document.createElement('a'); l.href = S.url; l.download = NAME; document.body.appendChild(l); l.click(); l.remove(); b.textContent = T.saved; setTimeout(function () { b.textContent = '⬇️ ' + T.dl; }, 3500); track('qm_download'); }
    else if (a === 'share') { navigator.share({ files: [F()] }).then(function () { track('qm_share'); }).catch(function () {}); }
  });
  txt.addEventListener('input', ui); file.addEventListener('change', function () { var f = file.files[0]; file.value = ''; if (f) open(f, false); });
  root.addEventListener('dragover', function (e) { e.preventDefault(); }); root.addEventListener('drop', function (e) { e.preventDefault(); var f = e.dataTransfer.files[0]; if (f) open(f, false); });
})();
