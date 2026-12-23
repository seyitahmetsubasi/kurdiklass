// Rêbera unîteya "Jiyana rojane": notên kurt ên rêzimanê (wek "Guidebook").
// Avahî wek ./malbat.guide.js. Mînak tenê ji peyv, hevok û diyaloga unîteyê ne.
// AR, FA, CKB, ZZA bi makîneyê hatine nivîsîn; hêj nehatine kontrolkirin.

const tips = [
  {
    id: 'dema_niha',
    examples: [{ ku: 'Ez avê vedixwim.' }, { ku: 'Tu çi dikî?' }, { ku: 'Çiyager taştê dixwe.' }, { ku: 'Zarok li hewşê dilîzin.' }]
  },
  {
    id: 'neyini',
    examples: [{ ku: 'Ez îro naçim ser kar, ez nexweş im.' }, { ku: 'Dapîr qehweyê venaxwe, ew tenê çayê vedixwe.' }]
  },
  {
    id: 'tewang',
    examples: [{ ku: 'Ez Barînê dibînim.' }, { ku: 'Çiyager nanî dixwe.' }, { ku: 'Mamoste zarokan dibîne.' }]
  },
  {
    id: 'saet',
    examples: [{ ku: 'Saet du û nîv e.' }, { ku: 'Saet pênc kêm çaryek e.' }, { ku: 'Ez saet di heftan de radibim.' }]
  }
];

const text = {
  KU: {
    'dema_niha.title': 'Dema niha: di- + reh + paşgir',
    'dema_niha.body':
      'Lêker di dema niha de bi “di-” dest pê dike: [xwarin] → [dixwim], [çûn] → [diçim].\nPaşgir: ez -im, tu -î, ew -e, em/hûn/ew -in: [Ez dixwim], “Tu dixwî”, [Ew dixwe], [Em dixwin].\nHin lêker pêşgira xwe diparêzin: [vexwarin] → [vedixwim], rabûn → [radibim].',
    'neyini.title': 'Neyînî: “na-”',
    'neyini.body':
      'Di dema niha de “di-” dibe “na-”: [diçim] → [naçim], [dixwîne] → [naxwîne].\nLi pêşgirê: [vedixwe] → [venaxwe], [radibe] → [ranabe].\n[hatin]: [tê] → [nayê].',
    'tewang.title': 'Tewang: -ê, -î, -an',
    'tewang.body':
      'Di dema niha de bireser (ya ku tê dîtin an xwarin) ditewe.\nNavê mê -ê: [Barînê], [sêvê]. Navê nêr -î: [nanî], [goştî]. Pirjimar -an: [hevalan], [zarokan].\n[Ez Barînê dibînim.] [Çiyager nanî dixwe.]',
    'saet.title': 'Saet çend e?',
    'saet.body':
      'Pirs: [Saet çend e?]\nNîv û çaryek bi “û”: [Saet du û nîv e], [Saet çar û çaryek e]. Berî saetê bi “kêm”: [Saet pênc kêm çaryek e].\nDi saetekê de: “di …an de”: [saet di heftan de], [saet di dozdehan de].'
  },
  ZZA: {
    'dema_niha.title': 'Demo nikayên: di- + koke + pasbend',
    'dema_niha.body':
      'Kurmanckî de fîîl demo nikayên de bi “di-” dest pêkeno: [xwarin] → [dixwim] (wena), [çûn] → [diçim] (şina).\nPasbend: ez -im, tu -î, ew -e, em/hûn/ew -in: [Ez dixwim], “Tu dixwî”, [Ew dixwe], [Em dixwin].\nTayê fîîlî verbendê xo pawenê: [vexwarin] → [vedixwim], rabûn → [radibim].',
    'neyini.title': 'Negatîf: “na-”',
    'neyini.body':
      'Demo nikayên de “di-” beno “na-”: [diçim] → [naçim] (nêşina), [dixwîne] → [naxwîne].\nVerbend de: [vedixwe] → [venaxwe], [radibe] → [ranabe].\n[hatin]: [tê] → [nayê] (nêyeno).',
    'tewang.title': 'Tewang: -ê, -î, -an',
    'tewang.body':
      'Demo nikayên de obje (çîyo ke yeno dîyayîş yan werdiş) tewîyeno.\nNameyê makî -ê: [Barînê], [sêvê]. Nameyê nêrî -î: [nanî], [goştî]. Zafhûmar -an: [hevalan], [zarokan].\n[Ez Barînê dibînim.] (Ez Barîne vînena.) [Çiyager nanî dixwe.]',
    'saet.title': 'Saet çend e? (Saet çend a?)',
    'saet.body':
      'Persayîş: [Saet çend e?]\nNêm û çeyrek bi “û”: [Saet du û nîv e] (di û nêm), [Saet çar û çaryek e]. Verê saetî bi “kêm”: [Saet pênc kêm çaryek e].\nYew saet de: “di …an de”: [saet di heftan de], [saet di dozdehan de].'
  },
  CKB: {
    'dema_niha.title': 'کاتی ئێستا: di- + ڕەگ + پاشگر',
    'dema_niha.body':
      'لە کورمانجیدا کردار لە کاتی ئێستادا بە «di-» دەست پێدەکات (وەک «دە-»): [xwarin] ← [dixwim] (دەخۆم)، [çûn] ← [diçim] (دەچم).\nپاشگر: ez -im، tu -î، ew -e، em/hûn/ew -in: [Ez dixwim]، “Tu dixwî”، [Ew dixwe]، [Em dixwin].\nهەندێک کردار پێشگرەکەیان دەپارێزن: [vexwarin] ← [vedixwim]، rabûn ← [radibim].',
    'neyini.title': 'نەرێ: «na-»',
    'neyini.body':
      'لە کاتی ئێستادا «di-» دەبێتە «na-»: [diçim] ← [naçim] (ناچم)، [dixwîne] ← [naxwîne].\nلەگەڵ پێشگر: [vedixwe] ← [venaxwe]، [radibe] ← [ranabe].\n[hatin]: [tê] ← [nayê] (نایەت).',
    'tewang.title': 'چەماندن: -ê، -î، -an',
    'tewang.body':
      'لە کاتی ئێستادا بەرکار (ئەوەی دەبینرێت یان دەخورێت) دەچەمێتەوە.\nناوی مێ -ê: [Barînê]، [sêvê]. ناوی نێر -î: [nanî]، [goştî]. کۆ -an: [hevalan]، [zarokan].\n[Ez Barînê dibînim.] (بارین دەبینم.) [Çiyager nanî dixwe.]',
    'saet.title': 'Saet çend e? (کاتژمێر چەندە؟)',
    'saet.body':
      'پرسیار: [Saet çend e?]\nنیو و چارەک بە «û»: [Saet du û nîv e] (دوو و نیو)، [Saet çar û çaryek e]. پێش کاتژمێر بە «kêm»: [Saet pênc kêm çaryek e].\nلە کاتژمێرێکدا: «di …an de»: [saet di heftan de] (کاتژمێر حەوت)، [saet di dozdehan de].'
  },
  TR: {
    'dema_niha.title': 'Şimdiki zaman: di- + kök + ek',
    'dema_niha.body':
      'Fiil şimdiki zamanda “di-” ile başlar: [xwarin] (yemek) → [dixwim] (yiyorum), [çûn] (gitmek) → [diçim] (gidiyorum).\nŞahıs ekleri: ez -im, tu -î, ew -e, em/hûn/ew -in: [Ez dixwim], “Tu dixwî”, [Ew dixwe], [Em dixwin].\nBazı fiiller ön ekini korur: [vexwarin] → [vedixwim] (içiyorum), rabûn → [radibim] (kalkıyorum).',
    'neyini.title': 'Olumsuz: “na-”',
    'neyini.body':
      'Şimdiki zamanda “di-” yerine “na-” gelir: [diçim] → [naçim] (gitmiyorum), [dixwîne] → [naxwîne] (okumuyor).\nÖn ekli fiillerde: [vedixwe] → [venaxwe] (içmiyor), [radibe] → [ranabe] (kalkmıyor).\n[hatin] (gelmek): [tê] → [nayê] (gelmiyor).',
    'tewang.title': 'Tewang: -ê, -î, -an ekleri',
    'tewang.body':
      'Şimdiki zamanda nesne (görülen, yenen şey) çekimlenir.\nDişil isim -ê: [Barînê], [sêvê] (elmayı). Eril isim -î: [nanî] (ekmeği), [goştî] (eti). Çoğul -an: [hevalan] (arkadaşları), [zarokan] (çocukları).\n[Ez Barînê dibînim.] (Barîn’i görüyorum.) [Çiyager nanî dixwe.] (Çiyager ekmeği yiyor.)',
    'saet.title': 'Saet çend e? (Saat kaç?)',
    'saet.body':
      'Soru: [Saet çend e?]\nBuçuk ve çeyrek “û” ile: [Saet du û nîv e] (iki buçuk), [Saet çar û çaryek e] (dördü çeyrek geçiyor). Saatten önce “kêm”: [Saet pênc kêm çaryek e] (beşe çeyrek var).\n“Saat yedide”: “di …an de”: [saet di heftan de], [saet di dozdehan de] (saat on ikide).'
  },
  EN: {
    'dema_niha.title': 'Present tense: di- + stem + ending',
    'dema_niha.body':
      'In the present tense the verb starts with “di-”: [xwarin] (to eat) → [dixwim] (I eat), [çûn] (to go) → [diçim] (I go).\nEndings: ez -im, tu -î, ew -e, em/hûn/ew -in: [Ez dixwim], “Tu dixwî”, [Ew dixwe], [Em dixwin].\nSome verbs keep their prefix: [vexwarin] → [vedixwim] (I drink), rabûn → [radibim] (I get up).',
    'neyini.title': 'Negative: “na-”',
    'neyini.body':
      'In the present tense “di-” becomes “na-”: [diçim] → [naçim] (I don’t go), [dixwîne] → [naxwîne] (doesn’t read).\nWith a prefix: [vedixwe] → [venaxwe] (doesn’t drink), [radibe] → [ranabe] (doesn’t get up).\n[hatin] (to come): [tê] → [nayê] (doesn’t come).',
    'tewang.title': 'Object endings: -ê, -î, -an',
    'tewang.body':
      'In the present tense the object (what is seen or eaten) takes an ending.\nFeminine noun -ê: [Barînê], [sêvê] (the apple). Masculine noun -î: [nanî] (the bread), [goştî] (meat). Plural -an: [hevalan] (friends), [zarokan] (the children).\n[Ez Barînê dibînim.] (I see Barîn.) [Çiyager nanî dixwe.] (Çiyager eats the bread.)',
    'saet.title': 'Saet çend e? (What time is it?)',
    'saet.body':
      'Question: [Saet çend e?]\nHalf and quarter past with “û”: [Saet du û nîv e] (half past two), [Saet çar û çaryek e] (a quarter past four). Before the hour with “kêm”: [Saet pênc kêm çaryek e] (a quarter to five).\n“At seven”: “di …an de”: [saet di heftan de], [saet di dozdehan de] (at twelve).'
  },
  DE: {
    'dema_niha.title': 'Gegenwart: di- + Stamm + Endung',
    'dema_niha.body':
      'In der Gegenwart beginnt das Verb mit „di-“: [xwarin] (essen) → [dixwim] (ich esse), [çûn] (gehen) → [diçim] (ich gehe).\nEndungen: ez -im, tu -î, ew -e, em/hûn/ew -in: [Ez dixwim], “Tu dixwî”, [Ew dixwe], [Em dixwin].\nManche Verben behalten ihre Vorsilbe: [vexwarin] → [vedixwim] (ich trinke), rabûn → [radibim] (ich stehe auf).',
    'neyini.title': 'Verneinung: „na-“',
    'neyini.body':
      'In der Gegenwart wird „di-“ zu „na-“: [diçim] → [naçim] (ich gehe nicht), [dixwîne] → [naxwîne] (liest nicht).\nMit Vorsilbe: [vedixwe] → [venaxwe] (trinkt nicht), [radibe] → [ranabe] (steht nicht auf).\n[hatin] (kommen): [tê] → [nayê] (kommt nicht).',
    'tewang.title': 'Objektendungen: -ê, -î, -an',
    'tewang.body':
      'In der Gegenwart bekommt das Objekt (was man sieht oder isst) eine Endung.\nWeiblich -ê: [Barînê], [sêvê] (den Apfel). Männlich -î: [nanî] (das Brot), [goştî] (Fleisch). Plural -an: [hevalan] (die Freunde), [zarokan] (die Kinder).\n[Ez Barînê dibînim.] (Ich sehe Barîn.) [Çiyager nanî dixwe.] (Çiyager isst das Brot.)',
    'saet.title': 'Saet çend e? (Wie spät ist es?)',
    'saet.body':
      'Frage: [Saet çend e?]\nHalb und Viertel nach mit „û“: [Saet du û nîv e] (halb drei), [Saet çar û çaryek e] (Viertel nach vier). Vor der vollen Stunde mit „kêm“: [Saet pênc kêm çaryek e] (Viertel vor fünf).\n„Um sieben“: „di …an de“: [saet di heftan de], [saet di dozdehan de] (um zwölf).'
  },
  FR: {
    'dema_niha.title': 'Présent : di- + radical + terminaison',
    'dema_niha.body':
      'Au présent, le verbe commence par « di- » : [xwarin] (manger) → [dixwim] (je mange), [çûn] (aller) → [diçim] (je vais).\nTerminaisons : ez -im, tu -î, ew -e, em/hûn/ew -in : [Ez dixwim], “Tu dixwî”, [Ew dixwe], [Em dixwin].\nCertains verbes gardent leur préfixe : [vexwarin] → [vedixwim] (je bois), rabûn → [radibim] (je me lève).',
    'neyini.title': 'Négation : « na- »',
    'neyini.body':
      'Au présent, « di- » devient « na- » : [diçim] → [naçim] (je ne vais pas), [dixwîne] → [naxwîne] (ne lit pas).\nAvec un préfixe : [vedixwe] → [venaxwe] (ne boit pas), [radibe] → [ranabe] (ne se lève pas).\n[hatin] (venir) : [tê] → [nayê] (ne vient pas).',
    'tewang.title': 'Terminaisons de l’objet : -ê, -î, -an',
    'tewang.body':
      'Au présent, l’objet (ce qu’on voit ou mange) prend une terminaison.\nNom féminin -ê : [Barînê], [sêvê] (la pomme). Nom masculin -î : [nanî] (le pain), [goştî] (la viande). Pluriel -an : [hevalan] (les amis), [zarokan] (les enfants).\n[Ez Barînê dibînim.] (Je vois Barîn.) [Çiyager nanî dixwe.] (Çiyager mange le pain.)',
    'saet.title': 'Saet çend e? (Quelle heure est-il ?)',
    'saet.body':
      'Question : [Saet çend e?]\nEt demie, et quart avec « û » : [Saet du û nîv e] (deux heures et demie), [Saet çar û çaryek e] (quatre heures et quart). Avant l’heure avec « kêm » : [Saet pênc kêm çaryek e] (cinq heures moins le quart).\n« À sept heures » : « di …an de » : [saet di heftan de], [saet di dozdehan de] (à midi).'
  },
  IT: {
    'dema_niha.title': 'Presente: di- + radice + desinenza',
    'dema_niha.body':
      'Al presente il verbo comincia con “di-”: [xwarin] (mangiare) → [dixwim] (mangio), [çûn] (andare) → [diçim] (vado).\nDesinenze: ez -im, tu -î, ew -e, em/hûn/ew -in: [Ez dixwim], “Tu dixwî”, [Ew dixwe], [Em dixwin].\nAlcuni verbi mantengono il prefisso: [vexwarin] → [vedixwim] (bevo), rabûn → [radibim] (mi alzo).',
    'neyini.title': 'Negazione: “na-”',
    'neyini.body':
      'Al presente “di-” diventa “na-”: [diçim] → [naçim] (non vado), [dixwîne] → [naxwîne] (non legge).\nCon il prefisso: [vedixwe] → [venaxwe] (non beve), [radibe] → [ranabe] (non si alza).\n[hatin] (venire): [tê] → [nayê] (non viene).',
    'tewang.title': 'Desinenze dell’oggetto: -ê, -î, -an',
    'tewang.body':
      'Al presente l’oggetto (ciò che si vede o si mangia) prende una desinenza.\nNome femminile -ê: [Barînê], [sêvê] (la mela). Nome maschile -î: [nanî] (il pane), [goştî] (la carne). Plurale -an: [hevalan] (gli amici), [zarokan] (i bambini).\n[Ez Barînê dibînim.] (Vedo Barîn.) [Çiyager nanî dixwe.] (Çiyager mangia il pane.)',
    'saet.title': 'Saet çend e? (Che ore sono?)',
    'saet.body':
      'Domanda: [Saet çend e?]\nE mezza, e un quarto con “û”: [Saet du û nîv e] (le due e mezza), [Saet çar û çaryek e] (le quattro e un quarto). Prima dell’ora con “kêm”: [Saet pênc kêm çaryek e] (le cinque meno un quarto).\n“Alle sette”: “di …an de”: [saet di heftan de], [saet di dozdehan de] (alle dodici).'
  },
  AR: {
    'dema_niha.title': 'المضارع: di- + الجذر + اللاحقة',
    'dema_niha.body':
      'في المضارع يبدأ الفعل بـ«di-»: [xwarin] (أكل) ← [dixwim] (آكل)، [çûn] (ذهب) ← [diçim] (أذهب).\nاللواحق: ez -im، tu -î، ew -e، em/hûn/ew -in: [Ez dixwim]، “Tu dixwî”، [Ew dixwe]، [Em dixwin].\nبعض الأفعال تحتفظ بسابقتها: [vexwarin] ← [vedixwim] (أشرب)، rabûn ← [radibim] (أستيقظ).',
    'neyini.title': 'النفي: «na-»',
    'neyini.body':
      'في المضارع تصبح «di-» «na-»: [diçim] ← [naçim] (لا أذهب)، [dixwîne] ← [naxwîne] (لا يقرأ).\nمع السابقة: [vedixwe] ← [venaxwe] (لا يشرب)، [radibe] ← [ranabe] (لا يستيقظ).\n[hatin] (جاء): [tê] ← [nayê] (لا يأتي).',
    'tewang.title': 'لواحق المفعول: -ê، -î، -an',
    'tewang.body':
      'في المضارع يأخذ المفعول (ما يُرى أو يُؤكل) لاحقة.\nالاسم المؤنث -ê: [Barînê]، [sêvê] (التفاحة). الاسم المذكر -î: [nanî] (الخبز)، [goştî] (اللحم). الجمع -an: [hevalan] (الأصدقاء)، [zarokan] (الأطفال).\n[Ez Barînê dibînim.] (أرى بارين.) [Çiyager nanî dixwe.] (تشياغر يأكل الخبز.)',
    'saet.title': 'Saet çend e? (كم الساعة؟)',
    'saet.body':
      'السؤال: [Saet çend e?]\nالنصف والربع مع «û»: [Saet du û nîv e] (الثانية والنصف)، [Saet çar û çaryek e] (الرابعة والربع). قبل الساعة مع «kêm»: [Saet pênc kêm çaryek e] (الخامسة إلا ربعًا).\n«في السابعة»: «di …an de»: [saet di heftan de]، [saet di dozdehan de] (في الثانية عشرة).'
  },
  FA: {
    'dema_niha.title': 'زمان حال: di- + بن + شناسه',
    'dema_niha.body':
      'در زمان حال فعل با «di-» شروع می‌شود (مثل «می-»): [xwarin] (خوردن) ← [dixwim] (می‌خورم)، [çûn] (رفتن) ← [diçim] (می‌روم).\nشناسه‌ها: ez -im، tu -î، ew -e، em/hûn/ew -in: [Ez dixwim]، “Tu dixwî”، [Ew dixwe]، [Em dixwin].\nبعضی فعل‌ها پیشوندشان را نگه می‌دارند: [vexwarin] ← [vedixwim] (می‌نوشم)، rabûn ← [radibim] (بیدار می‌شوم).',
    'neyini.title': 'منفی: «na-»',
    'neyini.body':
      'در زمان حال «di-» به «na-» تبدیل می‌شود: [diçim] ← [naçim] (نمی‌روم)، [dixwîne] ← [naxwîne] (نمی‌خواند).\nبا پیشوند: [vedixwe] ← [venaxwe] (نمی‌نوشد)، [radibe] ← [ranabe] (بیدار نمی‌شود).\n[hatin] (آمدن): [tê] ← [nayê] (نمی‌آید).',
    'tewang.title': 'پسوندهای مفعول: -ê، -î، -an',
    'tewang.body':
      'در زمان حال مفعول (چیزی که دیده یا خورده می‌شود) پسوند می‌گیرد.\nاسم مؤنث -ê: [Barînê]، [sêvê] (سیب را). اسم مذکر -î: [nanî] (نان را)، [goştî] (گوشت). جمع -an: [hevalan] (دوستان را)، [zarokan] (بچه‌ها را).\n[Ez Barînê dibînim.] (بارین را می‌بینم.) [Çiyager nanî dixwe.] (چیاگر نان را می‌خورد.)',
    'saet.title': 'Saet çend e? (ساعت چند است؟)',
    'saet.body':
      'پرسش: [Saet çend e?]\nنیم و ربع با «û»: [Saet du û nîv e] (دو و نیم)، [Saet çar û çaryek e] (چهار و ربع). پیش از ساعت با «kêm»: [Saet pênc kêm çaryek e] (یک ربع به پنج).\n«ساعت هفت»: «di …an de»: [saet di heftan de]، [saet di dozdehan de] (ساعت دوازده).'
  }
};

export default { tips, text };
