// UNÎTE Jiyana rojane: dersa yekem 10 lêkerên pelê "Deh Lêker" ên Seyit Ahmet in,
// paşê naveroka tabloyê ("UNÎTE 4 – JIYANA ROJANE") wek xwe.
import { describe, expect, test } from 'vitest';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import units, { unitLabel, unitNumber } from '../../src/learnPath/units';
import { LEARN_LANGS, localizeUnit } from '../../src/learnPath/i18n';
import { exerciseWordIds } from '../../src/learnPath/review';
import { fullSentence } from '../../src/learnPath/units/jiyana';

const unit = units.find((u) => u.id === 'jiyana');
const exercises = () => unit.lessons.flatMap((l) => l.exercises);
const file = (p) => fileURLToPath(new URL(`../../public${p}`, import.meta.url));

// Pelê "Deh Lêker": lêker, wateya Tirkî, mînaka axaftina rojane.
const DEH_LEKER = [
  ['bûn', 'olmak', 'Ez baş im.'],
  ['hebûn', 'sahip olmak, var olmak', 'Pirtûkek min heye. Pirtûkên min hene.'],
  ['kirin', 'yapmak, etmek', 'Tu çi dikî?'],
  ['çûn', 'gitmek', 'Ez diçim malê.'],
  ['hatin', 'gelmek', 'Tu kengî tê?'],
  ['gotin', 'söylemek, demek', 'Tu çi dibêjî?'],
  ['xwestin', 'istemek', 'Ez avê dixwazim.'],
  ['zanîn', 'bilmek', 'Ez Kurmancî dizanim.'],
  ['xwarin', 'yemek', 'Ez şîvê dixwim.'],
  ['vexwarin', 'içmek', 'Ez avê vedixwim.']
];

// Hin peyv û hevokên tabloyê (Peyv, Hîndarî - Hevoksazî), ji her komê.
const SHEET = [
  ['radibim', 'Ez her sibeh zû ___.'],
  ['temaşe dikin', 'Em êvarê li televîzyonê ___.'],
  ['radikevim', 'Ez her şev saet di yazdehan de ___.'],
  ['naçim', 'Ez îro ___ zanîngehê, ez nexweş im.'],
  ['ranabe', 'Rojîn roja yekşemê zû ___.'],
  ['pênûs', 'Ez bi ___ê dinivîsim.'],
  ['zengil', '___ lê dide, ders dest pê dike.'],
  ['Barînê', 'Ez ___ dibînim.'],
  ['zarokan', 'Mamoste ___ dibîne.'],
  ['duşem', 'Îro ___ e, sibê sêşem e.'],
  ['sal', 'Di ___ekê de çar demsal hene.'],
  ['berbang', 'Di ___ê de roj hiltê.'],
  ['şev', 'Bi ___ stêrk xuya dikin.'],
  ['Adar', 'Newroz di meha ___ê de ye.'],
  ['Sibat', '___ meha duyem a salê ye.'],
  ['kêm', 'Saet pênc ___ çaryek e.'],
  ['zû', 'Dapîr her roj ___ radibe.'] // Rojîn roja yekşemê zû ranabe (2026-12-26)
];

const MONTHS = ['Adar', 'Nîsan', 'Gulan', 'Pûşper', 'Tîrmeh', 'Tebax', 'Îlon', 'Cotmeh', 'Mijdar', 'Berfanbar', 'Rêbendan', 'Sibat'];
const DAY_PARTS = ['berbang', 'beyanî', 'nîvro', 'berêvar', 'êvar', 'şev'];

describe('UNÎTE Jiyana rojane', () => {
  test('piştî Malbat tê û UNÎTE 4 ye', () => {
    const ids = units.map((u) => u.id);
    expect(ids.indexOf('jiyana')).toBe(ids.indexOf('malbat') + 1);
    expect(unit.numbered).toBeUndefined();
    expect(unitNumber('jiyana')).toBe(4);
    expect(unitLabel('jiyana', 'Jiyana rojane', 'UNÎTE')).toBe('UNÎTE 4');
  });

  test('dersa yekem 10 lêkerên "Deh Lêker" bi wate û mînakê ne', () => {
    const first = unit.lessons[0];
    const introduced = first.exercises.filter((e) => e.type === 'intro').map((e) => unit.words.find((w) => w.id === e.word));
    expect(introduced.map((w) => w.ku)).toEqual(DEH_LEKER.map(([ku]) => ku));
    const tr = localizeUnit(unit, 'TR').lessons[0].exercises.filter((e) => e.type === 'intro');
    tr.forEach((e, i) => {
      expect(e.meaning.toLocaleLowerCase('tr')).toBe(DEH_LEKER[i][1]);
      expect(e.lines[0].text).toBe(DEH_LEKER[i][2]);
      expect(e.lines[0].tr).toBeTruthy();
    });
  });

  test('peyv û hevokên tabloyê wek xwe ne', () => {
    SHEET.forEach(([ku, sentence]) => {
      const w = unit.words.find((x) => x.ku === ku);
      expect(w, ku).toBeTruthy();
      expect(w.sentence, ku).toBe(sentence);
    });
    expect(unit.words.filter((w) => w.sentence)).toHaveLength(98); // "qelem" derket (2026-12-26)
    MONTHS.concat(DAY_PARTS).forEach((ku) => expect(unit.words.some((w) => w.ku === ku), ku).toBe(true));
  });

  test('her peyv tê nasandin û her hevoka tabloyê rahênana valahiyê heye', () => {
    const introduced = new Set(exercises().filter((e) => e.type === 'intro').map((e) => e.word));
    const filled = new Set(exercises().filter((e) => e.type === 'fill').map((e) => e.word));
    unit.words.forEach((w) => {
      expect(introduced.has(w.id), w.ku).toBe(true);
      if (w.sentence) {
        expect(w.sentence, w.ku).toMatch(/___/);
        expect(filled.has(w.id), w.ku).toBe(true);
      }
    });
  });

  test('hevoka tevahî: valahî bi peyvê, destpêka hevokê bi tîpa mezin', () => {
    expect(fullSentence('cente')).toBe('Çenteyê min giran e.');
    expect(fullSentence('pirtuk')).toBe('Pirtûka min di çenteyê min de ye.');
    expect(fullSentence('kem')).toBe('Saet pênc kêm çaryek e.');
    expect(fullSentence('bun')).toBe('Ez baş im.');
  });

  test('vebijark: bersiv tê de ye, peyv di yekîneyê de ne', () => {
    const ids = new Set(unit.words.map((w) => w.id));
    exercises().forEach((e) => {
      [e.word, ...(e.options || []), ...(e.words || [])].filter(Boolean).forEach((id) => expect(ids.has(id), id).toBe(true));
      if (e.options && e.word) expect(e.options).toContain(e.word);
      if (e.choices) expect(e.choices).toContain(e.answer);
    });
  });

  test('diyaloga rawestgehê ya tabloyê bi rêz e (Barîn û Çiyager)', () => {
    const story = exercises().find((e) => e.type === 'story');
    expect(story.lines).toHaveLength(12);
    expect(story.lines[0].text).toBe('Beyanîbaş Barîn! Saet çend e?');
    expect(story.lines[11].text).toBe('Belê, zivistan e. Va ye, otobûs tê!');
    expect(new Set(story.lines.map((l) => l.who))).toEqual(new Set(['barin', 'ciyager']));
    expect(exerciseWordIds(story)).toEqual([]);
  });

  test.each(LEARN_LANGS)('bi %s: wate, armanc û werger hene', (lang) => {
    const lu = localizeUnit(unit, lang);
    expect(lu.lessons).toHaveLength(15);
    lu.lessons.forEach((l) => expect(l.subtitle || l.title, l.id).toBeTruthy());
    const T = unit.text[lang];
    unit.words.forEach((w) => expect(T.meanings[w.id], `${lang} ${w.id}`).toBeTruthy());
    if (lang !== 'KU') {
      unit.words.forEach((w) => expect(T.sentences[w.id], `${lang} ${w.id}`).toBeTruthy());
      lu.lessons.flatMap((l) => l.exercises).forEach((e) => {
        if (e.type === 'fill' || e.type === 'order') expect(e.translation, `${lang} ${e.full || e.sentence}`).toBeTruthy();
        (e.lines || []).filter((x) => !x.blank).forEach((x) => expect(x.tr, `${lang} ${x.text}`).toBeTruthy());
      });
    }
  });

  test('wêneyên ku hatine bikaranîn hene', () => {
    unit.words.filter((w) => w.picture).forEach((w) => expect(existsSync(file(w.picture)), w.picture).toBe(true));
    const story = exercises().find((e) => e.type === 'story');
    expect(existsSync(file(story.scene.picture))).toBe(true);
  });
});
