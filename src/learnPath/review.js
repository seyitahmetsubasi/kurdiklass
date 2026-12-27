// Dubarekirina bi navber (spaced repetition) ji bo peyvên Rêya Hînbûnê.
// Her peyv di qutiyekê de ye (1–5). Bersiva rast peyvê qutiyekê pêş de dibe
// û dema dubarekirina din dirêjtir dibe; bersiva şaş wê vedigerîne qutiya 1ê
// (roja din dîsa tê pirsîn). Hemû tişt di localStorage de, di progress.srs de ye.
//
// srs: { "<unitId>:<wordId>": { box, due: 'YYYY-MM-DD', seen: 'YYYY-MM-DD' } }

import { localDay } from './progress';

// Navber bi rojan li gorî qutiyê (index = qutî).
export const REVIEW_INTERVALS = [0, 1, 3, 7, 14, 30];
export const MAX_BOX = REVIEW_INTERVALS.length - 1;
export const REVIEW_MAX_WORDS = 10;
export const REVIEW_LESSON_ID = '__review';

export const wordKey = (unitId, wordId) => `${unitId}:${wordId}`;

export function addDays(dayStr, n) {
  const [y, m, d] = String(dayStr).split('-').map(Number);
  const date = new Date(y, m - 1, d);
  date.setDate(date.getDate() + n);
  return localDay(date);
}

const intervalFor = (box) => REVIEW_INTERVALS[Math.min(MAX_BOX, Math.max(1, box))];

// Peyvên ku rahênanek li ser wan e (intro tê hesibandin ku nehatiye pirsîn).
export function exerciseWordIds(ex) {
  if (!ex || ex.type === 'intro' || ex.type === 'story' || ex.type === 'scene') return [];
  if (Array.isArray(ex.wordIds)) return ex.wordIds;
  if (ex.type === 'match' && Array.isArray(ex.words)) return ex.words;
  return ex.word ? [ex.word] : [];
}

// Encamên dersekê: ji bo her peyvê rast (bê şaşî) an şaş.
// exercises: rahênanên lokalîzekirî (bi unitId û wordIds); missed: Set ya index-an.
export function lessonWordResults(exercises, missed) {
  const results = new Map();
  exercises.forEach((ex, idx) => {
    exerciseWordIds(ex).forEach((id) => {
      const key = wordKey(ex.unitId, id);
      const ok = !missed.has(idx);
      results.set(key, (results.has(key) ? results.get(key) : true) && ok);
    });
  });
  return results;
}

// Encaman li srs bi kar tîne.
// review: dubarekirina rojane (bersiva rast her tim qutiyê pêş de dibe).
export function applyWordResults(srs, results, today = localDay(), { review = false } = {}) {
  const next = { ...(srs || {}) };
  results.forEach((correct, key) => {
    const prev = next[key];
    if (!prev) {
      const box = correct ? 2 : 1;
      next[key] = { box, due: addDays(today, intervalFor(box)), seen: today };
      return;
    }
    if (!correct) {
      next[key] = { box: 1, due: addDays(today, intervalFor(1)), seen: today };
      return;
    }
    if (review || !prev.due || prev.due <= today) {
      const box = Math.min(MAX_BOX, (Number(prev.box) || 1) + 1);
      next[key] = { box, due: addDays(today, intervalFor(box)), seen: today };
      return;
    }
    next[key] = { ...prev, seen: today };
  });
  return next;
}

// Ji bo kesên ku berî vê taybetmendiyê ders qedandine: peyvên dersên
// qedandî tên zêdekirin (rawUnits = yekîneyên bê ziman).
export function seedFromDone(srs, rawUnits, done, today = localDay()) {
  const next = { ...(srs || {}) };
  let changed = false;
  rawUnits.forEach((unit) => {
    unit.lessons.forEach((lesson) => {
      const rec = done && done[lesson.id];
      // Dersên ku bi ceribandina astê hatine derbaskirin peyvan nadin dubarekirinê.
      if (!rec || rec.placed) return;
      const at = rec.at ? localDay(new Date(rec.at)) : today;
      const box = rec.best > 0 ? 1 : 2;
      let due = addDays(at, intervalFor(box));
      if (due < today) due = today;
      lesson.exercises.forEach((ex) => {
        exerciseWordIds(ex).forEach((id) => {
          const key = wordKey(unit.id, id);
          if (next[key]) return;
          next[key] = { box, due, seen: at };
          changed = true;
        });
      });
    });
  });
  return changed ? next : srs || {};
}

// Hemû rahênanên ku dikarin ji bo dubarekirina peyvekê bên bikaranîn.
// Nirx: lîsteya referansan { lessonId, idx } (rahênan li gorî zimanê niha tê xwendin).
export function reviewPool(units) {
  const pool = new Map();
  units.forEach((unit) => {
    unit.lessons.forEach((lesson) => {
      lesson.exercises.forEach((ex, idx) => {
        if (ex.type === 'intro' || ex.type === 'match') return;
        const ids = exerciseWordIds(ex);
        if (ids.length !== 1) return;
        const key = wordKey(unit.id, ids[0]);
        if (!pool.has(key)) pool.set(key, []);
        pool.get(key).push({ lessonId: lesson.id, idx });
      });
    });
  });
  return pool;
}

// Peyvên ku îro dema wan hatiye (tenê yên ku rahênanek wan heye).
export function dueWordKeys(srs, pool, today = localDay()) {
  return Object.entries(srs || {})
    .filter(([key, e]) => e && e.due && e.due <= today && pool.has(key))
    .sort((a, b) => (a[1].due < b[1].due ? -1 : a[1].due > b[1].due ? 1 : (a[1].box || 1) - (b[1].box || 1)))
    .map(([key]) => key);
}

export function nextDueDay(srs, pool, today = localDay()) {
  let best = null;
  Object.entries(srs || {}).forEach(([key, e]) => {
    if (!e || !e.due || e.due <= today || !pool.has(key)) return;
    if (!best || e.due < best) best = e.due;
  });
  return best;
}

const pick = (list) => list[Math.floor(Math.random() * list.length)];

function shuffle(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Dersa dubarekirinê: ji bo her peyvekê rahênanek (herî zêde REVIEW_MAX_WORDS).
// Referansan vedigerîne ({ lessonId, idx }).
export function buildReviewRefs(keys, pool) {
  const chosen = keys.slice(0, REVIEW_MAX_WORDS).map((key) => pick(pool.get(key)));
  return shuffle(chosen.filter(Boolean));
}

// Navê rojê ji bo nîşandanê, bi zimanê malperê.
const DATE_LOCALES = {
  KU: 'ku',
  CKB: 'ckb',
  TR: 'tr',
  EN: 'en',
  DE: 'de',
  FR: 'fr',
  IT: 'it',
  AR: 'ar',
  FA: 'fa'
};

export function formatDay(dayStr, lang) {
  const [y, m, d] = String(dayStr).split('-').map(Number);
  const date = new Date(y, m - 1, d);
  try {
    if (!DATE_LOCALES[lang]) {
      return date.toLocaleDateString('tr', { day: '2-digit', month: '2-digit' });
    }
    return date.toLocaleDateString(DATE_LOCALES[lang], { day: 'numeric', month: 'long' });
  } catch {
    return dayStr;
  }
}
