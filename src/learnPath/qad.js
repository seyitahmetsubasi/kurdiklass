// Qad ("meydan"): beşa Lîstikê ji bo rahênanên Kurdizanê.
// Navê beşê û sernivîsên wê ji Seyit Ahmet in (2026-12-26):
// "ismi kurdizan olmasın, Qad olsun ... Hevokê ava bike. Hevokê veguherîne. Pêşbirk. Xwendin. Peyvên Sereke"
// Naverok: ./qad.data.js (ji belgeya kontrolkirî). Her unîte piştî ku hemû dersên wê
// qediyan vedibe (rêveber hemûyan dibîne).
import QAD_ITEMS from './qad.data.js';
import QAD_I18N from './qad.i18n.js';
import { orderWords } from './i18n';

export const QAD_HEADINGS = [
  { id: 'build', ku: 'Hevokê ava bike', ready: true },
  { id: 'transform', ku: 'Hevokê veguherîne', ready: true },
  { id: 'race', ku: 'Pêşbirk', ready: true },
  { id: 'read', ku: 'Xwendin', ready: true },
  { id: 'words', ku: 'Peyvên Sereke', ready: true }
];

// Nivîsên navrûyê. AR, FA, CKB, ZZA bi makîneyê hatine nivîsîn.
const QAD_TEXT = {
  KU: {
    words_sub: 'Peyvên rojane li gor kategoriyan. Kategoriyekê hilbijêre, paşê setekê.',
    words_n: '{n} peyv',
    sets_n: '{n} set',
    set_label: 'Set {n}',
    words_tr_note: 'Wateyên peyvan niha bi tirkî ne.',
    sub: 'Meydana rahênanan: tiştên ku di dersan de hîn bûyî li vir biceribîne.',
    gloss: {},
    soon: 'Di demek nêzîk de',
    locked: 'Piştî ku unîteyê biqedînî vedibe.',
    count: '{n} rahênan',
    build_prompt: 'Hevokê ji peyvan rêz bike.',
    transform_hint: 'Hevoka nû binivîse.'
  },
  TR: {
    words_sub: 'Günlük kelimeler kategorilere göre. Bir kategori, sonra bir set seç.',
    words_n: '{n} kelime',
    sets_n: '{n} set',
    set_label: 'Set {n}',
    words_tr_note: '',
    sub: 'Meydan: derslerde öğrendiklerini burada çalış.',
    gloss: { build: 'Cümle kur', transform: 'Cümleyi dönüştür', race: 'Yarışma', read: 'Okuma', words: 'Temel kelimeler' },
    soon: 'Yakında',
    locked: 'Üniteyi bitirince açılır.',
    count: '{n} alıştırma',
    build_prompt: 'Cümleyi Kurmancî olarak kelimelerden kur.',
    transform_hint: 'Yeni cümleyi yaz.'
  },
  EN: {
    words_sub: 'Everyday words by category. Pick a category, then a set.',
    words_n: '{n} words',
    sets_n: '{n} sets',
    set_label: 'Set {n}',
    words_tr_note: 'For now the meanings are in Turkish.',
    sub: 'The practice square: practise what you learned in the lessons.',
    gloss: { build: 'Build the sentence', transform: 'Change the sentence', race: 'Race', read: 'Reading', words: 'Key words' },
    soon: 'Coming soon',
    locked: 'Opens when you finish the unit.',
    count: '{n} exercises',
    build_prompt: 'Build the sentence in Kurmanji.',
    transform_hint: 'Write the new sentence.'
  },
  DE: {
    words_sub: 'Alltagswörter nach Kategorien. Wähle eine Kategorie, dann ein Set.',
    words_n: '{n} Wörter',
    sets_n: '{n} Sets',
    set_label: 'Set {n}',
    words_tr_note: 'Die Bedeutungen sind vorerst auf Türkisch.',
    sub: 'Der Übungsplatz: übe hier, was du in den Lektionen gelernt hast.',
    gloss: { build: 'Satz bilden', transform: 'Satz umformen', race: 'Wettlauf', read: 'Lesen', words: 'Grundwörter' },
    soon: 'Bald',
    locked: 'Wird freigeschaltet, wenn du die Einheit abschließt.',
    count: '{n} Übungen',
    build_prompt: 'Bilde den Satz auf Kurmandschi.',
    transform_hint: 'Schreibe den neuen Satz.'
  },
  FR: {
    words_sub: 'Mots du quotidien par catégorie. Choisis une catégorie, puis une série.',
    words_n: '{n} mots',
    sets_n: '{n} séries',
    set_label: 'Série {n}',
    words_tr_note: 'Pour l’instant, les sens sont en turc.',
    sub: 'La place d’entraînement : pratique ici ce que tu as appris dans les leçons.',
    gloss: { build: 'Former la phrase', transform: 'Transformer la phrase', race: 'Course', read: 'Lecture', words: 'Mots de base' },
    soon: 'Bientôt',
    locked: 'S’ouvre quand tu termines l’unité.',
    count: '{n} exercices',
    build_prompt: 'Forme la phrase en kurmandji.',
    transform_hint: 'Écris la nouvelle phrase.'
  },
  IT: {
    words_sub: 'Parole quotidiane per categoria. Scegli una categoria, poi un set.',
    words_n: '{n} parole',
    sets_n: '{n} set',
    set_label: 'Set {n}',
    words_tr_note: 'Per ora i significati sono in turco.',
    sub: 'La piazza degli esercizi: pratica qui quello che hai imparato nelle lezioni.',
    gloss: { build: 'Componi la frase', transform: 'Trasforma la frase', race: 'Gara', read: 'Lettura', words: 'Parole di base' },
    soon: 'Presto',
    locked: 'Si apre quando finisci l’unità.',
    count: '{n} esercizi',
    build_prompt: 'Componi la frase in curmangi.',
    transform_hint: 'Scrivi la nuova frase.'
  },
  AR: {
    words_sub: 'كلمات يومية حسب الفئات. اختر فئة ثم مجموعة.',
    words_n: '{n} كلمة',
    sets_n: '{n} مجموعات',
    set_label: 'المجموعة {n}',
    words_tr_note: 'المعاني باللغة التركية حاليًا.',
    sub: 'ساحة التمرين: تدرّب هنا على ما تعلّمته في الدروس.',
    gloss: { build: 'كوّن الجملة', transform: 'حوّل الجملة', race: 'سباق', read: 'قراءة', words: 'كلمات أساسية' },
    soon: 'قريبًا',
    locked: 'تُفتح عندما تُنهي الوحدة.',
    count: '{n} تمارين',
    build_prompt: 'كوّن الجملة بالكرمانجية.',
    transform_hint: 'اكتب الجملة الجديدة.'
  },
  FA: {
    words_sub: 'واژه\u200cهای روزمره بر اساس دسته. یک دسته و سپس یک مجموعه را انتخاب کن.',
    words_n: '{n} واژه',
    sets_n: '{n} مجموعه',
    set_label: 'مجموعهٔ {n}',
    words_tr_note: 'فعلاً معنی\u200cها به ترکی است.',
    sub: 'میدان تمرین: آنچه را در درس‌ها یاد گرفتی اینجا تمرین کن.',
    gloss: { build: 'جمله بساز', transform: 'جمله را تغییر بده', race: 'مسابقه', read: 'خواندن', words: 'واژه‌های پایه' },
    soon: 'به‌زودی',
    locked: 'وقتی واحد را تمام کنی باز می‌شود.',
    count: '{n} تمرین',
    build_prompt: 'جمله را به کرمانجی بساز.',
    transform_hint: 'جملهٔ تازه را بنویس.'
  },
  CKB: {
    words_sub: 'وشەی ڕۆژانە بەپێی پۆل. پۆلێک و پاشان کۆمەڵەیەک هەڵبژێرە.',
    words_n: '{n} وشە',
    sets_n: '{n} کۆمەڵە',
    set_label: 'کۆمەڵەی {n}',
    words_tr_note: 'بۆ ئێستا واتاکان بە تورکین.',
    sub: 'مەیدانی ڕاهێنان: ئەوەی لە وانەکاندا فێری بوویت لێرە ڕاهێنانی پێ بکە.',
    gloss: { build: 'ڕستە دروست بکە', transform: 'ڕستە بگۆڕە', race: 'پێشبڕکێ', read: 'خوێندنەوە', words: 'وشە سەرەکییەکان' },
    soon: 'بەم زووانە',
    locked: 'کاتێک یەکەکە تەواو دەکەیت دەکرێتەوە.',
    count: '{n} ڕاهێنان',
    build_prompt: 'ڕستەکە بە کوردیی کورمانجی لە وشەکان دروست بکە.',
    transform_hint: 'ڕستە نوێیەکە بنووسە.'
  },
  ZZA: {
    words_sub: 'Çekuyê rojane goreyê kategorîyan. Yew kategorî, dima yew set weçîne.',
    words_n: '{n} çekuyî',
    sets_n: '{n} setî',
    set_label: 'Set {n}',
    words_tr_note: 'Nika manayî bi tirkî yê.',
    sub: 'Meydanê hîrêdayîşî: çiyo ke dersan de musayo, tîya de bicerebne.',
    gloss: { build: 'Cumle virazî', transform: 'Cumle bivurne', race: 'Pêşbazî', read: 'Wendiş', words: 'Çekuyê bingeyî' },
    soon: 'Nêzde',
    locked: 'Ganî unîte qedîyo, dima abeno.',
    count: '{n} hîrêdayîşî',
    build_prompt: 'Cumle Kurmancî çekuyan ra virazî.',
    transform_hint: 'Cumleya newî binuse.'
  }
};

export function qadText(lang) {
  return { ...QAD_TEXT.EN, ...(QAD_TEXT[lang] || {}) };
}

// Erka veguherînê (wek di belgeyê de bi tirkî): KU / TR / EN; 7 zimanên din ji ./qad.i18n.js.
// Erkên tenê bi tîrê (wek "Ez → Barîn") di hemû zimanan de wek xwe dimînin.
const TASKS = {
  'Olumsuz yap': ['Bike neyînî', 'Olumsuz yap', 'Make it negative'],
  'Soru yap': ['Bike pirs', 'Soru yap', 'Make it a question'],
  'Soru yap (kaç?)': ['Bike pirs (çend?)', 'Soru yap (kaç?)', 'Make it a question (how many?)'],
  'Soru yap (ne kadar?)': ['Bike pirs (bi çiqasî?)', 'Soru yap (ne kadar?)', 'Make it a question (how much?)'],
  'Soru yap (nerede?)': ['Bike pirs (li ku?)', 'Soru yap (nerede?)', 'Make it a question (where?)'],
  'Çoğul yap': ['Bike pirhejmar', 'Çoğul yap', 'Make it plural'],
  'Çoğula söyle': ['Ji gelek kesan re bibêje', 'Çoğula söyle', 'Say it to several people'],
  'Akşam için söyle': ['Ji bo êvarê bibêje', 'Akşam için söyle', 'Say it for the evening'],
  'Gece için söyle': ['Ji bo şevê bibêje', 'Gece için söyle', 'Say it for the night'],
  '“Sibê” ile söyle': ['Bi “sibê” bibêje', '“Sibê” ile söyle', 'Say it with “sibê” (tomorrow)'],
  '“lê” ile birleştir': ['Bi “lê” bike yek', '“lê” ile birleştir', 'Join them with “lê” (but)'],
  '“ji ber ku” ile birleştir': ['Bi “ji ber ku” bike yek', '“ji ber ku” ile birleştir', 'Join them with “ji ber ku” (because)'],
  '“an” ile tek soru yap': ['Bi “an” bike yek pirs', '“an” ile tek soru yap', 'Make one question with “an” (or)'],
  '“herî” ile söyle': ['Bi “herî” bibêje', '“herî” ile söyle', 'Say it with “herî” (most)'],
  'Öneri yap (Em …?)': ['Pêşniyar bike (Em …?)', 'Öneri yap (Em …?)', 'Make a suggestion (Em …?)'],
  'Tersini söyle': ['Berevajî bibêje', 'Tersini söyle', 'Say the opposite'],
  'Tersini söyle (biha → erzan)': ['Berevajî bibêje (biha → erzan)', 'Tersini söyle (biha → erzan)', 'Say the opposite (biha → erzan)'],
  'Wan ile karşılaştır (-tir)': ['Bi Wanê re bide ber hev (-tir)', 'Wan ile karşılaştır (-tir)', 'Compare it with Wan (-tir)'],
  'Kırmızıyla karşılaştır (-tir)': ['Bi ya sor re bide ber hev (-tir)', 'Kırmızıyla karşılaştır (-tir)', 'Compare it with the red one (-tir)'],
  'Pêjgeh ile karşılaştır (-tir)': ['Bi pêjgehê re bide ber hev (-tir)', 'Pêjgeh ile karşılaştır (-tir)', 'Compare it with the kitchen (-tir)']
};
const ASK = { KU: 'bike pirs', TR: 'soru yap', EN: 'make it a question' };

export function qadTaskLabel(task, lang) {
  const col = lang === 'KU' ? 0 : lang === 'TR' ? 1 : 2;
  const tr = QAD_I18N[lang] && QAD_I18N[lang].t;
  if (TASKS[task]) return (tr && tr[task]) || TASKS[task][col];
  const m = /^(.*→.*), soru yap$/.exec(task);
  if (m) return `${m[1]}, ${ASK[lang] || (tr && tr.__ask_suffix) || ASK.EN}`;
  return task; // "Ez → Barîn", "Bira → xwişk"…
}

// Wergera hevokê: TR ji belgeyê, EN ji Claude; KU wergera tirkî nîşan dide
// (da ku xwendekar bizane kîjan hevok tê xwestin); 7 zimanên din ji ./qad.i18n.js.
function trans(item, lang, id) {
  if (lang === 'TR' || lang === 'KU') return item.tr;
  const L = QAD_I18N[lang];
  return (L && L.s[id]) || item.en;
}

export function qadCount(unitId, kind) {
  return (QAD_ITEMS[unitId] || []).filter((it) => it.k === kind).length;
}

// Rahênanên amade ji bo LessonPlayer (heman şêwe wek di i18n.localizeUnit de).
export function qadExercises(unitId, kind, lang) {
  const T = qadText(lang);
  return (QAD_ITEMS[unitId] || [])
    .map((it, i) => ({ it, id: `${unitId}.${i}` }))
    .filter(({ it }) => it.k === kind)
    .map(({ it, id }) => {
      if (it.k === 'build') {
        const answer = orderWords(it.ku);
        return {
          type: 'order',
          unitId,
          prompt: T.build_prompt,
          icon: '🧩',
          translation: trans(it, lang, id),
          full: it.ku,
          answer,
          tiles: [...answer, ...(it.extra || [])]
        };
      }
      return {
        type: 'type',
        mode: 'transform',
        unitId,
        prompt: qadTaskLabel(it.task, lang),
        hint: T.transform_hint,
        text: it.given,
        answer: it.ku,
        accept: it.accept || [],
        // Hevoka hatî dayîn wek xwe nayê qebûlkirin (ne jî wek şaşiya tîpekê).
        others: [it.given],
        translation: trans(it, lang, id)
      };
    });
}

export { QAD_ITEMS };
