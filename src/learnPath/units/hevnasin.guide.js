// Rêbera unîteya "Hevnasîn": notên kurt ên rêzimanê (wek "Guidebook").
// Avahî wek ./silavdan.guide.js. Mînak tenê ji hevok û diyaloga tabloyê ne.
// AR, FA, CKB, ZZA bi makîneyê hatine nivîsîn; hêj nehatine kontrolkirin.

const tips = [
  {
    id: 'bun',
    examples: [{ ku: 'Ez baş im.' }, { ku: 'Em heval in.' }, { ku: 'Ew mamoste ye.' }, { ku: 'Ev bajar mezin e.' }]
  },
  {
    id: 'evew',
    examples: [{ ku: 'Ev kî ye?' }, { ku: 'Ev çi ye?' }, { ku: 'Ew mamosteya me ye.' }]
  },
  {
    id: 'ezafe',
    examples: [{ ku: 'Navê min Çiyager e.' }, { ku: 'Ev pirtûka me ye.' }, { ku: 'Ew mamosteya me ye.' }]
  },
  {
    id: 'kes',
    examples: [{ ku: 'Hûn heval in?' }, { ku: 'Em ne heval in.' }, { ku: 'Ez ne ji Semsûrê me.' }, { ku: 'Ew ne mamoste ne.' }]
  }
];

const text = {
  KU: {
    'bun.title': 'Ez … im, tu … yî',
    'bun.body':
      'Di hevokên vê unîteyê de lêkera “bûn” piştî peyvê tê: [Ez baş im], [Tu çawa yî?], [Em heval in].\nBi [ev] û [ew] re: piştî tîpa nedengdar [e], piştî dengdêrê [ye] tê: [Ev bajar mezin e], [Ew mamoste ye].',
    'evew.title': 'Ev û Ew',
    'evew.body':
      '[Ev] ji bo kes an tiştê nêzîk e, [ew] ji bo yê dûr e. Ji bo kesan bi [kî], ji bo tiştan bi [çi] tê pirsîn.',
    'ezafe.title': 'Navê min, pirtûka me',
    'ezafe.body':
      'Dema navdêrek bi peyveke din ve girê dibe, dawiya wê diguhere: [nav] → [Navê min], [pirtûk] → [pirtûka me], [mamoste] → [mamosteya me]. [min] = ya min, [te] = ya te, [me] = ya me.',
    'kes.title': "“Bûn” bi hemû kesan",
    'kes.body': "Ez … [im] · tu … [î] · ew … [e] · em … [in] · hûn … [in] · ew … [in].\nPiştî dengdêrê: [me], [yî], [ye], [ne]: [Ez tî me], [Ew mamoste ne].\nNeyînî: berî peyvê [ne] tê: [Ez ne tî me], [Em ne heval in]."
  },
  ZZA: {
    'bun.title': 'Ez … im: “Ez … a”',
    'bun.body':
      'Na yewîye de fealê “bîyayîş” peyê çekuye yeno: [Ez baş im] (Ez weş a), [Tu çawa yî?] (Ti senî yê?), [Em heval in] (Ma embaz ê).\nBi [ev] û [ew]: peyê vengdarî [e], peyê vengdêrî [ye]: [Ev bajar mezin e], [Ew mamoste ye].',
    'evew.title': 'Ev û Ew',
    'evew.body':
      '[Ev] yanî “no/na” (nêzdî), [ew] yanî “o/a” (dûrî). Seba merdiman bi [kî] (kam), seba çîyan bi [çi] (çi) persîyeno.',
    'ezafe.title': 'Navê min: “nameyê mi”',
    'ezafe.body':
      'Wexto ke nameyêk bi çekuyêka bîne ra girêdîyeno, peynîya ci vurîyena: [nav] → [Navê min] (nameyê mi), [pirtûk] → [pirtûka me] (kitabê ma), [mamoste] → [mamosteya me] (malima ma). [min] = mi, [te] = to, [me] = ma.'
  },
  CKB: {
    'bun.title': 'Ez … im: «من …م»',
    'bun.body':
      'لەم یەکەیەدا کرداری «بوون» دوای وشەکە دێت: [Ez baş im] (باشم)، [Tu çawa yî?] (چۆنی؟)، [Em heval in] (ئێمە هاوڕێین).\nلەگەڵ [ev] و [ew]: دوای نەبزوێن [e]، دوای بزوێن [ye]: [Ev bajar mezin e]، [Ew mamoste ye].',
    'evew.title': 'Ev و Ew',
    'evew.body':
      '[Ev] واتە «ئەمە» (نزیک)، [ew] واتە «ئەوە» یان «ئەو» (دوور). بۆ کەس بە [kî] (کێ) و بۆ شت بە [çi] (چی) پرسیار دەکرێت.',
    'ezafe.title': 'Navê min: «ناوی من»',
    'ezafe.body':
      'کاتێک ناوێک بە وشەیەکی ترەوە دەبەسترێت، کۆتاییەکەی دەگۆڕێت: [nav] دەبێتە [Navê min] (ناوی من)، [pirtûk] دەبێتە [pirtûka me] (کتێبی ئێمە)، [mamoste] دەبێتە [mamosteya me] (مامۆستاکەمان). [min] = من، [te] = تۆ، [me] = ئێمە.'
  },
  TR: {
    'bun.title': 'Ez … im: “Ben …-im”',
    'bun.body':
      'Bu ünitede “olmak” fiili kelimeden sonra gelir: [Ez baş im] (İyiyim), [Tu çawa yî?] (Nasılsın?), [Em heval in] (Biz arkadaşız).\n[ev] ve [ew] ile: ünsüzden sonra [e], ünlüden sonra [ye]: [Ev bajar mezin e], [Ew mamoste ye].',
    'evew.title': 'Ev ve Ew',
    'evew.body':
      '[Ev] “bu” (yakın), [ew] “şu, o” (uzak) demektir. Kişiler için [kî] (kim), nesneler için [çi] (ne) diye sorulur.',
    'ezafe.title': 'Navê min: “benim adım”',
    'ezafe.body':
      'Bir isim başka bir kelimeye bağlanınca sonu değişir: [nav] → [Navê min] (benim adım), [pirtûk] → [pirtûka me] (bizim kitabımız), [mamoste] → [mamosteya me] (bizim öğretmenimiz). [min] = benim, [te] = senin, [me] = bizim.',
    'kes.title': "“Olmak” bütün kişilerle",
    'kes.body': "Ez … [im] (ben) · tu … [î] (sen) · ew … [e] (o) · em … [in] (biz) · hûn … [in] (siz) · ew … [in] (onlar).\nÜnlüden sonra: [me], [yî], [ye], [ne]: [Ez tî me] (Susadım), [Ew mamoste ne] (Onlar öğretmen).\nOlumsuz: kelimeden önce [ne] gelir: [Ez ne tî me] (Susamadım), [Em ne heval in] (Arkadaş değiliz)."
  },
  EN: {
    'bun.title': 'Ez … im: “I am …”',
    'bun.body':
      'In this unit the verb “to be” comes after the word: [Ez baş im] (I am well), [Tu çawa yî?] (How are you?), [Em heval in] (We are friends).\nWith [ev] and [ew]: [e] after a consonant, [ye] after a vowel: [Ev bajar mezin e], [Ew mamoste ye].',
    'evew.title': 'Ev and Ew',
    'evew.body':
      '[Ev] means “this” (near), [ew] means “that” or “he/she” (farther away). Ask [kî] (who) about people and [çi] (what) about things.',
    'ezafe.title': 'Navê min: “my name”',
    'ezafe.body':
      'When a noun is linked to another word, its ending changes: [nav] → [Navê min] (my name), [pirtûk] → [pirtûka me] (our book), [mamoste] → [mamosteya me] (our teacher). [min] = my, [te] = your, [me] = our.',
    'kes.title': "“To be” with every person",
    'kes.body': "Ez … [im] (I) · tu … [î] (you) · ew … [e] (he, she) · em … [in] (we) · hûn … [in] (you all) · ew … [in] (they).\nAfter a vowel: [me], [yî], [ye], [ne]: [Ez tî me] (I am thirsty), [Ew mamoste ne] (They are teachers).\nNegative: [ne] comes before the word: [Ez ne tî me] (I am not thirsty), [Em ne heval in] (We are not friends)."
  },
  DE: {
    'bun.title': 'Ez … im: „Ich bin …“',
    'bun.body':
      'In dieser Einheit steht das Verb „sein“ nach dem Wort: [Ez baş im] (Mir geht es gut), [Tu çawa yî?] (Wie geht es dir?), [Em heval in] (Wir sind Freunde).\nMit [ev] und [ew]: nach einem Konsonanten [e], nach einem Vokal [ye]: [Ev bajar mezin e], [Ew mamoste ye].',
    'evew.title': 'Ev und Ew',
    'evew.body':
      '[Ev] heißt „dies“ (nah), [ew] „das dort“ oder „er/sie“ (weiter weg). Nach Personen fragt man mit [kî] (wer), nach Dingen mit [çi] (was).',
    'ezafe.title': 'Navê min: „mein Name“',
    'ezafe.body':
      'Wird ein Nomen mit einem anderen Wort verbunden, ändert sich seine Endung: [nav] → [Navê min] (mein Name), [pirtûk] → [pirtûka me] (unser Buch), [mamoste] → [mamosteya me] (unsere Lehrerin). [min] = mein, [te] = dein, [me] = unser.'
  },
  FR: {
    'bun.title': 'Ez … im : « je suis … »',
    'bun.body':
      'Dans cette unité, le verbe « être » vient après le mot : [Ez baş im] (Je vais bien), [Tu çawa yî?] (Comment vas-tu ?), [Em heval in] (Nous sommes amis).\nAvec [ev] et [ew] : [e] après une consonne, [ye] après une voyelle : [Ev bajar mezin e], [Ew mamoste ye].',
    'evew.title': 'Ev et Ew',
    'evew.body':
      '[Ev] veut dire « ceci » (proche), [ew] « cela » ou « il/elle » (plus loin). On demande [kî] (qui) pour les personnes et [çi] (quoi) pour les choses.',
    'ezafe.title': 'Navê min : « mon nom »',
    'ezafe.body':
      'Quand un nom est relié à un autre mot, sa fin change : [nav] → [Navê min] (mon nom), [pirtûk] → [pirtûka me] (notre livre), [mamoste] → [mamosteya me] (notre professeure). [min] = mon, [te] = ton, [me] = notre.'
  },
  IT: {
    'bun.title': 'Ez … im: “io sono …”',
    'bun.body':
      'In questa unità il verbo “essere” viene dopo la parola: [Ez baş im] (Sto bene), [Tu çawa yî?] (Come stai?), [Em heval in] (Siamo amici).\nCon [ev] e [ew]: [e] dopo una consonante, [ye] dopo una vocale: [Ev bajar mezin e], [Ew mamoste ye].',
    'evew.title': 'Ev e Ew',
    'evew.body':
      '[Ev] significa “questo” (vicino), [ew] “quello” o “lui/lei” (più lontano). Per le persone si chiede [kî] (chi), per le cose [çi] (che cosa).',
    'ezafe.title': 'Navê min: “il mio nome”',
    'ezafe.body':
      'Quando un nome si lega a un’altra parola, la sua fine cambia: [nav] → [Navê min] (il mio nome), [pirtûk] → [pirtûka me] (il nostro libro), [mamoste] → [mamosteya me] (la nostra insegnante). [min] = mio, [te] = tuo, [me] = nostro.'
  },
  AR: {
    'bun.title': 'Ez … im: «أنا …»',
    'bun.body':
      'في هذه الوحدة يأتي فعل «الكون» بعد الكلمة: [Ez baş im] (أنا بخير)، [Tu çawa yî?] (كيف حالك؟)، [Em heval in] (نحن أصدقاء).\nمع [ev] و[ew]: بعد الحرف الساكن [e]، وبعد حرف العلة [ye]: [Ev bajar mezin e]، [Ew mamoste ye].',
    'evew.title': 'Ev و Ew',
    'evew.body':
      '[Ev] تعني «هذا» (قريب)، و[ew] تعني «ذلك» أو «هو/هي» (بعيد). نسأل عن الأشخاص بـ[kî] (مَن) وعن الأشياء بـ[çi] (ما).',
    'ezafe.title': 'Navê min: «اسمي»',
    'ezafe.body':
      'عندما يرتبط اسم بكلمة أخرى تتغيّر نهايته: [nav] تصبح [Navê min] (اسمي)، و[pirtûk] تصبح [pirtûka me] (كتابنا)، و[mamoste] تصبح [mamosteya me] (معلّمتنا). [min] = لي، [te] = لك، [me] = لنا.'
  },
  FA: {
    'bun.title': 'Ez … im: «من … هستم»',
    'bun.body':
      'در این واحد فعل «بودن» بعد از کلمه می‌آید: [Ez baş im] (من خوبم)، [Tu çawa yî?] (حالت چطور است؟)، [Em heval in] (ما دوست هستیم).\nبا [ev] و [ew]: بعد از صامت [e] و بعد از مصوت [ye]: [Ev bajar mezin e]، [Ew mamoste ye].',
    'evew.title': 'Ev و Ew',
    'evew.body':
      '[Ev] یعنی «این» (نزدیک) و [ew] یعنی «آن» یا «او» (دورتر). برای آدم‌ها با [kî] (چه کسی) و برای چیزها با [çi] (چه) می‌پرسیم.',
    'ezafe.title': 'Navê min: «نام من»',
    'ezafe.body':
      'وقتی اسمی به کلمهٔ دیگری وصل می‌شود، پایانش تغییر می‌کند: [nav] می‌شود [Navê min] (نام من)، [pirtûk] می‌شود [pirtûka me] (کتاب ما)، [mamoste] می‌شود [mamosteya me] (معلم ما). [min] = من، [te] = تو، [me] = ما.'
  }
};

export default { tips, text };
