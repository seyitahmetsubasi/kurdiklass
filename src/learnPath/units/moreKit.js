// Hevokên zêde ji bo peyvên unîteyan (2026-12-24). Pêşî ji bo Jiyana rojane hate çêkirin
// (./jiyana.more.js), paşê ji bo unîteyên din jî (Seyit Ahmet: "alfabe dahil diğer
// ünitelere de bu şekilde ekleme yapalım", "Başla").
//
// Tenê tişt LI DAWIYÊ tên zêdekirin: rêzên nû li dawîya danasîna peyvê, rahênanên nû li
// dawîya dersê. Wisa cih (index) û dengên heyî yên rahênan û rêzan naguherin, û guhertinên
// rêveber (unit.<id>.line.<ders>.<rahênan>.<rêz>) li cihê xwe dimînin.
//
// Daneyên peyvê: { idPeyvê: [pirs, pirs TR, pirs EN, neyînî, neyînî TR, neyînî EN] }.
// Wergerên din: { ZIMAN: { idPeyvê: [pirs, neyînî] } }.

export const MORE_Q = (id) => `zq_${id}`;
export const MORE_N = (id) => `zn_${id}`;
export const MORE_A = (id) => `za_${id}`;
export const EXTRA_KEY = (id) => `zx_${id}`;

const rot = (arr, k) => arr.map((_, i) => arr[(i + k) % arr.length]);
const otherWho = (who) => (who === 'barin' ? 'ciyager' : 'barin');
const moreWords = (s) => s.replace(/[.,!?;:"“”]/g, '').split(/\s+/).filter(Boolean);

function ensureLines(text, lang) {
  if (!text[lang]) text[lang] = {};
  const T = text[lang];
  T.lines = { ...(T.lines || {}) };
  return T.lines;
}

// Wergerên hevokên zêde dixe text.<ziman>.lines (mifte: zq_<id>, zn_<id>).
export function addMoreTexts(text, more, i18n = {}) {
  [['TR', 1, 4], ['EN', 2, 5]].forEach(([lang, qi, ni]) => {
    const L = ensureLines(text, lang);
    Object.entries(more).forEach(([id, m]) => {
      L[MORE_Q(id)] = m[qi];
      L[MORE_N(id)] = m[ni];
    });
  });
  Object.entries(i18n).forEach(([lang, rows]) => {
    const L = ensureLines(text, lang);
    Object.entries(rows).forEach(([id, [q, n]]) => {
      L[MORE_Q(id)] = q;
      L[MORE_N(id)] = n;
    });
  });
}

// Axaftvan: A = yê rêza dawîn a danasînê (ew bersiva neyînî dide), B = axaftvanekî din ê
// heman danasînê (ew dipirse), yan jî heke tune be: Barîn ↔ Çiyager. Danasîna bê rêz:
// Barîn û Çiyager li dû hev.
function speakersOf(e, n) {
  const ls = (e.lines || []).filter((l) => l.who);
  if (!ls.length) {
    const a = n % 2 ? 'ciyager' : 'barin';
    return { a, b: otherWho(a) };
  }
  const a = ls[ls.length - 1].who;
  // e.asker: kesê ku dipirse dema ew ne yê din ê diyalogê ye (mînak Delal ji Çiyager re dibêje).
  if (e.asker) return { a, b: e.asker };
  const other = ls.find((l) => l.who !== a);
  return { a, b: other ? other.who : otherWho(a) };
}

// (1) Danasîna peyvê: du rêz tên zêdekirin (B dipirse, A bi neyînî bersiv dide).
// (2) Li dawîya dersê: "bersiva rast hilbijêre" ji bo peyva yekem, rêzkirina pirsekê û
// "bersiva rast" ji bo peyva dawîn (dersên bi 3+ peyvan). Dersên bi 1–2 peyvan: ji bo her
// peyvê "bersiva rast"; bersivên şaş ji peyvên din ên unîteyê tên.
export function applyMore(unit, more) {
  const unitIds = [];
  unit.lessons.forEach((l) => l.exercises.forEach((e) => {
    if (e.type === 'intro' && more[e.word] && !unitIds.includes(e.word)) unitIds.push(e.word);
  }));
  unit.lessons.forEach((lesson) => {
    const ids = [];
    const speaker = {};
    lesson.exercises.forEach((e) => {
      if (e.type !== 'intro' || !more[e.word] || speaker[e.word]) return;
      const { a, b } = speakersOf(e, ids.length);
      speaker[e.word] = { a, b, scene: e.scene || {} };
      ids.push(e.word);
      e.lines = [
        ...(e.lines || []),
        { who: b, text: more[e.word][0], t: MORE_Q(e.word) },
        { who: a, text: more[e.word][3], t: MORE_N(e.word) }
      ];
    });
    if (!ids.length) return;
    const pool = ids.length >= 3 ? ids : unitIds;
    const reply = (id, k) => {
      const { a, b, scene } = speaker[id];
      const answer = more[id][3];
      const others = pool.filter((x) => x !== id).map((x) => more[x][3]);
      const wrong = [others[k % others.length], others[(k + 2) % others.length]].filter((t, i, arr) => t !== answer && arr.indexOf(t) === i);
      return {
        type: 'dialogue',
        ask: 'reply',
        scene: { icon: scene.icon, tone: scene.tone, ...(scene.picture ? { picture: scene.picture } : {}) },
        lines: [{ who: b, text: more[id][0], t: MORE_Q(id) }, { who: a, blank: true }],
        answer,
        choices: rot([answer, ...wrong], k % 3)
      };
    };
    if (ids.length < 3) {
      ids.forEach((id, i) => lesson.exercises.push(reply(id, i)));
      return;
    }
    const first = ids[0];
    const last = ids[ids.length - 1];
    // Ji bo rêzkirinê: pirseke yek-hevokî, bê nîşana jêgirtinê, bi kêmî 3 peyvan.
    const orderable = ids.filter((x) => x !== first && x !== last && !/["“”]/.test(more[x][0]) && (more[x][0].match(/[.!?]/g) || []).length === 1 && moreWords(more[x][0]).length >= 3);
    const oid = orderable[Math.floor(orderable.length / 2)];
    lesson.exercises.push(reply(first, 0));
    if (oid) {
      const own = new Set(moreWords(more[oid][0]).map((w) => w.toLocaleLowerCase('tr')));
      const extra = ids
        .filter((x) => x !== oid)
        .flatMap((x) => moreWords(more[x][0]))
        .filter((w, i, arr) => w.length > 1 && !own.has(w.toLocaleLowerCase('tr')) && arr.indexOf(w) === i);
      lesson.exercises.push({ type: 'order', word: oid, text: more[oid][0], t: MORE_Q(oid), extra: [extra[0], extra[3] || extra[1]].filter(Boolean) });
    }
    lesson.exercises.push(reply(last, 1));
  });
}

// Alfabe: ji bo her peyva tîpê hevokeke pir kurt (bê pirs û neyînî). Ew wek rêza sêyem a
// danasînê tê: yê ku pirsî ("Ev çi ye?") hevokê dibêje. Daneyên: { id: [ku, TR, EN] },
// wergerên din { ZIMAN: { id: hevok } }.
export function applyShort(unit, text, short, i18n = {}) {
  unit.lessons.forEach((lesson) => lesson.exercises.forEach((e) => {
    if (e.type !== 'intro' || !short[e.word]) return;
    const { b } = speakersOf(e, 0);
    e.lines = [...(e.lines || []), { who: b, text: short[e.word][0], t: MORE_A(e.word) }];
  }));
  [['TR', 1], ['EN', 2]].forEach(([lang, i]) => {
    const L = ensureLines(text, lang);
    Object.entries(short).forEach(([id, s]) => { L[MORE_A(id)] = s[i]; });
  });
  Object.entries(i18n).forEach(([lang, rows]) => {
    const L = ensureLines(text, lang);
    Object.entries(rows).forEach(([id, s]) => { L[MORE_A(id)] = s; });
  });
}

// Axaftinên kurt ên zêde ji bo valahiyên unîteyê (mînak: Silav, Bi xatirê te, Oxir be;
// "bûn" bi hemû kesan). Her yek rahênaneke "bersiva rast hilbijêre" ye li dawîya dersê.
// { id, lesson, scene: {icon, tone, picture?}, ask: [who, ku, TR, EN], who, answer, wrong: [ku, ku] }
// an jî { id, intro, ask } (rêzeke danasînê).
// Wergerên din: { ZIMAN: { id: pirs } }.
export function applyExtra(unit, text, extras, i18n = {}) {
  extras.forEach((x, k) => {
    // { id, intro: idPeyvê, ask: [who, ku, TR, EN] }: rêzeke din li dawîya danasîna peyvê.
    if (x.intro) {
      const e = unit.lessons.flatMap((l) => l.exercises).find((ex) => ex.type === 'intro' && ex.word === x.intro);
      if (!e) throw new Error(`moreKit: danasîna ${x.intro} tune ye`);
      e.lines = [...(e.lines || []), { who: x.ask[0], text: x.ask[1], t: EXTRA_KEY(x.id) }];
      return;
    }
    const lesson = unit.lessons.find((l) => l.id === x.lesson);
    if (!lesson) throw new Error(`moreKit: dersa ${x.lesson} tune ye`);
    lesson.exercises.push({
      type: 'dialogue',
      ask: 'reply',
      scene: { ...x.scene },
      lines: [{ who: x.ask[0], text: x.ask[1], t: EXTRA_KEY(x.id) }, { who: x.who, blank: true }],
      answer: x.answer,
      choices: rot([x.answer, ...x.wrong], k % 3)
    });
  });
  [['TR', 2], ['EN', 3]].forEach(([lang, i]) => {
    const L = ensureLines(text, lang);
    extras.forEach((x) => { L[EXTRA_KEY(x.id)] = x.ask[i]; });
  });
  Object.entries(i18n).forEach(([lang, rows]) => {
    const L = ensureLines(text, lang);
    Object.entries(rows).forEach(([id, s]) => { L[EXTRA_KEY(id)] = s; });
  });
}
