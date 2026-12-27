// Peyvên Sereke (beşa pêncemîn a Qadê): peyvên rojane li gor kategoriyan, bi setan.
// Lîste ji Seyit Ahmet e (kontrolkirî, 2026-12-27): ./coreWords.data.js.
// Wate: TR ji Seyit Ahmet; 8 zimanên din ji ./coreWords.i18n.js (lazy, loadCoreI18n). KU wateya tirkî nîşan dide.
// Seyit Ahmet (2026-12-27): "dil değişiminde ... siteden hangi dili seçmişse o dile çevrilsin".
import CORE_WORDS from './coreWords.data.js';
import { learnPrompt } from './i18n';

export const CORE_UNIT_ID = 'peyv';

export function loadCoreI18n() {
  return import('./coreWords.i18n.js').then((m) => m.default);
}

// Wateya peyvê bi zimanê hilbijartî (TR û KU: tirkî; yên din: werger, heke tune be tirkî).
export function coreMeaning(word, lang, I18N) {
  const [, tr, id] = word;
  if (lang === 'TR' || lang === 'KU') return tr;
  const v = I18N && I18N[lang] && I18N[lang].w[id];
  return v || tr;
}

// Navê kategoriyê bi zimanê hilbijartî (KU: tune, ji ber ku navê kurmancî jixwe tê nîşandan).
export function coreCategoryName(catIdx, lang, I18N) {
  const c = CORE_WORDS[catIdx];
  if (!c || lang === 'KU') return '';
  if (lang === 'TR') return c.tr;
  return (I18N && I18N[lang] && I18N[lang].c[catIdx]) || '';
}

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
function pickOptions(word, field, catIdx, seed, toObj) {
  const taken = new Set([norm(word[field])]);
  const other = field === 'ku' ? 'm' : 'ku';
  const twin = norm(word[other]);
  const pool = [];
  const add = (w) => {
    const v = norm(w[field]);
    // Peyva ku heman wate/peyv e (mînak "ew" du caran) nabe bersiva şaş.
    if (taken.has(v) || norm(w[other]) === twin) return;
    taken.add(v);
    pool.push(w[field]);
  };
  const own = CORE_WORDS[catIdx].sets.flat().map(toObj);
  // Rêza diyar (ne random), da ku test û dubarekirin wek hev bin; ChoiceExercise bi xwe tevlihev dike.
  const start = seed % Math.max(1, own.length);
  [...own.slice(start), ...own.slice(0, start)].forEach(add);
  if (pool.length < 2) {
    CORE_WORDS.forEach((c, i) => {
      if (i !== catIdx) c.sets.flat().forEach((w) => add(toObj(w)));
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
    if (seenKu.has(norm(w.ku)) || seenTr.has(norm(w.m))) return;
    seenKu.add(norm(w.ku));
    seenTr.add(norm(w.m));
    pairs.push([w.ku, w.m]);
  });
  return pairs;
}

// Rahênanên setekê ji bo LessonPlayer: her peyv bi naskirinê dest pê dike,
// piştî wê pirsek li ser peyva berê (carekê "çi ye?", carekê "kîjan e?"),
// paşê du lîstikên cotan û pirseke dawî.
export function coreWordExercises(catIdx, setIdx, lang, I18N) {
  const cat = CORE_WORDS[catIdx];
  const set = cat && cat.sets[setIdx];
  if (!set) return [];
  const toObj = (w) => ({ ku: w[0], m: coreMeaning(w, lang, I18N) });
  const words = set.map(toObj);
  const base = { unitId: CORE_UNIT_ID };
  const meaningQ = (w, i) => ({
    ...base,
    type: 'translate',
    dir: 'ku-x',
    prompt: learnPrompt(lang, 'q_meaning', { w: w.ku }),
    text: w.ku,
    answer: w.m,
    options: pickOptions(w, 'm', catIdx, setIdx * 10 + i + 1, toObj)
  });
  const sayQ = (w, i) => ({
    ...base,
    type: 'translate',
    dir: 'x-ku',
    prompt: learnPrompt(lang, 'q_say', { m: w.m }),
    text: w.m,
    answer: w.ku,
    options: pickOptions(w, 'ku', catIdx, setIdx * 10 + i + 3, toObj)
  });
  const out = [];
  words.forEach((w, i) => {
    out.push({ ...base, type: 'intro', word: w.ku, meaning: w.m, note: '', lines: [] });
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
