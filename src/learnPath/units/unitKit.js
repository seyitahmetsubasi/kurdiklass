// Amûrên hevpar ji bo unîteyên ku ji tabloya Seyit Ahmet tên (UNÎTE 5, 6, 7).
// Rêz û celebên rahênanan wek unîteya "Jiyana rojane" ne (intro, fill, translate,
// picture, match, order, build, typed); tenê bi destan nehatine rêzkirin, lê
// li gorî lîsteya peyvên her dersê bi rêzeke diyar tên çêkirin.
//
// Peyv: { id, ku, icon, sentence, picture? } — sentence: hevoka tabloyê bi valahî (___).

const VOWELS = 'aeêiîouûAEÊIÎOUÛ';
const isVowel = (c) => VOWELS.includes(c);

// Kîteyên peyvekê (ji bo rahênana "build"): "dixwazim" → ['di', 'xwa', 'zim'].
// "xw" wek dengekî tê hesibandin. Peyvên bi valahî: her peyv perçeyek e.
export function syllables(ku) {
  if (/\s/.test(ku)) return ku.split(/\s+/);
  const units = [];
  for (let i = 0; i < ku.length; i += 1) {
    if (ku.slice(i, i + 2).toLowerCase() === 'xw') {
      units.push(ku.slice(i, i + 2));
      i += 1;
    } else units.push(ku[i]);
  }
  const vIdx = units.map((u, i) => (isVowel(u) ? i : -1)).filter((i) => i >= 0);
  if (vIdx.length < 2) return [ku];
  const cuts = [];
  for (let k = 0; k < vIdx.length - 1; k += 1) {
    const between = vIdx[k + 1] - vIdx[k] - 1;
    // Yek dengdar: berî wê; zêdetir: berî ya dawî; tune: di navbera dengdêran de.
    cuts.push(between === 0 ? vIdx[k + 1] : vIdx[k + 1] - 1);
  }
  const out = [];
  let start = 0;
  cuts.forEach((c) => {
    out.push(units.slice(start, c).join(''));
    start = c;
  });
  out.push(units.slice(start).join(''));
  return out.filter(Boolean);
}

const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const norm = (s) => String(s).toLocaleLowerCase('tr').replace(/[.,!?;:"“”]/g, '');

export function makeKit(rawWords) {
  const words = rawWords.map((w) => ({ parts: syllables(w.ku), ...w }));
  const isKitField = (k) => ['cat', 'alt', 'confuse', 'who', 'asker', 'tone', 'full'].includes(k);
  const byId = new Map(words.map((w) => [w.id, w]));
  if (byId.size !== words.length) throw new Error('id dubare');

  // Hevoka tevahî: valahî bi peyvê tê dagirtin. Peyva bi dengdêrê diqede +
  // paşgira bi dengdêrê: "y" (çente + ê → çenteyê). Destpêka hevokê: tîpa mezin.
  function fullSentence(id) {
    const w = byId.get(id);
    if (w.full) return w.full;
    const after = w.sentence.slice(w.sentence.indexOf('___') + 3);
    // "î" berî "y" wek xwe dimîne: avjenî + yê → avjenîyê, hobî + ya → hobîya (Seyit Ahmet, 2026-12-25).
    const join = /[aeêiîouû]$/.test(w.ku) && /^[aeêiîouû]/.test(after) ? `${w.ku}y` : w.ku;
    const out = w.sentence.replace('___', join);
    return w.sentence.startsWith('___') ? cap(out) : out;
  }

  const sc = (id, tone) => {
    const w = byId.get(id);
    return w.picture ? { icon: w.icon, picture: w.picture, tone } : { icon: w.icon, tone };
  };
  const intro = (id, who, tone = 'day') => ({
    type: 'intro',
    word: id,
    scene: sc(id, tone),
    lines: [{ who, text: fullSentence(id), s: id }]
  });
  const rot = (arr, k) => arr.map((_, i) => arr[(i + k) % arr.length]);
  const fill = (id, others, k = 0) => ({ type: 'fill', word: id, options: rot([id, ...others], k) });
  const tr = (dir, id, others, k = 0) => ({ type: 'translate', dir, word: id, options: rot([id, ...others], k) });
  const pict = (id, others, k = 0) => ({ type: 'picture', word: id, options: rot([id, ...others], k) });
  const match = (...ids) => ({ type: 'match', words: ids });
  const order = (id, extra) => ({ type: 'order', word: id, text: fullSentence(id), s: id, extra });
  const build = (id, extra) => ({ type: 'build', word: id, tiles: [...byId.get(id).parts].reverse().concat(extra) });

  // Peyvên din ji bo vebijarkan: ne heman nivîs, ne heman peyv.
  const others = (id, pool, n, seed) => {
    const ku = byId.get(id).ku.toLocaleLowerCase('tr');
    const cand = pool.filter((x) => x !== id && byId.get(x).ku.toLocaleLowerCase('tr') !== ku);
    const out = [];
    for (let i = 0; out.length < n && i < cand.length * 2; i += 1) {
      const c = cand[(seed + i) % cand.length];
      if (!out.includes(c)) out.push(c);
    }
    return out;
  };
  // Du peyvên zêde ji bo bankeya peyvan: ji hevokên din, ne di vê hevokê de.
  const extras = (id, pool, seed) => {
    const own = new Set(fullSentence(id).split(/\s+/).map(norm));
    const cand = [];
    pool
      .filter((x) => x !== id)
      .forEach((x) =>
        fullSentence(x)
          .split(/\s+/)
          .map((t) => t.replace(/[.,!?;:"“”]/g, ''))
          .forEach((t) => {
            if (t && t.length > 1 && !own.has(norm(t)) && !cand.some((c) => norm(c) === norm(t))) cand.push(t);
          })
      );
    return [cand[seed % cand.length], cand[(seed + 3) % cand.length]].filter((t, i, a) => t && a.indexOf(t) === i);
  };
  const uniq = (ids) => {
    const seen = new Set();
    return ids.filter((id) => {
      const k = byId.get(id).ku.toLocaleLowerCase('tr');
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    });
  };

  // Dersek ji lîsteya peyvan. Rêz: ji bo her du-sê peyvan danasîn + werger/wêne,
  // paşê hevokên valahiyê; di dawiyê de cotkirin, rêzkirina hevokê, avakirin û
  // wergera berevajî. `speakers`: kî hevokên danasînê dibêje (li dû hev).
  // `typed`: peyvek ku dê bi nivîsandinê were pirsîn (ne di dersa yekem de).
  // Vebijarkên hevoka valahiyê: `alt` a peyvê (bi destan), an jî peyvên mijareke
  // din (cat) ku di wê hevokê de bi wate an rêzimanê li hev nayên. Peyvên dersên
  // berê pêşî tên.
  const fillOthers = (id, prev, seed) => {
    const w = byId.get(id);
    if (w.alt) return w.alt;
    const avoid = new Set([id, ...(w.confuse || [])]);
    const ku = w.ku.toLocaleLowerCase('tr');
    const ok = (x) => !avoid.has(x.id) && x.cat !== w.cat && x.ku.toLocaleLowerCase('tr') !== ku && !(x.confuse || []).includes(id);
    const before = uniq(prev).map((x) => byId.get(x)).filter(ok);
    const rest = words.filter((x) => ok(x) && !before.includes(x));
    const cand = [...before, ...rest];
    // Peyvên dersên berê pêşî; paşê yên din, bi rêzeke belavkirî (ne her car heman peyv).
    const pick = (k) => (k < before.length ? before[k] : rest[(k * 7 + id.length) % rest.length]);
    const a = pick(seed % (before.length + rest.length));
    let k = seed + 3;
    let b = pick(k % (before.length + rest.length));
    while ((b === a || b.ku === a.ku) && k < seed + 40) {
      k += 1;
      b = pick(k % (before.length + rest.length));
    }
    return [a.id, b.id];
  };
  // Axaftvan: hevoka ku navê axaftvanê tê de ye ji aliyê yê din ve tê gotin.
  const NAMES = { barin: 'Barîn', ciyager: 'Çiyager', roza: 'Roza', rojin: 'Rojîn', dayik: 'Dayik' };
  const speakerFor = (id, speakers, n) => {
    const w = byId.get(id);
    if (w.who) return w.who;
    const text = fullSentence(id);
    for (let k = 0; k < speakers.length; k += 1) {
      const who = speakers[(n + k) % speakers.length];
      if (!text.includes(NAMES[who] || '§')) return who;
    }
    return speakers[n % speakers.length];
  };

  function lesson({ id, title, icon, ids, speakers = ['barin', 'ciyager'], tone = 'day', typed, typedMode = 'word', prev = [] }) {
    const ex = [];
    let n = 0;
    const pool = uniq([...ids, ...prev]);
    for (let i = 0; i < ids.length; i += 3) {
      const chunk = ids.slice(i, i + 3);
      chunk.forEach((w) => {
        const e = intro(w, speakerFor(w, speakers, n), byId.get(w).tone || tone);
        // asker: kesê ku pirsa zêde dike, mînak firoşkar (Seyit Ahmet, 2026-12-26).
        if (byId.get(w).asker) e.asker = byId.get(w).asker;
        ex.push(e);
        n += 1;
      });
      const first = chunk[0];
      if (byId.get(first).picture) ex.push(pict(first, others(first, pool, 2, i), i % 3));
      else ex.push(tr('ku-x', first, others(first, pool, 2, i + 1), (i + 1) % 3));
      chunk.forEach((w, j) => {
        if (byId.get(w).sentence) ex.push(fill(w, fillOthers(w, prev, i + j + 2), (i + j) % 3));
      });
    }
    const mids = uniq(ids);
    if (mids.length >= 3) ex.push(match(...mids.slice(0, 5)));
    const withSent = ids.filter((w) => fullSentence(w).split(/\s+/).length >= 3);
    [withSent[1], withSent[withSent.length - 1]]
      .filter((w, i, a) => w && a.indexOf(w) === i)
      .forEach((w, k) => ex.push(order(w, extras(w, ids.length > 1 ? ids : pool, k + 1))));
    const buildable = ids.filter((w) => !/\s/.test(byId.get(w).ku) && byId.get(w).parts.length >= 3);
    const bw = buildable[buildable.length - 1];
    if (bw) {
      const own = byId.get(bw).parts;
      const extra = [...ids.map((x) => byId.get(x)), ...words].find((x) => x.id !== bw && x.parts.length >= 2 && !own.includes(x.parts[0]));
      ex.push(build(bw, [extra ? extra.parts[0] : 'ne']));
    }
    const last = ids[ids.length - 1];
    if (ids.length > 1) ex.push(tr('x-ku', last, others(last, pool, 2, 1), 2));
    if (mids.length > 5) ex.push(match(...mids.slice(-5)));
    else if (mids.length >= 4) ex.push(match(...[...mids.slice(1), ...uniq(prev).filter((p) => !mids.includes(p)).slice(0, 1)]));
    const out = { id, title, icon, exercises: ex };
    if (typed) out.typed = [{ after: ex.length - 1, mode: typedMode, word: typed }];
    return out;
  }

  // Diyaloga tabloyê (story) û pirsên têgihiştinê: bersiva rast rêza piştî pirsê ye.
  function storyLessons({ lines, scene, at, orders = [] }) {
    const story = { type: 'story', scene: { ...scene, caption: 'story' }, lines };
    const plain = { icon: scene.icon, tone: scene.tone };
    if (scene.picture) plain.picture = scene.picture;
    const asks = at.map((qi, k) => {
      const answer = lines[qi + 1].text;
      const pool = lines.map((l) => l.text).filter((t, i) => t !== answer && i !== qi && Math.abs(i - qi) > 1);
      const wrong = [pool[(k * 2) % pool.length], pool[(k * 2 + 3) % pool.length]].filter((t, i, a) => a.indexOf(t) === i);
      return {
        type: 'dialogue',
        ask: 'reply',
        scene: plain,
        lines: [lines[qi], { who: lines[qi + 1].who, blank: true }],
        answer,
        choices: rot([answer, ...wrong], k % 3)
      };
    });
    return [story, ...asks, ...orders];
  }

  // Peyvên ji bo unîteyê: zeviyên alîkar ên vê amûrê (cat, alt, …) nayên derxistin.
  const publicWords = words.map((w) => Object.fromEntries(Object.entries(w).filter(([k]) => !isKitField(k))));
  return { words: publicWords, byId, fullSentence, intro, fill, tr, pict, match, order, build, lesson, storyLessons, rot };
}
