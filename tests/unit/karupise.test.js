// UNÎTE Kar û pîşe: naverok wek tabloya Seyit Ahmet ("UNÎTE 2 – KAR Û PÎŞE").
import { describe, expect, test } from 'vitest';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import units, { unitLabel, unitNumber } from '../../src/learnPath/units';
import { LEARN_LANGS, localizeUnit, orderWords } from '../../src/learnPath/i18n';
import { exerciseWordIds, reviewPool } from '../../src/learnPath/review';
import { isAnswerCorrect } from '../../src/learnPath/LearnPath.jsx';

// Rahênanên hevokên zêde (moreKit, 2026-12-24) ne ji diyaloga tabloyê ne.
const isMore = (e) => (e.lines || []).some((l) => /^z[qnx]_/.test(l.t || ''));

const unit = units.find((u) => u.id === 'karupise');
const exercises = () => unit.lessons.flatMap((l) => l.exercises);

// Peyv û hevokên tabloyê (Peyv, Hîndarî - Hevoksazî).
const SHEET = [
  ['yek', 'Ez tenê ___ dixwazim.'],
  ['du', 'Li vir ___ pirtûk hene.'],
  ['sê', 'Li vir ___ kursî hene.'],
  ['bijîşk', 'Ew ___ e.'],
  ['endazyar', 'Bapîrê min ___ e.'], // Seyit Ahmet (2026-12-23): bapîr endazyar e, bav ajokar e
  ['karker', 'Ez ___ im.'],
  ['dibistan', 'Ev ___ nû ye.'],
  ['nexweşxane', 'Ev ___ mezin e.'],
  ['dikan', 'Ev ___ vekirî ye.'],
  ['heye', 'Li vir maseyek ___.'],
  ['hene', 'Li vir du pênûs ___.'],
  ['tune', 'Li vir av ___ ye.']
];

const DIALOGUE = [
  'Barîn, tu çi karî dikî?',
  'Ez bijîşk im.',
  'Tu li ku dixebitî?',
  'Ez li nexweşxaneyê dixebitim. Lê tu?',
  'Ez mamoste me. Ez li dibistanê dixebitim.',
  'Li dibistana we çend mamoste hene?',
  'Deh mamoste hene.',
  'Li vir cihek heye, em rûnin?',
  'Belê, heye, dibe.'
];

describe('UNÎTE Kar û pîşe', () => {
  test('piştî Hevnasîn tê û UNÎTE 2 ye', () => {
    const ids = units.map((u) => u.id);
    expect(ids.indexOf('karupise')).toBe(ids.indexOf('hevnasin') + 1);
    expect(unit.numbered).toBeUndefined();
    expect(unitNumber('karupise')).toBe(2);
    expect(unitLabel('karupise', 'Kar û pîşe', 'UNÎTE')).toBe('UNÎTE 2');
  });

  test('peyv û hevokên tabloyê wek xwe ne', () => {
    expect(unit.words.filter((w) => w.sentence).map((w) => [w.ku, w.sentence])).toEqual(SHEET);
  });

  test('her peyv rahênana hevoksaziyê heye', () => {
    const filled = new Set(exercises().filter((e) => e.type === 'fill').map((e) => e.word));
    unit.words.filter((w) => w.sentence).forEach((w) => expect(filled.has(w.id), w.ku).toBe(true));
  });

  test('hejmar 1–10, 11–19 û dehan heta 100 (dozdeh, nod)', () => {
    const nums = new Map([['yek', 1], ['du', 2], ['sê', 3]]);
    unit.words.filter((w) => w.number).forEach((w) => nums.set(w.ku, w.number));
    const want = [...Array.from({ length: 20 }, (_, i) => i + 1), 30, 40, 50, 60, 70, 80, 90, 100];
    expect([...nums.values()].sort((a, b) => a - b)).toEqual(want);
    expect(nums.get('dozdeh')).toBe(12);
    expect(nums.get('nod')).toBe(90);
    // Her hejmara nû bi kartê "Peyva nû" tê nasandin.
    const introduced = new Set(exercises().filter((e) => e.type === 'intro').map((e) => e.word));
    unit.words.filter((w) => w.number).forEach((w) => expect(introduced.has(w.id), w.ku).toBe(true));
    const ids = unit.lessons.map((l) => l.id);
    expect(ids.slice(0, 3)).toEqual(['karupise-1', 'karupise-deh', 'karupise-sed']);
  });

  test('diyaloga anîmasyonê tevahî û bi rêz e (Barîn û Çiyager)', () => {
    const story = exercises().find((e) => e.type === 'story');
    expect(story.lines.map((l) => l.text)).toEqual(DIALOGUE);
    expect(new Set(story.lines.map((l) => l.who))).toEqual(new Set(['barin', 'ciyager']));
    expect(exerciseWordIds(story)).toEqual([]);
  });

  test('bersivên pirsên têgihiştinê ji diyalogê ne', () => {
    exercises()
      .filter((e) => e.choices && !isMore(e))
      .forEach((e) => e.choices.forEach((c) => expect(DIALOGUE).toContain(c)));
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
      // Çeldirîner peyvên bersivê nînin, da ku tenê rêzek rast hebe.
      (e.extra || []).forEach((x) => expect(orderWords(e.text), `${e.text}: ${x}`).not.toContain(x));
    });
  });

  test('rahênana rêzkirinê: tenê rêza rast qebûl dibe', () => {
    const ex = localizeUnit(unit, 'TR').lessons[0].exercises.find((e) => e.type === 'order');
    expect(ex.answer).toEqual(['Li', 'vir', 'sê', 'kursî', 'hene']);
    expect(ex.full).toBe('Li vir sê kursî hene.');
    expect(ex.translation).toBe('Burada üç sandalye var.');
    const idx = (words) => words.map((w) => ex.tiles.indexOf(w));
    expect(isAnswerCorrect(ex, idx(ex.answer))).toBe(true);
    expect(isAnswerCorrect(ex, idx(['Li', 'vir', 'du', 'kursî', 'hene']))).toBe(false);
    expect(isAnswerCorrect(ex, idx(['vir', 'Li', 'sê', 'kursî', 'hene']))).toBe(false);
    expect(isAnswerCorrect(ex, null)).toBe(false);
    // Kurmancî: werger tune, wêne tê nîşandan.
    const ku = localizeUnit(unit, 'KU').lessons[0].exercises.find((e) => e.type === 'order');
    expect(ku.translation).toBe('');
    expect(ku.picture).toBe('/karupise/se.webp');
  });

  test('dubarekirina peyvan hevokan jî dikare bipirse', () => {
    const pool = reviewPool([unit]);
    expect(pool.has('karupise:nexwesxane')).toBe(true);
    expect(pool.has('karupise:tune')).toBe(true);
  });

  test.each(LEARN_LANGS)('%s: hevok, werger û wêne amade ne', (lang) => {
    const lu = localizeUnit(unit, lang);
    const exs = lu.lessons.flatMap((l) => l.exercises);
    exs.filter((e) => e.type === 'fill').forEach((e) => {
      expect(e.sentence).toMatch(/___/);
      if (lang === 'KU') expect(e.translation).toBe('');
      else expect(e.translation.trim()).not.toBe('');
    });
    lu.lessons.forEach((l) => expect(l.subtitle.trim(), `${lang} ${l.id}`).not.toBe(''));
    const story = exs.find((e) => e.type === 'story');
    expect(story.scene.caption.trim()).not.toBe('');
    story.lines.forEach((l) => (lang === 'KU' ? expect(l.tr).toBeUndefined() : expect(l.tr).toBeTruthy()));
    exs.filter((e) => e.type === 'intro' || e.type === 'dialogue').forEach((e) =>
      e.lines.filter((l) => !l.blank).forEach((l) =>
        lang === 'KU' ? expect(l.tr).toBeUndefined() : expect(l.tr, `${lang} ${l.text}`).toBeTruthy()
      )
    );
  });

  test('her peyv û sahne wêneyeke SVG di public/karupise de heye', () => {
    const file = (p) => fileURLToPath(new URL(`../../public${p}`, import.meta.url));
    unit.words.forEach((w) => {
      expect(w.picture, w.ku).toMatch(/^\/karupise\/\w+\.(svg|webp)$/);
      expect(existsSync(file(w.picture)), w.picture).toBe(true);
    });
    const story = exercises().find((e) => e.type === 'story');
    expect(existsSync(file(story.scene.picture))).toBe(true);
  });
});
