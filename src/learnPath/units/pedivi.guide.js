// Rêbera unîteya "Pêdivî": notên kurt ên rêzimanê (wek "Guidebook").
// Avahî wek ./jiyana.guide.js. Mînak tenê ji peyv, hevok û diyaloga unîteyê ne.
// Pere tenê bi Panot e (pereyê çêkirî yê malperê).
// AR, FA, CKB, ZZA bi makîneyê hatine nivîsîn; hêj nehatine kontrolkirin.

const tips = [
  {
    id: 'kirin',
    examples: [{ ku: 'Kîloya sêvan bi çiqasî ye?' }, { ku: 'Ev çiqas e?' }, { ku: 'Kîloyek sêv bide min.' }, { ku: 'Bi deh panotan e.' }]
  },
  {
    id: 'cil',
    examples: [{ ku: 'Barîn fîstanekî şîn li xwe dike.' }, { ku: 'Kumê xwe li serê xwe bike.' }, { ku: 'Zivistan e, paltoyê xwe li xwe bike!' }]
  },
  {
    id: 'tir',
    examples: [{ ku: 'Bajar ji gund mezintir e.' }, { ku: 'Havîn ji biharê germtir e.' }, { ku: 'Ez ji Rojînê biçûktir im.' }]
  },
  {
    id: 'tirin',
    examples: [{ ku: 'Ev erzantirîn fîstan e.' }, { ku: 'Ev xweştirîn stran e.' }, { ku: 'Rojîn di nav xwişk û birayan de herî mezin e.' }, { ku: 'Ji bo min ev fîstanê herî xweşik e.' }]
  }
];

const text = {
  KU: {
    'kirin.title': 'Li sûkê: “Çiqas e?”',
    'kirin.body':
      'Ji bo bihayê bipirse: [Ev çiqas e?] an [Kîloya sêvan bi çiqasî ye?]\nBersiv bi “bi … -an”: [Bi deh panotan e]. Pereyê malpera me Panot e.\nJi bo daxwazê: [Kîloyek sêv bide min]. Bi rêz: [Ji kerema xwe du kîloyan bide].',
    'cil.title': 'Cil: “li xwe kirin”',
    'cil.body':
      'Ji bo cilan “li xwe kirin” tê bikaranîn: [Barîn fîstanekî şîn li xwe dike].\nJi bo serî jî: [Kumê xwe li serê xwe bike]. Fermanî: [li xwe bike]: [Zivistan e, paltoyê xwe li xwe bike!]\n“Xwe” her tim li kesê ku cil li xwe dike vedigere.',
    'tir.title': 'Berhevkirin: “-tir” + “ji”',
    'tir.body':
      'Rengdêr + “-tir”: [mezin] → [mezintir], [germ] → [germtir], [biha] → [bihatir].\nYa ku tê berhevkirin bi [ji] tê: [Bajar ji gund mezintir e]. [Havîn ji biharê germtir e].\nNavê piştî [ji] ditewe: “bihar” → [biharê], [Barîn] → [Barînê].',
    'tirin.title': 'Ya herî: “-tirîn” û “herî”',
    'tirin.body':
      'Rengdêr + “-tirîn” berî navdêrê tê: [erzantirîn fîstan], [xweştirîn stran], [baştirîn hevalê min].\nAn jî [herî] berî rengdêrê: [herî biçûk], [herî xweşik]: [Rojîn di nav xwişk û birayan de herî mezin e].\nBi [herî] navdêr li pêş dimîne: [ev fîstanê herî xweşik e].'
  },
  ZZA: {
    'kirin.title': 'Çarşî de: “Çiqas e?” (Çend o?)',
    'kirin.body':
      'Qîmetî persayîş: [Ev çiqas e?] (No çend o?) yan [Kîloya sêvan bi çiqasî ye?]\nCewab bi “bi … -an”: [Bi deh panotan e] (Des Panot o). Pereyê malpera ma Panot o.\nWaştiş: [Kîloyek sêv bide min] (Yew kîlo sa bide mi). Bi edeb: [Ji kerema xwe du kîloyan bide].',
    'cil.title': 'Kinc: “li xwe kirin” (dayene xo ra)',
    'cil.body':
      'Kurmanckî de kincan rê “li xwe kirin” yeno şuxulnayîş: [Barîn fîstanekî şîn li xwe dike] (Barîn yew fîstanê şînî dana xo ra).\nSerî rê zî: [Kumê xwe li serê xwe bike]. Emir: [li xwe bike]: [Zivistan e, paltoyê xwe li xwe bike!]\n“Xwe” (xo) her tim şino merdimê ke kinc dano xo ra.',
    'tir.title': 'Pêverkerdiş: “-tir” + “ji”',
    'tir.body':
      'Sifet + “-tir” (-êr): [mezin] → [mezintir] (girdêr), [germ] → [germtir], [biha] → [bihatir].\nÇîyo ke pêver beno bi [ji] (… ra) yeno: [Bajar ji gund mezintir e] (Sûke dewe ra girdêr a). [Havîn ji biharê germtir e].\nNameyo ke [ji] ra dime yeno tewîyeno: “bihar” → [biharê], [Barîn] → [Barînê].',
    'tirin.title': 'Tewr: “-tirîn” û “herî”',
    'tirin.body':
      'Sifet + “-tirîn” verê nameyî yeno: [erzantirîn fîstan] (fîstano tewr erzan), [xweştirîn stran], [baştirîn hevalê min].\nYan zî [herî] verê sifetî: [herî biçûk] (tewr qij), [herî xweşik]: [Rojîn di nav xwişk û birayan de herî mezin e].\nBi [herî] name verî de maneno: [ev fîstanê herî xweşik e].'
  },
  CKB: {
    'kirin.title': 'لە بازاڕ: «Çiqas e?» (بە چەندە؟)',
    'kirin.body':
      'بۆ پرسیاری نرخ: [Ev çiqas e?] (ئەمە بە چەندە؟) یان [Kîloya sêvan bi çiqasî ye?] (کیلۆیەک سێو بە چەندە؟)\nوەڵام بە «bi … -an»: [Bi deh panotan e] (بە دە پانۆتە). پارەی ماڵپەڕەکەمان پانۆتە.\nبۆ داواکردن: [Kîloyek sêv bide min] (کیلۆیەک سێوم بدەرێ). بە ڕێزەوە: [Ji kerema xwe du kîloyan bide].',
    'cil.title': 'جل: «li xwe kirin» (لەبەرکردن)',
    'cil.body':
      'بۆ جل «li xwe kirin» بەکاردێت: [Barîn fîstanekî şîn li xwe dike] (بارین فستانێکی شین لەبەر دەکات).\nبۆ سەریش: [Kumê xwe li serê xwe bike] (کڵاوەکەت بکە سەرت). فەرمان: [li xwe bike]: [Zivistan e, paltoyê xwe li xwe bike!]\n«xwe» (خۆ) هەمیشە دەگەڕێتەوە بۆ ئەو کەسەی جلەکە لەبەر دەکات.',
    'tir.title': 'بەراوردکردن: «-tir» + «ji»',
    'tir.body':
      'ئاوەڵناو + «-tir» (-تر): [mezin] ← [mezintir] (گەورەتر)، [germ] ← [germtir]، [biha] ← [bihatir].\nئەوەی بەراورد دەکرێت بە [ji] (لە) دێت: [Bajar ji gund mezintir e] (شار لە گوند گەورەترە). [Havîn ji biharê germtir e].\nناوی دوای [ji] دەچەمێتەوە: «bihar» ← [biharê]، [Barîn] ← [Barînê].',
    'tirin.title': 'باڵاترین: «-tirîn» و «herî»',
    'tirin.body':
      'ئاوەڵناو + «-tirîn» (-ترین) پێش ناو دێت: [erzantirîn fîstan] (هەرزانترین فستان)، [xweştirîn stran]، [baştirîn hevalê min].\nیان [herî] پێش ئاوەڵناو: [herî biçûk] (لە هەمووان بچووکتر)، [herî xweşik]: [Rojîn di nav xwişk û birayan de herî mezin e].\nلەگەڵ [herî] ناوەکە لە پێشەوە دەمێنێت: [ev fîstanê herî xweşik e].'
  },
  TR: {
    'kirin.title': 'Pazarda: “Çiqas e?” (Ne kadar?)',
    'kirin.body':
      'Fiyat sormak için: [Ev çiqas e?] (Bu ne kadar?) ya da [Kîloya sêvan bi çiqasî ye?] (Elmaların kilosu ne kadar?)\nCevap “bi … -an” ile: [Bi deh panotan e] (On Panot). Sitemizde para birimi Panot’tur.\nBir şey istemek için: [Kîloyek sêv bide min] (Bana bir kilo elma ver). Kibarca: [Ji kerema xwe du kîloyan bide] (Lütfen iki kilo verin).',
    'cil.title': 'Giymek: “li xwe kirin”',
    'cil.body':
      'Giysiler için “li xwe kirin” (üstüne geçirmek) kullanılır: [Barîn fîstanekî şîn li xwe dike] (Barîn mavi bir elbise giyiyor).\nBaşa takılanlar için de: [Kumê xwe li serê xwe bike] (Şapkanı başına tak). Emir: [li xwe bike] (giy): [Zivistan e, paltoyê xwe li xwe bike!]\n“Xwe” (kendi) her zaman giyen kişiyi gösterir.',
    'tir.title': 'Karşılaştırma: “-tir” + “ji”',
    'tir.body':
      'Sıfat + “-tir” = “daha …”: [mezin] → [mezintir] (daha büyük), [germ] → [germtir], [biha] → [bihatir].\nKarşılaştırılan şey [ji] (-den) ile gelir: [Bajar ji gund mezintir e] (Şehir köyden daha büyük). [Havîn ji biharê germtir e].\n[ji] edatından sonra isim çekimlenir: “bihar” → [biharê], [Barîn] → [Barînê].',
    'tirin.title': 'En: “-tirîn” ve “herî”',
    'tirin.body':
      'Sıfat + “-tirîn” = “en …”, ismin önüne gelir: [erzantirîn fîstan] (en ucuz elbise), [xweştirîn stran] (en güzel şarkı), [baştirîn hevalê min].\nYa da sıfattan önce [herî]: [herî biçûk] (en küçük), [herî xweşik]: [Rojîn di nav xwişk û birayan de herî mezin e].\n[herî] ile isim önde kalır: [ev fîstanê herî xweşik e] (bu elbise en güzeli).'
  },
  EN: {
    'kirin.title': 'At the market: “Çiqas e?” (How much?)',
    'kirin.body':
      'To ask the price: [Ev çiqas e?] (How much is this?) or [Kîloya sêvan bi çiqasî ye?] (How much is a kilo of apples?)\nThe answer uses “bi … -an”: [Bi deh panotan e] (It’s ten Panot). Our site’s money is the Panot.\nTo ask for something: [Kîloyek sêv bide min] (Give me a kilo of apples). Politely: [Ji kerema xwe du kîloyan bide] (Two kilos, please).',
    'cil.title': 'Putting on clothes: “li xwe kirin”',
    'cil.body':
      'For clothes Kurmanji uses “li xwe kirin” (to put on oneself): [Barîn fîstanekî şîn li xwe dike] (Barîn puts on a blue dress).\nAlso for the head: [Kumê xwe li serê xwe bike] (Put your hat on your head). Command: [li xwe bike] (put it on): [Zivistan e, paltoyê xwe li xwe bike!]\n“Xwe” (oneself) always refers to the person getting dressed.',
    'tir.title': 'Comparing: “-tir” + “ji”',
    'tir.body':
      'Adjective + “-tir” = “-er / more …”: [mezin] → [mezintir] (bigger), [germ] → [germtir], [biha] → [bihatir].\nThe thing compared comes with [ji] (than): [Bajar ji gund mezintir e] (The city is bigger than the village). [Havîn ji biharê germtir e].\nAfter [ji] the noun takes an ending: “bihar” → [biharê], [Barîn] → [Barînê].',
    'tirin.title': 'The most: “-tirîn” and “herî”',
    'tirin.body':
      'Adjective + “-tirîn” = “-est / most …”, placed before the noun: [erzantirîn fîstan] (the cheapest dress), [xweştirîn stran] (the most beautiful song), [baştirîn hevalê min].\nOr [herî] before the adjective: [herî biçûk] (the youngest), [herî xweşik]: [Rojîn di nav xwişk û birayan de herî mezin e].\nWith [herî] the noun stays in front: [ev fîstanê herî xweşik e] (this dress is the most beautiful).'
  },
  DE: {
    'kirin.title': 'Auf dem Markt: „Çiqas e?“ (Wie viel?)',
    'kirin.body':
      'Nach dem Preis fragen: [Ev çiqas e?] (Wie viel kostet das?) oder [Kîloya sêvan bi çiqasî ye?] (Wie viel kostet ein Kilo Äpfel?)\nDie Antwort mit „bi … -an“: [Bi deh panotan e] (Zehn Panot). Das Geld auf unserer Seite ist der Panot.\nUm etwas bitten: [Kîloyek sêv bide min] (Gib mir ein Kilo Äpfel). Höflich: [Ji kerema xwe du kîloyan bide] (Zwei Kilo, bitte).',
    'cil.title': 'Anziehen: „li xwe kirin“',
    'cil.body':
      'Für Kleidung sagt man „li xwe kirin“ (sich anziehen): [Barîn fîstanekî şîn li xwe dike] (Barîn zieht ein blaues Kleid an).\nAuch für den Kopf: [Kumê xwe li serê xwe bike] (Setz dir deine Mütze auf). Befehl: [li xwe bike] (zieh an): [Zivistan e, paltoyê xwe li xwe bike!]\n„Xwe“ (sich) bezieht sich immer auf die Person, die sich anzieht.',
    'tir.title': 'Vergleichen: „-tir“ + „ji“',
    'tir.body':
      'Adjektiv + „-tir“ = „-er“: [mezin] → [mezintir] (größer), [germ] → [germtir], [biha] → [bihatir].\nDas Verglichene kommt mit [ji] (als): [Bajar ji gund mezintir e] (Die Stadt ist größer als das Dorf). [Havîn ji biharê germtir e].\nNach [ji] bekommt das Nomen eine Endung: „bihar“ → [biharê], [Barîn] → [Barînê].',
    'tirin.title': 'Am meisten: „-tirîn“ und „herî“',
    'tirin.body':
      'Adjektiv + „-tirîn“ = „-ste“, steht vor dem Nomen: [erzantirîn fîstan] (das billigste Kleid), [xweştirîn stran] (das schönste Lied), [baştirîn hevalê min].\nOder [herî] vor dem Adjektiv: [herî biçûk] (am jüngsten), [herî xweşik]: [Rojîn di nav xwişk û birayan de herî mezin e].\nMit [herî] bleibt das Nomen vorn: [ev fîstanê herî xweşik e] (dieses Kleid ist das schönste).'
  },
  FR: {
    'kirin.title': 'Au marché : « Çiqas e ? » (Combien ?)',
    'kirin.body':
      'Pour demander le prix : [Ev çiqas e?] (Combien ça coûte ?) ou [Kîloya sêvan bi çiqasî ye?] (Combien coûte le kilo de pommes ?)\nLa réponse avec « bi … -an » : [Bi deh panotan e] (C’est dix Panot). Sur notre site, la monnaie est le Panot.\nPour demander quelque chose : [Kîloyek sêv bide min] (Donne-moi un kilo de pommes). Poliment : [Ji kerema xwe du kîloyan bide] (Deux kilos, s’il vous plaît).',
    'cil.title': 'S’habiller : « li xwe kirin »',
    'cil.body':
      'Pour les vêtements, on dit « li xwe kirin » (mettre sur soi) : [Barîn fîstanekî şîn li xwe dike] (Barîn met une robe bleue).\nAussi pour la tête : [Kumê xwe li serê xwe bike] (Mets ton bonnet sur ta tête). Impératif : [li xwe bike] (mets-le) : [Zivistan e, paltoyê xwe li xwe bike!]\n« Xwe » (soi) renvoie toujours à la personne qui s’habille.',
    'tir.title': 'Comparer : « -tir » + « ji »',
    'tir.body':
      'Adjectif + « -tir » = « plus … » : [mezin] → [mezintir] (plus grand), [germ] → [germtir], [biha] → [bihatir].\nCe qu’on compare vient avec [ji] (que) : [Bajar ji gund mezintir e] (La ville est plus grande que le village). [Havîn ji biharê germtir e].\nAprès [ji], le nom prend une terminaison : « bihar » → [biharê], [Barîn] → [Barînê].',
    'tirin.title': 'Le plus : « -tirîn » et « herî »',
    'tirin.body':
      'Adjectif + « -tirîn » = « le plus … », placé devant le nom : [erzantirîn fîstan] (la robe la moins chère), [xweştirîn stran] (la plus belle chanson), [baştirîn hevalê min].\nOu [herî] devant l’adjectif : [herî biçûk] (le plus jeune), [herî xweşik] : [Rojîn di nav xwişk û birayan de herî mezin e].\nAvec [herî], le nom reste devant : [ev fîstanê herî xweşik e] (cette robe est la plus belle).'
  },
  IT: {
    'kirin.title': 'Al mercato: «Çiqas e?» (Quanto costa?)',
    'kirin.body':
      'Per chiedere il prezzo: [Ev çiqas e?] (Quanto costa questo?) oppure [Kîloya sêvan bi çiqasî ye?] (Quanto costa un chilo di mele?)\nLa risposta con «bi … -an»: [Bi deh panotan e] (Costa dieci Panot). Sul nostro sito la moneta è il Panot.\nPer chiedere qualcosa: [Kîloyek sêv bide min] (Dammi un chilo di mele). Con gentilezza: [Ji kerema xwe du kîloyan bide] (Due chili, per favore).',
    'cil.title': 'Vestirsi: «li xwe kirin»',
    'cil.body':
      'Per i vestiti si usa «li xwe kirin» (mettersi addosso): [Barîn fîstanekî şîn li xwe dike] (Barîn si mette un vestito blu).\nAnche per la testa: [Kumê xwe li serê xwe bike] (Mettiti il cappello in testa). Imperativo: [li xwe bike] (mettilo): [Zivistan e, paltoyê xwe li xwe bike!]\n«Xwe» (sé) si riferisce sempre alla persona che si veste.',
    'tir.title': 'Confrontare: «-tir» + «ji»',
    'tir.body':
      'Aggettivo + «-tir» = «più …»: [mezin] → [mezintir] (più grande), [germ] → [germtir], [biha] → [bihatir].\nCiò con cui si confronta viene con [ji] (di): [Bajar ji gund mezintir e] (La città è più grande del villaggio). [Havîn ji biharê germtir e].\nDopo [ji] il nome prende una desinenza: «bihar» → [biharê], [Barîn] → [Barînê].',
    'tirin.title': 'Il più: «-tirîn» e «herî»',
    'tirin.body':
      'Aggettivo + «-tirîn» = «il più …», messo prima del nome: [erzantirîn fîstan] (il vestito più economico), [xweştirîn stran] (la canzone più bella), [baştirîn hevalê min].\nOppure [herî] prima dell’aggettivo: [herî biçûk] (il più giovane), [herî xweşik]: [Rojîn di nav xwişk û birayan de herî mezin e].\nCon [herî] il nome resta davanti: [ev fîstanê herî xweşik e] (questo vestito è il più bello).'
  },
  AR: {
    'kirin.title': 'في السوق: «Çiqas e?» (بكم؟)',
    'kirin.body':
      'للسؤال عن السعر: [Ev çiqas e?] (بكم هذا؟) أو [Kîloya sêvan bi çiqasî ye?] (بكم كيلو التفاح؟)\nالجواب بـ«bi … -an»: [Bi deh panotan e] (بعشرة بانوت). النقود في موقعنا هي البانوت.\nلطلب شيء: [Kîloyek sêv bide min] (أعطني كيلو تفاح). بأدب: [Ji kerema xwe du kîloyan bide] (من فضلك كيلوين).',
    'cil.title': 'ارتداء الملابس: «li xwe kirin»',
    'cil.body':
      'للملابس يُستعمل «li xwe kirin» (يلبس على نفسه): [Barîn fîstanekî şîn li xwe dike] (بارين ترتدي فستانًا أزرق).\nوللرأس أيضًا: [Kumê xwe li serê xwe bike] (ضع قبعتك على رأسك). الأمر: [li xwe bike] (البسه): [Zivistan e, paltoyê xwe li xwe bike!]\n«xwe» (نفسه) تعود دائمًا على الشخص الذي يرتدي.',
    'tir.title': 'المقارنة: «-tir» + «ji»',
    'tir.body':
      'الصفة + «-tir» = «أفعل»: [mezin] ← [mezintir] (أكبر)، [germ] ← [germtir]، [biha] ← [bihatir].\nالمقارَن به يأتي مع [ji] (من): [Bajar ji gund mezintir e] (المدينة أكبر من القرية). [Havîn ji biharê germtir e].\nبعد [ji] يأخذ الاسم لاحقة: «bihar» ← [biharê]، [Barîn] ← [Barînê].',
    'tirin.title': 'التفضيل: «-tirîn» و«herî»',
    'tirin.body':
      'الصفة + «-tirîn» = «الأفعل» وتأتي قبل الاسم: [erzantirîn fîstan] (أرخص فستان)، [xweştirîn stran] (أجمل أغنية)، [baştirîn hevalê min].\nأو [herî] قبل الصفة: [herî biçûk] (الأصغر)، [herî xweşik]: [Rojîn di nav xwişk û birayan de herî mezin e].\nمع [herî] يبقى الاسم في الأمام: [ev fîstanê herî xweşik e] (هذا الفستان هو الأجمل).'
  },
  FA: {
    'kirin.title': 'در بازار: «Çiqas e?» (چند است؟)',
    'kirin.body':
      'برای پرسیدن قیمت: [Ev çiqas e?] (این چند است؟) یا [Kîloya sêvan bi çiqasî ye?] (یک کیلو سیب چند است؟)\nپاسخ با «bi … -an»: [Bi deh panotan e] (ده پانوت است). پول سایت ما پانوت است.\nبرای خواستن چیزی: [Kîloyek sêv bide min] (یک کیلو سیب به من بده). مؤدبانه: [Ji kerema xwe du kîloyan bide] (لطفاً دو کیلو بدهید).',
    'cil.title': 'پوشیدن: «li xwe kirin»',
    'cil.body':
      'برای لباس «li xwe kirin» (بر خود کردن) به کار می‌رود: [Barîn fîstanekî şîn li xwe dike] (بارین یک پیراهن آبی می‌پوشد).\nبرای سر هم: [Kumê xwe li serê xwe bike] (کلاهت را سرت بگذار). امر: [li xwe bike] (بپوش): [Zivistan e, paltoyê xwe li xwe bike!]\n«xwe» (خود) همیشه به کسی برمی‌گردد که لباس می‌پوشد.',
    'tir.title': 'مقایسه: «-tir» + «ji»',
    'tir.body':
      'صفت + «-tir» = «-تر»: [mezin] ← [mezintir] (بزرگ‌تر)، [germ] ← [germtir]، [biha] ← [bihatir].\nچیزی که مقایسه می‌شود با [ji] (از) می‌آید: [Bajar ji gund mezintir e] (شهر از روستا بزرگ‌تر است). [Havîn ji biharê germtir e].\nپس از [ji] اسم پسوند می‌گیرد: «bihar» ← [biharê]، [Barîn] ← [Barînê].',
    'tirin.title': 'برترین: «-tirîn» و «herî»',
    'tirin.body':
      'صفت + «-tirîn» = «-ترین» و پیش از اسم می‌آید: [erzantirîn fîstan] (ارزان‌ترین پیراهن)، [xweştirîn stran] (قشنگ‌ترین آهنگ)، [baştirîn hevalê min].\nیا [herî] پیش از صفت: [herî biçûk] (از همه کوچک‌تر)، [herî xweşik]: [Rojîn di nav xwişk û birayan de herî mezin e].\nبا [herî] اسم در جلو می‌ماند: [ev fîstanê herî xweşik e] (این پیراهن از همه قشنگ‌تر است).'
  }
};

export default { tips, text };
