// Pêşbirk: lîstika lezê ya Qadê (45 çirke).
// Tenê peyv, wate û wêneyên dersan (ku Seyit Ahmet kontrol kirine) bi kar tîne:
// naveroka nû nîne. Pirs: wateya peyvê, peyva wateyê, wêne (wek dersê) û tîpa kêm (Alfabe).
// Bersiva rast xal û çend çirke zêde dike, ya şaş çend çirke dibe.
import { learnPrompt } from './i18n';

export const RACE_START_MS = 45000;
export const RACE_BONUS_MS = 2000;
export const RACE_PENALTY_MS = 3000;
export const RACE_MAX_MS = 60000;
export const RACE_POINTS = 10;
export const RACE_STREAK_BONUS = 5;
export const RACE_STREAK_FROM = 3;

// Nivîsên navrûyê. AR, FA, CKB, ZZA bi makîneyê hatine nivîsîn.
const RACE_TEXT = {
  KU: {
    rules: '45 çirkeyên te hene. Bersiva rast +2 çirke, ya şaş −3 çirke.',
    start: 'Dest pê bike',
    ready: 'Amade be…',
    score: 'Xal',
    best: 'Rekor',
    no_best: 'Hîn rekor tune',
    time: 'Dema mayî',
    time_up: 'Dem qediya!',
    all_done: 'Hemû peyv qediyan!',
    game_over: 'Lîstik qediya!',
    new_best: 'Rekora nû!',
    again: 'Dîsa bilîze',
    back: 'Vegere Qadê',
    correct_n: '{n} rast',
    wrong_n: '{n} şaş',
    missed: 'Li van dîsa binêre',
    words_n: '{n} peyv',
    best_n: 'Rekor: {n}'
  },
  TR: {
    rules: '45 saniyen var. Doğru cevap +2 saniye, yanlış −3 saniye.',
    start: 'Başla',
    ready: 'Hazır ol…',
    score: 'Puan',
    best: 'En iyi puan',
    no_best: 'Henüz rekor yok',
    time: 'Kalan süre',
    time_up: 'Süre bitti!',
    all_done: 'Bütün kelimeler bitti!',
    game_over: 'Oyun bitti!',
    new_best: 'Yeni rekor!',
    again: 'Tekrar oyna',
    back: 'Qad’a dön',
    correct_n: '{n} doğru',
    wrong_n: '{n} yanlış',
    missed: 'Bunlara tekrar bak',
    words_n: '{n} kelime',
    best_n: 'Rekor: {n}'
  },
  EN: {
    rules: 'You have 45 seconds. A right answer adds 2 seconds, a wrong one takes 3.',
    start: 'Start',
    ready: 'Get ready…',
    score: 'Score',
    best: 'Best score',
    no_best: 'No record yet',
    time: 'Time left',
    time_up: 'Time’s up!',
    all_done: 'You’ve done all the words!',
    game_over: 'Game over!',
    new_best: 'New record!',
    again: 'Play again',
    back: 'Back to Qad',
    correct_n: '{n} right',
    wrong_n: '{n} wrong',
    missed: 'Look at these again',
    words_n: '{n} words',
    best_n: 'Best: {n}'
  },
  DE: {
    rules: 'Du hast 45 Sekunden. Eine richtige Antwort bringt 2 Sekunden, eine falsche kostet 3.',
    start: 'Los',
    ready: 'Mach dich bereit …',
    score: 'Punkte',
    best: 'Bestwert',
    no_best: 'Noch kein Rekord',
    time: 'Verbleibende Zeit',
    time_up: 'Die Zeit ist um!',
    all_done: 'Alle Wörter geschafft!',
    game_over: 'Spiel vorbei!',
    new_best: 'Neuer Rekord!',
    again: 'Nochmal spielen',
    back: 'Zurück zu Qad',
    correct_n: '{n} richtig',
    wrong_n: '{n} falsch',
    missed: 'Schau dir diese noch einmal an',
    words_n: '{n} Wörter',
    best_n: 'Rekord: {n}'
  },
  FR: {
    rules: 'Tu as 45 secondes. Une bonne réponse ajoute 2 secondes, une mauvaise en retire 3.',
    start: 'Commencer',
    ready: 'Prépare-toi…',
    score: 'Points',
    best: 'Meilleur score',
    no_best: 'Pas encore de record',
    time: 'Temps restant',
    time_up: 'Temps écoulé !',
    all_done: 'Tous les mots sont faits !',
    game_over: 'Partie terminée !',
    new_best: 'Nouveau record !',
    again: 'Rejouer',
    back: 'Retour à Qad',
    correct_n: '{n} justes',
    wrong_n: '{n} fausses',
    missed: 'Revois ceux-ci',
    words_n: '{n} mots',
    best_n: 'Record : {n}'
  },
  IT: {
    rules: 'Hai 45 secondi. Una risposta giusta aggiunge 2 secondi, una sbagliata ne toglie 3.',
    start: 'Inizia',
    ready: 'Preparati…',
    score: 'Punti',
    best: 'Miglior punteggio',
    no_best: 'Ancora nessun record',
    time: 'Tempo rimasto',
    time_up: 'Tempo scaduto!',
    all_done: 'Hai finito tutte le parole!',
    game_over: 'Partita finita!',
    new_best: 'Nuovo record!',
    again: 'Gioca ancora',
    back: 'Torna a Qad',
    correct_n: '{n} giuste',
    wrong_n: '{n} sbagliate',
    missed: 'Rivedi queste',
    words_n: '{n} parole',
    best_n: 'Record: {n}'
  },
  AR: {
    rules: 'لديك 45 ثانية. الإجابة الصحيحة تضيف ثانيتين، والخاطئة تنقص 3 ثوانٍ.',
    start: 'ابدأ',
    ready: 'استعد…',
    score: 'النقاط',
    best: 'أفضل نتيجة',
    no_best: 'لا يوجد رقم قياسي بعد',
    time: 'الوقت المتبقي',
    time_up: 'انتهى الوقت!',
    all_done: 'انتهت كل الكلمات!',
    game_over: 'انتهت اللعبة!',
    new_best: 'رقم قياسي جديد!',
    again: 'العب مرة أخرى',
    back: 'العودة إلى Qad',
    correct_n: '{n} صحيحة',
    wrong_n: '{n} خاطئة',
    missed: 'راجع هذه مرة أخرى',
    words_n: '{n} كلمة',
    best_n: 'الرقم القياسي: {n}'
  },
  FA: {
    rules: '۴۵ ثانیه وقت داری. پاسخ درست ۲ ثانیه اضافه می‌کند و پاسخ نادرست ۳ ثانیه کم می‌کند.',
    start: 'شروع',
    ready: 'آماده باش…',
    score: 'امتیاز',
    best: 'بهترین امتیاز',
    no_best: 'هنوز رکوردی نیست',
    time: 'زمان باقی‌مانده',
    time_up: 'وقت تمام شد!',
    all_done: 'همهٔ واژه‌ها تمام شد!',
    game_over: 'بازی تمام شد!',
    new_best: 'رکورد تازه!',
    again: 'دوباره بازی کن',
    back: 'بازگشت به Qad',
    correct_n: '{n} درست',
    wrong_n: '{n} نادرست',
    missed: 'این‌ها را دوباره ببین',
    words_n: '{n} واژه',
    best_n: 'رکورد: {n}'
  },
  CKB: {
    rules: '45 چرکەت هەیە. وەڵامی ڕاست 2 چرکە زیاد دەکات، هەڵە 3 چرکە کەم دەکاتەوە.',
    start: 'دەست پێ بکە',
    ready: 'ئامادە بە…',
    score: 'خاڵ',
    best: 'باشترین خاڵ',
    no_best: 'هێشتا ڕیکۆرد نییە',
    time: 'کاتی ماوە',
    time_up: 'کات تەواو بوو!',
    all_done: 'هەموو وشەکان تەواو بوون!',
    game_over: 'یاری تەواو بوو!',
    new_best: 'ڕیکۆردی نوێ!',
    again: 'دووبارە یاری بکە',
    back: 'گەڕانەوە بۆ Qad',
    correct_n: '{n} ڕاست',
    wrong_n: '{n} هەڵە',
    missed: 'جارێکی تر سەیری ئەمانە بکە',
    words_n: '{n} وشە',
    best_n: 'ڕیکۆرد: {n}'
  },
  ZZA: {
    rules: '45 saniyeyê to estê. Cewabo raşt 2 saniyeyan zêde keno, cewabo xelet 3 saniyeyan beno.',
    start: 'Dest pêke',
    ready: 'Hazir be…',
    score: 'Puan',
    best: 'Rekor',
    no_best: 'Hema rekor çin o',
    time: 'Wextê mendeyî',
    time_up: 'Wext qedîya!',
    all_done: 'Çekuyê pêroyî qedîyay!',
    game_over: 'Kay qedîya!',
    new_best: 'Rekoro newe!',
    again: 'Reyna kay bike',
    back: 'Agêre Qad',
    correct_n: '{n} raşt',
    wrong_n: '{n} xelet',
    missed: 'Nê reyna bivîne',
    words_n: '{n} çekuyî',
    best_n: 'Rekor: {n}'
  }
};

export function raceText(lang) {
  return { ...RACE_TEXT.EN, ...(RACE_TEXT[lang] || {}) };
}

export const RACE_TEXT_LANGS = Object.keys(RACE_TEXT);

const norm = (s) =>
  String(s || '')
    .toLowerCase()
    .replace(/[.,!?;:“”"«»()]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

function shuffle(list, rng = Math.random) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Peyvên yekîneyê (lokalîzekirî), bê dubare (li gorî peyva Kurmancî).
function unitWords(unit) {
  const list = Array.isArray(unit.words) ? unit.words : Object.values(unit.words || {});
  const seen = new Set();
  return list.filter((w) => {
    const k = norm(w.ku);
    if (!k || !String(w.meaning || '').trim() || seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}

// Bersivên şaş: peyvên din ên yekîneyê, ku ne heman peyv û ne heman wate ne
// (da ku tenê yek bersiv rast be).
function distractors(words, w, field, n, rng) {
  const wk = norm(w.ku);
  const wm = norm(w.meaning);
  const used = new Set([norm(w[field])]);
  const out = [];
  for (const o of shuffle(words, rng)) {
    if (out.length >= n) break;
    if (norm(o.ku) === wk || norm(o.meaning) === wm) continue;
    const v = norm(o[field]);
    if (!v || used.has(v)) continue;
    used.add(v);
    out.push(o[field]);
  }
  return out;
}

// Hemû pirsên Pêşbirkê ji bo yekîneyeke lokalîzekirî.
// Pirs: { kind, key, prompt, text?, picture?, masked?, answer, options }.
export function raceQuestions(unit, lang, rng = Math.random) {
  if (!unit) return [];
  const words = unitWords(unit);
  const out = [];
  if (words.length >= 3) {
    words.forEach((w) => {
      const wrongM = distractors(words, w, 'meaning', 3, rng);
      if (wrongM.length >= 2) {
        out.push({
          kind: 'meaning',
          key: norm(w.ku),
          prompt: learnPrompt(lang, 'q_meaning', { w: w.ku }),
          text: w.ku,
          answer: w.meaning,
          options: [w.meaning, ...wrongM]
        });
      }
      const wrongK = distractors(words, w, 'ku', 3, rng);
      if (wrongK.length >= 2) {
        out.push({
          kind: 'say',
          key: norm(w.ku),
          prompt: learnPrompt(lang, 'q_say', { m: w.meaning }),
          text: w.meaning,
          answer: w.ku,
          options: [w.ku, ...wrongK]
        });
      }
    });
  }
  // Alfabe: wêneya peyvê (ji posterê) → peyv, wek "Ev çi ye?" di dersan de.
  const imageWords = (Array.isArray(unit.words) ? unit.words : Object.values(unit.words || {})).filter(
    (w) => w.image && w.ku
  );
  if (imageWords.length >= 3) {
    imageWords.forEach((w) => {
      const wrong = shuffle(imageWords.filter((o) => norm(o.ku) !== norm(w.ku)), rng)
        .slice(0, 3)
        .map((o) => o.ku);
      out.push({
        kind: 'image',
        key: norm(w.ku),
        prompt: learnPrompt(lang, 'q_image'),
        picture: w.image,
        answer: w.ku,
        options: [w.ku, ...wrong]
      });
    });
  }
  // Pirsên wêne û tîpan wek ku di dersan de ne (pirs û bersiv kontrolkirî ne).
  const seen = new Set();
  (unit.lessons || []).forEach((lesson) => {
    (lesson.exercises || []).forEach((ex) => {
      if (ex.type === 'letter' && ex.image && Array.isArray(ex.masked)) {
        const id = `letter:${ex.image}`;
        if (seen.has(id)) return;
        seen.add(id);
        out.push({
          kind: 'letter',
          key: norm((imageWords.find((w) => w.image === ex.image) || {}).ku || ex.masked.join(ex.answer)),
          prompt: ex.prompt,
          picture: ex.image,
          masked: ex.masked,
          answer: ex.answer,
          options: [...new Set(ex.options)]
        });
      } else if (ex.type === 'picture' && typeof ex.picture === 'string' && ex.picture) {
        const id = `pic:${ex.picture}:${ex.answer}`;
        if (seen.has(id)) return;
        seen.add(id);
        out.push({
          kind: 'picture',
          key: norm(ex.answer),
          prompt: ex.prompt,
          picture: ex.picture,
          answer: ex.answer,
          options: [...new Set(ex.options)]
        });
      }
    });
  });
  return out.filter((q) => q.options.length >= 3 && q.options.includes(q.answer));
}

// Hejmara peyvên ku Pêşbirk ji bo yekîneyekê bi kar tîne.
export function raceWordCount(unit, lang) {
  return new Set(raceQuestions(unit, lang).map((q) => q.key)).size;
}

// Rêza pirsan: her peyv tenê carekê tê pirsîn (yek ji pirsên wê, bi tesadufî),
// bi rêzeke tevlihev. Gava peyv qediyan, next() null vedigerîne û lîstik diqede.
export function createRaceDeck(questions, rng = Math.random) {
  const byKey = new Map();
  (questions || []).forEach((q) => {
    if (!byKey.has(q.key)) byKey.set(q.key, []);
    byKey.get(q.key).push(q);
  });
  const queue = shuffle([...byKey.values()], rng).map((list) => list[Math.floor(rng() * list.length)]);
  const total = queue.length;
  const next = function next() {
    if (!queue.length) return null;
    const q = queue.shift();
    return { ...q, options: shuffle(q.options, rng) };
  };
  next.total = total;
  next.left = () => queue.length;
  return next;
}

// Rewşa lîstikê piştî bersivekê.
export function applyRaceAnswer(state, correct) {
  if (correct) {
    const streak = state.streak + 1;
    const points = RACE_POINTS + (streak >= RACE_STREAK_FROM ? RACE_STREAK_BONUS : 0);
    return {
      ...state,
      streak,
      score: state.score + points,
      right: state.right + 1,
      remaining: Math.min(RACE_MAX_MS, state.remaining + RACE_BONUS_MS),
      last: points
    };
  }
  return {
    ...state,
    streak: 0,
    wrong: state.wrong + 1,
    remaining: Math.max(0, state.remaining - RACE_PENALTY_MS),
    last: 0
  };
}

export const raceStart = () => ({ score: 0, streak: 0, right: 0, wrong: 0, remaining: RACE_START_MS, last: 0 });

// XP: nîvê bersivên rast, herî zêde 10 (dersek 10–15 XP dide).
export function raceXp(right) {
  const n = Number(right) || 0;
  if (n <= 0) return 0;
  return Math.min(10, Math.max(1, Math.floor(n / 2)));
}

// Rekor (progress.race: { unitId: xala herî baş }).
export function raceBest(progress, unitId) {
  const v = progress && progress.race && progress.race[unitId];
  return Number(v) > 0 ? Number(v) : 0;
}

export function setRaceBest(progress, unitId, score) {
  if (!(score > raceBest(progress, unitId))) return progress;
  return { ...progress, race: { ...(progress.race || {}), [unitId]: score } };
}
