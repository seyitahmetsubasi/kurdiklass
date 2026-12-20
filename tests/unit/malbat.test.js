// UNÎTE Malbat: naverok wek tabloya Seyit Ahmet ("UNÎTE 3 – MALBAT") + peyvên ku wî xwestin.
import { describe, expect, test } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import units, { unitLabel, unitNumber } from '../../src/learnPath/units';
import { LEARN_LANGS, localizeUnit, orderWords } from '../../src/learnPath/i18n';
import { exerciseWordIds, reviewPool } from '../../src/learnPath/review';
import { isAnswerCorrect } from '../../src/learnPath/LearnPath.jsx';

const unit = units.find((u) => u.id === 'malbat');
const exercises = () => unit.lessons.flatMap((l) => l.exercises);
const file = (p) => fileURLToPath(new URL(`../../public${p}`, import.meta.url));

// Peyv û hevokên tabloyê (Peyv, Hîndarî - Hevoksazî).
const SHEET = [
  ['dayik', 'Ew ___ e.'],
  ['bav', 'Ez ___ im.'],
  ['xwişk', 'Em du ___ in.'],
  ['çav', '___ên wê şîn in.'],
  ['reş', 'Porê wê ___ e.'],
  ['dirêj', 'Birayê min ___ e.']
];

// Peyvên ku Seyit Ahmet di peyamê de nivîsîn.
const ASKED = ['dapîr', 'bapîr', 'dayik', 'bav', 'xwişk', 'bira', 'xal', 'xaltî', 'ap', 'met', 'pismam', 'dotmam'];

const DIALOGUE = [
  'Barîn, ev kî ye?',
  'Ev diya min e.',
  'Navê wê çi ye?',
  'Navê wê Xecê ye.',
  'Ev zilam kî ye?',
  'Ev bavê min e.',
  'Xwişka te heye?',
  'Erê, xwişkeke min heye. Navê wê Rojîn e.',
  'Ew keseke çawa ye?',
  'Porê wê reş e û çavên wê şîn in. Ew yeka gelekî xweşik û baş e.'
];

describe('UNÎTE Malbat', () => {
  test('piştî Kar û pîşe tê û UNÎTE 3 ye', () => {
    const ids = units.map((u) => u.id);
    expect(ids.indexOf('malbat')).toBe(ids.indexOf('karupise') + 1);
    expect(unit.numbered).toBeUndefined();
    expect(unitNumber('malbat')).toBe(3);
    expect(unitLabel('malbat', 'Malbat', 'UNÎTE')).toBe('UNÎTE 3');
  });

  test('peyv û hevokên tabloyê wek xwe ne', () => {
    const sheetWords = SHEET.map(([w]) => w);
    expect(unit.words.filter((w) => sheetWords.includes(w.ku)).map((w) => [w.ku, w.sentence])).toEqual(SHEET);
  });

  test('hemû peyvên ku hatin xwestin hene û tên nasandin', () => {
    const kus = unit.words.map((w) => w.ku);
    ASKED.forEach((w) => expect(kus, w).toContain(w));
    const introduced = new Set(exercises().filter((e) => e.type === 'intro').map((e) => e.word));
    unit.words.forEach((w) => expect(introduced.has(w.id), w.ku).toBe(true));
  });

  test('her peyv hevokek bi valahî û rahênana hevoksaziyê heye', () => {
    const filled = new Set(exercises().filter((e) => e.type === 'fill').map((e) => e.word));
    unit.words.forEach((w) => {
      expect(w.sentence, w.ku).toMatch(/___/);
      expect(filled.has(w.id), w.ku).toBe(true);
    });
  });

  test('diyaloga anîmasyonê tevahî û bi rêz e (Barîn û Çiyager)', () => {
    const story = exercises().find((e) => e.type === 'story');
    expect(story.lines.map((l) => l.text)).toEqual(DIALOGUE);
    expect(new Set(story.lines.map((l) => l.who))).toEqual(new Set(['barin', 'ciyager']));
    expect(exerciseWordIds(story)).toEqual([]);
  });

  test('pirsên bi bersiva tevahî: bersiv di nav vebijarkan de ye', () => {
    const qs = exercises().filter((e) => e.choices);
    expect(qs.length).toBeGreaterThanOrEqual(8);
    qs.forEach((e) => {
      expect(e.choices).toContain(e.answer);
      expect(new Set(e.choices).size).toBe(e.choices.length);
    });
    // Pirsên piştî diyalogê: bersiv ji diyalogê ne.
    const after = unit.lessons.find((l) => l.id === 'malbat-6').exercises.filter((e) => e.choices);
    after.forEach((e) => e.choices.forEach((c) => expect(DIALOGUE).toContain(c)));
  });

  test('hevokên rêzkirinê tenê peyvên unîteyê bi kar tînin', () => {
    const tok = (t) => t.toLocaleLowerCase('ku').match(/\p{L}+/gu) || [];
    const vocab = new Set();
    unit.words.forEach((w) => tok(w.ku).forEach((x) => vocab.add(x)));
    exercises().forEach((x) => (x.lines || []).forEach((l) => l.text && tok(l.text).forEach((y) => vocab.add(y))));
    const orders = exercises().filter((e) => e.type === 'order');
    expect(orders.length).toBeGreaterThanOrEqual(8);
    orders.forEach((e) => {
      tok(e.text).forEach((x) => expect(vocab.has(x), `${e.text}: ${x}`).toBe(true));
      (e.extra || []).forEach((x) => expect(orderWords(e.text), `${e.text}: ${x}`).not.toContain(x));
    });
  });

  test('rahênana rêzkirinê: tenê rêza rast qebûl dibe', () => {
    const ex = localizeUnit(unit, 'TR').lessons[0].exercises.find((e) => e.type === 'order');
    expect(ex.answer).toEqual(['Ev', 'bavê', 'min', 'e']);
    expect(ex.translation).toBe('Bu benim babam.');
    const idx = (words) => words.map((w) => ex.tiles.indexOf(w));
    expect(isAnswerCorrect(ex, idx(ex.answer))).toBe(true);
    expect(isAnswerCorrect(ex, idx(['Ev', 'diya', 'min', 'e']))).toBe(false);
  });

  test('dubarekirina peyvan peyvên malbatê dipirse', () => {
    const pool = reviewPool([unit]);
    ['dapir', 'xal', 'xalti', 'pismam', 'dotmam'].forEach((id) => expect(pool.has(`malbat:${id}`), id).toBe(true));
  });

  test.each(LEARN_LANGS)('%s: wate, hevok, werger û rêber amade ne', (lang) => {
    const lu = localizeUnit(unit, lang);
    const exs = lu.lessons.flatMap((l) => l.exercises);
    const T = unit.text[lang];
    expect(T, lang).toBeTruthy();
    // Her ziman nivîsên xwe hene (ne EN ya ku li şûna wê tê).
    unit.words.forEach((w) => expect(T.meanings[w.id], `${lang} ${w.id}`).toBeTruthy());
    unit.lessons.forEach((l) => expect(T.lessons[l.id], `${lang} ${l.id}`).toBeTruthy());
    exs.filter((e) => e.type === 'fill').forEach((e) => {
      expect(e.sentence).toMatch(/___/);
      if (lang === 'KU') expect(e.translation).toBe('');
      else expect(e.translation.trim()).not.toBe('');
    });
    if (lang !== 'KU') {
      unit.words.forEach((w) => expect(T.sentences[w.id], `${lang} ${w.id}`).toBeTruthy());
      exercises().forEach((e) =>
        [...(e.lines || []), e].forEach((l) => l.t && expect(T.lines[l.t], `${lang} ${l.t}`).toBeTruthy())
      );
    }
    const story = exs.find((e) => e.type === 'story');
    expect(story.scene.caption.trim()).not.toBe('');
    exs.filter((e) => e.type === 'intro' || e.type === 'dialogue' || e.type === 'story').forEach((e) =>
      e.lines.filter((l) => !l.blank).forEach((l) =>
        lang === 'KU' ? expect(l.tr).toBeUndefined() : expect(l.tr, `${lang} ${l.text}`).toBeTruthy()
      )
    );
    expect(lu.guide.map((g) => g.id)).toEqual(['izafe', 'xizm', 'pismam', 'danasin']);
  });

  test('her peyv û sahne wêneyeke SVG di public/malbat de heye, bê dil (kalp)', () => {
    const pics = new Set(unit.words.map((w) => w.picture));
    exercises().forEach((e) => e.scene?.picture && pics.add(e.scene.picture));
    pics.forEach((p) => {
      expect(p).toMatch(/^\/malbat\/\w+\.(svg|webp)$/);
      expect(existsSync(file(p)), p).toBe(true);
      if (!p.endsWith('.svg')) return;
      // Daneyên wêneyan (base64) nayên kontrolkirin, tenê nivîs û şeklên SVG.
      const svg = readFileSync(file(p), 'utf8').replace(/base64,[A-Za-z0-9+/=]+/g, '');
      expect(svg, p).not.toMatch(/heart|kalp|❤|♥/i);
    });
  });

  test('sahneya diyalogê wêneyê ku bikarhêner şandiye ye (Barîn û Çiyager)', () => {
    const story = exercises().find((e) => e.type === 'story');
    expect(story.scene.picture).toBe('/malbat/wene.webp');
    expect(existsSync(file(story.scene.picture))).toBe(true);
  });

  test('"Ew kurê xalê min e" wêneyê xal û kurê wî nîşan dide, ne tenê xal', () => {
    const ex = localizeUnit(unit, 'KU')
      .lessons.flatMap((l) => l.exercises)
      .find((e) => e.type === 'order' && e.full === 'Ew kurê xalê min e.');
    expect(ex.picture).toBe('/malbat/kurxal.webp');
    expect(existsSync(file(ex.picture))).toBe(true);
  });
});
