/* GIF4Sticker interactive app demos v1 — inserted into existing pages only, per page topic and language */
(function () {
  var P = location.pathname.toLowerCase();
  var seg = (P.split('/')[1] || '');
  var T = {
    en: {dl:'Download the app free',tap:'Tap a sticker to send',done:'Done',
      ct:'Make your animated sticker in seconds',cs:'Try it now: tap any sticker under the phone and watch it arrive.',c1:'Pick a GIF or a video from your phone',c2:'Trim the clip and add your words',c3:'Add it and send it to your friends',
      nm:'Emma',on:'online',ty:'typing...',hi:'Look at this sticker',me:'Haha, love it!',rp:['Haha, so good!','Where did you get it?','I made it myself','Send me another one'],
      bt:'Remove the background in one tap',bs:'Drag the bar and see the difference: the squares mean the background is now transparent.',b1:'Pick a photo or a GIF',b2:'Tap "Auto" and the background is gone',b3:'Fix details with the eraser and turn it into a sticker',bh:'Remove background',bb:'Before',ba:'After',au:'Auto',
      th:'Trim video',tc:'Turn any video into a GIF: pick the best two seconds and make it a sticker.',ti:'Drag the edges to choose the clip',sec:'s',
      xh:'Add text',xc:'Write your words on the sticker and pick the font and colour.',xw:['Haha','Good morning','So cute!'],
      fh:'Fancy text',fc:'Type your name, pick a style and copy it in one tap.',fn:['Emma','Oliver','Grace'],
      lh:'Number to link',lc:'Message any number without saving it to your contacts.',lp:'Phone number',lm:'Message (optional)',lv:'Hello',lo:'Open',
      sh:'Status saver',sc:'Save the status photos and videos you like.',ss:'Saved to your gallery'},
    ar: {dl:'حمّل التطبيق مجاناً',tap:'اضغط ستكر وأرسله',done:'تم',
      ct:'سوّ ستكرك المتحرك بثواني',cs:'جرّب الحين: اضغط أي ستكر تحت الجوال وشوف كيف يوصل.',c1:'اختر GIF أو فيديو من جوالك',c2:'قصّ اللقطة وأضف كلامك',c3:'أضفه وأرسله لربعك',
      nm:'سارة',on:'متصلة الآن',ty:'تكتب...',hi:'شوف هالستكر',me:'ههههه حلو!',rp:['هههه حلو!','من وين جبته؟','سويته بنفسي','أبي واحد بعد'],
      bt:'شيل الخلفية بضغطة وحدة',bs:'اسحب الشريط وشوف الفرق: المربعات تعني إن الخلفية صارت شفافة.',b1:'اختر صورة أو GIF',b2:'اضغط «تلقائي» وتنشال الخلفية',b3:'عدّل بالممحاة وحوّلها ستكر',bh:'قص الخلفية',bb:'قبل',ba:'بعد',au:'تلقائي',
      th:'قص الفيديو',tc:'حوّل أي فيديو إلى GIF: اختر أحلى ثانيتين وخلها ستكر.',ti:'اسحب الأطراف لاختيار اللقطة',sec:'ث',
      xh:'إضافة نص',xc:'اكتب كلمتك على الستكر واختر الخط واللون.',xw:['ههههه','صباح الخير','يا حلو!'],
      fh:'زخرفة النص',fc:'اكتب اسمك واختر الزخرفة، وانسخها بضغطة.',fn:['Sara','Noor','Ali'],
      lh:'رقم إلى رابط',lc:'راسل أي رقم بدون ما تحفظه في جهات الاتصال.',lp:'رقم الجوال',lm:'رسالة (اختياري)',lv:'مرحبا',lo:'افتح',
      sh:'حفظ الحالات',sc:'احفظ صور وفيديوهات الحالات اللي تعجبك.',ss:'انحفظت في المعرض'},
    nl: {dl:'Download de app gratis',tap:'Tik op een sticker om te sturen',done:'Klaar',
      ct:'Maak je bewegende sticker in een paar seconden',cs:'Probeer het meteen: tik op een sticker onder de telefoon en kijk hoe hij binnenkomt.',c1:'Kies een GIF of video op je telefoon',c2:'Knip het fragment en zet er tekst bij',c3:'Voeg hem toe en stuur hem naar je vrienden',
      nm:'Emma',on:'online',ty:'typt...',hi:'Kijk deze sticker',me:'Haha, geweldig!',rp:['Haha, te leuk!','Waar heb je die vandaan?','Zelf gemaakt','Stuur er nog een'],
      bt:'Achtergrond weg met één tik',bs:'Sleep de balk en zie het verschil: de ruitjes betekenen dat de achtergrond nu transparant is.',b1:'Kies een foto of GIF',b2:'Tik op "Auto" en de achtergrond is weg',b3:'Werk het bij met de gum en maak er een sticker van',bh:'Achtergrond wissen',bb:'Voor',ba:'Na',au:'Auto',
      th:'Video knippen',tc:'Maak van elke video een GIF: kies de leukste twee seconden en maak er een sticker van.',ti:'Sleep de randen om het fragment te kiezen',sec:'s',
      xh:'Tekst toevoegen',xc:'Zet je eigen tekst op de sticker en kies het lettertype en de kleur.',xw:['Haha','Goedemorgen','Schatje!'],
      fh:'Mooie letters',fc:'Typ je naam, kies een stijl en kopieer hem met één tik.',fn:['Emma','Daan','Sophie'],
      lh:'Nummer naar link',lc:'Stuur een bericht naar elk nummer zonder het op te slaan in je contacten.',lp:'Telefoonnummer',lm:'Bericht (optioneel)',lv:'Hoi',lo:'Openen',
      sh:'Status opslaan',sc:'Bewaar de statusfoto\'s en -video\'s die je leuk vindt.',ss:'Opgeslagen in je galerij'},
    de: {dl:'App kostenlos laden',tap:'Tippe auf einen Sticker zum Senden',done:'Fertig',
      ct:'Dein animierter Sticker in Sekunden',cs:'Probier es gleich aus: Tippe auf einen Sticker unter dem Handy und sieh zu, wie er ankommt.',c1:'Wähle ein GIF oder Video von deinem Handy',c2:'Schneide den Clip und füge Text hinzu',c3:'Hinzufügen und an Freunde schicken',
      nm:'Lukas',on:'online',ty:'schreibt...',hi:'Schau dir diesen Sticker an',me:'Haha, super!',rp:['Haha, wie geil!','Woher hast du den?','Selbst gemacht','Schick mir noch einen'],
      bt:'Hintergrund mit einem Tipp entfernen',bs:'Zieh den Balken und sieh den Unterschied: Das Karomuster zeigt, dass der Hintergrund jetzt transparent ist.',b1:'Wähle ein Foto oder GIF',b2:'Tippe auf „Auto" und der Hintergrund ist weg',b3:'Mit dem Radierer nachbessern und zum Sticker machen',bh:'Hintergrund entfernen',bb:'Vorher',ba:'Nachher',au:'Auto',
      th:'Video schneiden',tc:'Mach aus jedem Video ein GIF: Wähle die besten zwei Sekunden und mach einen Sticker daraus.',ti:'Ziehe die Ränder, um den Ausschnitt zu wählen',sec:'s',
      xh:'Text hinzufügen',xc:'Schreib deinen Text auf den Sticker und wähle Schrift und Farbe.',xw:['Haha','Guten Morgen','Wie süß!'],
      fh:'Schöne Schrift',fc:'Gib deinen Namen ein, wähle einen Stil und kopiere ihn mit einem Tipp.',fn:['Lukas','Mia','Leon'],
      lh:'Nummer zu Link',lc:'Schreib jeder Nummer, ohne sie in deinen Kontakten zu speichern.',lp:'Telefonnummer',lm:'Nachricht (optional)',lv:'Hallo',lo:'Öffnen',
      sh:'Status speichern',sc:'Speichere die Status-Fotos und -Videos, die dir gefallen.',ss:'In der Galerie gespeichert'},
    fr: {dl:'Télécharger l\'appli gratuite',tap:'Touchez un sticker pour l\'envoyer',done:'OK',
      ct:'Créez votre sticker animé en quelques secondes',cs:'Essayez tout de suite : touchez un sticker sous le téléphone et regardez-le arriver.',c1:'Choisissez un GIF ou une vidéo de votre téléphone',c2:'Coupez l\'extrait et ajoutez votre texte',c3:'Ajoutez-le et envoyez-le à vos amis',
      nm:'Léa',on:'en ligne',ty:'écrit...',hi:'Regarde ce sticker',me:'Haha, trop bien !',rp:['Mdr, génial !','Tu l\'as trouvé où ?','Je l\'ai fait moi-même','Envoie-m\'en un autre'],
      bt:'Enlevez le fond en une touche',bs:'Faites glisser la barre et voyez la différence : le damier signifie que le fond est maintenant transparent.',b1:'Choisissez une photo ou un GIF',b2:'Touchez « Auto » et le fond disparaît',b3:'Retouchez avec la gomme et transformez-le en sticker',bh:'Supprimer le fond',bb:'Avant',ba:'Après',au:'Auto',
      th:'Couper la vidéo',tc:'Transformez n\'importe quelle vidéo en GIF : choisissez les deux meilleures secondes et faites-en un sticker.',ti:'Faites glisser les bords pour choisir l\'extrait',sec:'s',
      xh:'Ajouter du texte',xc:'Écrivez vos mots sur le sticker et choisissez la police et la couleur.',xw:['Mdr','Bonjour','Trop mignon !'],
      fh:'Texte stylé',fc:'Tapez votre prénom, choisissez un style et copiez-le en une touche.',fn:['Léa','Hugo','Chloé'],
      lh:'Numéro en lien',lc:'Écrivez à n\'importe quel numéro sans l\'enregistrer dans vos contacts.',lp:'Numéro de téléphone',lm:'Message (facultatif)',lv:'Salut',lo:'Ouvrir',
      sh:'Sauvegarde de statuts',sc:'Gardez les photos et vidéos de statut qui vous plaisent.',ss:'Enregistré dans la galerie'},
    it: {dl:'Scarica l\'app gratis',tap:'Tocca uno sticker per inviarlo',done:'Fatto',
      ct:'Crea il tuo sticker animato in pochi secondi',cs:'Provalo subito: tocca uno sticker sotto il telefono e guardalo arrivare.',c1:'Scegli una GIF o un video dal telefono',c2:'Taglia la clip e aggiungi il tuo testo',c3:'Aggiungilo e mandalo ai tuoi amici',
      nm:'Giulia',on:'online',ty:'sta scrivendo...',hi:'Guarda questo sticker',me:'Ahah, bellissimo!',rp:['Ahah, troppo forte!','Dove l\'hai trovato?','L\'ho fatto io','Mandamene un altro'],
      bt:'Togli lo sfondo con un tocco',bs:'Trascina la barra e guarda la differenza: la scacchiera vuol dire che lo sfondo ora è trasparente.',b1:'Scegli una foto o una GIF',b2:'Tocca «Auto» e lo sfondo sparisce',b3:'Ritocca con la gomma e trasformalo in sticker',bh:'Rimuovi sfondo',bb:'Prima',ba:'Dopo',au:'Auto',
      th:'Taglia video',tc:'Trasforma qualsiasi video in GIF: scegli i due secondi migliori e fanne uno sticker.',ti:'Trascina i bordi per scegliere la clip',sec:'s',
      xh:'Aggiungi testo',xc:'Scrivi le tue parole sullo sticker e scegli carattere e colore.',xw:['Ahah','Buongiorno','Che carino!'],
      fh:'Scritte decorate',fc:'Scrivi il tuo nome, scegli uno stile e copialo con un tocco.',fn:['Giulia','Marco','Sofia'],
      lh:'Numero in link',lc:'Scrivi a qualsiasi numero senza salvarlo in rubrica.',lp:'Numero di telefono',lm:'Messaggio (facoltativo)',lv:'Ciao',lo:'Apri',
      sh:'Salva stati',sc:'Salva le foto e i video degli stati che ti piacciono.',ss:'Salvato nella galleria'},
    es: {dl:'Descarga la app gratis',tap:'Toca un sticker para enviarlo',done:'Listo',
      ct:'Crea tu sticker animado en segundos',cs:'Pruébalo ya: toca cualquier sticker debajo del móvil y mira cómo llega.',c1:'Elige un GIF o un vídeo de tu móvil',c2:'Recorta el clip y añade tu texto',c3:'Añádelo y envíalo a tus amigos',
      nm:'Lucía',on:'en línea',ty:'escribiendo...',hi:'Mira este sticker',me:'¡Jaja, me encanta!',rp:['¡Jajaja, buenísimo!','¿De dónde lo has sacado?','Lo hice yo','Mándame otro'],
      bt:'Quita el fondo con un toque',bs:'Arrastra la barra y mira la diferencia: los cuadros indican que el fondo ya es transparente.',b1:'Elige una foto o un GIF',b2:'Toca «Auto» y el fondo desaparece',b3:'Retoca con la goma y conviértelo en sticker',bh:'Quitar fondo',bb:'Antes',ba:'Después',au:'Auto',
      th:'Recortar vídeo',tc:'Convierte cualquier vídeo en GIF: elige los dos mejores segundos y hazlo sticker.',ti:'Arrastra los bordes para elegir el clip',sec:'s',
      xh:'Añadir texto',xc:'Escribe tus palabras en el sticker y elige la letra y el color.',xw:['Jajaja','Buenos días','¡Qué mono!'],
      fh:'Letras bonitas',fc:'Escribe tu nombre, elige un estilo y cópialo con un toque.',fn:['Lucía','Hugo','Martina'],
      lh:'Número a enlace',lc:'Escribe a cualquier número sin guardarlo en tus contactos.',lp:'Número de teléfono',lm:'Mensaje (opcional)',lv:'Hola',lo:'Abrir',
      sh:'Guardar estados',sc:'Guarda las fotos y vídeos de estados que te gustan.',ss:'Guardado en la galería'}
  };
  var LANGS = {'':'en','ar':'ar','ar-eg':'ar','ar-gulf':'ar','ar-iq':'ar','ar-levant':'ar','ar-maghreb':'ar','nl':'nl','de':'de','fr':'fr','it':'it','es':'es','es-es':'es'};
  var TOPIC = /^(ai-background-removal|gif-to-sticker|gif|how-to-make-animated-stickers|sticker-maker|sticker|stickers|text-stickers|video-to-sticker|whatsapp-status-saver|blog|sound-stickers|live-wallpapers-widget)$/;
  var k = TOPIC.test(seg) ? 'en' : LANGS[seg];
  if (k === undefined) k = (LANGS[seg] !== undefined) ? LANGS[seg] : null;
  if (!k || !T[k]) return;
  var L = T[k], rtl = (k === 'ar');
  var HL = {en:'en',ar:'ar',nl:'nl-NL',de:'de-DE',fr:'fr-FR',it:'it-IT',es:(seg === 'es-es' ? 'es-ES' : 'es-419')}[k];
  var LST = {'':'gb-sticker-maker',nl:'nl-stickers-maken',de:'de-sticker-erstellen',fr:'fr-creer-sticker',it:'it-creare-sticker','es-es':'es-crear-stickers'};
  function play(c) { return 'https://play.google.com/store/apps/details?id=com.whatsappstickers.stickermakerforwhatsapp' + (LST[seg] ? '&listing=' + LST[seg] : '') + '&hl=' + HL + '&referrer=utm_source%3Dsite%26utm_medium%3Ddemo%26utm_campaign%3Ddemo-' + c + '-' + (seg || 'en'); }

  var want = [];
  var rest = P.replace(/^\/[^\/]+\//, '/');
  if (/background/.test(P)) want = ['bg'];
  else if (/status/.test(P)) want = ['status'];
  else if (/fancy|zakhraf|decor|stylish/.test(P)) want = ['fancy'];
  else if (/wa-?me|chat-link|without-sav|tools-guide|number/.test(P)) want = ['link', 'fancy'];
  else if (/text-sticker/.test(P)) want = ['text'];
  else if (/gif|video/.test(P)) want = ['trim'];
  else if (/sticker-maker|how-to-make|\/sticker\//.test(P)) want = ['chat'];
  else if (P === '/' || /^\/[a-z-]+\/(index\.html)?$/.test(P) && LANGS[seg] !== undefined) want = ['chat', 'bg'];
  if (!want.length) return;

  var css = '@keyframes gsdb{0%,100%{transform:translateY(0) rotate(-4deg)}50%{transform:translateY(-4px) rotate(4deg)}}@keyframes gsdp{0%{transform:scale(.4);opacity:0}100%{transform:scale(1);opacity:1}}@keyframes gsdk{50%{opacity:0}}'
  + '.gsd{display:flex;flex-wrap:wrap;gap:24px;align-items:center;justify-content:center;padding:20px;margin:24px 0;background:#f3f5f4;border-radius:16px;font-family:inherit;color:#1a1a1a;clear:both}'
  + '.gsd *{box-sizing:border-box}.gsd .ph{width:210px;border:7px solid #2C2C2C;border-radius:32px;overflow:hidden;background:#fff;position:relative;flex:0 0 auto}'
  + '.gsd .sbar{padding:6px 14px 0;display:flex;justify-content:space-between;align-items:center;font-size:11px;font-weight:600;direction:ltr}.gsd .notch{width:60px;height:16px;background:#000;border-radius:10px}'
  + '.gsd .hd{display:flex;align-items:center;justify-content:space-between;padding:8px 12px;font-size:13px;font-weight:600}.gsd .home{display:flex;justify-content:center;padding:6px 0 7px}.gsd .home i{display:block;width:70px;height:4px;border-radius:2px;background:#1a1a1a}'
  + '.gsd .txt{flex:1 1 260px;min-width:0;max-width:360px}.gsd h3{margin:0 0 6px;font-size:20px;line-height:1.3}.gsd p{margin:0 0 14px;font-size:15px;line-height:1.7;color:#444}'
  + '.gsd .st{display:flex;gap:10px;align-items:flex-start;margin:0 0 12px;font-size:15px;line-height:1.6}.gsd .n{min-width:28px;height:28px;border-radius:50%;background:#E1F5EE;color:#085041;display:flex;align-items:center;justify-content:center;font-weight:600;font-size:14px}'
  + '.gsd .go{display:inline-block;margin-top:4px;padding:10px 18px;border-radius:10px;background:#0F6E56;color:#fff!important;text-decoration:none;font-weight:600;font-size:15px}'
  + '.gsd .stk{width:62px;height:62px;border-radius:16px;display:flex;align-items:center;justify-content:center;font-size:34px;animation:gsdb 1.6s ease-in-out infinite}'
  + '.gsd .msg{display:flex;margin:4px 0;animation:gsdp .35s ease-out}.gsd .bub{max-width:140px;padding:6px 10px;border-radius:12px;font-size:12px;line-height:1.5;border:1px solid #e3e3e3}'
  + '.gsd .tray{display:flex;gap:5px;justify-content:center;padding:7px;border-top:1px solid #eee}.gsd .tray button{width:36px;height:36px;border-radius:10px;border:0;padding:0;font-size:20px;cursor:pointer}'
  + '.gsd .chk{background-color:#fff;background-image:linear-gradient(45deg,#D1D1D1 25%,transparent 25%,transparent 75%,#D1D1D1 75%),linear-gradient(45deg,#D1D1D1 25%,transparent 25%,transparent 75%,#D1D1D1 75%);background-size:16px 16px;background-position:0 0,8px 8px}'
  + '.gsd .fld{border:1px solid #ccc;border-radius:8px;padding:6px 8px;font-size:13px;min-height:30px;background:#fafafa}.gsd .row{display:flex;justify-content:space-between;align-items:center;border:1px solid #e3e3e3;border-radius:8px;padding:6px 8px;margin:5px 0;font-size:14px;animation:gsdp .3s ease-out;direction:ltr}'
  + '.gsd .cap{font-size:15px;line-height:1.6;text-align:center;max-width:240px;margin:10px auto 0}.gsd .col{display:flex;flex-direction:column;align-items:center}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function phone(hd, body, dark) {
    return '<div class="ph"><div class="sbar" style="' + (dark ? 'background:#0F6E56;color:#fff' : '') + '"><span>9:41</span><span class="notch"></span><span>&#9679;&#9679;&#9679;</span></div>' + hd + body + '<div class="home"><i></i></div></div>';
  }
  function hdr(t) { return '<div class="hd"><span>&#10005;</span><span>' + esc(t) + '</span><span style="color:#0F6E56">' + esc(L.done) + '</span></div>'; }
  function side(c, t, s, steps) {
    return '<div class="txt"><h3>' + esc(t) + '</h3><p>' + esc(s) + '</p>' + steps.map(function (x, i) { return '<div class="st"><span class="n">' + (i + 1) + '</span><span>' + esc(x) + '</span></div>'; }).join('') + '<a class="go" data-gsd="' + c + '" href="' + play(c) + '" target="_blank" rel="noopener">&#9654; ' + esc(L.dl) + '</a></div>';
  }
  var S = [['#FAC775', '&#128516;'], ['#F4C0D1', '&#10084;&#65039;'], ['#CECBF6', '&#11088;'], ['#9FE1CB', '&#127881;']];
  var builders = {
    chat: function (w) {
      w.innerHTML = phone('<div style="display:flex;align-items:center;gap:8px;padding:8px 10px;background:#0F6E56;color:#fff"><div style="width:26px;height:26px;border-radius:50%;background:#9FE1CB;color:#04342C;display:flex;align-items:center;justify-content:center;font-weight:600;font-size:12px">' + esc(L.nm.charAt(0)) + '</div><div style="flex:1"><div style="font-weight:600;font-size:12px">' + esc(L.nm) + '</div><div class="gs-on" style="font-size:11px;opacity:.85">' + esc(L.on) + '</div></div><span>&#128249;</span></div>',
        '<div class="gs-chat" style="height:270px;overflow:hidden;padding:8px;background:#efeae2;display:flex;flex-direction:column;justify-content:flex-end"></div><div class="tray">' + S.map(function (s, i) { return '<button type="button" data-i="' + i + '" style="background:' + s[0] + '" aria-label="sticker ' + (i + 1) + '">' + s[1] + '</button>'; }).join('') + '</div><div style="text-align:center;font-size:11px;color:#666">' + esc(L.tap) + '</div>', true)
        + side('chat', L.ct, L.cs, [L.c1, L.c2, L.c3]);
      var chat = w.querySelector('.gs-chat'), on = w.querySelector('.gs-on'), t;
      function row(me, el) { var m = document.createElement('div'); m.className = 'msg'; m.style.justifyContent = (me ? (rtl ? 'flex-start' : 'flex-end') : (rtl ? 'flex-end' : 'flex-start')); m.appendChild(el); chat.appendChild(m); while (chat.children.length > 5) chat.removeChild(chat.firstChild); }
      function stk(me, s) { var d = document.createElement('div'); d.className = 'stk'; d.style.background = s[0]; d.innerHTML = s[1]; row(me, d); }
      function txt(me, s) { var d = document.createElement('div'); d.className = 'bub'; d.style.background = me ? '#d9fdd3' : '#fff'; d.textContent = s; row(me, d); }
      [].forEach.call(w.querySelectorAll('.tray button'), function (b) { b.onclick = function () { stk(true, S[+b.dataset.i]); clearTimeout(t); on.textContent = L.ty; t = setTimeout(function () { txt(false, L.rp[Math.floor(Math.random() * L.rp.length)]); stk(false, S[Math.floor(Math.random() * 4)]); on.textContent = L.on; }, 1100); }; });
      [function () { txt(false, L.hi); }, function () { stk(false, S[0]); }, function () { txt(true, L.me); }, function () { stk(true, S[1]); }].forEach(function (f, i) { setTimeout(f, 400 + i * 800); });
    },
    bg: function (w) {
      w.innerHTML = phone(hdr(L.bh), '<div class="gs-stage chk" style="position:relative;height:250px;margin:0 8px;border-radius:12px;overflow:hidden;cursor:ew-resize;touch-action:none"><div class="gs-orig" style="position:absolute;inset:0;background:#85B7EB"><div style="position:absolute;bottom:0;left:0;right:0;height:70px;background:#97C459"></div><div style="position:absolute;top:22px;left:22px;width:38px;height:38px;border-radius:50%;background:#FAC775"></div></div>'
        + '<svg viewBox="0 0 196 250" style="position:absolute;inset:0;width:100%;height:100%"><ellipse cx="98" cy="190" rx="52" ry="50" fill="#F0997B"/><circle cx="98" cy="110" r="46" fill="#F0997B"/><path d="M60 80 L66 42 L86 70 Z" fill="#D85A30"/><path d="M136 80 L130 42 L110 70 Z" fill="#D85A30"/><circle cx="82" cy="106" r="6" fill="#4A1B0C"/><circle cx="114" cy="106" r="6" fill="#4A1B0C"/><path d="M88 126 Q98 136 108 126" stroke="#4A1B0C" stroke-width="3" fill="none" stroke-linecap="round"/></svg>'
        + '<div class="gs-bar" style="position:absolute;top:0;bottom:0;width:3px;background:#fff;left:50%;transform:translateX(-50%)"><div style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:28px;height:28px;border-radius:50%;background:#fff;border:2px solid #0F6E56;display:flex;align-items:center;justify-content:center;color:#0F6E56;font-size:14px">&#8596;</div></div>'
        + '<div style="position:absolute;top:8px;left:8px;font-size:11px;background:#fff;padding:2px 6px;border-radius:6px">' + esc(L.bb) + '</div><div style="position:absolute;top:8px;right:8px;font-size:11px;background:#0F6E56;color:#fff;padding:2px 6px;border-radius:6px">' + esc(L.ba) + '</div></div>'
        + '<div style="display:flex;justify-content:space-around;padding:12px 6px 6px;font-size:18px"><span style="color:#0F6E56;font-size:11px;font-weight:600">&#10024; ' + esc(L.au) + '</span><span>&#129529;</span><span>&#128396;</span><span>&#9986;</span></div>')
        + side('bg', L.bt, L.bs, [L.b1, L.b2, L.b3]);
      var sg = w.querySelector('.gs-stage'), o = w.querySelector('.gs-orig'), b = w.querySelector('.gs-bar'), p = 50, d = 1, drag = false, idle;
      function set(v) { p = Math.max(0, Math.min(100, v)); o.style.clipPath = 'inset(0 ' + (100 - p) + '% 0 0)'; b.style.left = p + '%'; }
      (function tk() { if (!drag) { p += d * 0.5; if (p >= 90 || p <= 10) d *= -1; set(p); } requestAnimationFrame(tk); })();
      function mv(e) { var r = sg.getBoundingClientRect(); set((e.clientX - r.left) / r.width * 100); }
      sg.addEventListener('pointerdown', function (e) { drag = true; clearTimeout(idle); try { sg.setPointerCapture(e.pointerId); } catch (x) {} mv(e); });
      sg.addEventListener('pointermove', function (e) { if (drag) mv(e); });
      sg.addEventListener('pointerup', function () { idle = setTimeout(function () { drag = false; }, 2500); });
    },
    trim: function (w) {
      w.className += ' gs1';
      w.innerHTML = '<div class="col">' + phone(hdr(L.th), '<div style="margin:0 8px;height:190px;border-radius:12px;background:#CECBF6;display:flex;align-items:center;justify-content:center;position:relative"><span style="font-size:80px;animation:gsdb 1.2s ease-in-out infinite">&#129322;</span><div class="gs-dur" style="position:absolute;bottom:8px;left:8px;font-size:11px;background:#fff;padding:2px 6px;border-radius:6px"></div></div><div class="gs-tl" style="margin:12px 8px 0;position:relative;height:40px;border-radius:8px;display:flex;overflow:hidden;direction:ltr"><div class="gs-win" style="position:absolute;top:0;height:40px;border:3px solid #EF9F27;border-radius:8px;z-index:2"></div><div class="gs-ph" style="position:absolute;top:0;width:2px;height:40px;background:#fff;z-index:3"></div></div><div style="text-align:center;font-size:11px;color:#666;padding:8px 6px 0">' + esc(L.ti) + '</div>')
        + '<p class="cap">' + esc(L.tc) + '</p><a class="go" data-gsd="trim" href="' + play('trim') + '" target="_blank" rel="noopener">&#9654; ' + esc(L.dl) + '</a></div>';
      var tl = w.querySelector('.gs-tl'), win = w.querySelector('.gs-win'), ph = w.querySelector('.gs-ph'), du = w.querySelector('.gs-dur');
      ['#AFA9EC', '#CECBF6', '#7F77DD', '#CECBF6', '#AFA9EC', '#7F77DD', '#CECBF6', '#AFA9EC'].forEach(function (c) { var x = document.createElement('div'); x.style.cssText = 'flex:1;background:' + c; tl.appendChild(x); });
      var a = 20, d = 1, pp = 0;
      (function tk() { var W = tl.clientWidth, ww = 40 + Math.sin(Date.now() / 900) * 8; a += d * 0.15; if (a > 45 || a < 10) d *= -1; win.style.left = (a / 100 * W) + 'px'; win.style.width = (ww / 100 * W) + 'px'; pp = (pp + 0.6) % ww; ph.style.left = ((a + pp) / 100 * W) + 'px'; du.textContent = (ww / 100 * 6).toFixed(1) + ' ' + L.sec; requestAnimationFrame(tk); })();
    },
    text: function (w) {
      w.innerHTML = '<div class="col">' + phone(hdr(L.xh), '<div class="chk" style="margin:0 8px;height:190px;border-radius:12px;display:flex;flex-direction:column;align-items:center;justify-content:center"><span style="font-size:84px;animation:gsdb 1.4s ease-in-out infinite">&#128514;</span><div class="gs-ty" style="font-size:20px;font-weight:700;color:#fff;-webkit-text-stroke:1px #2C2C2C;paint-order:stroke;min-height:28px"></div></div><div class="gs-cols" style="display:flex;gap:8px;justify-content:center;padding:12px 0 4px"></div><div style="display:flex;justify-content:space-around;padding:6px;font-size:16px;color:#666"><span style="color:#0F6E56;font-weight:700">Aa</span><span>&#127912;</span><span>&#9634;</span></div>')
        + '<p class="cap">' + esc(L.xc) + '</p><a class="go" data-gsd="text" href="' + play('text') + '" target="_blank" rel="noopener">&#9654; ' + esc(L.dl) + '</a></div>';
      var ty = w.querySelector('.gs-ty'), cw = w.querySelector('.gs-cols'), wi = 0, ci = 0, del = false, cols = ['#ffffff', '#FAC775', '#F4C0D1', '#9FE1CB'], k2 = 0;
      cols.forEach(function (c) { var x = document.createElement('div'); x.style.cssText = 'width:22px;height:22px;border-radius:50%;background:' + c + ';border:2px solid #bbb'; cw.appendChild(x); });
      (function t2() { var s = L.xw[wi]; if (!del) { ci++; if (ci > s.length) { del = true; ty.textContent = s; return setTimeout(t2, 1200); } } else { ci--; if (ci < 0) { del = false; ci = 0; wi = (wi + 1) % L.xw.length; } } ty.textContent = s.slice(0, ci); setTimeout(t2, del ? 60 : 160); })();
      setInterval(function () { k2 = (k2 + 1) % cols.length; ty.style.color = cols[k2]; [].forEach.call(cw.children, function (b, i) { b.style.borderColor = i === k2 ? '#0F6E56' : '#bbb'; }); }, 1800);
    },
    fancy: function (w) {
      w.innerHTML = '<div class="col">' + phone(hdr(L.fh), '<div style="height:250px;margin:0 8px"><div class="fld gs-fin" style="direction:ltr"></div><div class="gs-fout"></div></div>')
        + '<p class="cap">' + esc(L.fc) + '</p><a class="go" data-gsd="fancy" href="' + play('fancy') + '" target="_blank" rel="noopener">&#9654; ' + esc(L.dl) + '</a></div>';
      function mp(s, A, a) { return Array.from(s).map(function (c) { var o = c.charCodeAt(0); if (o >= 65 && o <= 90) return String.fromCodePoint(A + o - 65); if (o >= 97 && o <= 122) return String.fromCodePoint(a + o - 97); return c; }).join(''); }
      var sty = [function (s) { return mp(s, 0x1D400, 0x1D41A); }, function (s) { return mp(s, 0x1D4D0, 0x1D4EA); }, function (s) { return '\uA9C1 ' + s + ' \uA9C2'; }, function (s) { return '\u2605 ' + s.split('').join(' ') + ' \u2605'; }];
      var fin = w.querySelector('.gs-fin'), fo = w.querySelector('.gs-fout'), ni = 0;
      (function go() { var n = L.fn[ni], i = 0; fo.innerHTML = ''; var iv = setInterval(function () { i++; fin.textContent = n.slice(0, i); if (i >= n.length) { clearInterval(iv); sty.forEach(function (f, k3) { setTimeout(function () { var r = document.createElement('div'); r.className = 'row'; var sp = document.createElement('span'); sp.textContent = f(n); r.appendChild(sp); r.insertAdjacentHTML('beforeend', '<span style="color:#888">&#10697;</span>'); fo.appendChild(r); }, 300 + k3 * 250); }); setTimeout(function () { ni = (ni + 1) % L.fn.length; go(); }, 4200); } }, 180); })();
    },
    link: function (w) {
      w.innerHTML = '<div class="col">' + phone(hdr(L.lh), '<div style="height:250px;margin:0 8px"><div style="font-size:11px;color:#666;margin:0 0 4px">' + esc(L.lp) + '</div><div class="fld gs-num" style="direction:ltr"></div><div style="font-size:11px;color:#666;margin:10px 0 4px">' + esc(L.lm) + '</div><div class="fld gs-msg"></div><div class="gs-lk" style="margin-top:12px;padding:8px;border-radius:8px;background:#E1F5EE;color:#085041;font-size:12px;opacity:0;transition:opacity .3s;direction:ltr"></div><div class="gs-bt" style="display:flex;gap:6px;margin-top:8px;opacity:0;transition:opacity .3s"><div style="flex:1;text-align:center;padding:6px;border-radius:8px;background:#0F6E56;color:#fff;font-size:12px">&#128172; ' + esc(L.lo) + '</div><div style="flex:1;text-align:center;padding:6px;border-radius:8px;border:1px solid #bbb;font-size:12px">&#9638; QR</div></div></div>')
        + '<p class="cap">' + esc(L.lc) + '</p><a class="go" data-gsd="link" href="' + play('link') + '" target="_blank" rel="noopener">&#9654; ' + esc(L.dl) + '</a></div>';
      var nu = w.querySelector('.gs-num'), ms = w.querySelector('.gs-msg'), lk = w.querySelector('.gs-lk'), bt = w.querySelector('.gs-bt');
      (function go() { var n = '+31 6 1234 5678', m = L.lv, i = 0; nu.textContent = ''; ms.textContent = ''; lk.style.opacity = 0; bt.style.opacity = 0; var a = setInterval(function () { i++; nu.textContent = n.slice(0, i); if (i >= n.length) { clearInterval(a); var j = 0; var b2 = setInterval(function () { j++; ms.textContent = m.slice(0, j); if (j >= m.length) { clearInterval(b2); lk.textContent = 'wa.me/31612345678?text=' + encodeURIComponent(m).slice(0, 12); lk.style.opacity = 1; bt.style.opacity = 1; setTimeout(go, 3500); } }, 150); } }, 90); })();
    },
    status: function (w) {
      w.innerHTML = '<div class="col">' + phone(hdr(L.sh), '<div style="height:250px;margin:0 8px;position:relative"><div class="gs-grid" style="display:grid;grid-template-columns:1fr 1fr;gap:6px"></div><div class="gs-toast" style="position:absolute;bottom:6px;left:0;right:0;margin:auto;width:fit-content;padding:5px 10px;border-radius:8px;background:#2C2C2C;color:#fff;font-size:12px;opacity:0;transition:opacity .3s">&#10003; ' + esc(L.ss) + '</div></div>')
        + '<p class="cap">' + esc(L.sc) + '</p><a class="go" data-gsd="status" href="' + play('status') + '" target="_blank" rel="noopener">&#9654; ' + esc(L.dl) + '</a></div>';
      var g = w.querySelector('.gs-grid'), to = w.querySelector('.gs-toast'), TT = [['#CECBF6', '&#128444;'], ['#FAC775', '&#9654;&#65039;'], ['#9FE1CB', '&#128444;'], ['#F4C0D1', '&#9654;&#65039;']];
      (function go() { g.innerHTML = ''; TT.forEach(function (t, i) { setTimeout(function () { var d = document.createElement('div'); d.style.cssText = 'height:96px;border-radius:8px;display:flex;align-items:center;justify-content:center;position:relative;font-size:30px;animation:gsdp .35s ease-out;background:' + t[0]; d.innerHTML = t[1] + '<span style="position:absolute;bottom:4px;left:4px;width:22px;height:22px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;color:#0F6E56;font-size:13px">&#8595;</span>'; g.appendChild(d); }, i * 250); }); setTimeout(function () { if (g.children[1]) g.children[1].style.outline = '3px solid #0F6E56'; to.style.opacity = 1; }, 1800); setTimeout(function () { to.style.opacity = 0; go(); }, 4200); })();
    }
  };

  function mount() {
    var main = document.querySelector('main') || document.querySelector('article') || document.body;
    var hs = main.querySelectorAll('h2'), anchor = hs[0] || null;
    var box = document.createElement('div');
    box.className = 'gsd-wrap';
    if (rtl) box.dir = 'rtl';
    var single = want.length > 1 && want.indexOf('chat') < 0 && want.indexOf('bg') < 0;
    var holder = box;
    if (single) { holder = document.createElement('div'); holder.className = 'gsd'; box.appendChild(holder); }
    want.forEach(function (n) {
      var w = document.createElement('div');
      if (!single) w.className = 'gsd';
      if (single) w.style.flex = '0 0 auto';
      (single ? holder : box).appendChild(w);
      builders[n](w);
    });
    if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(box, anchor); else main.appendChild(box);
    if (want.length === 1 && !(want[0] === 'chat' || want[0] === 'bg')) box.firstChild.className = 'gsd';
    box.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('a[data-gsd]'); if (a && window.gtag) gtag('event', 'play_click', {place: 'demo', demo: a.getAttribute('data-gsd'), lang: k}); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
