// Ravekirina bersiva şaş: wate, cihê şaş û nota Rêberê tenê ji daneyên dersê tên.
import { describe, expect, test } from 'vitest';
import units from '../../src/learnPath/units';
import { LEARN_LANGS, LEARN_TEXT_SOURCES, localizeUnit } from '../../src/learnPath/i18n';
import { markInOrder, mentionsWord, pickTip, wrongFeedback } from '../../src/learnPath/explain';
import { isAnswerCorrect } from '../../src/learnPath/LearnPath.jsx';
import { buildTextCatalog, findTextMatches } from '../../src/admin/textCatalog';

const byId = (lang) => Object.fromEntries(units.map((u) => [u.id, localizeUnit(u, lang)]));
const exercise = (lang, unitId, lessonId, idx) =>
  byId(lang)[unitId].lessons.find((l) => l.id === lessonId).exercises.filter((e) => e.type !== 'scene')[idx];

describe('alîkar', () => {
  test('mentionsWord tenê peyva tevahî dibîne', () => {
    expect(mentionsWord('Ger yek bêje [Beyanîbaş!]', 'Beyanîbaş')).toBe(true);
    expect(mentionsWord('Roj + baş → Rojbaş', 'baş')).toBe(true);
    expect(mentionsWord('Rojbaş', 'baş')).toBe(false);
  });

  test('markInOrder peyvên li cihê şaş nîşan dide', () => {
    const out = markInOrder(['Ez', 'im', 'bijîşk'], ['Ez', 'bijîşk', 'im']);
    expect(out.filter((x) => !x.ok)).toHaveLength(1);
    expect(out[0].ok).toBe(true);
    expect(markInOrder(['a', 'b'], ['a', 'b']).every((x) => x.ok)).toBe(true);
  });

  test('pickTip pêşî nota ku her du peyvan dide ber hev hildibijêre', () => {
    const tips = [
      { title: 'A', body: '', wordIds: ['x'] },
      { title: 'B', body: '', wordIds: ['x', 'y'] }
    ];
    expect(pickTip(tips, 'x', 'y').title).toBe('B');
    expect(pickTip(tips, 'x', 'z').title).toBe('A');
    expect(pickTip(tips, 'x', 'z', { needBoth: true })).toBe(null);
    expect(pickTip(tips, undefined, 'y')).toBe(null);
  });
});

describe('Silavdan: werger ku-x (TR)', () => {
  const ex = exercise('TR', 'silavdan', 'silavdan-1', 1);
  test('bijartina şaş bi peyva xwe ya Kurmancî tê ravekirin', () => {
    expect(ex.type).toBe('translate');
    expect(ex.answer).toBe('Günaydın');
    const fb = wrongFeedback(ex, 'İyi geceler');
    expect(fb.mine).toEqual({ text: 'İyi geceler', gloss: 'Şevbaş' });
    expect(fb.answerGloss).toBe('Beyanîbaş');
    // Nota "Dem + baş" her du silavan dide ber hev.
    expect(fb.tip && fb.tip.title).toBeTruthy();
  });
  test('bersiva rast ravekirin nade', () => {
    expect(wrongFeedback(ex, ex.answer)).toBe(null);
  });
});

describe('Alfabe: tîp', () => {
  const unit = byId('TR').alfabe;
  const ex = unit.lessons.flatMap((l) => l.exercises).find((e) => e.type === 'letter' && e.answer === 'I');
  test('peyva bi tîpa şagirt û ya rast tê nîşandan', () => {
    const fb = wrongFeedback(ex, 'Î');
    expect(fb.letter.right.toLowerCase()).toContain('i');
    expect(fb.letter.mine).not.toBe(fb.letter.right);
    expect(fb.letter.mine.charAt(fb.letter.index).toLowerCase()).toBe('î');
    // i / î: nota dengdêrên kurt û dirêj.
    expect(fb.tip).toBeTruthy();
  });
});

describe('Kar û pîşe: hevok ji peyvan (order)', () => {
  const unit = byId('TR').karupise;
  const ex = unit.lessons.flatMap((l) => l.exercises).find((e) => e.type === 'order' && e.answer.length >= 3);
  test('peyvên li cihê şaş bi sor in', () => {
    const idx = ex.answer.map((w) => ex.tiles.indexOf(w));
    const swapped = [idx[1], idx[0], ...idx.slice(2)];
    if (ex.answer[0] === ex.answer[1]) return;
    expect(isAnswerCorrect(ex, swapped)).toBe(false);
    const fb = wrongFeedback(ex, swapped);
    expect(fb.tokens.map((t) => t.text)).toEqual(swapped.map((i) => ex.tiles[i]));
    expect(fb.tokens.filter((t) => !t.ok)).toHaveLength(1);
    expect(fb.joiner).toBe(' ');
  });
});

describe('hemû rahênan, hemû ziman', () => {
  LEARN_LANGS.forEach((lang) => {
    test(`${lang}: her bersiva şaş tê ravekirin, bê xeletî`, () => {
      Object.values(byId(lang)).forEach((unit) =>
        unit.lessons.forEach((l) =>
          l.exercises.forEach((ex) => {
            if (!Array.isArray(ex.options)) return;
            ex.options
              .filter((o) => o !== ex.answer)
              .forEach((o) => {
                const fb = wrongFeedback(ex, o);
                expect(fb).toBeTruthy();
                if (fb.mine) expect(fb.mine.text).toBe(o);
                // Wate tenê ji daneyên yekîneyê ye; ne peyva bi xwe ye.
                if (fb.mine && fb.mine.gloss) expect(fb.mine.gloss.toLowerCase()).not.toBe(o.toLowerCase());
                if (fb.tip) {
                  expect(fb.tip.title).toBeTruthy();
                  expect(unit.guide.some((g) => g.title === fb.tip.title && g.body === fb.tip.body)).toBe(true);
                }
              });
          })
        )
      );
    });
  });
});

describe('moda guherandinê: "Bersiva te" tê guhertin', () => {
  const LANGS = Object.keys(LEARN_TEXT_SOURCES.UI);
  const catalog = buildTextCatalog({
    langs: LANGS,
    ui: { base: { KU: {} }, extra: { KU: {} }, labels: [] },
    ferheng: { keys: [], get: () => ({}) }
  });
  LANGS.forEach((lang) => {
    test(lang, () => {
      const T = LEARN_TEXT_SOURCES.UI[lang];
      expect(T.your_answer).toBeTruthy();
      const keys = findTextMatches(
        [T.your_answer],
        catalog.filter((e) => e.lang === lang || e.lang === 'ALL'),
        {}
      ).map((e) => e.key);
      expect(keys).toContain('learn.your_answer');
    });
  });
});
