// UNÎTE 8 Lêvegerîn: ji tabloya "UNÎTE 8 – LÊVEGERÎN" (Seyit Ahmet, "Ekle", 2026-12-26).
import { describe, expect, test } from 'vitest';
import units from '../../src/learnPath/units';
import { localizeUnit, LEARN_LANGS } from '../../src/learnPath/i18n';
import { unitNumber } from '../../src/learnPath/units/index';
import levegerin, { fullSentence } from '../../src/learnPath/units/levegerin';
import SCENES from '../../src/learnPath/scenes';

describe('UNÎTE 8 Lêvegerîn', () => {
  test('piştî Pêdivî ye û UNÎTE 8 e; 7 ders, 38 peyv', () => {
    const ids = units.map((u) => u.id);
    expect(ids[ids.length - 1]).toBe('levegerin');
    expect(unitNumber('levegerin')).toBe(8);
    expect(levegerin.lessons).toHaveLength(7);
    expect(levegerin.words).toHaveLength(38);
  });

  test('hevokên tabloyê wek xwe ne', () => {
    expect(fullSentence('rojname')).toBe('Bavê min her sibeh rojnameyê dixwîne.');
    expect(fullSentence('name')).toBe('Barîn ji Dapîrê re nameyekê dinivîse.');
    expect(fullSentence('hobi')).toBe('Hobîya min xwendin e.');
    expect(fullSentence('mar')).toBe('Li ser milên Dehaqî du mar hene.');
    expect(fullSentence('bila')).toBe('Bila ew jî bên.');
    expect(fullSentence('heri')).toBe('Kurdî ji bo min zimanê herî xweş e.');
  });

  test('dersên 1–6 bi diyaloga kurt, dersa 7 bi diyaloga dirêj a kursa îspanyolî', () => {
    for (let i = 1; i <= 6; i += 1) expect(SCENES[`levegerin-${i}`], `${i}`).toBeTruthy();
    expect(SCENES['levegerin-7']).toBeUndefined();
    const story = levegerin.lessons[6].exercises[0];
    expect(story.type).toBe('story');
    expect(story.lines).toHaveLength(11);
    expect(story.lines[7].text).toBe('“Kurdistan yek welat e, nabe çar.”');
  });

  test.each(LEARN_LANGS)('%s: wate, werger, ders û rêber amade ne', (lang) => {
    const lu = localizeUnit(levegerin, lang);
    expect(lu.subtitle.trim()).not.toBe('');
    lu.lessons.forEach((l) => expect(l.subtitle.trim(), l.id).not.toBe(''));
    expect(lu.guide.length).toBe(3);
    lu.words.forEach((w) => expect(w.meaning.trim(), `${lang} ${w.id}`).not.toBe(''));
    const story = lu.lessons[6].exercises.find((e) => e.type === 'story');
    expect(story.scene.caption.trim()).not.toBe('');
    story.lines.forEach((l) => (lang === 'KU' ? expect(l.tr).toBeUndefined() : expect(l.tr, `${lang} ${l.text}`).toBeTruthy()));
  });

  test('qaîdeyên malperê: ne kursa kurdî, ne pencere, ne lîra', () => {
    const all = JSON.stringify(levegerin) + JSON.stringify(Object.entries(SCENES).filter(([k]) => k.startsWith('levegerin')));
    expect(all).not.toMatch(/kursa kurdî|pencere|qelem|\blîra\b|\btip[êe]\b/i);
  });
});
