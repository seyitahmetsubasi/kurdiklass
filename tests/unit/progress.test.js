// Pêşveçûna Rêya Hînbûnê (src/learnPath/progress.js): dil, ders, roj.
import { describe, expect, test } from 'vitest';
import {
  HEART_REGEN_MS,
  MAX_HEARTS,
  gainHeart,
  localDay,
  loseHeart,
  markLessonDone,
  msUntilNextHeart,
  previousDay,
  regenHearts
} from '../../src/learnPath/progress';

const NOW = Date.UTC(2026, 11, 15, 8, 0, 0);

describe('dil', () => {
  test('şaşiyek dilekî dibe', () => {
    const p = loseHeart({ done: {}, hearts: MAX_HEARTS, heartsAt: NOW }, NOW);
    expect(p.hearts).toBe(MAX_HEARTS - 1);
    expect(p.heartsAt).toBe(NOW);
  });

  test('dil ji 0 kêmtir nabe', () => {
    const p = loseHeart({ done: {}, hearts: 0, heartsAt: NOW }, NOW);
    expect(p.hearts).toBe(0);
  });

  test('her 15 deqîqe dilek vedigere', () => {
    const p = { done: {}, hearts: 2, heartsAt: NOW };
    expect(regenHearts(p, NOW + HEART_REGEN_MS - 1).hearts).toBe(2);
    expect(regenHearts(p, NOW + HEART_REGEN_MS).hearts).toBe(3);
    expect(regenHearts(p, NOW + 10 * HEART_REGEN_MS).hearts).toBe(MAX_HEARTS);
  });

  test('dema dilê din', () => {
    const p = { done: {}, hearts: 2, heartsAt: NOW };
    expect(msUntilNextHeart(p, NOW + 60 * 1000)).toBe(HEART_REGEN_MS - 60 * 1000);
    expect(msUntilNextHeart({ hearts: MAX_HEARTS }, NOW)).toBe(0);
  });

  test('+1 dil ji 5an derbas nabe', () => {
    expect(gainHeart({ done: {}, hearts: 3, heartsAt: NOW }, NOW).hearts).toBe(4);
    expect(gainHeart({ done: {}, hearts: MAX_HEARTS, heartsAt: NOW }, NOW).hearts).toBe(MAX_HEARTS);
  });
});

describe('dersên qedandî', () => {
  test('cara yekem û cara duyem', () => {
    let p = { done: {}, hearts: MAX_HEARTS, heartsAt: NOW };
    p = markLessonDone(p, 'alfabe-1', 2);
    expect(p.done['alfabe-1']).toMatchObject({ times: 1, best: 2 });
    p = markLessonDone(p, 'alfabe-1', 0);
    expect(p.done['alfabe-1']).toMatchObject({ times: 2, best: 0 });
    p = markLessonDone(p, 'alfabe-1', 3);
    expect(p.done['alfabe-1']).toMatchObject({ times: 3, best: 0 });
  });
});

describe('roj', () => {
  test('localDay û previousDay', () => {
    expect(localDay(new Date(2026, 0, 5))).toBe('2026-01-05');
    expect(previousDay('2026-03-01')).toBe('2026-02-28');
    expect(previousDay('2027-01-01')).toBe('2026-12-31');
  });
});
