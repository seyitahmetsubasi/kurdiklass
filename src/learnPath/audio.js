// Dengên dersan (tomarên rêveber bi dengê xwe).
// Her nivîsa Kurmancî (peyv, tîp an hevok) mifteyek distîne (audioKey). Deng di
// tabloya Supabase public.lesson_audio de ne: key → url (pel li Cloudflare R2).
// Heman hevok di çend dersan de be, yek tomar têra hemûyan dike.
// Nivîseke ku deng jê re tune be bişkoka dengê nîşan nade (dengê gerokê
// Kurmancî nizane, ji ber vê yekê nayê bikaranîn).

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

// "Ez ___ im, spas." + "baş" → "Ez baş im, spas."
export function fillBlank(text, answer) {
  return String(text || '').replace(/_{2,}/, answer || '');
}

const isBlankText = (t) => /_{2,}/.test(String(t || ''));

// Hemû nivîsên ku dikarin bên tomarkirin, bi rêza ku di dersan de xuya dibin.
// `unit` yekîneya amade ye (localizeUnit(unit, 'KU')), da ku guhertinên rêveber jî tê de bin.
// Encam: [{ key, text, kind: 'letter' | 'word' | 'sentence', lessons: [lessonId…],
//          speakers: [who…] (kesên ku rêzê dibêjin), shown: [who…] (avatara li kêleka nivîsê) }]
export function collectUnitAudioItems(unit) {
  const items = [];
  const byKey = new Map();
  const wordKeys = new Set((unit.words || []).map((w) => audioKey(w.ku)));

  // who: axêverê rêzê (diyalog, çîrok, wêne "çi dibêje"); shown: avatara li kêleka nivîsê.
  const add = (text, lessonId, kindHint, { who = null, shown = null } = {}) => {
    const t = String(text || '').trim();
    if (!t || isBlankText(t)) return;
    const key = kindHint === 'letter' ? letterKey(t) : audioKey(t);
    if (!key) return;
    let item = byKey.get(key);
    if (!item) {
      const kind =
        kindHint === 'letter' ? 'letter' : wordKeys.has(key) || !key.includes(' ') ? 'word' : 'sentence';
      item = { key, text: t.replace(/\s+/g, ' '), kind, lessons: [], speakers: [], shown: [] };
      byKey.set(key, item);
      items.push(item);
    }
    if (lessonId && !item.lessons.includes(lessonId)) item.lessons.push(lessonId);
    if (who && !item.speakers.includes(who)) item.speakers.push(who);
    if (shown && !item.shown.includes(shown)) item.shown.push(shown);
  };

  const wordText = (id) => (unit.words || []).find((w) => w.id === id)?.ku;

  (unit.lessons || []).forEach((lesson) => {
    (lesson.exercises || []).forEach((ex) => {
      const L = lesson.id;
      // Peyvên rahênanê (bi id) pêşî, da ku peyva nû beriya hevokên wê be.
      (ex.wordIds || []).forEach((id) => {
        const w = (unit.words || []).find((x) => x.id === id);
        if (w && w.letter) add(w.letter, L, 'letter');
        if (w) add(w.ku, L);
      });
      switch (ex.type) {
        case 'intro':
          if (ex.letter) add(ex.letter, L, 'letter');
          add(ex.word, L);
          (ex.lines || []).forEach((l) => add(l.text, L, undefined, { who: l.who }));
          break;
        case 'translate':
          // ku-x: nivîsa Kurmancî text e; x-ku: bersiv Kurmancî ye (wate ne Kurmancî ye).
          // ku-x: Barîn li kêleka nivîsa Kurmancî xuya dike (LearnPath ChoiceExercise).
          if (ex.dir === 'ku-x') add(ex.text, L, undefined, { shown: 'barin' });
          else add(ex.answer, L);
          break;
        case 'picture':
          // "Ew çi dibêje?": bersiv gotina kesê di wêneyê de ye.
          add(ex.answer, L, undefined, { who: ex.ask === 'says' ? ex.who : null });
          break;
        case 'dialogue':
          (ex.lines || []).forEach((l) => {
            if (l.blank) add(l.text ? fillBlank(l.text, ex.answer) : ex.answer, L, undefined, { who: l.who });
            else add(l.text, L, undefined, { who: l.who });
          });
          (ex.options || []).forEach((o) => add(o, L));
          break;
        case 'story':
          (ex.lines || []).forEach((l) => add(l.text, L, undefined, { who: l.who }));
          break;
        case 'fill':
          add(fillBlank(ex.sentence, ex.answer), L);
          break;
        case 'order':
          add(ex.full, L);
          break;
        case 'match':
          (ex.pairs || []).forEach(([ku]) => add(ku, L));
          break;
        case 'build':
          if (Array.isArray(ex.answer)) add(ex.answer.join(''), L);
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
let loaded = false;
let loading = null;
const listeners = new Set();

export function setAudioMap(rows) {
  const next = {};
  (rows || []).forEach((r) => {
    if (r && r.key && r.url) next[r.key] = r.url;
  });
  audioMap = next;
  loaded = true;
  listeners.forEach((fn) => fn(audioMap));
}

export function getAudioMap() {
  return audioMap;
}

export function subscribeAudio(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function audioUrlFor(text, { letter = false } = {}) {
  const key = letter ? letterKey(text) : audioKey(text);
  return key ? audioMap[key] || null : null;
}

export async function loadLessonAudio(supabase, { force = false } = {}) {
  if (!supabase) return audioMap;
  if (loaded && !force) return audioMap;
  if (loading && !force) return loading;
  loading = (async () => {
    try {
      const { data, error } = await supabase.from('lesson_audio').select('key,url').limit(5000);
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
