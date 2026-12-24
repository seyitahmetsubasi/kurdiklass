// UNÎTE Hevnasîn: naverok wek tabloya Seyit Ahmet ("UNÎTE 1 – HEVNASÎN").
import { describe, expect, test } from 'vitest';
import units from '../../src/learnPath/units';
import { LEARN_LANGS, getLearnTexts, localizeUnit } from '../../src/learnPath/i18n';
import { exerciseWordIds, reviewPool } from '../../src/learnPath/review';
import { isAnswerCorrect } from '../../src/learnPath/LearnPath.jsx';

// Rahênanên hevokên zêde (moreKit, 2026-12-24) ne ji diyaloga tabloyê ne.
const isMore = (e) => (e.lines || []).some((l) => /^z[qnx]_/.test(l.t || ''));

const unit = units.find((u) => u.id === 'hevnasin');

// Peyv û hevokên tabloyê (Peyv, Hîndarî - Hevoksazî).
const SHEET = [
  ['nav', 'Ev ___ pir xweş e.'],
  ['heval', 'Em ___ in.'],
  ['bajar', 'Ev ___ mezin e.'],
  ['baş', 'Ez ___ im.'],
  ['spas', 'Zor ___!'],
  ['kêfxweş', 'Ez îro ___ im.'],
  ['mamoste', 'Ew ___ ye.'],
  ['pirtûk', 'Ev ___ kevn e.'],
  ['pênûs', 'Ev ___ sor e.']
];

const DIALOGUE = [
  'Silav! Navê te çi ye?',
  'Navê min Çiyager e. Navê te çi ye?',
  'Navê min Barîn e.',
  'Tu ji ku derê yî?',
  'Ez ji Semsûrê me. Tu çawa yî?',
  'Ez baş im, spas.',
  'Ev kî ye?',
  'Ew mamosteya me ye.',
  'Ev çi ye?',
  'Ev pirtûka me ye.'
];

describe('UNÎTE Hevnasîn', () => {
  test('piştî Silavdan tê', () => {
    const ids = units.map((u) => u.id);
    expect(ids.indexOf('hevnasin')).toBe(ids.indexOf('silavdan') + 1);
  });

  test('peyv û hevokên tabloyê wek xwe ne', () => {
    expect(unit.words.map((w) => [w.ku, w.sentence])).toEqual(SHEET);
    unit.words.forEach((w) => expect(w.icon, w.ku).toBeTruthy());
  });

  test('her peyv rahênana hevoksaziyê heye', () => {
    const filled = new Set(
      unit.lessons.flatMap((l) => l.exercises.filter((e) => e.type === 'fill').map((e) => e.word))
    );
    unit.words.forEach((w) => expect(filled.has(w.id), w.ku).toBe(true));
  });

  test('diyaloga anîmasyonê tevahî û bi rêz e (Barîn û Çiyager)', () => {
    const story = unit.lessons.flatMap((l) => l.exercises).find((e) => e.type === 'story');
    expect(story.lines.map((l) => l.text)).toEqual(DIALOGUE);
    expect(new Set(story.lines.map((l) => l.who))).toEqual(new Set(['barin', 'ciyager']));
    // Diyalog dil naxwe û di dubarekirina peyvan de nayê pirsîn.
    expect(exerciseWordIds(story)).toEqual([]);
    expect(isAnswerCorrect({ type: 'story' }, null)).toBe(true);
  });

  test('bersivên diyalogê ji rêzên diyalogê ne', () => {
    unit.lessons.flatMap((l) => l.exercises).filter((e) => e.choices && !isMore(e)).forEach((e) => {
      e.choices.forEach((c) => expect(DIALOGUE).toContain(c));
    });
  });

  test('dubarekirina peyvan hevokan jî dikare bipirse', () => {
    const pool = reviewPool([unit]);
    expect(pool.has('hevnasin:pirtuk')).toBe(true);
  });

  test.each(LEARN_LANGS)('%s: hevok, werger û wêne amade ne', (lang) => {
    const lu = localizeUnit(unit, lang);
    const exs = lu.lessons.flatMap((l) => l.exercises);
    exs.filter((e) => e.type === 'fill').forEach((e) => {
      expect(e.sentence).toMatch(/___/);
      expect(e.icon).toBeTruthy();
      if (lang === 'KU') expect(e.translation).toBe('');
      else expect(e.translation.trim()).not.toBe('');
    });
    exs.filter((e) => e.type === 'picture').forEach((e) => expect(e.icon).toBeTruthy());
    const story = exs.find((e) => e.type === 'story');
    expect(story.scene.caption.trim()).not.toBe('');
    story.lines.forEach((l) => (lang === 'KU' ? expect(l.tr).toBeUndefined() : expect(l.tr).toBeTruthy()));
  });
});

describe('UNÎTE li şûna Yekîne', () => {
  test('Kurmancî: sernavê unîteyê UNÎTE ye', () => {
    const t = getLearnTexts('KU');
    expect(t.unit).toBe('UNÎTE');
    expect(t.unit_done).toBe('UNÎTE qediya');
    Object.values(t).forEach((v) => expect(String(v)).not.toMatch(/yekîne/i));
  });
});

describe('wêneyên Hevnasîn', () => {
  test('her peyv wêneyeke SVG di public/hevnasin de heye', async () => {
    const { existsSync } = await import('node:fs');
    const { fileURLToPath } = await import('node:url');
    const file = (p) => fileURLToPath(new URL(`../../public${p}`, import.meta.url));
    unit.words.forEach((w) => {
      expect(w.picture, w.ku).toMatch(/^\/hevnasin\/\w+\.(svg|webp)$/);
      expect(existsSync(file(w.picture)), w.picture).toBe(true);
    });
    const story = unit.lessons.flatMap((l) => l.exercises).find((e) => e.type === 'story');
    expect(existsSync(file(story.scene.picture))).toBe(true);
  });
});

describe('jimara UNÎTE', () => {
  test('Alfabe û Silavdan bê jimar in, Hevnasîn UNÎTE 1 e', async () => {
    const { unitNumber, unitLabel } = await import('../../src/learnPath/units');
    expect(unitNumber('alfabe')).toBeNull();
    expect(unitNumber('silavdan')).toBeNull();
    expect(unitNumber('hevnasin')).toBe(1);
    expect(unitLabel('alfabe', 'Alfabe', 'UNÎTE')).toBe('ALFABE');
    expect(unitLabel('silavdan', 'Silavdan', 'UNÎTE')).toBe('SILAVDAN');
    expect(unitLabel('hevnasin', 'Hevnasîn', 'UNÎTE')).toBe('UNÎTE 1');
    expect(unitLabel('hevnasin', 'Hevnasîn', 'Ünite')).toBe('Ünite 1');
  });
});
