// Peyvên Sereke (beşa pêncemîn a Qadê): peyvên rojane li gor kategoriyan, bi setan.
// Lîste ji Seyit Ahmet e (kontrolkirî, 2026-12-27): ./coreWords.data.js.
// Wate tenê bi tirkî hene; di zimanên din de jî wateya tirkî tê nîşandan (heta wergerên din amade bibin).
import CORE_WORDS from './coreWords.data.js';
import { learnPrompt } from './i18n';

export const CORE_UNIT_ID = 'peyv';

export function coreCategories() {
  return CORE_WORDS;
}

export function coreWordCount() {
  return CORE_WORDS.reduce((n, c) => n + c.sets.reduce((m, s) => m + s.length, 0), 0);
}

export const coreSetKey = (cat, set) => `${cat}.${set}`;

// Pêşketin: setên qedandî li progress.core = { "kategorî.set": true }.
export function coreSetDone(progress, cat, set) {
  return Boolean(progress && progress.core && progress.core[coreSetKey(cat, set)]);
}
export function markCoreSetDone(progress, cat, set) {
  if (coreSetDone(progress, cat, set)) return progress;
  return { ...progress, core: { ...(progress.core || {}), [coreSetKey(cat, set)]: true } };
}

const norm = (s) => String(s || '').trim().toLocaleLowerCase('tr');

// Du bersivên şaş ji heman kategoriyê (an ji kategoriyên din heke kêm bin).
// Navnîşan bêhemta ne, da ku bersiva rast tenê yek be.
function pickOptions(word, field, catIdx, seed) {
  const taken = new Set([norm(word[field])]);
  const twin = norm(word[field === 'tr' ? 'ku' : 'tr']);
  const pool = [];
  const add = (w) => {
    const v = norm(w[field]);
    // Peyva ku heman wate/peyv e (mînak "ew" du caran) nabe bersiva şaş.
    if (taken.has(v) || norm(w[field === 'tr' ? 'ku' : 'tr']) === twin) return;
    taken.add(v);
    pool.push(w[field]);
  };
  const own = CORE_WORDS[catIdx].sets.flat().map(([ku, tr]) => ({ ku, tr }));
  // Rêza diyar (ne random), da ku test û dubarekirin wek hev bin; ChoiceExercise bi xwe tevlihev dike.
  const start = seed % Math.max(1, own.length);
  [...own.slice(start), ...own.slice(0, start)].forEach(add);
  if (pool.length < 2) {
    CORE_WORDS.forEach((c, i) => {
      if (i !== catIdx) c.sets.flat().forEach(([ku, tr]) => add({ ku, tr }));
    });
  }
  return [word[field], ...pool.slice(0, 2)];
}

// Cotên ji bo lîstika "Cotan bibîne": peyv û wate divê bêhemta bin.
function matchPairs(words) {
  const seenKu = new Set();
  const seenTr = new Set();
  const pairs = [];
  words.forEach((w) => {
    if (seenKu.has(norm(w.ku)) || seenTr.has(norm(w.tr))) return;
    seenKu.add(norm(w.ku));
    seenTr.add(norm(w.tr));
    pairs.push([w.ku, w.tr]);
  });
  return pairs;
}

// Rahênanên setekê ji bo LessonPlayer: her peyv bi naskirinê dest pê dike,
// piştî wê pirsek li ser peyva berê (carekê "çi ye?", carekê "kîjan e?"),
// paşê du lîstikên cotan û pirseke dawî.
export function coreWordExercises(catIdx, setIdx, lang) {
  const cat = CORE_WORDS[catIdx];
  const set = cat && cat.sets[setIdx];
  if (!set) return [];
  const words = set.map(([ku, tr]) => ({ ku, tr }));
  const base = { unitId: CORE_UNIT_ID };
  const meaningQ = (w, i) => ({
    ...base,
    type: 'translate',
    dir: 'ku-x',
    prompt: learnPrompt(lang, 'q_meaning', { w: w.ku }),
    text: w.ku,
    answer: w.tr,
    options: pickOptions(w, 'tr', catIdx, setIdx * 10 + i + 1)
  });
  const sayQ = (w, i) => ({
    ...base,
    type: 'translate',
    dir: 'x-ku',
    prompt: learnPrompt(lang, 'q_say', { m: w.tr }),
    text: w.tr,
    answer: w.ku,
    options: pickOptions(w, 'ku', catIdx, setIdx * 10 + i + 3)
  });
  const out = [];
  words.forEach((w, i) => {
    out.push({ ...base, type: 'intro', word: w.ku, meaning: w.tr, note: '', lines: [] });
    if (i > 0) out.push(i % 2 ? meaningQ(words[i - 1], i - 1) : sayQ(words[i - 1], i - 1));
  });
  const half = Math.ceil(words.length / 2);
  [words.slice(0, half), words.slice(half)].forEach((part) => {
    const pairs = matchPairs(part);
    if (pairs.length >= 2) out.push({ ...base, type: 'match', prompt: learnPrompt(lang, 'q_match'), pairs });
  });
  const last = words[words.length - 1];
  out.push(words.length % 2 ? sayQ(last, words.length - 1) : meaningQ(last, words.length - 1));
  return out;
}

export { CORE_WORDS };
