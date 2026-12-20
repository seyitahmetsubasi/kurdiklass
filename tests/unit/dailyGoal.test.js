// Armanca rojane (src/learnPath/progress.js).
import { describe, expect, test } from 'vitest';
import {
  DAILY_GOALS,
  addDailyXp,
  dailyGoal,
  dailyXp,
  lastDays,
  setDailyGoal,
  weekdayIndex
} from '../../src/learnPath/progress';
import { LEARN_LANGS, LEARN_TEXT_SOURCES } from '../../src/learnPath/i18n';

const base = () => ({ done: {}, hearts: 5, heartsAt: 0 });

describe('armanca rojane', () => {
  test('heta ku neyê hilbijartin armanc tune ye', () => {
    expect(dailyGoal(base())).toBeNull();
  });

  test('tenê vebijarkên naskirî tên qebûlkirin', () => {
    expect(dailyGoal(setDailyGoal(base(), 20))).toBe(20);
    expect(dailyGoal(setDailyGoal(base(), 7))).toBeNull();
    expect(DAILY_GOALS.map((g) => g.xp)).toEqual([10, 20, 30, 50]);
  });

  test('XP li roja xwe kom dibe', () => {
    let p = addDailyXp(base(), 10, '2026-12-20');
    p = addDailyXp(p, 15, '2026-12-20');
    p = addDailyXp(p, 5, '2026-12-21');
    expect(dailyXp(p, '2026-12-20')).toBe(25);
    expect(dailyXp(p, '2026-12-21')).toBe(5);
    expect(dailyXp(p, '2026-12-19')).toBe(0);
  });

  test('0 XP tiştekî naguherîne', () => {
    const p = base();
    expect(addDailyXp(p, 0, '2026-12-20')).toBe(p);
  });

  test('tenê 14 rojên dawî tên parastin', () => {
    let p = base();
    lastDays('2026-12-20', 20).forEach((d) => {
      p = addDailyXp(p, 10, d);
    });
    const keys = Object.keys(p.daily).sort();
    expect(keys).toHaveLength(14);
    expect(keys[13]).toBe('2026-12-20');
  });

  test('7 rojên dawî û rojên hefteyê', () => {
    expect(lastDays('2026-12-01', 3)).toEqual(['2026-11-29', '2026-11-30', '2026-12-01']);
    expect(weekdayIndex('2026-12-21')).toBe(0); // Duşem
    expect(weekdayIndex('2026-12-20')).toBe(6); // Yekşem
  });

  test('her ziman 7 navên rojan û hemû nivîsan hene', () => {
    const { UI } = LEARN_TEXT_SOURCES;
    LEARN_LANGS.forEach((lang) => {
      expect(String(UI[lang].week_days).split(',')).toHaveLength(7);
      DAILY_GOALS.forEach((g) => expect(UI[lang][`goal_${g.id}`]).toBeTruthy());
      expect(UI[lang].goal_left).toContain('{n}');
      expect(UI[lang].goal_minutes).toContain('{n}');
    });
  });
});
