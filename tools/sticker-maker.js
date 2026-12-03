/* GIF Sticker – online sticker maker (photo → WhatsApp sticker 512×512 WebP). No upload: runs in the browser. */
(function () {
  var host = document.getElementById('smk'); if (!host) return;
  var HL = (document.documentElement.lang || 'en').toLowerCase(), L = HL === 'zh-tw' ? 'zt' : HL === 'fil' ? 'fil' : HL.slice(0, 2);
  var T = {
    en: { h: 'Make a WhatsApp sticker online', sub: 'Free, no sign-up. Your photo never leaves your device.', pick: 'Choose a photo', drop: 'or drop it here', bg: 'Remove background (AI)', bgw: 'Removing background… first time takes ~20 s', bgf: 'Couldn\'t remove the background on this device', txt: 'Text on sticker', txtp: 'Type a word…', col: 'Color', pos: 'Position', top: 'Top', bot: 'Bottom', out: 'White outline', dl: 'Download sticker (WebP)', dlp: 'Download PNG', ok: 'Saved! Now open WhatsApp → Stickers → Create, or add it with our app.', app: 'Make full animated packs in the app →', zoom: 'Size', reset: 'New photo' },
    ar: { h: 'صمّم ملصق واتساب أونلاين', sub: 'مجاني وبدون تسجيل. صورتك ما تطلع من جهازك.', pick: 'اختر صورة', drop: 'أو اسحبها هنا', bg: 'إزالة الخلفية بالذكاء الاصطناعي', bgw: 'جاري إزالة الخلفية… أول مرة تاخذ ٢٠ ثانية تقريباً', bgf: 'تعذّرت إزالة الخلفية على هذا الجهاز', txt: 'نص على الملصق', txtp: 'اكتب كلمة…', col: 'اللون', pos: 'المكان', top: 'فوق', bot: 'تحت', out: 'حدود بيضاء', dl: 'تحميل الملصق (WebP)', dlp: 'تحميل PNG', ok: 'تم الحفظ! افتح واتساب ← الملصقات ← إنشاء، أو أضفه بتطبيقنا.', app: 'اصنع حزم متحركة كاملة في التطبيق ←', zoom: 'الحجم', reset: 'صورة جديدة' },
    tr: { h: 'Online WhatsApp sticker yap', sub: 'Ücretsiz, kayıt yok. Fotoğrafın cihazından çıkmaz.', pick: 'Fotoğraf seç', drop: 'veya buraya bırak', bg: 'Arka planı kaldır (Yapay zekâ)', bgw: 'Arka plan kaldırılıyor… ilk sefer ~20 sn', bgf: 'Bu cihazda arka plan kaldırılamadı', txt: 'Sticker yazısı', txtp: 'Bir kelime yaz…', col: 'Renk', pos: 'Konum', top: 'Üst', bot: 'Alt', out: 'Beyaz kenarlık', dl: 'Sticker\'ı indir (WebP)', dlp: 'PNG indir', ok: 'Kaydedildi! WhatsApp → Çıkartmalar → Oluştur ile ekle ya da uygulamamızı kullan.', app: 'Uygulamada hareketli paketler yap →', zoom: 'Boyut', reset: 'Yeni fotoğraf' },
    es: { h: 'Crea un sticker de WhatsApp online', sub: 'Gratis y sin registro. Tu foto no sale de tu dispositivo.', pick: 'Elige una foto', drop: 'o suéltala aquí', bg: 'Quitar fondo (IA)', bgw: 'Quitando el fondo… la primera vez tarda ~20 s', bgf: 'No se pudo quitar el fondo en este dispositivo', txt: 'Texto del sticker', txtp: 'Escribe algo…', col: 'Color', pos: 'Posición', top: 'Arriba', bot: 'Abajo', out: 'Borde blanco', dl: 'Descargar sticker (WebP)', dlp: 'Descargar PNG', ok: '¡Guardado! Abre WhatsApp → Stickers → Crear, o añádelo con nuestra app.', app: 'Crea paquetes animados en la app →', zoom: 'Tamaño', reset: 'Nueva foto' },
    pt: { h: 'Crie uma figurinha de WhatsApp online', sub: 'Grátis, sem cadastro. Sua foto não sai do aparelho.', pick: 'Escolha uma foto', drop: 'ou solte aqui', bg: 'Remover fundo (IA)', bgw: 'Removendo o fundo… na primeira vez leva ~20 s', bgf: 'Não foi possível remover o fundo neste aparelho', txt: 'Texto da figurinha', txtp: 'Digite algo…', col: 'Cor', pos: 'Posição', top: 'Em cima', bot: 'Embaixo', out: 'Contorno branco', dl: 'Baixar figurinha (WebP)', dlp: 'Baixar PNG', ok: 'Salvo! Abra o WhatsApp → Figurinhas → Criar, ou adicione com nosso app.', app: 'Crie pacotes animados no app →', zoom: 'Tamanho', reset: 'Nova foto' },
    id: { h: 'Buat stiker WhatsApp online', sub: 'Gratis, tanpa daftar. Fotomu tidak keluar dari perangkat.', pick: 'Pilih foto', drop: 'atau taruh di sini', bg: 'Hapus latar (AI)', bgw: 'Menghapus latar… pertama kali ~20 detik', bgf: 'Latar tidak bisa dihapus di perangkat ini', txt: 'Teks stiker', txtp: 'Ketik sesuatu…', col: 'Warna', pos: 'Posisi', top: 'Atas', bot: 'Bawah', out: 'Garis putih', dl: 'Unduh stiker (WebP)', dlp: 'Unduh PNG', ok: 'Tersimpan! Buka WhatsApp → Stiker → Buat, atau tambahkan lewat aplikasi kami.', app: 'Buat paket animasi di aplikasi →', zoom: 'Ukuran', reset: 'Foto baru' },
    nl: { h: 'Maak online een WhatsApp-sticker', sub: 'Gratis, zonder account. Je foto blijft op je apparaat.', pick: 'Kies een foto', drop: 'of sleep hem hierheen', bg: 'Achtergrond verwijderen (AI)', bgw: 'Achtergrond wordt verwijderd… eerste keer ±20 s', bgf: 'Achtergrond verwijderen lukt niet op dit apparaat', txt: 'Tekst op sticker', txtp: 'Typ iets…', col: 'Kleur', pos: 'Plaats', top: 'Boven', bot: 'Onder', out: 'Witte rand', dl: 'Sticker downloaden (WebP)', dlp: 'PNG downloaden', ok: 'Opgeslagen! Open WhatsApp → Stickers → Maken, of voeg hem toe met onze app.', app: 'Maak bewegende packs in de app →', zoom: 'Grootte', reset: 'Nieuwe foto' }
  };
  var G = window.GST && window.GST[L]; var t = (G && G.smk) || T[L] || T.en, rtl = L === 'ar' || L === 'fa' || L === 'ur';
  var APP = 'https://play.google.com/store/apps/details?id=com.whatsappstickers.stickermakerforwhatsapp&referrer=utm_source%3Dsite%26utm_medium%3Donline_maker';
  var css = '#smk *{box-sizing:border-box}#smk [hidden]{display:none!important}#smk{max-width:980px;margin:0 auto;padding:0 16px}#smk .sk{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:18px;background:var(--card);border:1px solid var(--ln);border-radius:22px;padding:18px}@media(max-width:760px){#smk .sk{grid-template-columns:1fr}}#smk h2{margin:0 0 4px}#smk .sub{color:var(--mut);margin:0 0 14px}#smk .cv{position:relative;aspect-ratio:1/1;max-width:100%;border-radius:18px;background:repeating-conic-gradient(#e7eaf2 0 25%,#fff 0 50%) 0 0/24px 24px;overflow:hidden;display:flex;align-items:center;justify-content:center}#smk canvas{width:100%;height:100%;display:block}#smk .dz{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;border:2px dashed var(--ln);border-radius:18px;cursor:pointer;color:var(--mut);background:rgba(255,255,255,.6)}#smk .dz.on{border-color:var(--ac);background:rgba(37,99,235,.08)}#smk .bt{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:46px;padding:0 18px;border-radius:14px;border:1px solid var(--ln);background:var(--card);color:var(--ink);font-family:inherit;font-weight:600;font-size:15px;text-decoration:none;cursor:pointer;width:100%}#smk .bt.p{background:var(--ac);border-color:var(--ac);color:#fff}#smk .bt.g{background:#128C3E;border-color:#128C3E;color:#fff}#smk .bt:disabled{opacity:.5;cursor:default}#smk .row{display:flex;gap:8px;align-items:center;margin:10px 0}#smk .row>*{min-width:0}#smk label{font-weight:600;font-size:14px}#smk input[type=text]{flex:1;min-height:44px;border-radius:12px;border:1px solid var(--ln);padding:0 12px;font-family:inherit;font-size:16px;background:var(--bg);color:var(--ink)}#smk input[type=color]{width:46px;height:44px;border:0;background:none;padding:0}#smk input[type=range]{flex:1}#smk .ar{display:flex;gap:6px;flex:1}#smk .ar button{flex:1;min-height:44px;border-radius:12px;border:1px solid var(--ln);background:var(--card);color:var(--ink);font-size:16px;cursor:pointer;touch-action:manipulation;user-select:none}#smk .ar button:active{background:var(--ac);color:#fff}#smk .seg{display:flex;border:1px solid var(--ln);border-radius:12px;overflow:hidden}#smk .seg button{flex:1;min-height:40px;border:0;background:var(--card);color:var(--ink);font-family:inherit;font-weight:600;font-size:14px;cursor:pointer;padding:0 12px}#smk .seg button.on{background:var(--ac);color:#fff}#smk .msg{font-size:13px;color:var(--mut);min-height:18px;margin:6px 0}#smk .ok{color:#128C3E;font-weight:600}#smk .app{display:block;text-align:center;margin-top:10px;font-weight:700;color:var(--ac)}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  host.innerHTML = '<div class="sk" dir="' + (rtl ? 'rtl' : 'ltr') + '"><div><div class="cv"><canvas width="512" height="512" aria-label="sticker preview"></canvas><div class="dz" role="button" tabindex="0"><div style="font-size:42px">🖼️</div><b>' + t.pick + '</b><span>' + t.drop + '</span></div></div><input type="file" accept="image/*" hidden></div><div><h2>' + t.h + '</h2><p class="sub">' + t.sub + '</p>'
    + '<button class="bt" data-a="bg" disabled>✂️ ' + t.bg + '</button><div class="msg" data-m></div>'
    + '<div class="row"><label style="min-width:64px">' + t.zoom + '</label><input type="range" dir="ltr" min="50" max="100" value="92" data-a="zoom"></div>'
    + '<label>' + t.txt + '</label><div class="row"><input type="text" maxlength="28" placeholder="' + t.txtp + '" data-a="txt"><input type="color" value="#ffffff" data-a="col" aria-label="' + t.col + '"></div>'
    + '<div class="row"><div class="ar" aria-label="' + t.pos + '"><button data-m="u" aria-label="up">▲</button><button data-m="l" aria-label="left">◀</button><button data-m="d" aria-label="down">▼</button><button data-m="r" aria-label="right">▶</button></div><label style="display:flex;gap:6px;align-items:center;white-space:nowrap"><input type="checkbox" checked data-a="out">' + t.out + '</label></div>'
    + '<button class="bt p" data-a="dl" disabled>⬇️ ' + t.dl + '</button><div class="row"><button class="bt" data-a="png" disabled>' + t.dlp + '</button><button class="bt" data-a="new">' + t.reset + '</button></div><div class="msg" data-k></div>'
    + '<a class="bt g" href="' + APP + '" target="_blank" rel="noopener">📲 ' + t.app + '</a></div></div>';
  var $ = function (s) { return host.querySelector(s); };
  var cv = $('canvas'), cx = cv.getContext('2d'), fi = $('input[type=file]'), dz = $('.dz'), msg = $('[data-m]'), ok = $('[data-k]');
  var img = null, ox = 0, oy = 0;
  function trimBox(c) { // bounding box of non-transparent pixels
    var d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data, w = c.width, h = c.height, x0 = w, y0 = h, x1 = -1, y1 = -1;
    for (var y = 0; y < h; y += 2) for (var x = 0; x < w; x += 2) if (d[(y * w + x) * 4 + 3] > 20) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    return x1 < 0 ? { x: 0, y: 0, w: w, h: h } : { x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1 };
  }
  function toCanvas(src) { var c = document.createElement('canvas'), s = Math.min(1, 1024 / Math.max(src.width, src.height)); c.width = Math.round(src.width * s); c.height = Math.round(src.height * s); c.getContext('2d').drawImage(src, 0, 0, c.width, c.height); return c; }
  function draw() {
    cx.clearRect(0, 0, 512, 512); if (!img) return;
    var b = trimBox(img), txt = $('[data-a=txt]').value.trim(), z = +$('[data-a=zoom]').value / 100, room = txt ? 0.8 : 1;
    var s = Math.min(512 * z * room / b.w, 512 * z * room / b.h), w = b.w * s, h = b.h * s, x = (512 - w) / 2, y = (512 - h) / 2 - (txt ? 34 : 0);
    if ($('[data-a=out]').checked) { // white outline: draw a white silhouette around the shape
      var o = document.createElement('canvas'); o.width = 512; o.height = 512; var oc = o.getContext('2d');
      oc.drawImage(img, b.x, b.y, b.w, b.h, x, y, w, h); oc.globalCompositeOperation = 'source-in'; oc.fillStyle = '#fff'; oc.fillRect(0, 0, 512, 512);
      for (var a = 0; a < 16; a++) { var r = 9, dx = Math.cos(a / 16 * 6.283) * r, dy = Math.sin(a / 16 * 6.283) * r; cx.drawImage(o, dx, dy); }
    }
    cx.drawImage(img, b.x, b.y, b.w, b.h, x, y, w, h);
    if (txt) {
      var fs = 64; cx.font = '900 ' + fs + 'px "Baloo Bhaijaan 2",system-ui,sans-serif'; while (cx.measureText(txt).width > 480 && fs > 26) { fs -= 2; cx.font = '900 ' + fs + 'px "Baloo Bhaijaan 2",system-ui,sans-serif'; }
      cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.direction = /[؀-ۿ]/.test(txt) ? 'rtl' : 'ltr';
      var tx = 256 + ox, ty = Math.max(fs * 0.6, Math.min(512 - fs * 0.6, 512 - fs * 0.75 + oy)); cx.lineJoin = 'round'; cx.lineWidth = fs / 4.5; cx.strokeStyle = '#111'; cx.strokeText(txt, tx, ty); cx.fillStyle = $('[data-a=col]').value; cx.fillText(txt, tx, ty);
    }
  }
  function load(file) {
    if (!file || !/^image\//.test(file.type)) return; var u = URL.createObjectURL(file), im = new Image();
    im.onload = function () { img = toCanvas(im); URL.revokeObjectURL(u); dz.hidden = true; ['bg', 'dl', 'png'].forEach(function (k) { $('[data-a=' + k + ']').disabled = false; }); ok.textContent = ''; draw(); track('smk_photo'); };
    im.src = u;
  }
  dz.onclick = function () { fi.click(); }; dz.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') fi.click(); };
  fi.onchange = function () { load(fi.files[0]); fi.value = ''; };
  ['dragover', 'dragenter'].forEach(function (ev) { host.addEventListener(ev, function (e) { e.preventDefault(); dz.classList.add('on'); }); });
  ['dragleave', 'drop'].forEach(function (ev) { host.addEventListener(ev, function (e) { e.preventDefault(); dz.classList.remove('on'); if (ev === 'drop' && e.dataTransfer.files[0]) load(e.dataTransfer.files[0]); }); });
  host.addEventListener('input', draw); host.addEventListener('change', draw);
  var rep = null;
  function nudge(k) { var st = 8; if (k === 'u') oy -= st; if (k === 'd') oy += st; if (k === 'l') ox -= st; if (k === 'r') ox += st; ox = Math.max(-220, Math.min(220, ox)); oy = Math.max(-460, Math.min(40, oy)); draw(); }
  function stopRep() { if (rep) { clearTimeout(rep.t); clearInterval(rep.i); rep = null; } }
  host.querySelectorAll('[data-m]').forEach(function (b) {
    b.addEventListener('pointerdown', function (e) { e.preventDefault(); stopRep(); var k = b.dataset.m; nudge(k); rep = { t: setTimeout(function () { rep.i = setInterval(function () { nudge(k); }, 60); }, 350) }; });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) { b.addEventListener(ev, stopRep); });
    b.addEventListener('click', function (e) { e.preventDefault(); });
  });
  $('[data-a=new]').onclick = function () { img = null; dz.hidden = false; draw(); fi.click(); };
  $('[data-a=bg]').onclick = function () {
    var btn = this; btn.disabled = true; msg.textContent = t.bgw; track('smk_bg');
    var src = img, sc = Math.min(1, 640 / Math.max(img.width, img.height)), c2 = document.createElement('canvas');
    c2.width = Math.round(img.width * sc); c2.height = Math.round(img.height * sc); c2.getContext('2d').drawImage(img, 0, 0, c2.width, c2.height);
    var done = false, to = setTimeout(function () { if (!done) { msg.textContent = t.bgf; btn.disabled = false; } }, 180000);
    import('https://cdn.jsdelivr.net/npm/@imgly/background-removal@1.5.5/+esm').then(function (m) {
      return new Promise(function (res) { c2.toBlob(res, 'image/png'); }).then(function (blob) {
        return m.removeBackground(blob, { model: 'isnet_quint8', output: { format: 'image/png' },
          progress: function (key, cur, tot) { if (tot) msg.textContent = t.bgw + ' ' + Math.min(99, Math.round(cur / tot * 100)) + '%'; } });
      });
    }).then(function (out) {
      done = true; clearTimeout(to);
      var u = URL.createObjectURL(out), im = new Image(); im.onload = function () { img = toCanvas(im); URL.revokeObjectURL(u); msg.textContent = ''; draw(); track('smk_bg_ok'); }; im.src = u;
    }).catch(function (e) { done = true; clearTimeout(to); msg.textContent = t.bgf; btn.disabled = false; track('smk_bg_fail'); try { console.error(e); } catch (x) {} });
  };
  function save(type, q, name) {
    function go(blob) { var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500); ok.innerHTML = '<span class="ok">✅ ' + t.ok + '</span>'; }
    cv.toBlob(function (b) { if (type === 'image/webp' && b && b.size > 100 * 1024 && q > 0.4) return save(type, q - 0.15, name); go(b); }, type, q);
  }
  $('[data-a=dl]').onclick = function () { draw(); save('image/webp', 0.9, 'sticker-gifsticker.webp'); track('smk_download', 'webp'); };
  $('[data-a=png]').onclick = function () { draw(); save('image/png', 1, 'sticker-gifsticker.png'); track('smk_download', 'png'); };
  function track(e, f) { try { (window.dataLayer = window.dataLayer || []).push({ event: e, format: f || '' }); } catch (x) {} }
})();
