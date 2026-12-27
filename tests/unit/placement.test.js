import { describe, expect, it } from 'vitest';
import LEARN_PATH_UNITS from '../../src/learnPath/units/index.js';
import {
  LEVELS, PLACEMENT_LANGS, PLACEMENT_QUESTIONS, applyPlacement, placementQuestions,
  placementResult, placementText, shouldStop, unitLevel
} from '../../src/learnPath/placement.js';
import { seedFromDone } from '../../src/learnPath/review.js';

const LANGS = ['KU', 'ZZA', 'CKB', 'TR', 'EN', 'DE', 'FR', 'IT', 'AR', 'FA'];
const ans = (block, rights) => Array.from({ length: 5 }, (_, i) => ({ block, correct: i < rights }));

describe('etîketên astê', () => {
  it('her unîte di astekê de ye, rêz wek rêyê ye', () => {
    const ids = LEARN_PATH_UNITS.map((u) => u.id);
    expect(LEVELS.flatMap((l) => l.units)).toEqual(ids);
    expect(unitLevel('alfabe')).toBe('pre');
    expect(unitLevel('hevnasin')).toBe('a11');
    expect(unitLevel('jiyana')).toBe('a11');
    expect(unitLevel('hobi')).toBe('a12');
    expect(unitLevel('levegerin')).toBe('a12');
  });
});

describe('ceribandina astê', () => {
  it('15 pirs, 3 blok × 5, her yek 4 vebijarkên cuda di 10 zimanan de', () => {
    expect(PLACEMENT_QUESTIONS).toHaveLength(15);
    [0, 1, 2].forEach((b) => expect(PLACEMENT_QUESTIONS.filter((q) => q.block === b)).toHaveLength(5));
    LANGS.forEach((lang) => {
      placementQuestions(lang).forEach((q) => {
        expect(q.prompt, `${lang} ${q.id}`).toBeTruthy();
        expect(q.prompt).not.toContain('{w}');
        expect(new Set(q.options).size, `${lang} ${q.id}`).toBe(4);
        q.options.forEach((o) => expect(o, `${lang} ${q.id}`).toBeTruthy());
      });
    });
  });

  it('hemû nivîsên ekranê di 10 zimanan de hene', () => {
    expect(PLACEMENT_LANGS.sort()).toEqual([...LANGS].sort());
    const keys = Object.keys(placementText('EN'));
    LANGS.forEach((lang) => {
      const t = placementText(lang);
      keys.forEach((k) => expect(t[k], `${lang} ${k}`).toBeTruthy());
      expect(t.result_line).toHaveLength(4);
    });
  });

  it('guhertinên bikarhêner di KU de hene', () => {
    const ku = placementQuestions('KU');
    expect(ku.find((q) => q.id === 'p3').prompt).toBe('Kesek diçe û wiha dibêje. Tu çi bersivê didî?');
    expect(ku.find((q) => q.id === 'p8').prompt).toBe('Birayê dayika te bi kurmancî çi ye?');
    expect(ku.find((q) => q.id === 'p4').options[0]).toBe('Ajala ku di avê de dijî');
    expect(ku.find((q) => q.id === 'p11').prompt).toBe('Kîjan hevok heman wateyê dide?');
    // Di moda KU de tu vebijark bi Tirkî nîne.
    ku.forEach((q) => q.options.forEach((o) => expect(o).not.toMatch(/[ğıöüİ]|Günaydın|Balık|Oturun/)));
  });

  it('peyvên qedexe tune ne (qelem, pencere, lîre)', () => {
    const all = JSON.stringify({ q: PLACEMENT_QUESTIONS, t: LANGS.map(placementText) });
    expect(all).not.toMatch(/qelemtiraş|pencere|\blîre\b|\blira\b|₺/i);
  });

  it('encam: bloka ku kêmtirî 4 rast e ceribandinê diqedîne', () => {
    expect(placementResult(ans(0, 3))).toBe(0);
    expect(placementResult([...ans(0, 4), ...ans(1, 2)])).toBe(1);
    expect(placementResult([...ans(0, 5), ...ans(1, 4), ...ans(2, 3)])).toBe(2);
    expect(placementResult([...ans(0, 5), ...ans(1, 5), ...ans(2, 4)])).toBe(3);
    expect(shouldStop(ans(0, 3), 0)).toBe(true);
    expect(shouldStop(ans(0, 4), 0)).toBe(false);
    expect(shouldStop(ans(0, 3).slice(0, 4), 0)).toBe(false);
  });

  it('encam unîteyên berê wek qedandî nîşan dide, yên berê wek xwe dimînin', () => {
    const old = { times: 2, best: 1, at: '2026-12-01T10:00:00.000Z' };
    const p = { done: { 'alfabe-1': old }, hearts: 5, srs: {} };
    const next = applyPlacement(p, LEARN_PATH_UNITS, 2);
    const ids = (id) => LEARN_PATH_UNITS.find((u) => u.id === id).lessons.map((l) => l.id);
    ['alfabe', 'silavdan', 'hevnasin', 'karupise', 'malbat', 'jiyana'].forEach((u) =>
      ids(u).forEach((l) => expect(next.done[l], l).toBeTruthy())
    );
    ids('hobi').forEach((l) => expect(next.done[l]).toBeUndefined());
    expect(next.done['alfabe-1']).toBe(old);
    expect(next.done['alfabe-2'].placed).toBe(true);
    expect(next.placement.result).toBe(2);
    // Encameke nizmtir tiştekî jê nabe.
    const again = applyPlacement(next, LEARN_PATH_UNITS, 0);
    expect(Object.keys(again.done)).toHaveLength(Object.keys(next.done).length);
    expect(again.placement.result).toBe(2);
    // Encama 0: tu ders nayê nîşankirin.
    expect(Object.keys(applyPlacement({ done: {} }, LEARN_PATH_UNITS, 0).done)).toHaveLength(0);
  });

  it('dersên derbaskirî peyvan nadin dubarekirinê', () => {
    const next = applyPlacement({ done: {} }, LEARN_PATH_UNITS, 3);
    expect(Object.keys(seedFromDone({}, LEARN_PATH_UNITS, next.done))).toHaveLength(0);
  });
});
