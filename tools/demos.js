/* GIF4Sticker interactive app demos v5 — inserted into existing pages only, per page topic and language */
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
      ct:'اصنع ستيكرك المتحرك بثوانٍ',cs:'جرّب الحين: اضغط أي ستكر تحت الجوال وشوف كيف يوصل.',c1:'اختر GIF أو فيديو من جوالك',c2:'قصّ اللقطة وأضف كلامك',c3:'أضفه وأرسله لربعك',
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
    pt: {dl:'Baixe o app grátis',tap:'Toque numa figurinha para enviar',done:'Pronto',
      ct:'Crie sua figurinha animada em segundos',cs:'Teste agora: toque em qualquer figurinha embaixo do celular e veja ela chegar.',c1:'Escolha um GIF ou vídeo do celular',c2:'Corte o trecho e coloque seu texto',c3:'Adicione e mande para os amigos',
      nm:'Ana',on:'online',ty:'digitando...',hi:'Olha essa figurinha',me:'Kkkk, amei!',rp:['Kkkkk, muito boa!','Onde você achou?','Eu mesmo fiz','Manda outra'],
      bt:'Tire o fundo com um toque',bs:'Arraste a barra e veja a diferença: o xadrez quer dizer que o fundo ficou transparente.',b1:'Escolha uma foto ou GIF',b2:'Toque em "Auto" e o fundo some',b3:'Ajuste com a borracha e transforme em figurinha',bh:'Remover fundo',bb:'Antes',ba:'Depois',au:'Auto',
      th:'Cortar vídeo',tc:'Transforme qualquer vídeo em GIF: escolha os dois melhores segundos e vire figurinha.',ti:'Arraste as pontas para escolher o trecho',sec:'s',
      xh:'Adicionar texto',xc:'Escreva sua frase na figurinha e escolha a fonte e a cor.',xw:['Kkkkk','Bom dia','Que fofo!'],
      fh:'Letras diferentes',fc:'Digite seu nome, escolha um estilo e copie com um toque.',fn:['Ana','Lucas','Julia'],
      lh:'Número para link',lc:'Mande mensagem para qualquer número sem salvar nos contatos.',lp:'Número de celular',lm:'Mensagem (opcional)',lv:'Oi',lo:'Abrir',
      sh:'Salvar status',sc:'Salve as fotos e vídeos de status que você curtir.',ss:'Salvo na galeria'},
    tr: {dl:'Uygulamayı ücretsiz indir',tap:'Göndermek için bir çıkartmaya dokun',done:'Tamam',
      ct:'Hareketli çıkartmanı saniyeler içinde yap',cs:'Hemen dene: telefonun altındaki bir çıkartmaya dokun ve nasıl gittiğini gör.',c1:'Telefonundan bir GIF ya da video seç',c2:'Klibi kırp ve yazını ekle',c3:'Ekle ve arkadaşlarına gönder',
      nm:'Elif',on:'çevrimiçi',ty:'yazıyor...',hi:'Şu çıkartmaya bak',me:'Hahaha, bayıldım!',rp:['Ahaha, çok iyi!','Nereden buldun?','Kendim yaptım','Bir tane daha at'],
      bt:'Arka planı tek dokunuşla sil',bs:'Çubuğu kaydır ve farkı gör: dama deseni arka planın artık şeffaf olduğunu gösterir.',b1:'Bir fotoğraf ya da GIF seç',b2:'"Otomatik"e dokun, arka plan gitsin',b3:'Silgiyle düzelt ve çıkartmaya çevir',bh:'Arka planı sil',bb:'Önce',ba:'Sonra',au:'Otomatik',
      th:'Video kırp',tc:'Her videoyu GIF\'e çevir: en güzel iki saniyeyi seç ve çıkartma yap.',ti:'Klibi seçmek için kenarları kaydır',sec:'sn',
      xh:'Yazı ekle',xc:'Çıkartmanın üstüne yazını yaz, yazı tipini ve rengini seç.',xw:['Ahaha','Günaydın','Çok tatlı!'],
      fh:'Süslü yazı',fc:'Adını yaz, bir stil seç ve tek dokunuşla kopyala.',fn:['Elif','Emre','Zeynep'],
      lh:'Numaradan bağlantı',lc:'Herhangi bir numaraya rehbere kaydetmeden mesaj at.',lp:'Telefon numarası',lm:'Mesaj (isteğe bağlı)',lv:'Merhaba',lo:'Aç',
      sh:'Durum kaydedici',sc:'Beğendiğin durum fotoğraflarını ve videolarını kaydet.',ss:'Galeriye kaydedildi'},
    id: {dl:'Unduh aplikasinya gratis',tap:'Ketuk stiker untuk mengirim',done:'Selesai',
      ct:'Bikin stiker bergerak dalam hitungan detik',cs:'Coba sekarang: ketuk stiker di bawah HP dan lihat stikernya terkirim.',c1:'Pilih GIF atau video dari HP kamu',c2:'Potong klipnya dan tambahkan tulisan',c3:'Tambahkan lalu kirim ke teman',
      nm:'Putri',on:'online',ty:'sedang mengetik...',hi:'Lihat stiker ini',me:'Wkwk, suka banget!',rp:['Wkwkwk, keren!','Dapat dari mana?','Bikin sendiri dong','Kirim lagi dong'],
      bt:'Hapus latar belakang sekali ketuk',bs:'Geser garisnya dan lihat bedanya: kotak-kotak artinya latar belakang sudah transparan.',b1:'Pilih foto atau GIF',b2:'Ketuk "Otomatis" dan latar belakang hilang',b3:'Rapikan pakai penghapus lalu jadikan stiker',bh:'Hapus latar',bb:'Sebelum',ba:'Sesudah',au:'Otomatis',
      th:'Potong video',tc:'Ubah video apa saja jadi GIF: pilih dua detik terbaik dan jadikan stiker.',ti:'Geser ujungnya untuk memilih klip',sec:'dtk',
      xh:'Tambah teks',xc:'Tulis kata-katamu di stiker, lalu pilih huruf dan warnanya.',xw:['Wkwkwk','Selamat pagi','Lucu banget!'],
      fh:'Huruf keren',fc:'Ketik namamu, pilih gaya, lalu salin sekali ketuk.',fn:['Putri','Rizky','Ayu'],
      lh:'Nomor jadi link',lc:'Kirim pesan ke nomor mana saja tanpa menyimpannya di kontak.',lp:'Nomor HP',lm:'Pesan (opsional)',lv:'Halo',lo:'Buka',
      sh:'Simpan status',sc:'Simpan foto dan video status yang kamu suka.',ss:'Tersimpan di galeri'},
    ru: {dl:'Скачать приложение бесплатно',tap:'Нажмите на стикер, чтобы отправить',done:'Готово',
      ct:'Сделайте анимированный стикер за секунды',cs:'Попробуйте прямо сейчас: нажмите на стикер под телефоном и посмотрите, как он придёт.',c1:'Выберите GIF или видео с телефона',c2:'Обрежьте фрагмент и добавьте текст',c3:'Добавьте и отправьте друзьям',
      nm:'Аня',on:'в сети',ty:'печатает...',hi:'Смотри, какой стикер',me:'Ахах, класс!',rp:['Ахаха, огонь!','Где ты его взял?','Сам сделал','Скинь ещё'],
      bt:'Уберите фон одним касанием',bs:'Потяните полоску и сравните: клетка означает, что фон теперь прозрачный.',b1:'Выберите фото или GIF',b2:'Нажмите «Авто», и фон исчезнет',b3:'Подправьте ластиком и сделайте стикер',bh:'Удалить фон',bb:'До',ba:'После',au:'Авто',
      th:'Обрезка видео',tc:'Превратите любое видео в GIF: выберите две лучшие секунды и сделайте стикер.',ti:'Потяните края, чтобы выбрать фрагмент',sec:'с',
      xh:'Добавить текст',xc:'Напишите свои слова на стикере и выберите шрифт и цвет.',xw:['Ахаха','Доброе утро','Милота!'],
      fh:'Красивый шрифт',fc:'Введите имя, выберите стиль и скопируйте одним касанием.',fn:['Anya','Ivan','Masha'],
      lh:'Номер в ссылку',lc:'Пишите на любой номер, не сохраняя его в контактах.',lp:'Номер телефона',lm:'Сообщение (необязательно)',lv:'Привет',lo:'Открыть',
      sh:'Сохранение статусов',sc:'Сохраняйте понравившиеся фото и видео из статусов.',ss:'Сохранено в галерею'},
    hi: {dl:'ऐप मुफ़्त डाउनलोड करें',tap:'भेजने के लिए स्टिकर पर टैप करें',done:'हो गया',
      ct:'सेकंडों में अपना एनिमेटेड स्टिकर बनाएं',cs:'अभी आज़माएं: फ़ोन के नीचे किसी भी स्टिकर पर टैप करें और देखें वह कैसे पहुंचता है।',c1:'फ़ोन से GIF या वीडियो चुनें',c2:'क्लिप काटें और अपने शब्द जोड़ें',c3:'जोड़ें और दोस्तों को भेजें',
      nm:'प्रिया',on:'ऑनलाइन',ty:'टाइप कर रही है...',hi:'ये स्टिकर देखो',me:'हाहा, मज़ेदार!',rp:['हाहाहा, कमाल!','कहां से मिला?','खुद बनाया','एक और भेजो'],
      bt:'एक टैप में बैकग्राउंड हटाएं',bs:'पट्टी खींचें और फ़र्क देखें: चेक वाला पैटर्न मतलब बैकग्राउंड अब पारदर्शी है।',b1:'फ़ोटो या GIF चुनें',b2:'"ऑटो" पर टैप करें, बैकग्राउंड हट जाएगा',b3:'इरेज़र से ठीक करें और स्टिकर बनाएं',bh:'बैकग्राउंड हटाएं',bb:'पहले',ba:'बाद में',au:'ऑटो',
      th:'वीडियो काटें',tc:'किसी भी वीडियो को GIF बनाएं: सबसे अच्छे दो सेकंड चुनें और स्टिकर बनाएं।',ti:'क्लिप चुनने के लिए किनारे खींचें',sec:'से',
      xh:'टेक्स्ट जोड़ें',xc:'स्टिकर पर अपने शब्द लिखें और फ़ॉन्ट व रंग चुनें।',xw:['हाहाहा','सुप्रभात','कितना प्यारा!'],
      fh:'स्टाइलिश टेक्स्ट',fc:'अपना नाम लिखें, स्टाइल चुनें और एक टैप में कॉपी करें।',fn:['Priya','Rahul','Anjali'],
      lh:'नंबर से लिंक',lc:'किसी भी नंबर पर बिना सेव किए मैसेज भेजें।',lp:'फ़ोन नंबर',lm:'मैसेज (वैकल्पिक)',lv:'नमस्ते',lo:'खोलें',
      sh:'स्टेटस सेवर',sc:'पसंद आए स्टेटस फ़ोटो और वीडियो सेव करें।',ss:'गैलरी में सेव हो गया'},
    pl: {dl:'Pobierz aplikację za darmo',tap:'Dotknij naklejki, żeby wysłać',done:'Gotowe',
      ct:'Zrób animowaną naklejkę w kilka sekund',cs:'Spróbuj od razu: dotknij naklejki pod telefonem i zobacz, jak dociera.',c1:'Wybierz GIF albo film z telefonu',c2:'Przytnij fragment i dodaj tekst',c3:'Dodaj i wyślij znajomym',
      nm:'Zosia',on:'dostępna',ty:'pisze...',hi:'Zobacz tę naklejkę',me:'Haha, super!',rp:['Hahaha, mega!','Skąd to masz?','Sam zrobiłem','Wyślij jeszcze jedną'],
      bt:'Usuń tło jednym dotknięciem',bs:'Przesuń pasek i zobacz różnicę: szachownica oznacza, że tło jest już przezroczyste.',b1:'Wybierz zdjęcie albo GIF',b2:'Dotknij „Auto" i tło znika',b3:'Popraw gumką i zrób z tego naklejkę',bh:'Usuń tło',bb:'Przed',ba:'Po',au:'Auto',
      th:'Przytnij film',tc:'Zamień dowolny film w GIF: wybierz dwie najlepsze sekundy i zrób naklejkę.',ti:'Przeciągnij krawędzie, żeby wybrać fragment',sec:'s',
      xh:'Dodaj tekst',xc:'Napisz swoje słowa na naklejce i wybierz czcionkę oraz kolor.',xw:['Hahaha','Dzień dobry','Ale słodkie!'],
      fh:'Ozdobne litery',fc:'Wpisz imię, wybierz styl i skopiuj jednym dotknięciem.',fn:['Zosia','Kuba','Julia'],
      lh:'Numer na link',lc:'Napisz na dowolny numer bez zapisywania go w kontaktach.',lp:'Numer telefonu',lm:'Wiadomość (opcjonalnie)',lv:'Cześć',lo:'Otwórz',
      sh:'Zapisywanie statusów',sc:'Zapisuj zdjęcia i filmy ze statusów, które ci się podobają.',ss:'Zapisano w galerii'},
    ro: {dl:'Descarcă aplicația gratuit',tap:'Atinge un sticker ca să-l trimiți',done:'Gata',
      ct:'Fă-ți stickerul animat în câteva secunde',cs:'Încearcă acum: atinge orice sticker de sub telefon și vezi cum ajunge.',c1:'Alege un GIF sau un video din telefon',c2:'Taie secvența și adaugă textul tău',c3:'Adaugă-l și trimite-l prietenilor',
      nm:'Ioana',on:'online',ty:'scrie...',hi:'Uite ce sticker',me:'Haha, super!',rp:['Hahaha, tare!','De unde îl ai?','L-am făcut eu','Mai trimite unul'],
      bt:'Scoate fundalul dintr-o atingere',bs:'Trage bara și vezi diferența: carourile înseamnă că fundalul e acum transparent.',b1:'Alege o poză sau un GIF',b2:'Atinge „Auto" și fundalul dispare',b3:'Retușează cu radiera și fă-l sticker',bh:'Șterge fundalul',bb:'Înainte',ba:'După',au:'Auto',
      th:'Taie video',tc:'Transformă orice video în GIF: alege cele mai bune două secunde și fă-l sticker.',ti:'Trage de margini ca să alegi secvența',sec:'s',
      xh:'Adaugă text',xc:'Scrie-ți cuvintele pe sticker și alege fontul și culoarea.',xw:['Hahaha','Bună dimineața','Ce drăguț!'],
      fh:'Scris frumos',fc:'Scrie-ți numele, alege un stil și copiază-l dintr-o atingere.',fn:['Ioana','Andrei','Maria'],
      lh:'Număr în link',lc:'Scrie oricărui număr fără să-l salvezi în contacte.',lp:'Număr de telefon',lm:'Mesaj (opțional)',lv:'Salut',lo:'Deschide',
      sh:'Salvare statusuri',sc:'Salvează pozele și clipurile din statusuri care îți plac.',ss:'Salvat în galerie'},
    sv: {dl:'Ladda ner appen gratis',tap:'Tryck på ett klistermärke för att skicka',done:'Klar',
      ct:'Gör ditt animerade klistermärke på några sekunder',cs:'Testa direkt: tryck på ett klistermärke under telefonen och se hur det kommer fram.',c1:'Välj en GIF eller video från telefonen',c2:'Klipp sekvensen och lägg till text',c3:'Lägg till och skicka till dina vänner',
      nm:'Elsa',on:'online',ty:'skriver...',hi:'Kolla det här klistermärket',me:'Haha, älskar det!',rp:['Hahaha, så bra!','Var hittade du den?','Gjorde den själv','Skicka en till'],
      bt:'Ta bort bakgrunden med ett tryck',bs:'Dra i stapeln och se skillnaden: rutmönstret betyder att bakgrunden nu är genomskinlig.',b1:'Välj ett foto eller en GIF',b2:'Tryck på ”Auto” så försvinner bakgrunden',b3:'Finjustera med suddet och gör ett klistermärke',bh:'Ta bort bakgrund',bb:'Före',ba:'Efter',au:'Auto',
      th:'Klipp video',tc:'Gör vilken video som helst till en GIF: välj de bästa två sekunderna och gör ett klistermärke.',ti:'Dra i kanterna för att välja klipp',sec:'s',
      xh:'Lägg till text',xc:'Skriv dina ord på klistermärket och välj typsnitt och färg.',xw:['Hahaha','God morgon','Så gulligt!'],
      fh:'Snygg text',fc:'Skriv ditt namn, välj en stil och kopiera med ett tryck.',fn:['Elsa','Liam','Alice'],
      lh:'Nummer till länk',lc:'Skriv till vilket nummer som helst utan att spara det i kontakterna.',lp:'Telefonnummer',lm:'Meddelande (valfritt)',lv:'Hej',lo:'Öppna',
      sh:'Spara status',sc:'Spara statusbilder och videor som du gillar.',ss:'Sparat i galleriet'},
    vi: {dl:'Tải ứng dụng miễn phí',tap:'Chạm vào sticker để gửi',done:'Xong',
      ct:'Làm sticker động chỉ trong vài giây',cs:'Thử ngay: chạm vào sticker bất kỳ bên dưới điện thoại và xem nó được gửi đi.',c1:'Chọn GIF hoặc video trong máy',c2:'Cắt đoạn clip và thêm chữ',c3:'Thêm vào và gửi cho bạn bè',
      nm:'Linh',on:'đang hoạt động',ty:'đang soạn tin...',hi:'Xem sticker này nè',me:'Haha, thích quá!',rp:['Hahaha, hay ghê!','Lấy ở đâu vậy?','Tự làm đó','Gửi thêm cái nữa đi'],
      bt:'Xóa phông chỉ với một chạm',bs:'Kéo thanh trượt để thấy khác biệt: ô caro nghĩa là phông nền đã trong suốt.',b1:'Chọn ảnh hoặc GIF',b2:'Chạm "Tự động" là phông nền biến mất',b3:'Chỉnh bằng cục tẩy rồi biến thành sticker',bh:'Xóa phông',bb:'Trước',ba:'Sau',au:'Tự động',
      th:'Cắt video',tc:'Biến video bất kỳ thành GIF: chọn hai giây đẹp nhất và làm sticker.',ti:'Kéo hai đầu để chọn đoạn',sec:'giây',
      xh:'Thêm chữ',xc:'Viết chữ lên sticker, chọn phông chữ và màu sắc.',xw:['Hahaha','Chào buổi sáng','Dễ thương quá!'],
      fh:'Chữ kiểu',fc:'Nhập tên, chọn kiểu chữ và sao chép chỉ với một chạm.',fn:['Linh','Minh','Lan'],
      lh:'Số thành link',lc:'Nhắn tin cho bất kỳ số nào mà không cần lưu danh bạ.',lp:'Số điện thoại',lm:'Tin nhắn (không bắt buộc)',lv:'Chào bạn',lo:'Mở',
      sh:'Lưu trạng thái',sc:'Lưu ảnh và video trạng thái mà bạn thích.',ss:'Đã lưu vào thư viện'},
    th: {dl:'ดาวน์โหลดแอปฟรี',tap:'แตะสติกเกอร์เพื่อส่ง',done:'เสร็จ',
      ct:'ทำสติกเกอร์ดุ๊กดิ๊กได้ในไม่กี่วินาที',cs:'ลองเลย: แตะสติกเกอร์ใต้มือถือแล้วดูว่ามันส่งไปยังไง',c1:'เลือก GIF หรือวิดีโอจากมือถือ',c2:'ตัดคลิปแล้วใส่ข้อความ',c3:'เพิ่มแล้วส่งให้เพื่อน',
      nm:'มายด์',on:'ออนไลน์',ty:'กำลังพิมพ์...',hi:'ดูสติกเกอร์นี้สิ',me:'555 ชอบมาก!',rp:['5555 ดีมาก!','ไปเอามาจากไหน?','ทำเองเลย','ส่งมาอีกอัน'],
      bt:'ลบพื้นหลังได้ในแตะเดียว',bs:'เลื่อนแถบแล้วดูความต่าง: ลายตารางหมายความว่าพื้นหลังโปร่งใสแล้ว',b1:'เลือกรูปหรือ GIF',b2:'แตะ "อัตโนมัติ" พื้นหลังก็หายไป',b3:'เก็บรายละเอียดด้วยยางลบแล้วทำเป็นสติกเกอร์',bh:'ลบพื้นหลัง',bb:'ก่อน',ba:'หลัง',au:'อัตโนมัติ',
      th:'ตัดวิดีโอ',tc:'เปลี่ยนวิดีโอเป็น GIF: เลือกสองวินาทีที่ดีที่สุดแล้วทำเป็นสติกเกอร์',ti:'ลากขอบเพื่อเลือกช่วงคลิป',sec:'วิ',
      xh:'ใส่ข้อความ',xc:'เขียนข้อความบนสติกเกอร์ แล้วเลือกฟอนต์กับสี',xw:['5555','อรุณสวัสดิ์','น่ารักจัง!'],
      fh:'ตัวอักษรสวยๆ',fc:'พิมพ์ชื่อ เลือกสไตล์ แล้วคัดลอกได้ในแตะเดียว',fn:['Mind','Beam','Fern'],
      lh:'เบอร์เป็นลิงก์',lc:'ส่งข้อความหาเบอร์ไหนก็ได้โดยไม่ต้องบันทึกรายชื่อ',lp:'เบอร์โทร',lm:'ข้อความ (ไม่บังคับ)',lv:'สวัสดี',lo:'เปิด',
      sh:'บันทึกสถานะ',sc:'เก็บรูปและวิดีโอจากสถานะที่คุณชอบ',ss:'บันทึกลงแกลเลอรีแล้ว'},
    uk: {dl:'Завантажити застосунок безкоштовно',tap:'Торкніться стікера, щоб надіслати',done:'Готово',
      ct:'Створіть анімований стікер за секунди',cs:'Спробуйте вже зараз: торкніться стікера під телефоном і подивіться, як він прийде.',c1:'Виберіть GIF або відео з телефона',c2:'Обріжте фрагмент і додайте текст',c3:'Додайте й надішліть друзям',
      nm:'Оля',on:'у мережі',ty:'друкує...',hi:'Глянь, який стікер',me:'Ахах, клас!',rp:['Ахаха, вогонь!','Де ти його взяв?','Сам зробив','Скинь ще один'],
      bt:'Приберіть фон одним дотиком',bs:'Потягніть смужку й порівняйте: клітинка означає, що фон тепер прозорий.',b1:'Виберіть фото або GIF',b2:'Торкніться «Авто», і фон зникне',b3:'Підправте гумкою та зробіть стікер',bh:'Видалити фон',bb:'До',ba:'Після',au:'Авто',
      th:'Обрізати відео',tc:'Перетворіть будь-яке відео на GIF: виберіть дві найкращі секунди й зробіть стікер.',ti:'Потягніть краї, щоб вибрати фрагмент',sec:'с',
      xh:'Додати текст',xc:'Напишіть свої слова на стікері та виберіть шрифт і колір.',xw:['Ахаха','Доброго ранку','Яка милота!'],
      fh:'Гарний шрифт',fc:'Введіть ім\'я, виберіть стиль і скопіюйте одним дотиком.',fn:['Olya','Taras','Sofiia'],
      lh:'Номер у посилання',lc:'Пишіть на будь-який номер, не зберігаючи його в контактах.',lp:'Номер телефону',lm:'Повідомлення (необов\'язково)',lv:'Привіт',lo:'Відкрити',
      sh:'Збереження статусів',sc:'Зберігайте фото й відео зі статусів, які вам сподобалися.',ss:'Збережено в галерею'},
    cs: {dl:'Stáhnout aplikaci zdarma',tap:'Klepnutím na samolepku ji pošlete',done:'Hotovo',
      ct:'Vytvořte animovanou samolepku za pár vteřin',cs:'Vyzkoušejte to hned: klepněte na samolepku pod telefonem a sledujte, jak dorazí.',c1:'Vyberte GIF nebo video z telefonu',c2:'Ořízněte klip a přidejte text',c3:'Přidejte ji a pošlete kamarádům',
      nm:'Tereza',on:'online',ty:'píše...',hi:'Koukni na tuhle samolepku',me:'Haha, super!',rp:['Hahaha, bomba!','Kde jsi ji vzal?','Udělal jsem si ji sám','Pošli další'],
      bt:'Odstraňte pozadí jedním klepnutím',bs:'Posuňte lištu a uvidíte rozdíl: šachovnice znamená, že pozadí je teď průhledné.',b1:'Vyberte fotku nebo GIF',b2:'Klepněte na „Auto" a pozadí zmizí',b3:'Dolaďte gumou a udělejte z toho samolepku',bh:'Odstranit pozadí',bb:'Před',ba:'Po',au:'Auto',
      th:'Oříznout video',tc:'Udělejte z jakéhokoli videa GIF: vyberte dvě nejlepší vteřiny a vytvořte samolepku.',ti:'Táhněte okraje a vyberte úsek',sec:'s',
      xh:'Přidat text',xc:'Napište na samolepku svoje slova a vyberte písmo a barvu.',xw:['Hahaha','Dobré ráno','To je roztomilé!'],
      fh:'Ozdobné písmo',fc:'Napište své jméno, vyberte styl a zkopírujte ho jedním klepnutím.',fn:['Tereza','Jakub','Eliška'],
      lh:'Číslo na odkaz',lc:'Napište na jakékoli číslo, aniž byste si ho ukládali do kontaktů.',lp:'Telefonní číslo',lm:'Zpráva (nepovinné)',lv:'Ahoj',lo:'Otevřít',
      sh:'Ukládání statusů',sc:'Uložte si fotky a videa ze statusů, které se vám líbí.',ss:'Uloženo do galerie'},
    sk: {dl:'Stiahnuť aplikáciu zadarmo',tap:'Ťuknutím na nálepku ju pošlete',done:'Hotovo',
      ct:'Vytvorte animovanú nálepku za pár sekúnd',cs:'Vyskúšajte to hneď: ťuknite na nálepku pod telefónom a pozrite, ako príde.',c1:'Vyberte GIF alebo video z telefónu',c2:'Orežte klip a pridajte text',c3:'Pridajte ju a pošlite kamarátom',
      nm:'Zuzka',on:'online',ty:'píše...',hi:'Pozri na túto nálepku',me:'Haha, super!',rp:['Hahaha, bomba!','Kde si ju zohnal?','Spravil som si ju sám','Pošli ďalšiu'],
      bt:'Odstráňte pozadie jedným ťuknutím',bs:'Posuňte lištu a uvidíte rozdiel: šachovnica znamená, že pozadie je teraz priehľadné.',b1:'Vyberte fotku alebo GIF',b2:'Ťuknite na „Auto" a pozadie zmizne',b3:'Dolaďte gumou a spravte z toho nálepku',bh:'Odstrániť pozadie',bb:'Pred',ba:'Po',au:'Auto',
      th:'Orezať video',tc:'Spravte z akéhokoľvek videa GIF: vyberte dve najlepšie sekundy a vytvorte nálepku.',ti:'Potiahnite okraje a vyberte úsek',sec:'s',
      xh:'Pridať text',xc:'Napíšte na nálepku svoje slová a vyberte písmo a farbu.',xw:['Hahaha','Dobré ráno','To je zlaté!'],
      fh:'Ozdobné písmo',fc:'Napíšte svoje meno, vyberte štýl a skopírujte ho jedným ťuknutím.',fn:['Zuzka','Matej','Lucia'],
      lh:'Číslo na odkaz',lc:'Napíšte na akékoľvek číslo bez toho, aby ste si ho ukladali do kontaktov.',lp:'Telefónne číslo',lm:'Správa (nepovinné)',lv:'Ahoj',lo:'Otvoriť',
      sh:'Ukladanie statusov',sc:'Uložte si fotky a videá zo statusov, ktoré sa vám páčia.',ss:'Uložené do galérie'},
    hu: {dl:'Töltsd le ingyen az appot',tap:'Koppints egy matricára a küldéshez',done:'Kész',
      ct:'Készíts mozgó matricát pár másodperc alatt',cs:'Próbáld ki most: koppints bármelyik matricára a telefon alatt, és nézd meg, hogyan érkezik meg.',c1:'Válassz egy GIF-et vagy videót a telefonodról',c2:'Vágd ki a részletet, és írj rá',c3:'Add hozzá, és küldd el a barátaidnak',
      nm:'Anna',on:'elérhető',ty:'ír...',hi:'Nézd ezt a matricát',me:'Haha, imádom!',rp:['Hahaha, de jó!','Honnan szedted?','Én csináltam','Küldj még egyet'],
      bt:'Háttér eltávolítása egy koppintással',bs:'Húzd el a csúszkát, és nézd a különbséget: a sakktábla azt jelenti, hogy a háttér már átlátszó.',b1:'Válassz egy fotót vagy GIF-et',b2:'Koppints az „Auto" gombra, és eltűnik a háttér',b3:'Javítsd ki a radírral, és legyen belőle matrica',bh:'Háttér törlése',bb:'Előtte',ba:'Utána',au:'Auto',
      th:'Videó vágása',tc:'Bármilyen videóból GIF-et csinálhatsz: válaszd ki a legjobb két másodpercet, és legyen belőle matrica.',ti:'Húzd a széleket a részlet kiválasztásához',sec:'mp',
      xh:'Szöveg hozzáadása',xc:'Írd rá a saját szavaidat a matricára, és válassz betűtípust és színt.',xw:['Hahaha','Jó reggelt','De cuki!'],
      fh:'Díszes betűk',fc:'Írd be a neved, válassz stílust, és másold ki egy koppintással.',fn:['Anna','Bence','Réka'],
      lh:'Számból link',lc:'Írj bármelyik számra anélkül, hogy elmentenéd a névjegyeid közé.',lp:'Telefonszám',lm:'Üzenet (nem kötelező)',lv:'Szia',lo:'Megnyitás',
      sh:'Állapotmentő',sc:'Mentsd el az állapotokból a tetsző fotókat és videókat.',ss:'Mentve a galériába'},
    el: {dl:'Κατέβασε την εφαρμογή δωρεάν',tap:'Πάτα ένα αυτοκόλλητο για να το στείλεις',done:'Έτοιμο',
      ct:'Φτιάξε κινούμενο αυτοκόλλητο σε λίγα δευτερόλεπτα',cs:'Δοκίμασέ το τώρα: πάτα όποιο αυτοκόλλητο θες κάτω από το κινητό και δες πώς φτάνει.',c1:'Διάλεξε GIF ή βίντεο από το κινητό σου',c2:'Κόψε το κομμάτι και πρόσθεσε κείμενο',c3:'Πρόσθεσέ το και στείλ\' το στους φίλους σου',
      nm:'Μαρία',on:'συνδεδεμένη',ty:'γράφει...',hi:'Δες αυτό το αυτοκόλλητο',me:'Χαχα, τέλειο!',rp:['Χαχαχα, φοβερό!','Πού το βρήκες;','Το έφτιαξα μόνος μου','Στείλε κι άλλο'],
      bt:'Αφαίρεσε το φόντο με ένα πάτημα',bs:'Σύρε τη μπάρα και δες τη διαφορά: τα τετραγωνάκια σημαίνουν ότι το φόντο είναι πλέον διάφανο.',b1:'Διάλεξε φωτογραφία ή GIF',b2:'Πάτα «Αυτόματα» και το φόντο φεύγει',b3:'Διόρθωσε με τη γόμα και κάν\' το αυτοκόλλητο',bh:'Αφαίρεση φόντου',bb:'Πριν',ba:'Μετά',au:'Αυτόματα',
      th:'Κόψιμο βίντεο',tc:'Κάνε όποιο βίντεο θες GIF: διάλεξε τα δύο καλύτερα δευτερόλεπτα και φτιάξε αυτοκόλλητο.',ti:'Σύρε τις άκρες για να διαλέξεις κομμάτι',sec:'δ',
      xh:'Προσθήκη κειμένου',xc:'Γράψε τα λόγια σου πάνω στο αυτοκόλλητο και διάλεξε γραμματοσειρά και χρώμα.',xw:['Χαχαχα','Καλημέρα','Τι γλυκό!'],
      fh:'Ωραία γράμματα',fc:'Γράψε το όνομά σου, διάλεξε στυλ και αντίγραψέ το με ένα πάτημα.',fn:['Maria','Giorgos','Eleni'],
      lh:'Αριθμός σε σύνδεσμο',lc:'Στείλε μήνυμα σε όποιον αριθμό θες χωρίς να τον αποθηκεύσεις στις επαφές.',lp:'Αριθμός τηλεφώνου',lm:'Μήνυμα (προαιρετικό)',lv:'Γεια',lo:'Άνοιγμα',
      sh:'Αποθήκευση status',sc:'Κράτα τις φωτογραφίες και τα βίντεο από τα status που σου αρέσουν.',ss:'Αποθηκεύτηκε στη συλλογή'},
    bg: {dl:'Изтегли приложението безплатно',tap:'Докосни стикер, за да го пратиш',done:'Готово',
      ct:'Направи анимиран стикер за секунди',cs:'Пробвай сега: докосни някой стикер под телефона и виж как пристига.',c1:'Избери GIF или видео от телефона',c2:'Изрежи клипа и добави текст',c3:'Добави го и го прати на приятели',
      nm:'Мария',on:'на линия',ty:'пише...',hi:'Виж този стикер',me:'Хаха, супер!',rp:['Хахаха, страхотен!','Откъде го взе?','Сам го направих','Прати още един'],
      bt:'Махни фона с едно докосване',bs:'Плъзни лентата и виж разликата: квадратчетата значат, че фонът вече е прозрачен.',b1:'Избери снимка или GIF',b2:'Докосни „Авто" и фонът изчезва',b3:'Оправи детайлите с гумата и го направи стикер',bh:'Премахване на фон',bb:'Преди',ba:'След',au:'Авто',
      th:'Изрязване на видео',tc:'Превърни всяко видео в GIF: избери най-хубавите две секунди и го направи стикер.',ti:'Плъзни краищата, за да избереш откъса',sec:'с',
      xh:'Добави текст',xc:'Напиши своите думи върху стикера и избери шрифт и цвят.',xw:['Хахаха','Добро утро','Колко сладко!'],
      fh:'Красиви букви',fc:'Напиши името си, избери стил и го копирай с едно докосване.',fn:['Maria','Georgi','Elena'],
      lh:'Номер в линк',lc:'Пиши на всеки номер, без да го записваш в контактите.',lp:'Телефонен номер',lm:'Съобщение (по желание)',lv:'Здравей',lo:'Отвори',
      sh:'Запазване на статуси',sc:'Запазвай снимките и видеата от статуси, които ти харесват.',ss:'Запазено в галерията'},
    da: {dl:'Hent appen gratis',tap:'Tryk på et klistermærke for at sende det',done:'Færdig',
      ct:'Lav dit animerede klistermærke på få sekunder',cs:'Prøv det nu: tryk på et klistermærke under telefonen, og se det komme frem.',c1:'Vælg en GIF eller video fra din telefon',c2:'Klip sekvensen til og tilføj tekst',c3:'Tilføj det, og send det til dine venner',
      nm:'Freja',on:'online',ty:'skriver...',hi:'Se lige det her klistermærke',me:'Haha, elsker det!',rp:['Hahaha, så godt!','Hvor har du den fra?','Jeg har lavet den selv','Send en til'],
      bt:'Fjern baggrunden med ét tryk',bs:'Træk i bjælken og se forskellen: ternene betyder, at baggrunden nu er gennemsigtig.',b1:'Vælg et foto eller en GIF',b2:'Tryk på "Auto", så forsvinder baggrunden',b3:'Ret til med viskelæderet, og lav det til et klistermærke',bh:'Fjern baggrund',bb:'Før',ba:'Efter',au:'Auto',
      th:'Klip video',tc:'Lav enhver video om til en GIF: vælg de to bedste sekunder, og lav et klistermærke.',ti:'Træk i kanterne for at vælge klippet',sec:'s',
      xh:'Tilføj tekst',xc:'Skriv dine ord på klistermærket, og vælg skrifttype og farve.',xw:['Hahaha','Godmorgen','Hvor er den sød!'],
      fh:'Pæn skrift',fc:'Skriv dit navn, vælg en stil, og kopier den med ét tryk.',fn:['Freja','William','Ida'],
      lh:'Nummer til link',lc:'Skriv til et hvilket som helst nummer uden at gemme det i dine kontakter.',lp:'Telefonnummer',lm:'Besked (valgfri)',lv:'Hej',lo:'Åbn',
      sh:'Gem status',sc:'Gem de statusbilleder og -videoer, du kan lide.',ss:'Gemt i galleriet'},
    no: {dl:'Last ned appen gratis',tap:'Trykk på et klistremerke for å sende det',done:'Ferdig',
      ct:'Lag ditt animerte klistremerke på noen sekunder',cs:'Prøv nå: trykk på et klistremerke under telefonen og se det komme fram.',c1:'Velg en GIF eller video fra telefonen',c2:'Klipp sekvensen og legg til tekst',c3:'Legg det til og send det til vennene dine',
      nm:'Nora',on:'pålogget',ty:'skriver...',hi:'Se på dette klistremerket',me:'Haha, elsker det!',rp:['Hahaha, så bra!','Hvor fant du den?','Jeg lagde den selv','Send en til'],
      bt:'Fjern bakgrunnen med ett trykk',bs:'Dra i linjen og se forskjellen: rutemønsteret betyr at bakgrunnen nå er gjennomsiktig.',b1:'Velg et bilde eller en GIF',b2:'Trykk på «Auto», så forsvinner bakgrunnen',b3:'Finpuss med viskelæret og lag et klistremerke',bh:'Fjern bakgrunn',bb:'Før',ba:'Etter',au:'Auto',
      th:'Klipp video',tc:'Gjør hvilken som helst video om til en GIF: velg de to beste sekundene og lag et klistremerke.',ti:'Dra i kantene for å velge klippet',sec:'s',
      xh:'Legg til tekst',xc:'Skriv ordene dine på klistremerket, og velg skrift og farge.',xw:['Hahaha','God morgen','Så søtt!'],
      fh:'Fin skrift',fc:'Skriv navnet ditt, velg en stil og kopier den med ett trykk.',fn:['Nora','Jakob','Emma'],
      lh:'Nummer til lenke',lc:'Send melding til hvilket som helst nummer uten å lagre det i kontaktene.',lp:'Telefonnummer',lm:'Melding (valgfritt)',lv:'Hei',lo:'Åpne',
      sh:'Lagre status',sc:'Lagre statusbildene og -videoene du liker.',ss:'Lagret i galleriet'},
    fi: {dl:'Lataa sovellus ilmaiseksi',tap:'Lähetä tarra napauttamalla',done:'Valmis',
      ct:'Tee liikkuva tarra sekunneissa',cs:'Kokeile heti: napauta mitä tahansa tarraa puhelimen alla ja katso, miten se tulee perille.',c1:'Valitse GIF tai video puhelimesta',c2:'Rajaa pätkä ja lisää tekstiä',c3:'Lisää se ja lähetä kavereille',
      nm:'Aino',on:'paikalla',ty:'kirjoittaa...',hi:'Katso tätä tarraa',me:'Haha, ihana!',rp:['Hahaha, mahtava!','Mistä sait sen?','Tein sen itse','Lähetä toinen'],
      bt:'Poista tausta yhdellä napautuksella',bs:'Vedä palkkia ja katso ero: ruudukko tarkoittaa, että tausta on nyt läpinäkyvä.',b1:'Valitse kuva tai GIF',b2:'Napauta "Auto", niin tausta katoaa',b3:'Viimeistele pyyhekumilla ja tee siitä tarra',bh:'Poista tausta',bb:'Ennen',ba:'Jälkeen',au:'Auto',
      th:'Rajaa video',tc:'Tee mistä tahansa videosta GIF: valitse kaksi parasta sekuntia ja tee siitä tarra.',ti:'Valitse pätkä vetämällä reunoja',sec:'s',
      xh:'Lisää teksti',xc:'Kirjoita omat sanasi tarraan ja valitse fontti ja väri.',xw:['Hahaha','Huomenta','Niin söpö!'],
      fh:'Koristeteksti',fc:'Kirjoita nimesi, valitse tyyli ja kopioi se yhdellä napautuksella.',fn:['Aino','Eetu','Helmi'],
      lh:'Numerosta linkki',lc:'Lähetä viesti mihin tahansa numeroon tallentamatta sitä yhteystietoihin.',lp:'Puhelinnumero',lm:'Viesti (valinnainen)',lv:'Moi',lo:'Avaa',
      sh:'Tilojen tallennus',sc:'Tallenna tilapäivitysten kuvat ja videot, joista pidät.',ss:'Tallennettu galleriaan'},
    ms: {dl:'Muat turun aplikasi percuma',tap:'Ketik pelekat untuk hantar',done:'Siap',
      ct:'Buat pelekat bergerak dalam beberapa saat',cs:'Cuba sekarang: ketik mana-mana pelekat di bawah telefon dan tengok ia sampai.',c1:'Pilih GIF atau video dari telefon',c2:'Potong klip dan tambah teks',c3:'Tambah dan hantar kepada kawan-kawan',
      nm:'Aisyah',on:'dalam talian',ty:'sedang menaip...',hi:'Tengok pelekat ni',me:'Haha, suka sangat!',rp:['Hahaha, best gila!','Dapat dari mana?','Buat sendiri','Hantar lagi satu'],
      bt:'Buang latar dengan satu ketikan',bs:'Seret bar dan lihat bezanya: corak petak bermaksud latar sudah lutsinar.',b1:'Pilih gambar atau GIF',b2:'Ketik "Auto" dan latar hilang',b3:'Kemas dengan pemadam dan jadikan pelekat',bh:'Buang latar',bb:'Sebelum',ba:'Selepas',au:'Auto',
      th:'Potong video',tc:'Tukar apa-apa video jadi GIF: pilih dua saat terbaik dan jadikan pelekat.',ti:'Seret hujung untuk pilih klip',sec:'saat',
      xh:'Tambah teks',xc:'Tulis kata-kata anda pada pelekat dan pilih fon serta warna.',xw:['Hahaha','Selamat pagi','Comelnya!'],
      fh:'Tulisan cantik',fc:'Taip nama anda, pilih gaya dan salin dengan satu ketikan.',fn:['Aisyah','Adam','Hana'],
      lh:'Nombor ke pautan',lc:'Hantar mesej ke mana-mana nombor tanpa simpan dalam kenalan.',lp:'Nombor telefon',lm:'Mesej (pilihan)',lv:'Hai',lo:'Buka',
      sh:'Simpan status',sc:'Simpan gambar dan video status yang anda suka.',ss:'Disimpan ke galeri'},
    ja: {dl:'アプリを無料でダウンロード',tap:'スタンプをタップして送信',done:'完了',
      ct:'動くスタンプを数秒で作成',cs:'さっそく試してみよう：スマホの下のスタンプをタップすると、相手に届く様子が見られます。',c1:'スマホからGIFや動画を選ぶ',c2:'クリップを切り取って文字を入れる',c3:'追加して友だちに送る',
      nm:'ゆい',on:'オンライン',ty:'入力中...',hi:'このスタンプ見て',me:'笑 かわいい！',rp:['www 最高！','どこで見つけたの？','自分で作ったよ','もう一個送って'],
      bt:'ワンタップで背景を削除',bs:'バーをドラッグして違いを確認：市松模様は背景が透明になったことを示します。',b1:'写真かGIFを選ぶ',b2:'「自動」をタップすると背景が消える',b3:'消しゴムで整えてスタンプにする',bh:'背景を削除',bb:'前',ba:'後',au:'自動',
      th:'動画をカット',tc:'どんな動画もGIFに：いちばんいい2秒を選んでスタンプにしよう。',ti:'端をドラッグして範囲を選ぶ',sec:'秒',
      xh:'文字を追加',xc:'スタンプに好きな言葉を書いて、フォントと色を選ぼう。',xw:['www','おはよう','かわいすぎ！'],
      fh:'おしゃれ文字',fc:'名前を入力してスタイルを選び、ワンタップでコピー。',fn:['Yui','Haruto','Sakura'],
      lh:'番号をリンクに',lc:'連絡先に保存しなくても、どの番号にもメッセージを送れます。',lp:'電話番号',lm:'メッセージ（任意）',lv:'こんにちは',lo:'開く',
      sh:'ステータス保存',sc:'気に入ったステータスの写真や動画を保存できます。',ss:'ギャラリーに保存しました'},
    ko: {dl:'앱 무료 다운로드',tap:'스티커를 눌러 보내 보세요',done:'완료',
      ct:'움직이는 스티커를 몇 초 만에 만들기',cs:'지금 바로 해 보세요: 폰 아래 스티커를 누르면 상대에게 도착하는 모습을 볼 수 있어요.',c1:'폰에서 GIF나 동영상을 골라요',c2:'구간을 자르고 글자를 넣어요',c3:'추가해서 친구에게 보내요',
      nm:'지민',on:'온라인',ty:'입력 중...',hi:'이 스티커 봐봐',me:'ㅋㅋ 너무 좋아!',rp:['ㅋㅋㅋ 대박!','어디서 구했어?','내가 직접 만들었어','하나 더 보내줘'],
      bt:'한 번 터치로 배경 지우기',bs:'막대를 밀어서 차이를 보세요: 체크무늬는 배경이 투명해졌다는 뜻이에요.',b1:'사진이나 GIF를 골라요',b2:'"자동"을 누르면 배경이 사라져요',b3:'지우개로 다듬고 스티커로 만들어요',bh:'배경 지우기',bb:'전',ba:'후',au:'자동',
      th:'동영상 자르기',tc:'어떤 동영상이든 GIF로: 가장 좋은 2초를 골라 스티커로 만들어요.',ti:'양 끝을 끌어서 구간을 골라요',sec:'초',
      xh:'글자 넣기',xc:'스티커에 하고 싶은 말을 쓰고 글꼴과 색을 골라요.',xw:['ㅋㅋㅋ','좋은 아침','너무 귀여워!'],
      fh:'예쁜 글씨',fc:'이름을 입력하고 스타일을 고른 뒤 한 번에 복사하세요.',fn:['Jimin','Minjun','Seoyeon'],
      lh:'번호를 링크로',lc:'연락처에 저장하지 않고도 어떤 번호에든 메시지를 보낼 수 있어요.',lp:'전화번호',lm:'메시지 (선택)',lv:'안녕하세요',lo:'열기',
      sh:'상태 저장',sc:'마음에 드는 상태 사진과 동영상을 저장하세요.',ss:'갤러리에 저장됨'},
    zh: {dl:'免费下载应用',tap:'点一下表情包就能发送',done:'完成',
      ct:'几秒钟做出你的动态表情包',cs:'现在就试试：点手机下方的任意表情包，看看它怎么发过去。',c1:'从手机里选一个GIF或视频',c2:'剪出片段，加上文字',c3:'添加后发给朋友',
      nm:'小雨',on:'在线',ty:'正在输入...',hi:'快看这个表情包',me:'哈哈，太喜欢了！',rp:['哈哈哈，绝了！','你从哪儿弄的？','我自己做的','再发一个'],
      bt:'一键去除背景',bs:'拖动滑杆看看区别：棋盘格表示背景已经变透明了。',b1:'选一张照片或GIF',b2:'点「自动」，背景就没了',b3:'用橡皮擦修一修，做成表情包',bh:'去除背景',bb:'之前',ba:'之后',au:'自动',
      th:'剪辑视频',tc:'任何视频都能变成GIF：挑出最精彩的两秒，做成表情包。',ti:'拖动两端选择片段',sec:'秒',
      xh:'添加文字',xc:'在表情包上写下你想说的话，再选字体和颜色。',xw:['哈哈哈','早上好','太可爱了！'],
      fh:'花样字体',fc:'输入你的名字，选一种风格，一键复制。',fn:['Xiaoyu','Hao','Lin'],
      lh:'号码转链接',lc:'不用存进通讯录，也能给任何号码发消息。',lp:'手机号码',lm:'消息（可选）',lv:'你好',lo:'打开',
      sh:'状态保存',sc:'保存你喜欢的状态照片和视频。',ss:'已保存到相册'},
    zt: {dl:'免費下載 App',tap:'點一下貼圖就能傳送',done:'完成',
      ct:'幾秒鐘做出你的動態貼圖',cs:'現在就試試看：點手機下方任何一張貼圖，看看它怎麼傳過去。',c1:'從手機選一個 GIF 或影片',c2:'剪出片段，加上文字',c3:'加入後傳給朋友',
      nm:'小晴',on:'線上',ty:'輸入中...',hi:'你看這張貼圖',me:'哈哈，好喜歡！',rp:['哈哈哈，超讚！','你從哪裡找到的？','我自己做的','再傳一張'],
      bt:'一鍵去背',bs:'拖動滑桿看看差別：棋盤格代表背景已經變透明了。',b1:'選一張照片或 GIF',b2:'點「自動」，背景就不見了',b3:'用橡皮擦修一下，做成貼圖',bh:'去除背景',bb:'之前',ba:'之後',au:'自動',
      th:'剪輯影片',tc:'任何影片都能變成 GIF：挑出最精彩的兩秒，做成貼圖。',ti:'拖動兩端選擇片段',sec:'秒',
      xh:'加入文字',xc:'在貼圖上寫下想說的話，再選字型和顏色。',xw:['哈哈哈','早安','好可愛！'],
      fh:'花式字體',fc:'輸入你的名字，選一種風格，一鍵複製。',fn:['Xiaoqing','Wei','Yu'],
      lh:'號碼轉連結',lc:'不用存進聯絡人，也能傳訊息給任何號碼。',lp:'手機號碼',lm:'訊息（選填）',lv:'你好',lo:'開啟',
      sh:'儲存動態',sc:'儲存你喜歡的動態照片和影片。',ss:'已儲存到相簿'},
    fa: {dl:'دانلود رایگان برنامه',tap:'برای فرستادن، روی یک استیکر بزن',done:'تمام',
      ct:'استیکر متحرک خودت رو در چند ثانیه بساز',cs:'همین حالا امتحان کن: روی یکی از استیکرهای زیر گوشی بزن و ببین چطور می‌رسه.',c1:'یک گیف یا ویدیو از گوشیت انتخاب کن',c2:'تکه‌ی دلخواه رو ببُر و متن اضافه کن',c3:'اضافه‌اش کن و برای دوستات بفرست',
      nm:'سارا',on:'آنلاین',ty:'در حال نوشتن...',hi:'این استیکر رو ببین',me:'خخخ، عالیه!',rp:['خخخخ، محشره!','از کجا آوردیش؟','خودم ساختمش','یکی دیگه بفرست'],
      bt:'حذف پس‌زمینه با یک لمس',bs:'نوار رو بکش و فرق رو ببین: طرح شطرنجی یعنی پس‌زمینه حالا شفاف شده.',b1:'یک عکس یا گیف انتخاب کن',b2:'روی «خودکار» بزن تا پس‌زمینه حذف بشه',b3:'با پاک‌کن مرتبش کن و استیکرش کن',bh:'حذف پس‌زمینه',bb:'قبل',ba:'بعد',au:'خودکار',
      th:'برش ویدیو',tc:'هر ویدیویی رو گیف کن: بهترین دو ثانیه‌اش رو انتخاب کن و استیکرش کن.',ti:'لبه‌ها رو بکش تا تکه رو انتخاب کنی',sec:'ث',
      xh:'افزودن متن',xc:'حرفت رو روی استیکر بنویس و فونت و رنگش رو انتخاب کن.',xw:['خخخخ','صبح بخیر','چه بامزه!'],
      fh:'فونت فانتزی',fc:'اسمت رو بنویس، یک سبک انتخاب کن و با یک لمس کپی کن.',fn:['Sara','Amir','Niloofar'],
      lh:'شماره به لینک',lc:'بدون ذخیره در مخاطبین، به هر شماره‌ای پیام بده.',lp:'شماره موبایل',lm:'پیام (اختیاری)',lv:'سلام',lo:'باز کن',
      sh:'ذخیره وضعیت',sc:'عکس‌ها و ویدیوهای وضعیت که دوست داری رو ذخیره کن.',ss:'در گالری ذخیره شد'},
    ur: {dl:'ایپ مفت ڈاؤن لوڈ کریں',tap:'بھیجنے کے لیے کسی اسٹیکر پر ٹیپ کریں',done:'ہو گیا',
      ct:'چند سیکنڈ میں اپنا متحرک اسٹیکر بنائیں',cs:'ابھی آزمائیں: فون کے نیچے کسی بھی اسٹیکر پر ٹیپ کریں اور دیکھیں وہ کیسے پہنچتا ہے۔',c1:'فون سے کوئی GIF یا ویڈیو چنیں',c2:'کلپ کاٹیں اور اپنے الفاظ لکھیں',c3:'شامل کریں اور دوستوں کو بھیجیں',
      nm:'عائشہ',on:'آن لائن',ty:'لکھ رہی ہیں...',hi:'یہ اسٹیکر دیکھو',me:'ہاہا، زبردست!',rp:['ہاہاہا، کمال ہے!','کہاں سے لیا؟','خود بنایا ہے','ایک اور بھیجو'],
      bt:'ایک ٹیپ میں بیک گراؤنڈ ہٹائیں',bs:'پٹی کھینچیں اور فرق دیکھیں: خانے دار ڈیزائن کا مطلب ہے کہ بیک گراؤنڈ اب شفاف ہے۔',b1:'کوئی تصویر یا GIF چنیں',b2:'«آٹو» پر ٹیپ کریں، بیک گراؤنڈ غائب',b3:'ربڑ سے ٹھیک کریں اور اسٹیکر بنائیں',bh:'بیک گراؤنڈ ہٹائیں',bb:'پہلے',ba:'بعد میں',au:'آٹو',
      th:'ویڈیو کاٹیں',tc:'کسی بھی ویڈیو کو GIF بنائیں: بہترین دو سیکنڈ چنیں اور اسٹیکر بنائیں۔',ti:'کلپ چننے کے لیے کنارے کھینچیں',sec:'سیکنڈ',
      xh:'متن شامل کریں',xc:'اسٹیکر پر اپنے الفاظ لکھیں اور فونٹ اور رنگ چنیں۔',xw:['ہاہاہا','صبح بخیر','کتنا پیارا!'],
      fh:'خوبصورت فونٹ',fc:'اپنا نام لکھیں، اسٹائل چنیں اور ایک ٹیپ میں کاپی کریں۔',fn:['Ayesha','Ali','Hira'],
      lh:'نمبر سے لنک',lc:'نمبر محفوظ کیے بغیر کسی کو بھی میسج کریں۔',lp:'فون نمبر',lm:'میسج (اختیاری)',lv:'السلام علیکم',lo:'کھولیں',
      sh:'اسٹیٹس سیور',sc:'پسندیدہ اسٹیٹس کی تصاویر اور ویڈیوز محفوظ کریں۔',ss:'گیلری میں محفوظ ہو گیا'},
    bn: {dl:'অ্যাপ ফ্রি ডাউনলোড করুন',tap:'পাঠাতে একটি স্টিকারে ট্যাপ করুন',done:'হয়ে গেছে',
      ct:'কয়েক সেকেন্ডে নিজের অ্যানিমেটেড স্টিকার বানান',cs:'এখনই চেষ্টা করুন: ফোনের নিচের যেকোনো স্টিকারে ট্যাপ করুন আর দেখুন কীভাবে পৌঁছায়।',c1:'ফোন থেকে একটি GIF বা ভিডিও বেছে নিন',c2:'ক্লিপ কেটে নিজের কথা লিখুন',c3:'যোগ করে বন্ধুদের পাঠান',
      nm:'নুসরাত',on:'অনলাইন',ty:'লিখছে...',hi:'এই স্টিকারটা দেখো',me:'হাহা, দারুণ!',rp:['হাহাহা, জোস!','কোথায় পেলে?','নিজে বানিয়েছি','আরেকটা পাঠাও'],
      bt:'এক ট্যাপে ব্যাকগ্রাউন্ড সরান',bs:'বারটি টেনে পার্থক্য দেখুন: চেক নকশা মানে ব্যাকগ্রাউন্ড এখন স্বচ্ছ।',b1:'একটি ছবি বা GIF বেছে নিন',b2:'«অটো» চাপুন, ব্যাকগ্রাউন্ড উধাও',b3:'ইরেজার দিয়ে ঠিক করে স্টিকার বানান',bh:'ব্যাকগ্রাউন্ড সরান',bb:'আগে',ba:'পরে',au:'অটো',
      th:'ভিডিও কাটুন',tc:'যেকোনো ভিডিওকে GIF বানান: সেরা দুই সেকেন্ড বেছে স্টিকার বানান।',ti:'ক্লিপ বাছতে প্রান্ত টানুন',sec:'সে',
      xh:'লেখা যোগ করুন',xc:'স্টিকারে নিজের কথা লিখুন, ফন্ট আর রং বেছে নিন।',xw:['হাহাহা','সুপ্রভাত','কী মিষ্টি!'],
      fh:'স্টাইলিশ লেখা',fc:'নিজের নাম লিখুন, একটি স্টাইল বেছে এক ট্যাপে কপি করুন।',fn:['Nusrat','Rafi','Tania'],
      lh:'নম্বর থেকে লিংক',lc:'কন্টাক্টে সেভ না করেই যেকোনো নম্বরে মেসেজ পাঠান।',lp:'ফোন নম্বর',lm:'মেসেজ (ঐচ্ছিক)',lv:'হ্যালো',lo:'খুলুন',
      sh:'স্ট্যাটাস সেভার',sc:'পছন্দের স্ট্যাটাসের ছবি আর ভিডিও সেভ করুন।',ss:'গ্যালারিতে সেভ হয়েছে'},
    fil: {dl:'I-download ang app nang libre',tap:'I-tap ang sticker para ipadala',done:'Tapos',
      ct:'Gumawa ng gumagalaw na sticker sa ilang segundo',cs:'Subukan mo na: i-tap ang kahit anong sticker sa ilalim ng phone at panoorin kung paano ito dumating.',c1:'Pumili ng GIF o video sa phone mo',c2:'I-trim ang clip at lagyan ng text',c3:'I-add at ipadala sa mga kaibigan',
      nm:'Bea',on:'online',ty:'nagta-type...',hi:'Tingnan mo itong sticker',me:'Haha, ang cute!',rp:['Hahaha, grabe ang galing!','Saan mo nakuha?','Ako mismo gumawa','Padalhan mo pa ako'],
      bt:'Tanggalin ang background sa isang tap',bs:'I-drag ang bar at tingnan ang pagkakaiba: ang checkerboard ay ibig sabihing transparent na ang background.',b1:'Pumili ng litrato o GIF',b2:'I-tap ang "Auto" at mawawala ang background',b3:'Ayusin gamit ang eraser at gawing sticker',bh:'Tanggalin ang background',bb:'Bago',ba:'Pagkatapos',au:'Auto',
      th:'I-trim ang video',tc:'Gawing GIF ang kahit anong video: piliin ang pinakamagandang dalawang segundo at gawing sticker.',ti:'I-drag ang mga gilid para pumili ng clip',sec:'s',
      xh:'Magdagdag ng text',xc:'Isulat ang gusto mong sabihin sa sticker at piliin ang font at kulay.',xw:['Hahaha','Magandang umaga','Ang cute!'],
      fh:'Fancy na letra',fc:'I-type ang pangalan mo, pumili ng style at kopyahin sa isang tap.',fn:['Bea','Paolo','Andrea'],
      lh:'Numero papuntang link',lc:'Mag-message sa kahit anong numero nang hindi sine-save sa contacts.',lp:'Numero ng telepono',lm:'Mensahe (opsyonal)',lv:'Hello po',lo:'Buksan',
      sh:'Status saver',sc:'I-save ang mga status na litrato at video na gusto mo.',ss:'Na-save sa gallery'},
    az: {dl:'Tətbiqi pulsuz yüklə',tap:'Göndərmək üçün stikerə toxun',done:'Hazır',
      ct:'Hərəkətli stikerini bir neçə saniyəyə hazırla',cs:'İndi yoxla: telefonun altındakı istənilən stikerə toxun və necə çatdığına bax.',c1:'Telefondan GIF və ya video seç',c2:'Klipi kəs və yazı əlavə et',c3:'Əlavə et və dostlarına göndər',
      nm:'Aysel',on:'onlayn',ty:'yazır...',hi:'Bu stikerə bax',me:'Haha, əladır!',rp:['Hahaha, superdir!','Haradan tapdın?','Özüm düzəltmişəm','Birini də göndər'],
      bt:'Fonu bir toxunuşla sil',bs:'Zolağı sürüşdür və fərqi gör: şahmat naxışı fonun artıq şəffaf olduğunu göstərir.',b1:'Şəkil və ya GIF seç',b2:'"Avto"ya toxun, fon yox olsun',b3:'Pozanla düzəlt və stikerə çevir',bh:'Fonu sil',bb:'Əvvəl',ba:'Sonra',au:'Avto',
      th:'Videonu kəs',tc:'İstənilən videonu GIF-ə çevir: ən yaxşı iki saniyəni seç və stiker et.',ti:'Klipi seçmək üçün kənarları sürüşdür',sec:'san',
      xh:'Yazı əlavə et',xc:'Stikerin üstünə sözlərini yaz, şrift və rəng seç.',xw:['Hahaha','Sabahın xeyir','Nə şirindir!'],
      fh:'Bəzəkli yazı',fc:'Adını yaz, üslub seç və bir toxunuşla kopyala.',fn:['Aysel','Murad','Leyla'],
      lh:'Nömrədən link',lc:'Kontaktlara yadda saxlamadan istənilən nömrəyə yaz.',lp:'Telefon nömrəsi',lm:'Mesaj (istəyə görə)',lv:'Salam',lo:'Aç',
      sh:'Status saxla',sc:'Bəyəndiyin status şəkillərini və videolarını saxla.',ss:'Qalereyaya saxlanıldı'},
    sw: {dl:'Pakua programu bure',tap:'Gusa stika ili kuituma',done:'Tayari',
      ct:'Tengeneza stika inayosonga kwa sekunde chache',cs:'Jaribu sasa: gusa stika yoyote chini ya simu na uone inavyofika.',c1:'Chagua GIF au video kwenye simu yako',c2:'Kata kipande na uongeze maneno',c3:'Iongeze na uitume kwa marafiki',
      nm:'Amani',on:'mtandaoni',ty:'anaandika...',hi:'Angalia stika hii',me:'Haha, nzuri sana!',rp:['Hahaha, safi sana!','Umeipata wapi?','Nimeitengeneza mwenyewe','Nitumie nyingine'],
      bt:'Ondoa mandharinyuma kwa mguso mmoja',bs:'Buruta upau na uone tofauti: miraba inamaanisha mandharinyuma sasa ni angavu.',b1:'Chagua picha au GIF',b2:'Gusa "Otomatiki" na mandharinyuma yanaondoka',b3:'Rekebisha kwa kifutio na uifanye stika',bh:'Ondoa mandharinyuma',bb:'Kabla',ba:'Baada',au:'Otomatiki',
      th:'Kata video',tc:'Geuza video yoyote kuwa GIF: chagua sekunde mbili bora na uifanye stika.',ti:'Buruta kingo kuchagua kipande',sec:'s',
      xh:'Ongeza maandishi',xc:'Andika maneno yako kwenye stika na uchague herufi na rangi.',xw:['Hahaha','Habari za asubuhi','Inapendeza!'],
      fh:'Maandishi ya kupendeza',fc:'Andika jina lako, chagua mtindo na unakili kwa mguso mmoja.',fn:['Amani','Baraka','Neema'],
      lh:'Namba kuwa kiungo',lc:'Tuma ujumbe kwa namba yoyote bila kuihifadhi kwenye anwani.',lp:'Namba ya simu',lm:'Ujumbe (si lazima)',lv:'Habari',lo:'Fungua',
      sh:'Hifadhi status',sc:'Hifadhi picha na video za status unazozipenda.',ss:'Imehifadhiwa kwenye ghala'},
    ta: {dl:'ஆப்பை இலவசமாக பதிவிறக்குங்கள்',tap:'அனுப்ப ஒரு ஸ்டிக்கரைத் தொடுங்கள்',done:'முடிந்தது',
      ct:'சில நொடிகளில் உங்கள் அனிமேஷன் ஸ்டிக்கரை உருவாக்குங்கள்',cs:'இப்போதே முயற்சி செய்யுங்கள்: போனுக்குக் கீழே உள்ள ஏதாவது ஒரு ஸ்டிக்கரைத் தொட்டு அது எப்படிச் சேருகிறது என்று பாருங்கள்.',c1:'போனிலிருந்து GIF அல்லது வீடியோவைத் தேர்ந்தெடுங்கள்',c2:'கிளிப்பை வெட்டி உங்கள் வார்த்தைகளைச் சேருங்கள்',c3:'சேர்த்து நண்பர்களுக்கு அனுப்புங்கள்',
      nm:'பிரியா',on:'ஆன்லைன்',ty:'தட்டச்சு செய்கிறார்...',hi:'இந்த ஸ்டிக்கரைப் பார்',me:'ஹாஹா, சூப்பர்!',rp:['ஹாஹாஹா, செம!','எங்கே கிடைத்தது?','நானே செய்தேன்','இன்னொன்று அனுப்பு'],
      bt:'ஒரே தொடுதலில் பின்னணியை நீக்குங்கள்',bs:'பட்டையை இழுத்து வித்தியாசத்தைப் பாருங்கள்: கட்டம் போட்ட வடிவம் என்றால் பின்னணி இப்போது வெளிப்படையானது.',b1:'ஒரு படம் அல்லது GIF-ஐத் தேர்ந்தெடுங்கள்',b2:'"ஆட்டோ"வைத் தொட்டால் பின்னணி மறையும்',b3:'அழிப்பானால் சரிசெய்து ஸ்டிக்கராக்குங்கள்',bh:'பின்னணி நீக்கம்',bb:'முன்',ba:'பின்',au:'ஆட்டோ',
      th:'வீடியோவை வெட்டு',tc:'எந்த வீடியோவையும் GIF ஆக்குங்கள்: சிறந்த இரண்டு நொடிகளைத் தேர்ந்தெடுத்து ஸ்டிக்கராக்குங்கள்.',ti:'கிளிப்பைத் தேர்ந்தெடுக்க ஓரங்களை இழுங்கள்',sec:'நொ',
      xh:'உரை சேர்',xc:'ஸ்டிக்கரில் உங்கள் வார்த்தைகளை எழுதி, எழுத்துரு மற்றும் நிறத்தைத் தேர்ந்தெடுங்கள்.',xw:['ஹாஹாஹா','காலை வணக்கம்','எவ்வளவு அழகு!'],
      fh:'ஸ்டைலான எழுத்து',fc:'உங்கள் பெயரைத் தட்டச்சு செய்து, ஒரு ஸ்டைலைத் தேர்ந்தெடுத்து ஒரே தொடுதலில் நகலெடுங்கள்.',fn:['Priya','Karthik','Divya'],
      lh:'எண்ணை இணைப்பாக்கு',lc:'தொடர்புகளில் சேமிக்காமலே எந்த எண்ணுக்கும் மெசேஜ் அனுப்புங்கள்.',lp:'போன் எண்',lm:'மெசேஜ் (விருப்பம்)',lv:'வணக்கம்',lo:'திற',
      sh:'ஸ்டேட்டஸ் சேவர்',sc:'பிடித்த ஸ்டேட்டஸ் படங்களையும் வீடியோக்களையும் சேமியுங்கள்.',ss:'கேலரியில் சேமிக்கப்பட்டது'},
    te: {dl:'యాప్‌ను ఉచితంగా డౌన్‌లోడ్ చేయండి',tap:'పంపడానికి ఒక స్టిక్కర్‌ను నొక్కండి',done:'అయింది',
      ct:'కొన్ని సెకన్లలో మీ యానిమేటెడ్ స్టిక్కర్ తయారు చేయండి',cs:'ఇప్పుడే ప్రయత్నించండి: ఫోన్ కింద ఉన్న ఏదైనా స్టిక్కర్‌ను నొక్కి అది ఎలా చేరుతుందో చూడండి.',c1:'ఫోన్ నుండి GIF లేదా వీడియో ఎంచుకోండి',c2:'క్లిప్‌ను కత్తిరించి మీ మాటలు చేర్చండి',c3:'జోడించి స్నేహితులకు పంపండి',
      nm:'స్వాతి',on:'ఆన్‌లైన్',ty:'టైప్ చేస్తోంది...',hi:'ఈ స్టిక్కర్ చూడు',me:'హహ, సూపర్!',rp:['హహహ, అదిరింది!','ఎక్కడ దొరికింది?','నేనే చేశా','ఇంకొకటి పంపు'],
      bt:'ఒక్క టచ్‌తో బ్యాక్‌గ్రౌండ్ తీసేయండి',bs:'బార్‌ను లాగి తేడా చూడండి: చెక్ డిజైన్ అంటే బ్యాక్‌గ్రౌండ్ ఇప్పుడు పారదర్శకంగా ఉంది.',b1:'ఫోటో లేదా GIF ఎంచుకోండి',b2:'"ఆటో" నొక్కితే బ్యాక్‌గ్రౌండ్ పోతుంది',b3:'ఎరేజర్‌తో సరిచేసి స్టిక్కర్‌గా మార్చండి',bh:'బ్యాక్‌గ్రౌండ్ తీసేయండి',bb:'ముందు',ba:'తర్వాత',au:'ఆటో',
      th:'వీడియో కత్తిరించు',tc:'ఏ వీడియోనైనా GIFగా మార్చండి: బెస్ట్ రెండు సెకన్లు ఎంచుకుని స్టిక్కర్ చేయండి.',ti:'క్లిప్ ఎంచుకోవడానికి అంచులను లాగండి',sec:'సె',
      xh:'టెక్స్ట్ జోడించు',xc:'స్టిక్కర్‌పై మీ మాటలు రాసి, ఫాంట్ మరియు రంగు ఎంచుకోండి.',xw:['హహహ','శుభోదయం','ఎంత క్యూట్!'],
      fh:'స్టైలిష్ టెక్స్ట్',fc:'మీ పేరు టైప్ చేసి, స్టైల్ ఎంచుకుని ఒక్క టచ్‌తో కాపీ చేయండి.',fn:['Swathi','Ravi','Lakshmi'],
      lh:'నంబర్ నుండి లింక్',lc:'కాంటాక్ట్‌లలో సేవ్ చేయకుండానే ఏ నంబర్‌కైనా మెసేజ్ పంపండి.',lp:'ఫోన్ నంబర్',lm:'మెసేజ్ (ఐచ్ఛికం)',lv:'నమస్తే',lo:'తెరవండి',
      sh:'స్టేటస్ సేవర్',sc:'నచ్చిన స్టేటస్ ఫోటోలు, వీడియోలు సేవ్ చేసుకోండి.',ss:'గ్యాలరీలో సేవ్ అయింది'},
    ml: {dl:'ആപ്പ് സൗജന്യമായി ഡൗൺലോഡ് ചെയ്യൂ',tap:'അയയ്ക്കാൻ ഒരു സ്റ്റിക്കറിൽ ടാപ്പ് ചെയ്യൂ',done:'കഴിഞ്ഞു',
      ct:'നിമിഷങ്ങൾക്കുള്ളിൽ നിങ്ങളുടെ ആനിമേറ്റഡ് സ്റ്റിക്കർ ഉണ്ടാക്കൂ',cs:'ഇപ്പോൾ തന്നെ നോക്കൂ: ഫോണിന് താഴെയുള്ള ഏതെങ്കിലും സ്റ്റിക്കറിൽ ടാപ്പ് ചെയ്ത് അത് എങ്ങനെ എത്തുന്നുവെന്ന് കാണൂ.',c1:'ഫോണിൽ നിന്ന് GIF അല്ലെങ്കിൽ വീഡിയോ തിരഞ്ഞെടുക്കൂ',c2:'ക്ലിപ്പ് മുറിച്ച് നിങ്ങളുടെ വാക്കുകൾ ചേർക്കൂ',c3:'ചേർത്ത് കൂട്ടുകാർക്ക് അയയ്ക്കൂ',
      nm:'അനു',on:'ഓൺലൈൻ',ty:'ടൈപ്പ് ചെയ്യുന്നു...',hi:'ഈ സ്റ്റിക്കർ നോക്ക്',me:'ഹഹ, കിടിലൻ!',rp:['ഹഹഹ, പൊളി!','എവിടുന്ന് കിട്ടി?','ഞാൻ തന്നെ ഉണ്ടാക്കിയതാ','ഒന്നുകൂടി അയയ്ക്ക്'],
      bt:'ഒറ്റ ടാപ്പിൽ ബാക്ക്ഗ്രൗണ്ട് മാറ്റൂ',bs:'ബാർ വലിച്ച് വ്യത്യാസം കാണൂ: ചതുരക്കള്ളികൾ എന്നാൽ ബാക്ക്ഗ്രൗണ്ട് ഇപ്പോൾ സുതാര്യമാണ്.',b1:'ഒരു ഫോട്ടോയോ GIF-ഓ തിരഞ്ഞെടുക്കൂ',b2:'"ഓട്ടോ" ടാപ്പ് ചെയ്താൽ ബാക്ക്ഗ്രൗണ്ട് പോകും',b3:'ഇറേസർ കൊണ്ട് ശരിയാക്കി സ്റ്റിക്കറാക്കൂ',bh:'ബാക്ക്ഗ്രൗണ്ട് മാറ്റുക',bb:'മുമ്പ്',ba:'ശേഷം',au:'ഓട്ടോ',
      th:'വീഡിയോ മുറിക്കുക',tc:'ഏത് വീഡിയോയും GIF ആക്കൂ: മികച്ച രണ്ട് സെക്കൻഡ് തിരഞ്ഞെടുത്ത് സ്റ്റിക്കറാക്കൂ.',ti:'ക്ലിപ്പ് തിരഞ്ഞെടുക്കാൻ അറ്റങ്ങൾ വലിക്കൂ',sec:'സെ',
      xh:'ടെക്സ്റ്റ് ചേർക്കുക',xc:'സ്റ്റിക്കറിൽ നിങ്ങളുടെ വാക്കുകൾ എഴുതി ഫോണ്ടും നിറവും തിരഞ്ഞെടുക്കൂ.',xw:['ഹഹഹ','സുപ്രഭാതം','എന്ത് ക്യൂട്ട്!'],
      fh:'സ്റ്റൈലിഷ് ടെക്സ്റ്റ്',fc:'പേര് ടൈപ്പ് ചെയ്ത്, സ്റ്റൈൽ തിരഞ്ഞെടുത്ത് ഒറ്റ ടാപ്പിൽ കോപ്പി ചെയ്യൂ.',fn:['Anu','Arjun','Meera'],
      lh:'നമ്പറിൽ നിന്ന് ലിങ്ക്',lc:'കോൺടാക്റ്റിൽ സേവ് ചെയ്യാതെ ഏത് നമ്പറിലേക്കും മെസേജ് അയയ്ക്കൂ.',lp:'ഫോൺ നമ്പർ',lm:'മെസേജ് (ഐച്ഛികം)',lv:'ഹലോ',lo:'തുറക്കുക',
      sh:'സ്റ്റാറ്റസ് സേവർ',sc:'ഇഷ്ടപ്പെട്ട സ്റ്റാറ്റസ് ഫോട്ടോകളും വീഡിയോകളും സേവ് ചെയ്യൂ.',ss:'ഗാലറിയിൽ സേവ് ചെയ്തു'},
    kn: {dl:'ಆ್ಯಪ್ ಉಚಿತವಾಗಿ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ',tap:'ಕಳುಹಿಸಲು ಒಂದು ಸ್ಟಿಕ್ಕರ್ ಮೇಲೆ ಟ್ಯಾಪ್ ಮಾಡಿ',done:'ಆಯಿತು',
      ct:'ಕೆಲವೇ ಸೆಕೆಂಡುಗಳಲ್ಲಿ ನಿಮ್ಮ ಅನಿಮೇಟೆಡ್ ಸ್ಟಿಕ್ಕರ್ ಮಾಡಿ',cs:'ಈಗಲೇ ಪ್ರಯತ್ನಿಸಿ: ಫೋನ್ ಕೆಳಗಿನ ಯಾವುದಾದರೂ ಸ್ಟಿಕ್ಕರ್ ಮೇಲೆ ಟ್ಯಾಪ್ ಮಾಡಿ, ಅದು ಹೇಗೆ ತಲುಪುತ್ತದೆ ಎಂದು ನೋಡಿ.',c1:'ಫೋನ್‌ನಿಂದ GIF ಅಥವಾ ವಿಡಿಯೋ ಆಯ್ಕೆ ಮಾಡಿ',c2:'ಕ್ಲಿಪ್ ಕತ್ತರಿಸಿ ನಿಮ್ಮ ಮಾತುಗಳನ್ನು ಸೇರಿಸಿ',c3:'ಸೇರಿಸಿ ಸ್ನೇಹಿತರಿಗೆ ಕಳುಹಿಸಿ',
      nm:'ಅನನ್ಯ',on:'ಆನ್‌ಲೈನ್',ty:'ಟೈಪ್ ಮಾಡುತ್ತಿದ್ದಾರೆ...',hi:'ಈ ಸ್ಟಿಕ್ಕರ್ ನೋಡು',me:'ಹಹ, ಸೂಪರ್!',rp:['ಹಹಹ, ಸಖತ್!','ಎಲ್ಲಿ ಸಿಕ್ತು?','ನಾನೇ ಮಾಡಿದ್ದು','ಇನ್ನೊಂದು ಕಳಿಸು'],
      bt:'ಒಂದೇ ಟ್ಯಾಪ್‌ನಲ್ಲಿ ಹಿನ್ನೆಲೆ ತೆಗೆಯಿರಿ',bs:'ಪಟ್ಟಿಯನ್ನು ಎಳೆದು ವ್ಯತ್ಯಾಸ ನೋಡಿ: ಚೌಕುಳಿ ವಿನ್ಯಾಸ ಎಂದರೆ ಹಿನ್ನೆಲೆ ಈಗ ಪಾರದರ್ಶಕವಾಗಿದೆ.',b1:'ಫೋಟೋ ಅಥವಾ GIF ಆಯ್ಕೆ ಮಾಡಿ',b2:'"ಆಟೋ" ಟ್ಯಾಪ್ ಮಾಡಿದರೆ ಹಿನ್ನೆಲೆ ಮಾಯ',b3:'ಎರೇಸರ್‌ನಿಂದ ಸರಿಪಡಿಸಿ ಸ್ಟಿಕ್ಕರ್ ಮಾಡಿ',bh:'ಹಿನ್ನೆಲೆ ತೆಗೆಯಿರಿ',bb:'ಮೊದಲು',ba:'ನಂತರ',au:'ಆಟೋ',
      th:'ವಿಡಿಯೋ ಕತ್ತರಿಸಿ',tc:'ಯಾವುದೇ ವಿಡಿಯೋವನ್ನು GIF ಮಾಡಿ: ಅತ್ಯುತ್ತಮ ಎರಡು ಸೆಕೆಂಡು ಆಯ್ಕೆ ಮಾಡಿ ಸ್ಟಿಕ್ಕರ್ ಮಾಡಿ.',ti:'ಕ್ಲಿಪ್ ಆಯ್ಕೆಗೆ ಅಂಚುಗಳನ್ನು ಎಳೆಯಿರಿ',sec:'ಸೆ',
      xh:'ಪಠ್ಯ ಸೇರಿಸಿ',xc:'ಸ್ಟಿಕ್ಕರ್ ಮೇಲೆ ನಿಮ್ಮ ಮಾತುಗಳನ್ನು ಬರೆದು ಫಾಂಟ್ ಮತ್ತು ಬಣ್ಣ ಆಯ್ಕೆ ಮಾಡಿ.',xw:['ಹಹಹ','ಶುಭೋದಯ','ಎಷ್ಟು ಮುದ್ದಾಗಿದೆ!'],
      fh:'ಸ್ಟೈಲಿಷ್ ಅಕ್ಷರ',fc:'ನಿಮ್ಮ ಹೆಸರು ಟೈಪ್ ಮಾಡಿ, ಸ್ಟೈಲ್ ಆಯ್ಕೆ ಮಾಡಿ, ಒಂದೇ ಟ್ಯಾಪ್‌ನಲ್ಲಿ ಕಾಪಿ ಮಾಡಿ.',fn:['Ananya','Rahul','Kavya'],
      lh:'ನಂಬರ್‌ನಿಂದ ಲಿಂಕ್',lc:'ಕಾಂಟ್ಯಾಕ್ಟ್‌ನಲ್ಲಿ ಸೇವ್ ಮಾಡದೆ ಯಾವುದೇ ನಂಬರ್‌ಗೆ ಮೆಸೇಜ್ ಮಾಡಿ.',lp:'ಫೋನ್ ನಂಬರ್',lm:'ಮೆಸೇಜ್ (ಐಚ್ಛಿಕ)',lv:'ನಮಸ್ಕಾರ',lo:'ತೆರೆಯಿರಿ',
      sh:'ಸ್ಟೇಟಸ್ ಸೇವರ್',sc:'ಇಷ್ಟವಾದ ಸ್ಟೇಟಸ್ ಫೋಟೋ ಮತ್ತು ವಿಡಿಯೋಗಳನ್ನು ಸೇವ್ ಮಾಡಿ.',ss:'ಗ್ಯಾಲರಿಯಲ್ಲಿ ಸೇವ್ ಆಯಿತು'},
    mr: {dl:'अ‍ॅप मोफत डाउनलोड करा',tap:'पाठवण्यासाठी स्टिकरवर टॅप करा',done:'झाले',
      ct:'काही सेकंदांत तुमचा अ‍ॅनिमेटेड स्टिकर बनवा',cs:'आत्ताच करून बघा: फोनखालच्या कोणत्याही स्टिकरवर टॅप करा आणि तो कसा पोहोचतो ते पाहा.',c1:'फोनमधून GIF किंवा व्हिडिओ निवडा',c2:'क्लिप कापा आणि तुमचे शब्द लिहा',c3:'जोडा आणि मित्रांना पाठवा',
      nm:'सायली',on:'ऑनलाइन',ty:'टाइप करत आहे...',hi:'हा स्टिकर बघ',me:'हाहा, भारी!',rp:['हाहाहा, लय भारी!','कुठे मिळाला?','मी स्वतः बनवला','अजून एक पाठव'],
      bt:'एका टॅपमध्ये बॅकग्राउंड काढा',bs:'पट्टी ओढा आणि फरक पाहा: चौकटींचा नमुना म्हणजे बॅकग्राउंड आता पारदर्शक आहे.',b1:'फोटो किंवा GIF निवडा',b2:'"ऑटो" वर टॅप करा, बॅकग्राउंड गायब',b3:'खोडरबराने नीट करा आणि स्टिकर बनवा',bh:'बॅकग्राउंड काढा',bb:'आधी',ba:'नंतर',au:'ऑटो',
      th:'व्हिडिओ कापा',tc:'कोणत्याही व्हिडिओचा GIF बनवा: सर्वोत्तम दोन सेकंद निवडा आणि स्टिकर बनवा.',ti:'क्लिप निवडण्यासाठी कडा ओढा',sec:'से',
      xh:'मजकूर जोडा',xc:'स्टिकरवर तुमचे शब्द लिहा आणि फॉन्ट व रंग निवडा.',xw:['हाहाहा','सुप्रभात','किती गोड!'],
      fh:'स्टायलिश अक्षरे',fc:'तुमचे नाव लिहा, स्टाइल निवडा आणि एका टॅपमध्ये कॉपी करा.',fn:['Sayali','Omkar','Gauri'],
      lh:'नंबरची लिंक',lc:'कॉन्टॅक्टमध्ये सेव्ह न करता कोणत्याही नंबरवर मेसेज पाठवा.',lp:'फोन नंबर',lm:'मेसेज (ऐच्छिक)',lv:'नमस्कार',lo:'उघडा',
      sh:'स्टेटस सेव्हर',sc:'आवडलेले स्टेटस फोटो आणि व्हिडिओ सेव्ह करा.',ss:'गॅलरीत सेव्ह झाले'},
    gu: {dl:'એપ મફત ડાઉનલોડ કરો',tap:'મોકલવા માટે સ્ટીકર પર ટેપ કરો',done:'થઈ ગયું',
      ct:'થોડી સેકન્ડમાં તમારું એનિમેટેડ સ્ટીકર બનાવો',cs:'હમણાં જ અજમાવો: ફોનની નીચેના કોઈપણ સ્ટીકર પર ટેપ કરો અને જુઓ કે તે કેવી રીતે પહોંચે છે.',c1:'ફોનમાંથી GIF કે વિડિયો પસંદ કરો',c2:'ક્લિપ કાપો અને તમારા શબ્દો ઉમેરો',c3:'ઉમેરો અને મિત્રોને મોકલો',
      nm:'ધ્રુવી',on:'ઓનલાઇન',ty:'ટાઇપ કરી રહી છે...',hi:'આ સ્ટીકર જો',me:'હાહા, મજા આવી!',rp:['હાહાહા, જોરદાર!','ક્યાંથી મળ્યું?','મેં જાતે બનાવ્યું','હજી એક મોકલ'],
      bt:'એક ટેપમાં બેકગ્રાઉન્ડ હટાવો',bs:'પટ્ટી ખેંચો અને ફરક જુઓ: ચોકડીવાળી ડિઝાઇનનો અર્થ છે કે બેકગ્રાઉન્ડ હવે પારદર્શક છે.',b1:'ફોટો કે GIF પસંદ કરો',b2:'"ઓટો" પર ટેપ કરો, બેકગ્રાઉન્ડ ગાયબ',b3:'ઇરેઝરથી સરખું કરો અને સ્ટીકર બનાવો',bh:'બેકગ્રાઉન્ડ હટાવો',bb:'પહેલાં',ba:'પછી',au:'ઓટો',
      th:'વિડિયો કાપો',tc:'કોઈપણ વિડિયોને GIF બનાવો: શ્રેષ્ઠ બે સેકન્ડ પસંદ કરો અને સ્ટીકર બનાવો.',ti:'ક્લિપ પસંદ કરવા કિનારીઓ ખેંચો',sec:'સે',
      xh:'લખાણ ઉમેરો',xc:'સ્ટીકર પર તમારા શબ્દો લખો અને ફોન્ટ અને રંગ પસંદ કરો.',xw:['હાહાહા','સુપ્રભાત','કેટલું મીઠું!'],
      fh:'સ્ટાઇલિશ અક્ષરો',fc:'તમારું નામ લખો, સ્ટાઇલ પસંદ કરો અને એક ટેપમાં કોપી કરો.',fn:['Dhruvi','Jay','Krupa'],
      lh:'નંબરથી લિંક',lc:'કોન્ટેક્ટમાં સેવ કર્યા વગર કોઈપણ નંબર પર મેસેજ મોકલો.',lp:'ફોન નંબર',lm:'મેસેજ (વૈકલ્પિક)',lv:'નમસ્તે',lo:'ખોલો',
      sh:'સ્ટેટસ સેવર',sc:'ગમતાં સ્ટેટસના ફોટા અને વિડિયો સેવ કરો.',ss:'ગેલેરીમાં સેવ થયું'},
    pa: {dl:'ਐਪ ਮੁਫ਼ਤ ਡਾਊਨਲੋਡ ਕਰੋ',tap:'ਭੇਜਣ ਲਈ ਕਿਸੇ ਸਟਿੱਕਰ \'ਤੇ ਟੈਪ ਕਰੋ',done:'ਹੋ ਗਿਆ',
      ct:'ਕੁਝ ਸਕਿੰਟਾਂ ਵਿੱਚ ਆਪਣਾ ਐਨੀਮੇਟਡ ਸਟਿੱਕਰ ਬਣਾਓ',cs:'ਹੁਣੇ ਅਜ਼ਮਾਓ: ਫ਼ੋਨ ਦੇ ਹੇਠਾਂ ਕਿਸੇ ਵੀ ਸਟਿੱਕਰ \'ਤੇ ਟੈਪ ਕਰੋ ਅਤੇ ਵੇਖੋ ਕਿ ਉਹ ਕਿਵੇਂ ਪਹੁੰਚਦਾ ਹੈ।',c1:'ਫ਼ੋਨ ਵਿੱਚੋਂ GIF ਜਾਂ ਵੀਡੀਓ ਚੁਣੋ',c2:'ਕਲਿੱਪ ਕੱਟੋ ਅਤੇ ਆਪਣੇ ਸ਼ਬਦ ਜੋੜੋ',c3:'ਜੋੜੋ ਅਤੇ ਦੋਸਤਾਂ ਨੂੰ ਭੇਜੋ',
      nm:'ਸਿਮਰਨ',on:'ਔਨਲਾਈਨ',ty:'ਟਾਈਪ ਕਰ ਰਹੀ ਹੈ...',hi:'ਆਹ ਸਟਿੱਕਰ ਵੇਖ',me:'ਹਾਹਾ, ਕਮਾਲ!',rp:['ਹਾਹਾਹਾ, ਸਿਰਾ!','ਕਿੱਥੋਂ ਲਿਆ?','ਮੈਂ ਆਪ ਬਣਾਇਆ','ਇੱਕ ਹੋਰ ਭੇਜ'],
      bt:'ਇੱਕ ਟੈਪ ਨਾਲ ਬੈਕਗ੍ਰਾਊਂਡ ਹਟਾਓ',bs:'ਪੱਟੀ ਖਿੱਚੋ ਅਤੇ ਫ਼ਰਕ ਵੇਖੋ: ਖ਼ਾਨਿਆਂ ਵਾਲਾ ਡਿਜ਼ਾਈਨ ਮਤਲਬ ਬੈਕਗ੍ਰਾਊਂਡ ਹੁਣ ਪਾਰਦਰਸ਼ੀ ਹੈ।',b1:'ਕੋਈ ਫ਼ੋਟੋ ਜਾਂ GIF ਚੁਣੋ',b2:'"ਆਟੋ" \'ਤੇ ਟੈਪ ਕਰੋ, ਬੈਕਗ੍ਰਾਊਂਡ ਗ਼ਾਇਬ',b3:'ਰਬੜ ਨਾਲ ਠੀਕ ਕਰੋ ਅਤੇ ਸਟਿੱਕਰ ਬਣਾਓ',bh:'ਬੈਕਗ੍ਰਾਊਂਡ ਹਟਾਓ',bb:'ਪਹਿਲਾਂ',ba:'ਬਾਅਦ',au:'ਆਟੋ',
      th:'ਵੀਡੀਓ ਕੱਟੋ',tc:'ਕਿਸੇ ਵੀ ਵੀਡੀਓ ਨੂੰ GIF ਬਣਾਓ: ਸਭ ਤੋਂ ਵਧੀਆ ਦੋ ਸਕਿੰਟ ਚੁਣੋ ਅਤੇ ਸਟਿੱਕਰ ਬਣਾਓ।',ti:'ਕਲਿੱਪ ਚੁਣਨ ਲਈ ਕਿਨਾਰੇ ਖਿੱਚੋ',sec:'ਸ',
      xh:'ਲਿਖਤ ਜੋੜੋ',xc:'ਸਟਿੱਕਰ \'ਤੇ ਆਪਣੇ ਸ਼ਬਦ ਲਿਖੋ ਅਤੇ ਫੌਂਟ ਤੇ ਰੰਗ ਚੁਣੋ।',xw:['ਹਾਹਾਹਾ','ਸ਼ੁਭ ਸਵੇਰ','ਕਿੰਨਾ ਪਿਆਰਾ!'],
      fh:'ਸਟਾਈਲਿਸ਼ ਅੱਖਰ',fc:'ਆਪਣਾ ਨਾਂ ਲਿਖੋ, ਸਟਾਈਲ ਚੁਣੋ ਅਤੇ ਇੱਕ ਟੈਪ ਨਾਲ ਕਾਪੀ ਕਰੋ।',fn:['Simran','Harpreet','Gurleen'],
      lh:'ਨੰਬਰ ਤੋਂ ਲਿੰਕ',lc:'ਕੰਟੈਕਟ ਵਿੱਚ ਸੇਵ ਕੀਤੇ ਬਿਨਾਂ ਕਿਸੇ ਵੀ ਨੰਬਰ \'ਤੇ ਮੈਸੇਜ ਭੇਜੋ।',lp:'ਫ਼ੋਨ ਨੰਬਰ',lm:'ਮੈਸੇਜ (ਚੋਣਵਾਂ)',lv:'ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ',lo:'ਖੋਲ੍ਹੋ',
      sh:'ਸਟੇਟਸ ਸੇਵਰ',sc:'ਪਸੰਦੀਦਾ ਸਟੇਟਸ ਫ਼ੋਟੋਆਂ ਅਤੇ ਵੀਡੀਓ ਸੇਵ ਕਰੋ।',ss:'ਗੈਲਰੀ ਵਿੱਚ ਸੇਵ ਹੋ ਗਿਆ'},
    ne: {dl:'एप निःशुल्क डाउनलोड गर्नुहोस्',tap:'पठाउन कुनै स्टिकरमा ट्याप गर्नुहोस्',done:'भयो',
      ct:'केही सेकेन्डमै आफ्नो एनिमेटेड स्टिकर बनाउनुहोस्',cs:'अहिल्यै प्रयास गर्नुहोस्: फोनमुनिको कुनै पनि स्टिकरमा ट्याप गर्नुहोस् र त्यो कसरी पुग्छ हेर्नुहोस्।',c1:'फोनबाट GIF वा भिडियो छान्नुहोस्',c2:'क्लिप काट्नुहोस् र आफ्ना शब्द थप्नुहोस्',c3:'थपेर साथीहरूलाई पठाउनुहोस्',
      nm:'सृजना',on:'अनलाइन',ty:'टाइप गर्दै...',hi:'यो स्टिकर हेर त',me:'हाहा, गज्जब!',rp:['हाहाहा, कडा छ!','कहाँबाट पायौ?','आफैँले बनाएको','अर्को एउटा पठाऊ'],
      bt:'एक ट्यापमै ब्याकग्राउन्ड हटाउनुहोस्',bs:'पट्टी तान्नुहोस् र फरक हेर्नुहोस्: कोठे बुट्टाको अर्थ ब्याकग्राउन्ड अब पारदर्शी छ।',b1:'फोटो वा GIF छान्नुहोस्',b2:'"अटो" थिच्नुहोस्, ब्याकग्राउन्ड हराउँछ',b3:'इरेजरले मिलाएर स्टिकर बनाउनुहोस्',bh:'ब्याकग्राउन्ड हटाउनुहोस्',bb:'अघि',ba:'पछि',au:'अटो',
      th:'भिडियो काट्नुहोस्',tc:'जुनसुकै भिडियोलाई GIF बनाउनुहोस्: उत्कृष्ट दुई सेकेन्ड छानेर स्टिकर बनाउनुहोस्।',ti:'क्लिप छान्न किनारा तान्नुहोस्',sec:'से',
      xh:'पाठ थप्नुहोस्',xc:'स्टिकरमा आफ्ना शब्द लेख्नुहोस् र फन्ट र रङ छान्नुहोस्।',xw:['हाहाहा','शुभ प्रभात','कति प्यारो!'],
      fh:'स्टाइलिस अक्षर',fc:'आफ्नो नाम लेख्नुहोस्, स्टाइल छान्नुहोस् र एक ट्यापमै कपी गर्नुहोस्।',fn:['Srijana','Aayush','Pooja'],
      lh:'नम्बरबाट लिंक',lc:'सम्पर्कमा सेभ नगरी कुनै पनि नम्बरमा म्यासेज पठाउनुहोस्।',lp:'फोन नम्बर',lm:'म्यासेज (ऐच्छिक)',lv:'नमस्ते',lo:'खोल्नुहोस्',
      sh:'स्टाटस सेभर',sc:'मन परेका स्टाटसका फोटो र भिडियो सेभ गर्नुहोस्।',ss:'ग्यालरीमा सेभ भयो'},
    kk: {dl:'Қолданбаны тегін жүктеп алу',tap:'Жіберу үшін стикерді түртіңіз',done:'Дайын',
      ct:'Анимациялық стикерді бірнеше секундта жасаңыз',cs:'Қазір байқап көріңіз: телефонның астындағы кез келген стикерді түртіп, оның қалай жететінін көріңіз.',c1:'Телефоннан GIF не бейне таңдаңыз',c2:'Үзіндіні қиып, мәтін қосыңыз',c3:'Қосып, достарыңызға жіберіңіз',
      nm:'Айгерім',on:'желіде',ty:'жазып жатыр...',hi:'Мына стикерді қара',me:'Хаха, керемет!',rp:['Хахаха, мықты!','Қайдан алдың?','Өзім жасадым','Тағы біреуін жібер'],
      bt:'Фонды бір түртумен алып тастаңыз',bs:'Жолақты сүйреп, айырмашылықты көріңіз: шахмат өрнегі фонның енді мөлдір екенін білдіреді.',b1:'Фото не GIF таңдаңыз',b2:'«Авто» түймесін түртіңіз, фон жоғалады',b3:'Өшіргішпен түзетіп, стикер жасаңыз',bh:'Фонды өшіру',bb:'Бұрын',ba:'Кейін',au:'Авто',
      th:'Бейнені қию',tc:'Кез келген бейнені GIF-ке айналдырыңыз: ең жақсы екі секундты таңдап, стикер жасаңыз.',ti:'Үзіндіні таңдау үшін шеттерін сүйреңіз',sec:'с',
      xh:'Мәтін қосу',xc:'Стикерге өз сөзіңізді жазып, қаріп пен түсті таңдаңыз.',xw:['Хахаха','Қайырлы таң','Қандай сүйкімді!'],
      fh:'Әдемі жазу',fc:'Атыңызды жазып, стиль таңдаңыз да, бір түртумен көшіріңіз.',fn:['Aigerim','Nurlan','Dana'],
      lh:'Нөмірден сілтеме',lc:'Контактілерге сақтамай-ақ кез келген нөмірге хабар жазыңыз.',lp:'Телефон нөмірі',lm:'Хабар (міндетті емес)',lv:'Сәлем',lo:'Ашу',
      sh:'Күйлерді сақтау',sc:'Ұнаған күй суреттері мен бейнелерін сақтаңыз.',ss:'Галереяға сақталды'},
    uz: {dl:'Ilovani bepul yuklab oling',tap:'Yuborish uchun stikerga bosing',done:'Tayyor',
      ct:'Harakatlanuvchi stikeringizni bir necha soniyada yarating',cs:'Hozir sinab ko\'ring: telefon ostidagi istalgan stikerga bosing va u qanday yetib borishini ko\'ring.',c1:'Telefondan GIF yoki video tanlang',c2:'Klipni qirqing va matn qo\'shing',c3:'Qo\'shing va do\'stlaringizga yuboring',
      nm:'Malika',on:'onlayn',ty:'yozmoqda...',hi:'Mana bu stikerni ko\'r',me:'Haha, zo\'r!',rp:['Hahaha, zo\'r ekan!','Qayerdan topding?','O\'zim yasadim','Yana bittasini yubor'],
      bt:'Fonni bir bosishda olib tashlang',bs:'Chiziqni suring va farqini ko\'ring: shaxmat naqshi fon endi shaffof ekanini bildiradi.',b1:'Rasm yoki GIF tanlang',b2:'«Avto»ni bosing, fon yo\'qoladi',b3:'O\'chirg\'ich bilan tuzating va stiker qiling',bh:'Fonni o\'chirish',bb:'Oldin',ba:'Keyin',au:'Avto',
      th:'Videoni qirqish',tc:'Istalgan videoni GIF qiling: eng yaxshi ikki soniyani tanlab, stiker yasang.',ti:'Klipni tanlash uchun chetlarini suring',sec:'s',
      xh:'Matn qo\'shish',xc:'Stikerga o\'z so\'zlaringizni yozing, shrift va rangni tanlang.',xw:['Hahaha','Xayrli tong','Qanday shirin!'],
      fh:'Chiroyli yozuv',fc:'Ismingizni yozing, uslub tanlang va bir bosishda nusxa oling.',fn:['Malika','Jasur','Madina'],
      lh:'Raqamdan havola',lc:'Kontaktlarga saqlamasdan istalgan raqamga xabar yozing.',lp:'Telefon raqami',lm:'Xabar (ixtiyoriy)',lv:'Salom',lo:'Ochish',
      sh:'Statuslarni saqlash',sc:'Yoqqan status rasmlari va videolarini saqlang.',ss:'Galereyaga saqlandi'},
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
  var LANGS = {'':'en','ar':'ar','ar-eg':'ar','ar-gulf':'ar','ar-iq':'ar','ar-levant':'ar','ar-maghreb':'ar','nl':'nl','de':'de','fr':'fr','it':'it','es':'es','es-es':'es','pt':'pt','pt-pt':'pt','tr':'tr','id':'id','ru':'ru','hi':'hi','pl':'pl','ro':'ro','sv':'sv','vi':'vi','th':'th','uk':'uk','cs':'cs','sk':'sk','hu':'hu','el':'el','bg':'bg','da':'da','no':'no','fi':'fi','ms':'ms','ja':'ja','ko':'ko','zh':'zh','zh-tw':'zt','fa':'fa','ur':'ur','bn':'bn','fil':'fil','az':'az','sw':'sw','ta':'ta','te':'te','ml':'ml','kn':'kn','mr':'mr','gu':'gu','pa':'pa','ne':'ne','kk':'kk','uz':'uz'};
  var TOPIC = /^(ai-background-removal|gif-to-sticker|gif|how-to-make-animated-stickers|sticker-maker|sticker|stickers|text-stickers|video-to-sticker|whatsapp-status-saver|blog|sound-stickers|live-wallpapers-widget)$/;
  var k = TOPIC.test(seg) ? 'en' : LANGS[seg];
  if (k === undefined) k = (LANGS[seg] !== undefined) ? LANGS[seg] : null;
  if (!k || !T[k]) return;
  var L = T[k], rtl = (k === 'ar' || k === 'fa' || k === 'ur');
  var HL = {ta:'ta',te:'te',ml:'ml',kn:'kn',mr:'mr',gu:'gu',pa:'pa',ne:'ne',kk:'kk',uz:'uz',ja:'ja',ko:'ko',zh:'zh-CN',zt:'zh-TW',fa:'fa',ur:'ur',bn:'bn',fil:'fil',az:'az',sw:'sw',uk:'uk',cs:'cs',sk:'sk',hu:'hu',el:'el',bg:'bg',da:'da',no:'no',fi:'fi',ms:'ms',pt:(seg==='pt-pt'?'pt-PT':'pt-BR'),tr:'tr',id:'id',ru:'ru',hi:'hi',pl:'pl',ro:'ro',sv:'sv',vi:'vi',th:'th',en:'en',ar:'ar',nl:'nl-NL',de:'de-DE',fr:'fr-FR',it:'it-IT',es:(seg === 'es-es' ? 'es-ES' : 'es-419')}[k];
  var LST = {en:'gb-sticker-maker',nl:'nl-stickers-maken',de:'de-sticker-erstellen',fr:'fr-creer-sticker',it:'it-creare-sticker',es:'es-crear-stickers'};
  if ((document.documentElement.lang || '').toLowerCase() !== 'es-es') delete LST.es;
  if (!/^en-gb/i.test(navigator.language || '')) delete LST.en;
  function play(c) { return 'https://play.google.com/store/apps/details?id=com.whatsappstickers.stickermakerforwhatsapp' + (LST[k] ? '&listing=' + LST[k] : '') + '&hl=' + HL + '&referrer=utm_source%3Dsite%26utm_medium%3Ddemo%26utm_campaign%3Ddemo-' + c + '-' + (seg || 'en'); }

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
  + '.gsd .stk{width:84px;height:84px;border-radius:16px;display:flex;align-items:center;justify-content:center;font-size:34px;animation:gsdb 1.6s ease-in-out infinite}'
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
  var S = [['transparent', '<img src="/img/st/cat.webp" width="160" height="160" alt="" style="width:100%;height:100%;display:block;object-fit:contain">'], ['transparent', '<img src="/img/st/laugh.webp" width="160" height="160" alt="" style="width:100%;height:100%;display:block;object-fit:contain">'], ['transparent', '<img src="/img/st/avocado.webp" width="160" height="160" alt="" style="width:100%;height:100%;display:block;object-fit:contain">'], ['transparent', '<img src="/img/st/giggle.webp" width="160" height="160" alt="" style="width:100%;height:100%;display:block;object-fit:contain">']];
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
      w.innerHTML = phone(hdr(L.bh), '<div class="gs-stage chk" style="position:relative;height:250px;margin:0 8px;border-radius:12px;overflow:hidden;cursor:ew-resize;touch-action:none"><div class="gs-orig" style="position:absolute;inset:0;background:url(/img/st/before-scene.webp) center/cover"></div>'
        + '<img src="/img/st/before-subject.webp" alt="" draggable="false" style="position:absolute;bottom:0;left:50%;transform:translateX(-50%);width:104%;max-width:none;height:auto;pointer-events:none">'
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
    var hs = main.querySelectorAll('h2'), anchor = main.querySelector('[data-demo-before]') || hs[0] || null;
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
