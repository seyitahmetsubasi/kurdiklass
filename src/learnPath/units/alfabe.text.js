// Nivîsên yekîneya "Alfabe" bi hemû zimanên malperê.
// meanings: wateya peyva her tîpê (KU û ZZA tune ne: li wir wêne têra xwe dike).
// notes: tenê ji bo tîpên ku di nava peyvê de ne (I, O, U, Û, V, Y).
// lessons: binnavên dersan. Zimanê kêm an mifteya kêm → EN tê bikaranîn.
// AR, FA, CKB, ZZA bi makîneyê hatine nivîsîn; hêj ji aliyê axêverên zimanî ve nehatine kontrolkirin.

const IDS = [
  'a', 'b', 'c', 'ch', 'd', 'e', 'ee', 'f', 'g', 'h', 'i', 'ii', 'j', 'k', 'l', 'm',
  'n', 'o', 'p', 'q', 'r', 's', 'sh', 't', 'u', 'uu', 'v', 'w', 'x', 'y', 'z'
];

// Tîpên ku di nava peyvê de ne.
const INSIDE = { i: 'I', o: 'O', u: 'U', uu: 'Û', v: 'V', y: 'Y' };

const LESSON_RANGES = ['A–D', 'E–H', 'I–L', 'M–Q', 'R–U', 'Û–Z'];

function build({ subtitle, description, meanings, inside, range, review }) {
  const out = { subtitle, description, notes: {}, lessons: {}, captions: {} };
  if (meanings) {
    const list = meanings.split('|').map((s) => s.trim());
    out.meanings = Object.fromEntries(IDS.map((id, i) => [id, list[i] || '']));
  }
  Object.entries(INSIDE).forEach(([id, l]) => {
    out.notes[id] = inside.replace('{l}', l);
  });
  LESSON_RANGES.forEach((r, i) => {
    out.lessons[`alfabe-${i + 1}`] = range.replace('{r}', r);
  });
  out.lessons['alfabe-7'] = review;
  return out;
}

const text = {
  KU: build({
    subtitle: 'Tîpên Kurdî',
    description: 'Bi Barîn û Çiyager re 31 tîpên alfabeya Kurdî û ji bo her tîpê peyvekê hîn bibe.',
    inside: 'Tîpa {l} li vir di nava peyvê de ye (bi sor).',
    range: 'Tîp: {r}',
    review: 'Dubarekirina hemû tîpan'
  }),
  ZZA: build({
    subtitle: 'Herfê Kurdkî',
    description: 'Bi Barîn û Çiyager reyde 31 herfanê alfabeyê Kurdkî û her herfe rê yew çekuye bimuse.',
    inside: 'Herfa {l} tîya mîyanê çekuye de ya (bi sûr).',
    range: 'Herfî: {r}',
    review: 'Dubarekerdişê pêro herfan'
  }),
  CKB: build({
    subtitle: 'پیتە کوردییەکان',
    description: 'لەگەڵ بارین و چیاگەر ٣١ پیتی ئەلفوبێی کوردی (لاتینی) و وشەیەک بۆ هەر پیتێک فێربە.',
    meanings:
      'ئاگر|بولبول|سەهۆڵ|چا|دار|ئەندازیار|یەلەک|فەرهەنگ|گۆرەوی|ئەسپ|تووڕ|بیبەر|ژیژک|کەر|چرا|ماسی|نان|خۆر|پشیلە|قاز|ڕێوی|ئەستێرە|شێر|تەلەفۆن|گوێ|گوێز|جێگە|مراوی|خەیار|مانگ|شووتی',
    inside: 'لێرەدا پیتی {l} لە ناو وشەکەدایە (بە سوور).',
    range: 'پیتەکان: {r}',
    review: 'دووبارەکردنەوەی هەموو پیتەکان'
  }),
  TR: build({
    subtitle: 'Kürt alfabesi',
    description: 'Barîn ve Çiyager ile Kürt alfabesinin 31 harfini ve her harf için bir kelime öğren.',
    meanings:
      'ateş|bülbül|buz|çay|ağaç|mühendis|yelek|sözlük|çorap|at|turp|biber|kirpi|eşek|lamba|balık|ekmek|güneş|kedi|kaz|tilki|yıldız|aslan|telefon|kulak|ceviz|yatak|ördek|salatalık|ay|karpuz',
    inside: '{l} harfi burada kelimenin içinde (kırmızı).',
    range: 'Harfler: {r}',
    review: 'Bütün harfleri tekrar et'
  }),
  EN: build({
    subtitle: 'The Kurdish alphabet',
    description: 'Learn the 31 letters of the Kurdish alphabet with Barîn and Çiyager, and one word for each letter.',
    meanings:
      'fire|nightingale|ice|tea|tree|engineer|vest|dictionary|socks|horse|radish|pepper|hedgehog|donkey|lamp|fish|bread|sun|cat|goose|fox|star|lion|telephone|ear|walnut|bed|duck|cucumber|moon|watermelon',
    inside: 'Here the letter {l} is inside the word (in red).',
    range: 'Letters: {r}',
    review: 'Review all the letters'
  }),
  DE: build({
    subtitle: 'Das kurdische Alphabet',
    description: 'Lerne mit Barîn und Çiyager die 31 Buchstaben des kurdischen Alphabets und zu jedem Buchstaben ein Wort.',
    meanings:
      'Feuer|Nachtigall|Eis|Tee|Baum|Ingenieur|Weste|Wörterbuch|Socken|Pferd|Rettich|Paprika|Igel|Esel|Lampe|Fisch|Brot|Sonne|Katze|Gans|Fuchs|Stern|Löwe|Telefon|Ohr|Walnuss|Bett|Ente|Gurke|Mond|Wassermelone',
    inside: 'Hier steht der Buchstabe {l} im Wort (rot).',
    range: 'Buchstaben: {r}',
    review: 'Alle Buchstaben wiederholen'
  }),
  FR: build({
    subtitle: 'L’alphabet kurde',
    description: 'Apprends avec Barîn et Çiyager les 31 lettres de l’alphabet kurde et un mot pour chaque lettre.',
    meanings:
      'feu|rossignol|glace|thé|arbre|ingénieur|gilet|dictionnaire|chaussettes|cheval|radis|piment|hérisson|âne|lampe|poisson|pain|soleil|chat|oie|renard|étoile|lion|téléphone|oreille|noix|lit|canard|concombre|lune|pastèque',
    inside: 'Ici, la lettre {l} est à l’intérieur du mot (en rouge).',
    range: 'Lettres : {r}',
    review: 'Réviser toutes les lettres'
  }),
  IT: build({
    subtitle: 'L’alfabeto curdo',
    description: 'Impara con Barîn e Çiyager le 31 lettere dell’alfabeto curdo e una parola per ogni lettera.',
    meanings:
      'fuoco|usignolo|ghiaccio|tè|albero|ingegnere|gilet|dizionario|calzini|cavallo|ravanello|peperoncino|riccio|asino|lampada|pesce|pane|sole|gatto|oca|volpe|stella|leone|telefono|orecchio|noce|letto|anatra|cetriolo|luna|anguria',
    inside: 'Qui la lettera {l} è dentro la parola (in rosso).',
    range: 'Lettere: {r}',
    review: 'Ripassa tutte le lettere'
  }),
  AR: build({
    subtitle: 'الأبجدية الكردية',
    description: 'تعلّم مع بارين وچياگر حروف الأبجدية الكردية (اللاتينية) الـ31 وكلمة لكل حرف.',
    meanings:
      'نار|بلبل|ثلج|شاي|شجرة|مهندس|صدرية|قاموس|جوارب|حصان|فجل|فلفل|قنفذ|حمار|مصباح|سمكة|خبز|شمس|قطة|إوزة|ثعلب|نجمة|أسد|هاتف|أذن|جوز|سرير|بطة|خيار|قمر|بطيخ',
    inside: 'هنا يأتي الحرف {l} داخل الكلمة (باللون الأحمر).',
    range: 'الحروف: {r}',
    review: 'مراجعة كل الحروف'
  }),
  FA: build({
    subtitle: 'الفبای کردی',
    description: 'با بارین و چیاگر ۳۱ حرف الفبای کردی (لاتین) و برای هر حرف یک واژه یاد بگیر.',
    meanings:
      'آتش|بلبل|یخ|چای|درخت|مهندس|جلیقه|فرهنگ لغت|جوراب|اسب|تربچه|فلفل|جوجه‌تیغی|الاغ|چراغ|ماهی|نان|خورشید|گربه|غاز|روباه|ستاره|شیر|تلفن|گوش|گردو|تخت‌خواب|اردک|خیار|ماه|هندوانه',
    inside: 'اینجا حرف {l} داخل واژه است (به رنگ قرمز).',
    range: 'حرف‌ها: {r}',
    review: 'مرور همه حرف‌ها'
  })
};

export default text;
