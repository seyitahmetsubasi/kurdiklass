// Rêbera yekîneya "Alfabe": notên kurt ên rêzimanê û dengan (wek "Guidebook").
// tips: rêz û mînak (bê ziman). Mînaka { word } peyva yekîneyê nîşan dide
// (tîp + peyv + wate). Mînaka { ku, gloss } hevokeke Kurmancî ye; ravekirina
// wê ji text[lang]['<tip>.<gloss>'] tê.
// text: '<tip>.title', '<tip>.body' (rêzên nû = paragraf), [ ] = Kurmancî.
// AR, FA, CKB, ZZA bi makîneyê hatine nivîsîn; hêj nehatine kontrolkirin.

const tips = [
  { id: 'letters', examples: [] },
  {
    id: 'vowels',
    examples: [{ word: 'e' }, { word: 'ee' }, { word: 'i' }, { word: 'ii' }, { word: 'u' }, { word: 'uu' }]
  },
  {
    id: 'consonants',
    examples: [{ word: 'c' }, { word: 'ch' }, { word: 'j' }, { word: 'sh' }, { word: 'x' }, { word: 'q' }, { word: 'w' }]
  },
  {
    id: 'this',
    examples: [
      { ku: 'Ev çi ye?', gloss: 'ex_q' },
      { ku: 'Ev agir e.', gloss: 'ex_fire' },
      { ku: 'Ev masî ye.', gloss: 'ex_fish' }
    ]
  }
];

const text = {
  KU: {
    'letters.title': '31 tîp, her yek dengek',
    'letters.body':
      'Kurmancî bi tîpên Latînî tê nivîsîn û di alfabeyê de 31 tîp hene. Peyv wek ku tên nivîsîn wisa tên xwendin: tîpek her tim heman dengî dide.\nTîpên bi nîşan tîpên serbixwe ne: [Ç], [Ê], [Î], [Ş], [Û].',
    'vowels.title': 'Dengdêrên kurt û dirêj',
    'vowels.body':
      'Dengdêrên bi nîşana ^ dirêj tên xwendin. Li van her sê cotan miqate be:\n[e] kurt e, [ê] dirêj e.\n[i] kurt e, [î] dirêj e.\n[u] kurt e, [û] dirêj e.',
    'consonants.title': 'Dengên taybet',
    'consonants.body':
      '[x] dengekî ji qirikê ye.\n[q] ji paşiya devê, nêzî qirikê tê gotin.\n[w] bi lêvên girover tê gotin.\n[c], [ç], [j] û [ş] jî her yek dengekî cuda ne.',
    'this.title': 'Ev çi ye?',
    'this.body':
      'Ji bo bersivê: [Ev] + peyv + [e].\nPiştî dengdarekê [e], piştî dengdêrekê [ye] tê. Di nava hevokê de peyv bi tîpa biçûk tê nivîsîn.',
    'this.ex_q': 'çi bi dengdêrekê diqede → ye',
    'this.ex_fire': 'agir bi dengdarekê diqede → e',
    'this.ex_fish': 'masî bi dengdêrekê diqede → ye'
  },
  ZZA: {
    'letters.title': '31 herfî, her herfe yew veng',
    'letters.body':
      'Kurmancî bi herfanê Latînî nusîyena û alfabeya ey de 31 herfî estê. Çekuyî sey ke nusîyenê wina wanîyenê: yew herfe her tim eynî veng dana.\nHerfê bi nîşane herfê cîyayî yê: [Ç], [Ê], [Î], [Ş], [Û].',
    'vowels.title': 'Vokalê kilm û derg',
    'vowels.body':
      'Vokalo ke nîşana ^ pêro yo, derg wanîyeno. Diqet bike nê hîrê çiftan:\n[e] kilm, [ê] derg.\n[i] kilm, [î] derg.\n[u] kilm, [û] derg.',
    'consonants.title': 'Vengê taybetî',
    'consonants.body':
      '[x], [q] û [w] Zazakî de zî estê.\n[c], [ç], [j] û [ş] zî sey Zazakî wanîyenê.',
    'this.title': 'Ev çi ye? No çi yo?',
    'this.body':
      '[Ev] yanî „no“, [çi] yanî „çi“. Cewab: [Ev] + çeku + [e].\nPeyê konsonantî [e], peyê vokalî [ye] yeno. Mîyanê cumle de çeku bi herfa qije nusîyena.',
    'this.ex_q': 'No çi yo?',
    'this.ex_fire': 'No adir o. (agir bi konsonant qedîyeno → e)',
    'this.ex_fish': 'No mase yo. (masî bi vokal qedîyeno → ye)'
  },
  CKB: {
    'letters.title': '٣١ پیت، هەر پیتێک یەک دەنگ',
    'letters.body':
      'کورمانجی بە پیتی لاتینی دەنووسرێت و ئەلفوبێکەی ٣١ پیتە. وشەکان وەک نووسراون دەخوێندرێنەوە: هەر پیتێک هەمیشە یەک دەنگی هەیە.\nپیتە نیشانەدارەکان پیتی سەربەخۆن: [Ç]، [Ê]، [Î]، [Ş]، [Û].',
    'vowels.title': 'بزوێنە کورت و درێژەکان',
    'vowels.body':
      'بزوێنێک کە نیشانەی ^ی لەسەرە درێژ دەخوێندرێتەوە. ئاگاداری ئەم سێ جووتە بە:\n[e] = ە، [ê] = ێ.\n[i] = بزرۆکە (لە نووسینی سۆرانیدا پیتی نییە)، [î] = ی.\n[u] = و، [û] = وو.',
    'consonants.title': 'دەنگە تایبەتەکان',
    'consonants.body': '[c] = ج، [ç] = چ، [j] = ژ، [ş] = ش.\n[x] = خ، [q] = ق، [w] = و، [v] = ڤ.',
    'this.title': '[Ev çi ye?] ئەمە چییە؟',
    'this.body':
      '[Ev] واتە «ئەمە» و [çi] واتە «چی». بۆ وەڵامدانەوە: [Ev] + وشە + [e].\nدوای نەبزوێن [e] و دوای بزوێن [ye] دێت. لە ناو ڕستەدا وشە بە پیتی بچووک دەنووسرێت.',
    'this.ex_q': 'ئەمە چییە؟',
    'this.ex_fire': 'ئەمە ئاگرە. (agir بە نەبزوێن کۆتایی دێت ← e)',
    'this.ex_fish': 'ئەمە ماسییە. (masî بە بزوێن کۆتایی دێت ← ye)'
  },
  TR: {
    'letters.title': '31 harf, her biri tek ses',
    'letters.body':
      'Kurmancî Latin harfleriyle yazılır ve alfabesinde 31 harf vardır. Kelimeler yazıldığı gibi okunur: bir harf her zaman aynı sesi verir.\nTürk alfabesinde olmayan harfler: [Ê], [Î], [Û], [Q], [W], [X]. Kürtçede ise Ğ, Ö ve Ü yoktur.',
    'vowels.title': 'Kısa ve uzun ünlüler',
    'vowels.body':
      'Şapkalı ünlüler uzun okunur. Şu üç çifte dikkat et:\n[e] kısa ve açık bir e, [ê] uzun ve kapalı bir e.\n[i] Türkçedeki ı’ya yakın kısa bir ses, [î] uzun bir i.\n[u] kısa bir u, [û] uzun bir u.\nDikkat: [Tivir] kelimesindeki i, Türkçedeki ı gibi okunur.',
    'consonants.title': 'Yeni sesler: x, q, w',
    'consonants.body':
      '[c], [ç], [j] ve [ş] Türkçedeki gibi okunur. Yeni olanlar:\n[x] boğazdan gelen hırıltılı bir h, Almancadaki ch gibi.\n[q] dilin en arkasından, boğaza yakın söylenen bir k.\n[w] dudaklar yuvarlanarak söylenir, İngilizcedeki w gibi.',
    'this.title': 'Ev çi ye? Bu ne?',
    'this.body':
      '[Ev] “bu”, [çi] “ne” demek. Cevap şöyle kurulur: [Ev] + kelime + [e].\nKelime ünsüzle bitiyorsa [e], ünlüyle bitiyorsa [ye] gelir. Cümlenin içindeki kelime küçük harfle yazılır.',
    'this.ex_q': 'Bu ne?',
    'this.ex_fire': 'Bu ateş. (agir ünsüzle biter → e)',
    'this.ex_fish': 'Bu balık. (masî ünlüyle biter → ye)'
  },
  EN: {
    'letters.title': '31 letters, one sound each',
    'letters.body':
      'Kurmanji is written in the Latin alphabet, which has 31 letters. Words are read just as they are written: a letter always stands for the same sound.\nLetters with a mark are letters of their own: [Ç], [Ê], [Î], [Ş], [Û].',
    'vowels.title': 'Short and long vowels',
    'vowels.body':
      'A vowel with a ^ mark is long. Watch these three pairs:\n[e] is short, like e in pen; [ê] is long, like é in café.\n[i] is short, like i in sit; [î] is long, like ee in see.\n[u] is short, like u in put; [û] is long, like oo in moon.',
    'consonants.title': 'Sounds to watch',
    'consonants.body':
      '[c] sounds like j in jam, [ç] like ch in chair, [j] like s in measure, [ş] like sh in shoe.\n[x] is a rough sound from the throat, like ch in Scottish loch.\n[q] is a k made far back in the throat.\n[w] and [y] are read as in English.',
    'this.title': 'Ev çi ye? What is this?',
    'this.body':
      '[Ev] means “this” and [çi] means “what”. To answer, say [Ev] + the word + [e].\nAfter a consonant it is [e], after a vowel it is [ye]. Inside a sentence the word is written in small letters.',
    'this.ex_q': 'What is this?',
    'this.ex_fire': 'This is fire. (agir ends in a consonant → e)',
    'this.ex_fish': 'This is a fish. (masî ends in a vowel → ye)'
  },
  DE: {
    'letters.title': '31 Buchstaben, je ein Laut',
    'letters.body':
      'Kurmancî wird mit lateinischen Buchstaben geschrieben; das Alphabet hat 31 Buchstaben. Man liest jedes Wort so, wie es geschrieben ist: Ein Buchstabe steht immer für denselben Laut.\nBuchstaben mit Zeichen sind eigene Buchstaben: [Ç], [Ê], [Î], [Ş], [Û].',
    'vowels.title': 'Kurze und lange Vokale',
    'vowels.body':
      'Ein Vokal mit dem Zeichen ^ ist lang. Achte auf diese drei Paare:\n[e] kurz wie in Bett, [ê] lang wie in See.\n[i] kurz wie in bitte, [î] lang wie in Liebe.\n[u] kurz wie in Butter, [û] lang wie in Mut.',
    'consonants.title': 'Laute, auf die du achten solltest',
    'consonants.body':
      '[c] klingt wie dsch in Dschungel, [ç] wie tsch in Matsch, [j] wie g in Garage, [ş] wie sch in Schule.\n[x] wie ch in Bach.\n[q] ist ein k, das weit hinten im Rachen gesprochen wird.\n[v] klingt wie w in Wasser, [w] wie englisches w, [y] wie deutsches j, [z] wie s in Sonne.',
    'this.title': 'Ev çi ye? Was ist das?',
    'this.body':
      '[Ev] heißt „das“, [çi] heißt „was“. Die Antwort: [Ev] + Wort + [e].\nNach einem Konsonanten steht [e], nach einem Vokal [ye]. Im Satz wird das Wort kleingeschrieben.',
    'this.ex_q': 'Was ist das?',
    'this.ex_fire': 'Das ist Feuer. (agir endet auf Konsonant → e)',
    'this.ex_fish': 'Das ist ein Fisch. (masî endet auf Vokal → ye)'
  },
  FR: {
    'letters.title': '31 lettres, un son chacune',
    'letters.body':
      'Le kurmancî s’écrit avec un alphabet latin de 31 lettres. On lit les mots comme ils s’écrivent : une lettre a toujours le même son.\nLes lettres avec un signe sont des lettres à part : [Ç], [Ê], [Î], [Ş], [Û].',
    'vowels.title': 'Voyelles courtes et longues',
    'vowels.body':
      'Une voyelle avec un accent circonflexe est longue. Attention à ces trois paires :\n[e] court, comme è dans « sept » ; [ê] long, comme é dans « été ».\n[i] court, comme le i anglais de « sit » ; [î] long, comme dans « île ».\n[u] se lit « ou » court ; [û] « ou » long, comme dans « loup ».',
    'consonants.title': 'Des sons à connaître',
    'consonants.body':
      '[c] se lit « dj », [ç] « tch », [j] comme dans « jour », [ş] comme « ch » dans « chat ».\n[x] est un son râpeux de la gorge, comme la jota espagnole.\n[q] est un k prononcé au fond de la gorge.\n[h] se prononce toujours (un souffle), [w] comme « ou » dans « oui », [y] comme dans « yeux ».',
    'this.title': 'Ev çi ye ? Qu’est-ce que c’est ?',
    'this.body':
      '[Ev] veut dire « ceci » et [çi] « quoi ». Pour répondre : [Ev] + le mot + [e].\nAprès une consonne on met [e], après une voyelle [ye]. Dans la phrase, le mot s’écrit en minuscules.',
    'this.ex_q': 'Qu’est-ce que c’est ?',
    'this.ex_fire': 'C’est du feu. (agir finit par une consonne → e)',
    'this.ex_fish': 'C’est un poisson. (masî finit par une voyelle → ye)'
  },
  IT: {
    'letters.title': '31 lettere, un suono ciascuna',
    'letters.body':
      'Il kurmancî si scrive con l’alfabeto latino di 31 lettere. Le parole si leggono come si scrivono: una lettera ha sempre lo stesso suono.\nLe lettere con un segno sono lettere a sé: [Ç], [Ê], [Î], [Ş], [Û].',
    'vowels.title': 'Vocali brevi e lunghe',
    'vowels.body':
      'Una vocale con l’accento circonflesso è lunga. Attenzione a queste tre coppie:\n[e] breve e aperta, come in « bello »; [ê] lunga e chiusa, come in « sera ».\n[i] breve, come la i inglese di « sit »; [î] lunga, come in « vino ».\n[u] breve; [û] lunga, come in « luna ».',
    'consonants.title': 'Suoni da conoscere',
    'consonants.body':
      '[c] si legge come in « giorno », [ç] come in « ciao », [j] come la j francese di « jour », [ş] come « sc » in « scena ».\n[x] è un suono aspro di gola, come la jota spagnola.\n[q] è una k pronunciata in fondo alla gola.\n[h] si pronuncia sempre (un soffio); [w] come la u di « uomo »; [y] come la i di « ieri ».',
    'this.title': 'Ev çi ye? Che cos’è?',
    'this.body':
      '[Ev] significa « questo » e [çi] « che cosa ». Per rispondere: [Ev] + la parola + [e].\nDopo una consonante si usa [e], dopo una vocale [ye]. Dentro la frase la parola si scrive in minuscolo.',
    'this.ex_q': 'Che cos’è?',
    'this.ex_fire': 'Questo è fuoco. (agir finisce in consonante → e)',
    'this.ex_fish': 'Questo è un pesce. (masî finisce in vocale → ye)'
  },
  AR: {
    'letters.title': '31 حرفاً، لكل حرف صوت واحد',
    'letters.body':
      'تُكتب الكرمانجية بالحروف اللاتينية، وأبجديتها 31 حرفاً. تُقرأ الكلمات كما تُكتب: للحرف صوت واحد دائماً.\nالحروف ذات العلامة حروف مستقلة: [Ç] و[Ê] و[Î] و[Ş] و[Û].',
    'vowels.title': 'الحركات القصيرة والطويلة',
    'vowels.body':
      'حرف العلة الذي فوقه العلامة ^ طويل. انتبه لهذه الأزواج الثلاثة:\n[e] قصير، و[ê] صوت «إي» طويل كما في «بيت» باللهجة الشامية.\n[i] كسرة قصيرة، و[î] ياء ممدودة.\n[u] ضمة قصيرة، و[û] واو ممدودة.',
    'consonants.title': 'أصوات تشبه العربية',
    'consonants.body':
      '[c] = ج، [ç] = تش، [j] مثل الجيم الشامية، [ş] = ش.\n[x] = خ، [q] = ق.\n[w] = و، [y] = ي، [h] = هـ، [v] = ڤ.',
    'this.title': '[Ev çi ye?] ما هذا؟',
    'this.body':
      '[Ev] تعني «هذا»، و[çi] تعني «ما». للإجابة: [Ev] + الكلمة + [e].\nبعد حرف صامت نستعمل [e]، وبعد حرف علة نستعمل [ye]. داخل الجملة تُكتب الكلمة بحرف صغير.',
    'this.ex_q': 'ما هذا؟',
    'this.ex_fire': 'هذه نار. (agir ينتهي بحرف صامت ← e)',
    'this.ex_fish': 'هذه سمكة. (masî ينتهي بحرف علة ← ye)'
  },
  FA: {
    'letters.title': '۳۱ حرف، هر حرف یک صدا',
    'letters.body':
      'کرمانجی با حروف لاتین نوشته می‌شود و الفبای آن ۳۱ حرف دارد. واژه‌ها همان‌طور که نوشته می‌شوند خوانده می‌شوند: هر حرف همیشه یک صدا دارد.\nحروف نشانه‌دار حروف جداگانه‌ای هستند: [Ç]، [Ê]، [Î]، [Ş]، [Û].',
    'vowels.title': 'مصوت‌های کوتاه و بلند',
    'vowels.body':
      'مصوتی که نشانه‌ی ^ دارد کشیده خوانده می‌شود. به این سه جفت دقت کن:\n[e] کوتاه، نزدیک به «اَ» در «اسب»؛ [ê] «اِ»ی کشیده و بسته.\n[i] کوتاه و تیره (در فارسی نیست)؛ [î] مثل «ای» در «شیر».\n[u] «او»ی کوتاه؛ [û] مثل «او» در «دور».',
    'consonants.title': 'صداهایی که در فارسی هم هست',
    'consonants.body':
      '[c] = ج، [ç] = چ، [j] = ژ، [ş] = ش.\n[x] = خ، [q] = ق (از ته حلق).\n[w] مثل «و» در «نو» با لب‌های گرد، [v] مثل «و» در «وای»، [y] = ی.',
    'this.title': '[Ev çi ye?] این چیست؟',
    'this.body':
      '[Ev] یعنی «این» و [çi] یعنی «چه». برای پاسخ: [Ev] + واژه + [e].\nبعد از صامت [e] و بعد از مصوت [ye] می‌آید. در میان جمله، واژه با حرف کوچک نوشته می‌شود.',
    'this.ex_q': 'این چیست؟',
    'this.ex_fire': 'این آتش است. (agir با صامت تمام می‌شود ← e)',
    'this.ex_fish': 'این ماهی است. (masî با مصوت تمام می‌شود ← ye)'
  }
};

export default { tips, text };
