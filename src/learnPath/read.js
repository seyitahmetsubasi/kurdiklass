// Xwendin (Qad): nivîsa dawiya unîteyê, li ser her peyvê wate, paşê pirs bi ravekirinê.
// Şêwe li gorî rûpela "xwendin û fêmkirin" a ku Seyit Ahmet şand (2026-12-26):
// "bu tarz yazılar her ünite için hazırlasak daha iyi olur, metin ve akabinde onunla ilgili sorular"
// Naverok: ./read.data.js (ji belgeya kontrolkirî), werger: ./read.i18n.js
// (tenê dema Xwendin vedibe tê barkirin, da ku beşa Hînbûnê giran nebe).
import READ_STORIES from './read.data.js';

// Nivîsên navrûyê. AR, FA, CKB, ZZA bi makîneyê hatine nivîsîn.
const READ_TEXT = {
  KU: {
    read_first: 'Pêşî bixwîne',
    tap_hint: 'Ji bo wateyê li ser peyvekê bitikîne.',
    show_tr: 'Wergerê nîşan bide',
    hide_tr: 'Wergerê veşêre',
    words: 'Alîkariya peyvan',
    guide: 'Notên rêzimanê yên unîteyê',
    questions: 'Pirs',
    q_of: 'Pirs {i} / {n}',
    check: 'Kontrol bike',
    next: 'Pirsa din',
    see_result: 'Encamê bibîne',
    right: 'Rast e!',
    wrong: 'Ne rast e.',
    answer_is: 'Bersiva rast: {a}',
    result: '{r} / {n} rast',
    again: 'Dîsa bixwîne',
    back: 'Vegere Qadê',
    count: '{n} pirs',
    best: 'Ya herî baş: {r}/{n}'
  },
  TR: {
    read_first: 'Önce oku',
    tap_hint: 'Anlamını görmek için bir kelimeye dokun.',
    show_tr: 'Türkçesini göster',
    hide_tr: 'Türkçesini gizle',
    words: 'Kelime yardımı',
    guide: 'Ünitenin dil bilgisi notları',
    questions: 'Sorular',
    q_of: 'Soru {i} / {n}',
    check: 'Kontrol et',
    next: 'Sonraki soru',
    see_result: 'Sonucu gör',
    right: 'Doğru!',
    wrong: 'Yanlış.',
    answer_is: 'Doğru cevap: {a}',
    result: '{r} / {n} doğru',
    again: 'Yeniden oku',
    back: 'Qad’a dön',
    count: '{n} soru',
    best: 'En iyi: {r}/{n}'
  },
  EN: {
    read_first: 'Read first',
    tap_hint: 'Tap a word to see its meaning.',
    show_tr: 'Show translation',
    hide_tr: 'Hide translation',
    words: 'Vocabulary help',
    guide: 'Grammar notes for this unit',
    questions: 'Questions',
    q_of: 'Question {i} / {n}',
    check: 'Check answer',
    next: 'Next question',
    see_result: 'See result',
    right: 'Correct!',
    wrong: 'Not quite.',
    answer_is: 'Correct answer: {a}',
    result: '{r} / {n} correct',
    again: 'Read again',
    back: 'Back to Qad',
    count: '{n} questions',
    best: 'Best: {r}/{n}'
  },
  DE: {
    read_first: 'Zuerst lesen',
    tap_hint: 'Tippe auf ein Wort, um seine Bedeutung zu sehen.',
    show_tr: 'Übersetzung zeigen',
    hide_tr: 'Übersetzung ausblenden',
    words: 'Worthilfe',
    guide: 'Grammatiknotizen der Einheit',
    questions: 'Fragen',
    q_of: 'Frage {i} / {n}',
    check: 'Antwort prüfen',
    next: 'Nächste Frage',
    see_result: 'Ergebnis ansehen',
    right: 'Richtig!',
    wrong: 'Nicht ganz.',
    answer_is: 'Richtige Antwort: {a}',
    result: '{r} / {n} richtig',
    again: 'Noch einmal lesen',
    back: 'Zurück zu Qad',
    count: '{n} Fragen',
    best: 'Bestes: {r}/{n}'
  },
  FR: {
    read_first: 'Lis d’abord',
    tap_hint: 'Touche un mot pour voir son sens.',
    show_tr: 'Afficher la traduction',
    hide_tr: 'Masquer la traduction',
    words: 'Aide au vocabulaire',
    guide: 'Notes de grammaire de l’unité',
    questions: 'Questions',
    q_of: 'Question {i} / {n}',
    check: 'Vérifier',
    next: 'Question suivante',
    see_result: 'Voir le résultat',
    right: 'Correct !',
    wrong: 'Pas tout à fait.',
    answer_is: 'Bonne réponse : {a}',
    result: '{r} / {n} correctes',
    again: 'Relire',
    back: 'Retour à Qad',
    count: '{n} questions',
    best: 'Meilleur : {r}/{n}'
  },
  IT: {
    read_first: 'Prima leggi',
    tap_hint: 'Tocca una parola per vederne il significato.',
    show_tr: 'Mostra la traduzione',
    hide_tr: 'Nascondi la traduzione',
    words: 'Aiuto lessicale',
    guide: 'Note di grammatica dell’unità',
    questions: 'Domande',
    q_of: 'Domanda {i} / {n}',
    check: 'Controlla',
    next: 'Domanda successiva',
    see_result: 'Vedi il risultato',
    right: 'Giusto!',
    wrong: 'Non proprio.',
    answer_is: 'Risposta giusta: {a}',
    result: '{r} / {n} giuste',
    again: 'Rileggi',
    back: 'Torna a Qad',
    count: '{n} domande',
    best: 'Migliore: {r}/{n}'
  },
  AR: {
    read_first: 'اقرأ أولًا',
    tap_hint: 'المس كلمة لترى معناها.',
    show_tr: 'أظهر الترجمة',
    hide_tr: 'أخفِ الترجمة',
    words: 'مساعدة في الكلمات',
    guide: 'ملاحظات القواعد للوحدة',
    questions: 'الأسئلة',
    q_of: 'السؤال {i} / {n}',
    check: 'تحقّق',
    next: 'السؤال التالي',
    see_result: 'اعرض النتيجة',
    right: 'صحيح!',
    wrong: 'ليس صحيحًا.',
    answer_is: 'الإجابة الصحيحة: {a}',
    result: '{r} / {n} صحيحة',
    again: 'اقرأ مرة أخرى',
    back: 'العودة إلى Qad',
    count: '{n} أسئلة',
    best: 'الأفضل: {r}/{n}'
  },
  FA: {
    read_first: 'اول بخوان',
    tap_hint: 'برای دیدن معنی، روی یک واژه بزن.',
    show_tr: 'نمایش ترجمه',
    hide_tr: 'پنهان کردن ترجمه',
    words: 'کمک واژگان',
    guide: 'یادداشت‌های دستوری واحد',
    questions: 'پرسش‌ها',
    q_of: 'پرسش {i} / {n}',
    check: 'بررسی',
    next: 'پرسش بعدی',
    see_result: 'دیدن نتیجه',
    right: 'درست است!',
    wrong: 'درست نیست.',
    answer_is: 'پاسخ درست: {a}',
    result: '{r} / {n} درست',
    again: 'دوباره بخوان',
    back: 'بازگشت به Qad',
    count: '{n} پرسش',
    best: 'بهترین: {r}/{n}'
  },
  CKB: {
    read_first: 'سەرەتا بیخوێنەوە',
    tap_hint: 'بۆ بینینی واتا، دەست لە وشەیەک بدە.',
    show_tr: 'وەرگێڕان پیشان بدە',
    hide_tr: 'وەرگێڕان بشارەوە',
    words: 'یارمەتیی وشە',
    guide: 'تێبینییەکانی ڕێزمانی یەکە',
    questions: 'پرسیارەکان',
    q_of: 'پرسیار {i} / {n}',
    check: 'پشکنین',
    next: 'پرسیاری دواتر',
    see_result: 'ئەنجام ببینە',
    right: 'ڕاستە!',
    wrong: 'ڕاست نییە.',
    answer_is: 'وەڵامی ڕاست: {a}',
    result: '{r} / {n} ڕاست',
    again: 'دیسان بیخوێنەوە',
    back: 'گەڕانەوە بۆ Qad',
    count: '{n} پرسیار',
    best: 'باشترین: {r}/{n}'
  },
  ZZA: {
    read_first: 'Verê cû biwane',
    tap_hint: 'Seba manaya, çekuyêk ser o bitikne.',
    show_tr: 'Tercume bimojne',
    hide_tr: 'Tercume bînimne',
    words: 'Ardimê çekuyan',
    guide: 'Notê gramerî yê unîte',
    questions: 'Persî',
    q_of: 'Pers {i} / {n}',
    check: 'Kontrol bike',
    next: 'Persa bîne',
    see_result: 'Netîce bivîne',
    right: 'Raşt o!',
    wrong: 'Raşt nîyo.',
    answer_is: 'Cewabo raşt: {a}',
    result: '{r} / {n} raşt',
    again: 'Reyna biwane',
    back: 'Agêre Qad',
    count: '{n} persî',
    best: 'Tewr rind: {r}/{n}'
  }
};

export function readText(lang) {
  return { ...READ_TEXT.EN, ...(READ_TEXT[lang] || {}) };
}

const WORD = /[A-Za-zÇçÊêÎîŞşÛûÀ-ÿ’'-]+/g;
export function normWord(w) {
  return String(w || '').toLowerCase().replace(/'/g, '’');
}

// Nivîs → beş: { w: peyv } an { s: nîşanên din/valahî }.
export function tokenize(text) {
  const out = [];
  let last = 0;
  String(text || '').replace(WORD, (m, idx) => {
    if (idx > last) out.push({ s: text.slice(last, idx) });
    out.push({ w: m });
    last = idx + m.length;
    return m;
  });
  if (last < String(text || '').length) out.push({ s: text.slice(last) });
  return out;
}

export function readStory(unitId) {
  return READ_STORIES.find((s) => s.unit === unitId) || null;
}

export function readCount(unitId) {
  const s = readStory(unitId);
  return s ? s.questions.length : 0;
}

export function loadReadI18n() {
  return import('./read.i18n.js').then((m) => m.default);
}

// Çîroka amade ji bo zimanê niha (I18N: naveroka ./read.i18n.js).
// Ji bo KU: werger û wateya peyvan bi tirkî (wek Qad), pirs bi kurmancî.
export function localizeStory(unitId, lang, I18N) {
  const s = readStory(unitId);
  if (!s || !I18N) return null;
  const pick = (part, key) => {
    const own = I18N[lang] && I18N[lang][part];
    if (own && own[key] != null) return own[key];
    const fb = lang === 'KU' ? I18N.TR[part] : I18N.EN[part];
    return fb ? fb[key] : undefined;
  };
  const gl = (I18N[lang] && I18N[lang].g) || (lang === 'KU' ? I18N.TR.g : I18N.EN.g);
  const meaning = (w) => {
    const id = s.gloss[normWord(w)];
    return id == null ? null : gl[id] || I18N.TR.g[id] || null;
  };
  const words = [];
  const seen = new Set();
  tokenize(s.ku).forEach((p) => {
    if (!p.w) return;
    const k = normWord(p.w);
    if (seen.has(k) || s.gloss[k] == null) return;
    seen.add(k);
    words.push({ ku: p.w, meaning: meaning(p.w) });
  });
  return {
    unit: s.unit,
    title: s.title,
    subtitle: pick('t', s.unit) || '',
    ku: s.ku,
    parts: tokenize(s.ku),
    translation: pick('p', s.unit) || '',
    meaning,
    words,
    questions: s.questions.map((q, i) => ({
      prompt: pick('q', `${s.unit}.${i}`) || '',
      explain: pick('e', `${s.unit}.${i}`) || '',
      options: q.loc ? q.opts.map((o, j) => pick('o', `${s.unit}.${i}.${j}`) || o) : q.opts,
      kuOptions: !q.loc,
      answer: q.answer
    }))
  };
}

// XP: her bersiva rast 2, herî zêde 10.
export function readXp(right) {
  const n = Number(right) || 0;
  return Math.max(0, Math.min(10, n * 2));
}

// Ya herî baş (progress.read: { unitId: hejmara rast a herî zêde }).
export function readBest(progress, unitId) {
  const v = progress && progress.read && progress.read[unitId];
  return Number(v) > 0 ? Number(v) : 0;
}
export function setReadBest(progress, unitId, right) {
  if (!(right > readBest(progress, unitId))) return progress;
  return { ...progress, read: { ...(progress.read || {}), [unitId]: right } };
}

export { READ_STORIES };
