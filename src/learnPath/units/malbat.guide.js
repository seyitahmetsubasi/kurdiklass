// Rêbera unîteya "Malbat": notên kurt ên rêzimanê (wek "Guidebook").
// Avahî wek ./karupise.guide.js. Mînak tenê ji peyv, hevok û diyaloga unîteyê ne.
// AR, FA, CKB, ZZA bi makîneyê hatine nivîsîn; hêj nehatine kontrolkirin.

const tips = [
  {
    id: 'izafe',
    examples: [{ ku: 'Ev bavê min e.' }, { ku: 'Ev diya min e.' }, { ku: 'Ev xaltîya min e. Ew xwişka diya min e.' }]
  },
  {
    id: 'xizm',
    examples: [{ ku: 'Ev apê min e. Ew birayê bavê min e.' }, { ku: 'Ev xalê min e. Ew birayê diya min e.' }]
  },
  {
    id: 'pismam',
    examples: [{ ku: 'Ew pismamê min e. Ew kurê apê min e.' }, { ku: 'Ew kurê xalê min e.' }]
  },
  {
    id: 'danasin',
    examples: [{ ku: 'Porê wê reş e û çavên wê şîn in.' }, { ku: 'Birayê min dirêj e.' }, { ku: 'Ew keseke çawa ye?' }]
  }
];

const text = {
  KU: {
    'izafe.title': 'Bavê min, diya min',
    'izafe.body':
      'Navdêr bi “-ê” an “-a” bi “min” ve tê girêdan. Nêr: [bavê min], [birayê min], [apê min]. Mê: [xwişka min], [meta min], [malbata min].\nPiştî dengdêrê “y” tê: [bira] → [birayê min], [xaltî] → [xaltîya min]. [dayik] → [diya min].',
    'xizm.title': 'Ap, met, xal, xaltî',
    'xizm.body':
      'Aliyê bav: [ap] birayê bavê ye, [met] xwişka bavê ye. Aliyê dayikê: [xal] birayê dayikê ye, [xaltî] xwişka dayikê ye.\n[dapîr] û [bapîr] ji bo her du aliyan in: [Ew diya bavê min e].',
    'pismam.title': 'Pismam û dotmam',
    'pismam.body':
      '[pismam] kurê apê ye, [dotmam] keça apê ye.\nJi bo zarokên xizmên din “kurê” an “keça” bibêje: [kurê xalê min], [keça meta min], [kurê xaltîya min].',
    'danasin.title': 'Porê wê reş e',
    'danasin.body':
      'Ji bo jinê [wê], ji bo mêr [wî]: [porê wê], [porê wî].\n[çav] pirjimar e: [Çavên wê şîn in]. Yek tişt: [Porê wê reş e].\nPirs: [Ew keseke çawa ye?] Ji bo mêr [kesekî], ji bo jinê [keseke].'
  },
  ZZA: {
    'izafe.title': 'Bavê min, diya min: “pîyê mi, maya mi”',
    'izafe.body':
      'Name bi “-ê” yan “-a” bi “min” ra gire beno. Nêrî: [bavê min] (pîyê mi), [birayê min], [apê min]. Makî: [xwişka min] (waya mi), [meta min], [malbata min].\nPeyê vengdêrî “y” yeno: [bira] → [birayê min], [xaltî] → [xaltîya min]. [dayik] → [diya min] (maya mi).',
    'xizm.title': 'Ap, met, xal, xaltî',
    'xizm.body':
      'Hetê pîyî: [ap] birayê pîyî yo, [met] waya pîyî ya. Hetê mayî: [xal] birayê mayî yo, [xaltî] waya mayî ya.\n[dapîr] û [bapîr] qey her di hetan zî yê: [Ew diya bavê min e] (A maya pîyê mi ya).',
    'pismam.title': 'Pismam û dotmam',
    'pismam.body':
      '[pismam] lajê apî yo, [dotmam] kêna apî ya.\nQey domanê merdimanê bînan “kurê” (lajê) yan “keça” (kêna) vace: [kurê xalê min], [keça meta min], [kurê xaltîya min].',
    'danasin.title': 'Porê wê reş e: “porrê aye sîya yo”',
    'danasin.body':
      'Qey cinî [wê], qey camêrdî [wî]: [porê wê], [porê wî].\n[çav] zafhûmar o: [Çavên wê şîn in] (çimê aye kewe yê). Yew çî: [Porê wê reş e].\nPersayîş: [Ew keseke çawa ye?] Qey camêrdî [kesekî], qey cinî [keseke].'
  },
  CKB: {
    'izafe.title': 'Bavê min، diya min: «باوکم، دایکم»',
    'izafe.body':
      'ناو بە «-ê» یان «-a» بە «min» (من) دەبەسترێتەوە. نێر: [bavê min] (باوکم)، [birayê min]، [apê min]. مێ: [xwişka min] (خوشکم)، [meta min]، [malbata min].\nدوای بزوێن «y» دێت: [bira] ← [birayê min]، [xaltî] ← [xaltîya min]. [dayik] ← [diya min] (دایکم).',
    'xizm.title': 'Ap، met، xal، xaltî',
    'xizm.body':
      'لای باوک: [ap] (مام) برای باوکە، [met] (پوور) خوشکی باوکە. لای دایک: [xal] (خاڵ) برای دایکە، [xaltî] (پوور) خوشکی دایکە.\n[dapîr] و [bapîr] بۆ هەردوو لا بەکاردێن: [Ew diya bavê min e] (ئەو دایکی باوکمە).',
    'pismam.title': 'Pismam و dotmam',
    'pismam.body':
      '[pismam] کوڕی مامە، [dotmam] کچی مامە.\nبۆ منداڵی خزمانی تر «kurê» (کوڕی) یان «keça» (کچی) بڵێ: [kurê xalê min] (کوڕی خاڵم)، [keça meta min]، [kurê xaltîya min].',
    'danasin.title': 'Porê wê reş e: «قژی ڕەشە»',
    'danasin.body':
      'بۆ ژن [wê]، بۆ پیاو [wî]: [porê wê]، [porê wî].\n[çav] کۆیە: [Çavên wê şîn in] (چاوەکانی شینن). یەک شت: [Porê wê reş e].\nپرسیار: [Ew keseke çawa ye?] (چۆن کەسێکە؟) بۆ پیاو [kesekî]، بۆ ژن [keseke].'
  },
  TR: {
    'izafe.title': 'Bavê min, diya min: “babam, annem”',
    'izafe.body':
      'İsim “min”e (benim) “-ê” ya da “-a” ile bağlanır. Eril: [bavê min] (babam), [birayê min] (erkek kardeşim), [apê min] (amcam). Dişil: [xwişka min] (kız kardeşim), [meta min] (halam), [malbata min] (ailem).\nÜnlüden sonra “y” gelir: [bira] → [birayê min], [xaltî] → [xaltîya min]. [dayik] → [diya min] (annem).',
    'xizm.title': 'Ap, met, xal, xaltî: amca, hala, dayı, teyze',
    'xizm.body':
      'Baba tarafı: [ap] (amca) babanın erkek kardeşi, [met] (hala) babanın kız kardeşi. Anne tarafı: [xal] (dayı) annenin erkek kardeşi, [xaltî] (teyze) annenin kız kardeşi.\n[dapîr] ve [bapîr] iki taraf için de kullanılır: [Ew diya bavê min e] (O babamın annesi).',
    'pismam.title': 'Pismam ve dotmam: amca oğlu, amca kızı',
    'pismam.body':
      '[pismam] amcanın oğlu, [dotmam] amcanın kızıdır.\nÖteki kuzenler için “kurê” (oğlu) ya da “keça” (kızı) de: [kurê xalê min] (dayımın oğlu), [keça meta min] (halamın kızı), [kurê xaltîya min] (teyzemin oğlu).',
    'danasin.title': 'Porê wê reş e: “Saçı siyah”',
    'danasin.body':
      'Kadın için [wê], erkek için [wî]: [porê wê] (onun saçı, kadın), [porê wî] (onun saçı, erkek).\n[çav] çoğuldur: [Çavên wê şîn in] (Gözleri mavi). Tek şey: [Porê wê reş e].\nSoru: [Ew keseke çawa ye?] (O nasıl biri?) Erkek için [kesekî], kadın için [keseke].'
  },
  EN: {
    'izafe.title': 'Bavê min, diya min: “my father, my mother”',
    'izafe.body':
      'A noun is linked to “min” (my) with “-ê” or “-a”. Masculine: [bavê min] (my father), [birayê min] (my brother), [apê min]. Feminine: [xwişka min] (my sister), [meta min], [malbata min] (my family).\nAfter a vowel a “y” comes in: [bira] → [birayê min], [xaltî] → [xaltîya min]. [dayik] → [diya min] (my mother).',
    'xizm.title': 'Ap, met, xal, xaltî: four words for aunts and uncles',
    'xizm.body':
      'Father’s side: [ap] is your father’s brother, [met] your father’s sister. Mother’s side: [xal] is your mother’s brother, [xaltî] your mother’s sister.\n[dapîr] and [bapîr] are used for both sides: [Ew diya bavê min e] (She is my father’s mother).',
    'pismam.title': 'Pismam and dotmam: cousins',
    'pismam.body':
      '[pismam] is your paternal uncle’s son, [dotmam] his daughter.\nFor other cousins say “kurê” (son of) or “keça” (daughter of): [kurê xalê min] (my maternal uncle’s son), [keça meta min] (my paternal aunt’s daughter), [kurê xaltîya min].',
    'danasin.title': 'Porê wê reş e: “Her hair is black”',
    'danasin.body':
      'For a woman say [wê], for a man [wî]: [porê wê] (her hair), [porê wî] (his hair).\n[çav] is plural: [Çavên wê şîn in] (Her eyes are blue). One thing: [Porê wê reş e].\nQuestion: [Ew keseke çawa ye?] (What is she like?) For a man [kesekî], for a woman [keseke].'
  },
  DE: {
    'izafe.title': 'Bavê min, diya min: „mein Vater, meine Mutter“',
    'izafe.body':
      'Ein Nomen wird mit „-ê“ oder „-a“ an „min“ (mein) gebunden. Männlich: [bavê min] (mein Vater), [birayê min] (mein Bruder), [apê min]. Weiblich: [xwişka min] (meine Schwester), [meta min], [malbata min] (meine Familie).\nNach einem Vokal kommt ein „y“: [bira] → [birayê min], [xaltî] → [xaltîya min]. [dayik] → [diya min] (meine Mutter).',
    'xizm.title': 'Ap, met, xal, xaltî: vier Wörter für Onkel und Tante',
    'xizm.body':
      'Seite des Vaters: [ap] ist der Bruder des Vaters, [met] die Schwester des Vaters. Seite der Mutter: [xal] ist der Bruder der Mutter, [xaltî] die Schwester der Mutter.\n[dapîr] und [bapîr] gelten für beide Seiten: [Ew diya bavê min e] (Sie ist die Mutter meines Vaters).',
    'pismam.title': 'Pismam und dotmam: Cousin und Cousine',
    'pismam.body':
      '[pismam] ist der Sohn des Onkels väterlicherseits, [dotmam] seine Tochter.\nFür andere Cousins sag „kurê“ (Sohn von) oder „keça“ (Tochter von): [kurê xalê min] (Sohn meines Onkels mütterlicherseits), [keça meta min], [kurê xaltîya min].',
    'danasin.title': 'Porê wê reş e: „Ihr Haar ist schwarz“',
    'danasin.body':
      'Für eine Frau [wê], für einen Mann [wî]: [porê wê] (ihr Haar), [porê wî] (sein Haar).\n[çav] steht im Plural: [Çavên wê şîn in] (Ihre Augen sind blau). Eine Sache: [Porê wê reş e].\nFrage: [Ew keseke çawa ye?] (Wie ist sie so?) Für einen Mann [kesekî], für eine Frau [keseke].'
  },
  FR: {
    'izafe.title': 'Bavê min, diya min : « mon père, ma mère »',
    'izafe.body':
      'Un nom se lie à « min » (mon, ma) par « -ê » ou « -a ». Masculin : [bavê min] (mon père), [birayê min] (mon frère), [apê min]. Féminin : [xwişka min] (ma sœur), [meta min], [malbata min] (ma famille).\nAprès une voyelle, on ajoute « y » : [bira] → [birayê min], [xaltî] → [xaltîya min]. [dayik] → [diya min] (ma mère).',
    'xizm.title': 'Ap, met, xal, xaltî : quatre mots pour oncles et tantes',
    'xizm.body':
      'Côté du père : [ap] est le frère du père, [met] la sœur du père. Côté de la mère : [xal] est le frère de la mère, [xaltî] la sœur de la mère.\n[dapîr] et [bapîr] servent pour les deux côtés : [Ew diya bavê min e] (C’est la mère de mon père).',
    'pismam.title': 'Pismam et dotmam : cousin et cousine',
    'pismam.body':
      '[pismam] est le fils de l’oncle paternel, [dotmam] sa fille.\nPour les autres cousins, dis « kurê » (fils de) ou « keça » (fille de) : [kurê xalê min] (fils de mon oncle maternel), [keça meta min], [kurê xaltîya min].',
    'danasin.title': 'Porê wê reş e : « Elle a les cheveux noirs »',
    'danasin.body':
      'Pour une femme [wê], pour un homme [wî] : [porê wê] (ses cheveux, à elle), [porê wî] (ses cheveux, à lui).\n[çav] est au pluriel : [Çavên wê şîn in] (Ses yeux sont bleus). Une seule chose : [Porê wê reş e].\nQuestion : [Ew keseke çawa ye?] (Elle est comment ?) Pour un homme [kesekî], pour une femme [keseke].'
  },
  IT: {
    'izafe.title': 'Bavê min, diya min: “mio padre, mia madre”',
    'izafe.body':
      'Un nome si lega a “min” (mio, mia) con “-ê” o “-a”. Maschile: [bavê min] (mio padre), [birayê min] (mio fratello), [apê min]. Femminile: [xwişka min] (mia sorella), [meta min], [malbata min] (la mia famiglia).\nDopo una vocale si aggiunge “y”: [bira] → [birayê min], [xaltî] → [xaltîya min]. [dayik] → [diya min] (mia madre).',
    'xizm.title': 'Ap, met, xal, xaltî: quattro parole per zii e zie',
    'xizm.body':
      'Lato del padre: [ap] è il fratello del padre, [met] la sorella del padre. Lato della madre: [xal] è il fratello della madre, [xaltî] la sorella della madre.\n[dapîr] e [bapîr] valgono per entrambi i lati: [Ew diya bavê min e] (È la madre di mio padre).',
    'pismam.title': 'Pismam e dotmam: cugino e cugina',
    'pismam.body':
      '[pismam] è il figlio dello zio paterno, [dotmam] sua figlia.\nPer gli altri cugini di’ “kurê” (figlio di) o “keça” (figlia di): [kurê xalê min] (figlio di mio zio materno), [keça meta min], [kurê xaltîya min].',
    'danasin.title': 'Porê wê reş e: “Ha i capelli neri”',
    'danasin.body':
      'Per una donna [wê], per un uomo [wî]: [porê wê] (i capelli di lei), [porê wî] (i capelli di lui).\n[çav] è plurale: [Çavên wê şîn in] (I suoi occhi sono azzurri). Una cosa sola: [Porê wê reş e].\nDomanda: [Ew keseke çawa ye?] (Com’è?) Per un uomo [kesekî], per una donna [keseke].'
  },
  AR: {
    'izafe.title': 'Bavê min، diya min: «أبي، أمي»',
    'izafe.body':
      'يرتبط الاسم بـ «min» (ـي) بواسطة «-ê» أو «-a». المذكر: [bavê min] (أبي)، [birayê min] (أخي)، [apê min] (عمي). المؤنث: [xwişka min] (أختي)، [meta min] (عمتي)، [malbata min] (عائلتي).\nبعد حرف العلة يأتي «y»: [bira] ← [birayê min]، [xaltî] ← [xaltîya min]. [dayik] ← [diya min] (أمي).',
    'xizm.title': 'Ap، met، xal، xaltî: عم، عمة، خال، خالة',
    'xizm.body':
      'من جهة الأب: [ap] (عم) أخو الأب، [met] (عمة) أخت الأب. من جهة الأم: [xal] (خال) أخو الأم، [xaltî] (خالة) أخت الأم.\n[dapîr] و[bapîr] للجهتين: [Ew diya bavê min e] (هي أم أبي).',
    'pismam.title': 'Pismam وdotmam: ابن العم وابنة العم',
    'pismam.body':
      '[pismam] ابن العم، [dotmam] ابنة العم.\nلأبناء الأقارب الآخرين قل «kurê» (ابن) أو «keça» (ابنة): [kurê xalê min] (ابن خالي)، [keça meta min] (ابنة عمتي)، [kurê xaltîya min] (ابن خالتي).',
    'danasin.title': 'Porê wê reş e: «شعرها أسود»',
    'danasin.body':
      'للمرأة [wê]، وللرجل [wî]: [porê wê] (شعرها)، [porê wî] (شعره).\n[çav] بصيغة الجمع: [Çavên wê şîn in] (عيناها زرقاوان). لشيء واحد: [Porê wê reş e].\nسؤال: [Ew keseke çawa ye?] (كيف هي؟) للرجل [kesekî]، وللمرأة [keseke].'
  },
  FA: {
    'izafe.title': 'Bavê min، diya min: «پدرم، مادرم»',
    'izafe.body':
      'اسم با «-ê» یا «-a» به «min» (ـم) وصل می‌شود. مذکر: [bavê min] (پدرم)، [birayê min] (برادرم)، [apê min] (عمویم). مؤنث: [xwişka min] (خواهرم)، [meta min] (عمه‌ام)، [malbata min] (خانواده‌ام).\nبعد از مصوت «y» می‌آید: [bira] ← [birayê min]، [xaltî] ← [xaltîya min]. [dayik] ← [diya min] (مادرم).',
    'xizm.title': 'Ap، met، xal، xaltî: عمو، عمه، دایی، خاله',
    'xizm.body':
      'طرف پدر: [ap] (عمو) برادر پدر، [met] (عمه) خواهر پدر. طرف مادر: [xal] (دایی) برادر مادر، [xaltî] (خاله) خواهر مادر.\n[dapîr] و [bapîr] برای هر دو طرف است: [Ew diya bavê min e] (او مادرِ پدرم است).',
    'pismam.title': 'Pismam و dotmam: پسرعمو و دخترعمو',
    'pismam.body':
      '[pismam] پسرِ عمو، [dotmam] دخترِ عمو است.\nبرای فرزندان خویشاوندان دیگر «kurê» (پسرِ) یا «keça» (دخترِ) بگو: [kurê xalê min] (پسردایی‌ام)، [keça meta min] (دخترعمه‌ام)، [kurê xaltîya min] (پسرخاله‌ام).',
    'danasin.title': 'Porê wê reş e: «مویش سیاه است»',
    'danasin.body':
      'برای زن [wê]، برای مرد [wî]: [porê wê] (موی او، زن)، [porê wî] (موی او، مرد).\n[çav] جمع است: [Çavên wê şîn in] (چشم‌هایش آبی است). یک چیز: [Porê wê reş e].\nپرسش: [Ew keseke çawa ye?] (او چطور آدمی است؟) برای مرد [kesekî]، برای زن [keseke].'
  }
};

export default { tips, text };
