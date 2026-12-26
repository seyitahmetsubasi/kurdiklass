// Dengên dersan (tomarên rêveber bi dengê xwe).
// Her nivîsa Kurmancî (peyv, tîp an hevok) mifteyek distîne (audioKey). Deng di
// tabloya Supabase public.lesson_audio de ne: key → url (pel li Cloudflare R2).
// Heman hevok di çend dersan de be, yek tomar têra hemûyan dike.
// Nivîseke ku deng jê re tune be bişkoka dengê nîşan nade (dengê gerokê
// Kurmancî nizane, ji ber vê yekê nayê bikaranîn).
//
// Dengê cihekî (yer): rêveber dikare di dersê de dengê yek cihî tenê biguherîne
// (mînak "Beyanîbaş!" a Çiyager bi dengê mêr). Mifteya cihê:
// yer:<yekîne>.<ders>.<rahênan>.<beş> (bkz. spotKey). Heke ji bo cihê deng hebe,
// ew lê dide; wekî din dengê hevpar ê nivîsê (audioKey). Cihên din naguherin.

import CHARACTERS from './characters';

// Mifte: NFC, tîpên biçûk, bê xalbendî, valahiyên yekane.
// "Beyanîbaş!" û "Beyanîbaş" heman deng in.
export function audioKey(text) {
  return String(text || '')
    .normalize('NFC')
    .toLowerCase()
    .replace(/[.,!?;:"“”„«»'’‘…()\[\]—–]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// Tîpa alfabeyê (A, B, Ç…) mifteyeke cuda digire, da ku bi peyvekê re tevlihev nebe.
export function letterKey(letter) {
  return `tîp:${audioKey(letter)}`;
}

// ---- Dengê cihekî (yer) ----
export const SPOT_PREFIX = 'yer:';

// Cihê rahênanekê: <yekîne>.<ders>.<rêz> (rahênana nivîskî: t<k>). Bkz. i18n.js exerciseSpot.
// Beş: 'word', 'letter', 'line<i>' (rêza diyalogê), 'answer' (bersiva rast / hevoka tevahî),
// 'text' (nivîsa Kurmancî ya pirsê), 'opt:<mifte>' (vebijêrk an peyva hevberkirinê).
export function spotKey(spot, part) {
  if (!spot || !part) return null;
  return `${SPOT_PREFIX}${spot}.${part}`;
}

export function optionPart(text, { letter = false } = {}) {
  const key = letter ? letterKey(text) : audioKey(text);
  return key ? `opt:${key}` : null;
}

export function isSpotKey(key) {
  return String(key || '').startsWith(SPOT_PREFIX);
}

// "Ez ___ im, spas." + "baş" → "Ez baş im, spas."
export function fillBlank(text, answer) {
  return String(text || '').replace(/_{2,}/, answer || '');
}

const isBlankText = (t) => /_{2,}/.test(String(t || ''));

// Hemû nivîsên ku dikarin bên tomarkirin, bi rêza ku di dersan de xuya dibin.
// `unit` yekîneya amade ye (localizeUnit(unit, 'KU')), da ku guhertinên rêveber jî tê de bin.
// Encam: [{ key, text, kind: 'letter' | 'word' | 'sentence', lessons: [lessonId…],
//          speakers: [who…] (kesên ku rêzê dibêjin), shown: [who…] (avatara li kêleka nivîsê),
//          spots: [{ key, lessonId, who, shown }] (her cihê ku nivîs di dersê de lê dide) }]
export function collectUnitAudioItems(unit) {
  const items = [];
  const byKey = new Map();
  const wordKeys = new Set((unit.words || []).map((w) => audioKey(w.ku)));

  // who: axêverê rêzê (diyalog, çîrok, wêne "çi dibêje"); shown: avatara li kêleka nivîsê.
  const add = (text, lessonId, kindHint, { who = null, shown = null, spot = null, spotLesson = null } = {}) => {
    const t = String(text || '').trim();
    if (!t || isBlankText(t)) return;
    const key = kindHint === 'letter' ? letterKey(t) : audioKey(t);
    if (!key) return;
    let item = byKey.get(key);
    if (!item) {
      const kind =
        kindHint === 'letter' ? 'letter' : wordKeys.has(key) || !key.includes(' ') ? 'word' : 'sentence';
      item = { key, text: t.replace(/\s+/g, ' '), kind, lessons: [], speakers: [], shown: [], spots: [] };
      byKey.set(key, item);
      items.push(item);
    }
    if (lessonId && !item.lessons.includes(lessonId)) item.lessons.push(lessonId);
    if (who && !item.speakers.includes(who)) item.speakers.push(who);
    if (shown && !item.shown.includes(shown)) item.shown.push(shown);
    if (spot && !item.spots.some((x) => x.key === spot)) {
      item.spots.push({ key: spot, lessonId: lessonId || spotLesson || null, who: who || null, shown: shown || null });
    }
  };

  const wordText = (id) => (unit.words || []).find((w) => w.id === id)?.ku;

  // Vebijêrkên peyvan: cihên wan paşê tên zêdekirin, da ku rêza lîsteyê û dersên
  // her nivîsê naguherin (vebijêrk ne cihê ku peyv tê hînkirin e).
  const later = [];
  (unit.lessons || []).forEach((lesson) => {
    (lesson.exercises || []).forEach((ex) => {
      const L = lesson.id;
      const laterOpts = (letter = false) =>
        (ex.options || []).forEach((o) => later.push([o, L, letter ? 'letter' : undefined, opt(o, letter)]));
      // Cihê vê rahênanê (heke yekîne hatibe lokalîzekirin, bkz. ex.spot).
      const at = (part) => spotKey(ex.spot, part);
      const opt = (text, letter = false) => at(optionPart(text, { letter }));
      // Peyvên rahênanê (bi id) pêşî, da ku peyva nû beriya hevokên wê be.
      (ex.wordIds || []).forEach((id) => {
        const w = (unit.words || []).find((x) => x.id === id);
        if (w && w.letter) add(w.letter, L, 'letter');
        if (w) add(w.ku, L);
      });
      switch (ex.type) {
        case 'intro':
          if (ex.letter) add(ex.letter, L, 'letter', { spot: at('letter') });
          add(ex.word, L, undefined, { spot: at('word') });
          (ex.lines || []).forEach((l, i) => add(l.text, L, undefined, { who: l.who, spot: at(`line${i}`) }));
          break;
        case 'translate':
          // ku-x: nivîsa Kurmancî text e; x-ku: bersiv Kurmancî ye (wate ne Kurmancî ye).
          // ku-x: Barîn li kêleka nivîsa Kurmancî xuya dike (LearnPath ChoiceExercise).
          if (ex.dir === 'ku-x') add(ex.text, L, undefined, { shown: 'barin', spot: at('text') });
          else {
            add(ex.answer, L, undefined, { spot: at('answer') });
            laterOpts();
          }
          break;
        case 'picture':
          // "Ew çi dibêje?": bersiv gotina kesê di wêneyê de ye.
          add(ex.answer, L, undefined, { who: ex.ask === 'says' ? ex.who : null, spot: at('answer') });
          laterOpts();
          break;
        case 'dialogue':
          (ex.lines || []).forEach((l, i) => {
            if (l.blank) {
              add(l.text ? fillBlank(l.text, ex.answer) : ex.answer, L, undefined, { who: l.who, spot: at('answer') });
            } else add(l.text, L, undefined, { who: l.who, spot: at(`line${i}`) });
          });
          (ex.options || []).forEach((o) => add(o, L, undefined, { spot: opt(o) }));
          break;
        case 'story':
        case 'scene':
          (ex.lines || []).forEach((l, i) => add(l.text, L, undefined, { who: l.who, spot: at(`line${i}`) }));
          break;
        case 'fill':
          add(fillBlank(ex.sentence, ex.answer), L, undefined, { spot: at('answer') });
          laterOpts();
          break;
        case 'order':
          add(ex.full, L, undefined, { spot: at('answer') });
          break;
        case 'match':
          (ex.pairs || []).forEach(([ku]) => add(ku, L, undefined, { spot: opt(ku) }));
          break;
        case 'letter':
          later.push([ex.answer, L, 'letter', at('answer')]);
          laterOpts(true);
          break;
        case 'build':
          if (Array.isArray(ex.answer)) add(ex.answer.join(''), L, undefined, { spot: at('answer') });
          break;
        default:
          break;
      }
    });
  });
  // Peyvên yekîneyê yên ku di tu rahênanê de tune ne.
  (unit.words || []).forEach((w) => {
    if (w.letter) add(w.letter, null, 'letter');
    add(w.ku || wordText(w.id), null);
  });
  later.forEach(([text, L, kind, spot]) => add(text, null, kind, { spot, spotLesson: L }));
  return items;
}

// Dengê tomarkirinê ji bo rêveber: 'm' (jin, -m-), 'n' (mêr, -n-), 'netar' (ferq nake, -nêtar-).
// Axêverên rêzê pêşî tên; heke tune bin, avatara li kêleka nivîsê; heke ew jî tune be, nêtar.
// Heke hem jin hem mêr heman rêzê bibêjin, yek tomar ji herduyan re ye, ji ber vê yekê nêtar e.
export const VOICE_MARK = { m: '-m-', n: '-n-', netar: '-nêtar-' };

export function itemVoice(item) {
  const pick = (ids) => (ids || []).filter((w) => CHARACTERS[w] && CHARACTERS[w].gender);
  const speakers = pick(item && item.speakers);
  const who = speakers.length ? speakers : pick(item && item.shown);
  const genders = new Set(who.map((w) => CHARACTERS[w].gender));
  const voice = genders.size === 1 ? (genders.has('f') ? 'm' : 'n') : 'netar';
  const mixed = genders.size > 1;
  return { voice, mark: VOICE_MARK[voice], who, mixed };
}

// Dengê yek cihî: kesê ku li wir dibêje (an avatara li kêlekê).
export function spotVoice(spot) {
  return itemVoice({
    speakers: spot && spot.who ? [spot.who] : [],
    shown: spot && spot.shown ? [spot.shown] : []
  });
}

export function countAudioItems(items) {
  const out = { letter: 0, word: 0, sentence: 0, m: 0, n: 0, netar: 0, total: items.length };
  items.forEach((i) => {
    out[i.kind] += 1;
    out[itemVoice(i).voice] += 1;
  });
  return out;
}

// ---- Tomarên ku hene (ji Supabase) ----

let audioMap = {};
let audioTexts = {};
let loaded = false;
let loading = null;
const listeners = new Set();

const notify = () => listeners.forEach((fn) => fn(audioMap));

export function setAudioMap(rows) {
  const next = {};
  const texts = {};
  (rows || []).forEach((r) => {
    if (r && r.key && r.url) {
      next[r.key] = r.url;
      if (r.text) texts[r.key] = r.text;
    }
  });
  audioMap = next;
  audioTexts = texts;
  loaded = true;
  notify();
}

// Rêzek nû an guhertî (piştî tomarkirina rêveber), bê barkirina hemûyan.
export function putAudioRow(row) {
  if (!row || !row.key || !row.url) return;
  audioMap = { ...audioMap, [row.key]: row.url };
  audioTexts = { ...audioTexts, [row.key]: row.text || '' };
  notify();
}

export function dropAudioKey(key) {
  if (!key || !(key in audioMap)) return;
  const next = { ...audioMap };
  delete next[key];
  audioMap = next;
  notify();
}

// Nivîsa ku tomar ji bo wê hatiye kirin (ji bo hişyariya "nivîs guheriye").
export function audioTextFor(key) {
  return (key && audioTexts[key]) || '';
}

export function getAudioMap() {
  return audioMap;
}

export function subscribeAudio(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function sharedAudioKey(text, { letter = false } = {}) {
  return letter ? letterKey(text) : audioKey(text);
}

// spot: mifteya cihê (spotKey). Dengê vî cihî pêşî, paşê dengê hevpar ê nivîsê.
export function audioUrlFor(text, { letter = false, spot = null } = {}) {
  if (spot && audioMap[spot]) return audioMap[spot];
  const key = sharedAudioKey(text, { letter });
  return key ? audioMap[key] || null : null;
}

// Kîjan deng lê dide: 'spot' (taybet a vî cihî), 'shared' (hevpar), an null.
export function audioSource(text, { letter = false, spot = null } = {}) {
  if (spot && audioMap[spot]) return 'spot';
  const key = sharedAudioKey(text, { letter });
  return key && audioMap[key] ? 'shared' : null;
}

export async function loadLessonAudio(supabase, { force = false } = {}) {
  if (!supabase) return audioMap;
  if (loaded && !force) return audioMap;
  if (loading && !force) return loading;
  loading = (async () => {
    try {
      const { data, error } = await supabase.from('lesson_audio').select('key,url,text').limit(5000);
      if (!error) setAudioMap(data);
    } catch {
      // Bê deng berdewam dike.
    }
    loading = null;
    return audioMap;
  })();
  return loading;
}

// Lêdan: tenê dengek di carekê de.
let current = null;
export function playAudioUrl(url) {
  if (!url || typeof Audio === 'undefined') return null;
  try {
    if (current) {
      current.pause();
      current.currentTime = 0;
    }
    const a = new Audio(url);
    current = a;
    const p = a.play();
    if (p && typeof p.catch === 'function') p.catch(() => {});
    return a;
  } catch {
    return null;
  }
}

export function stopAudio() {
  if (current) {
    try {
      current.pause();
    } catch {
      // nothing
    }
    current = null;
  }
}

export function playText(text, opts) {
  const url = audioUrlFor(text, opts);
  if (url) playAudioUrl(url);
  return !!url;
}
