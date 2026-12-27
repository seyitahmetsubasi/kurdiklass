// Pêşbirk: lîstika lezê ya Qadê. Tenê peyv û wêneyên dersan, bê naveroka nû.
import { describe, expect, it } from 'vitest';
import LEARN_PATH_UNITS from '../../src/learnPath/units/index.js';
import { localizeUnit } from '../../src/learnPath/i18n.js';
import { QAD_HEADINGS } from '../../src/learnPath/qad.js';
import {
  RACE_BONUS_MS,
  RACE_MAX_MS,
  RACE_PENALTY_MS,
  RACE_START_MS,
  RACE_TEXT_LANGS,
  applyRaceAnswer,
  createRaceDeck,
  raceBest,
  raceQuestions,
  raceStart,
  raceText,
  raceWordCount,
  raceXp,
  setRaceBest
} from '../../src/learnPath/race.js';

const LANGS = ['KU', 'ZZA', 'CKB', 'TR', 'EN', 'DE', 'FR', 'IT', 'AR', 'FA'];
const norm = (s) => String(s || '').toLowerCase().replace(/[.,!?;:“”"«»()]/g, '').replace(/\s+/g, ' ').trim();

describe('Pêşbirk', () => {
  it('sernivîs amade ye', () => {
    expect(QAD_HEADINGS.find((h) => h.id === 'race').ready).toBe(true);
  });

  it('nivîsên navrûyê di 10 zimanan de temam in', () => {
    expect(RACE_TEXT_LANGS.sort()).toEqual([...LANGS].sort());
    const keys = Object.keys(raceText('EN'));
    LANGS.forEach((lang) => {
      const T = raceText(lang);
      keys.forEach((k) => expect(T[k], `${lang}.${k}`).toBeTruthy());
      expect(T.best_n).toContain('{n}');
      expect(T.words_n).toContain('{n}');
    });
  });

  it('her unîte di her zimanî de pirs heye, bersiv yek e û di nav vebijarkan de ye', () => {
    LANGS.forEach((lang) => {
      LEARN_PATH_UNITS.forEach((raw) => {
        const u = localizeUnit(raw, lang);
        const qs = raceQuestions(u, lang);
        expect(qs.length, `${lang} ${u.id}`).toBeGreaterThan(5);
        expect(raceWordCount(u, lang)).toBeGreaterThan(3);
        qs.forEach((q) => {
          expect(q.prompt, `${lang} ${u.id} ${q.key}`).toBeTruthy();
          expect(q.options).toContain(q.answer);
          expect(q.options.length).toBeGreaterThanOrEqual(3);
          // Tu vebijark du caran tune.
          expect(new Set(q.options.map(norm)).size).toBe(q.options.length);
        });
      });
    });
  });

  it('pirsên wateyê: tu bersiva şaş heman wateyê nade', () => {
    LEARN_PATH_UNITS.forEach((raw) => {
      const u = localizeUnit(raw, 'TR');
      const byKu = new Map(u.words.map((w) => [norm(w.ku), norm(w.meaning)]));
      raceQuestions(u, 'TR')
        .filter((q) => q.kind === 'say')
        .forEach((q) => {
          const m = byKu.get(norm(q.answer));
          q.options.filter((o) => o !== q.answer).forEach((o) => expect(byKu.get(norm(o))).not.toBe(m));
        });
    });
  });

  it('naverok tenê ji dersan e (peyv û wêne)', () => {
    LEARN_PATH_UNITS.forEach((raw) => {
      const u = localizeUnit(raw, 'KU');
      const kus = new Set(u.words.map((w) => norm(w.ku)));
      const pics = new Set();
      u.words.forEach((w) => [w.picture, w.image].forEach((p) => p && pics.add(p)));
      u.lessons.forEach((l) =>
        l.exercises.forEach((ex) => [ex.picture, ex.image].forEach((p) => typeof p === 'string' && pics.add(p)))
      );
      raceQuestions(u, 'KU').forEach((q) => {
        if (q.picture) expect(pics.has(q.picture)).toBe(true);
        if (q.kind === 'say' || q.kind === 'image') expect(kus.has(norm(q.answer))).toBe(true);
      });
    });
  });

  it('her peyv tenê carekê tê pirsîn, paşê lîstik diqede (null)', () => {
    LEARN_PATH_UNITS.forEach((raw) => {
      const u = localizeUnit(raw, 'TR');
      const qs = raceQuestions(u, 'TR');
      const next = createRaceDeck(qs);
      const total = raceWordCount(u, 'TR');
      expect(next.total, u.id).toBe(total);
      const keys = [];
      for (let q = next(); q; q = next()) {
        expect(q.options).toContain(q.answer);
        keys.push(q.key);
      }
      expect(keys.length, u.id).toBe(total);
      expect(new Set(keys).size, u.id).toBe(total);
      expect(next()).toBeNull();
      expect(next.left()).toBe(0);
    });
    // Silavdan: 4 peyv → 4 pirs.
    const sil = localizeUnit(LEARN_PATH_UNITS.find((x) => x.id === 'silavdan'), 'TR');
    const next = createRaceDeck(raceQuestions(sil, 'TR'));
    expect(next.total).toBe(4);
    [1, 2, 3, 4].forEach(() => expect(next()).not.toBeNull());
    expect(next()).toBeNull();
  });

  it('xal, dem û XP', () => {
    let s = raceStart();
    expect(s.remaining).toBe(RACE_START_MS);
    s = applyRaceAnswer(s, true);
    s = applyRaceAnswer(s, true);
    expect(s.score).toBe(20);
    expect(s.remaining).toBe(RACE_START_MS + 2 * RACE_BONUS_MS);
    s = applyRaceAnswer(s, true);
    expect(s.score).toBe(35); // rêza 3an: +5
    s = applyRaceAnswer(s, false);
    expect(s.streak).toBe(0);
    expect(s.wrong).toBe(1);
    expect(s.remaining).toBe(RACE_START_MS + 3 * RACE_BONUS_MS - RACE_PENALTY_MS);
    let long = raceStart();
    for (let i = 0; i < 40; i += 1) long = applyRaceAnswer(long, true);
    expect(long.remaining).toBe(RACE_MAX_MS);
    let empty = { ...raceStart(), remaining: 1000 };
    empty = applyRaceAnswer(empty, false);
    expect(empty.remaining).toBe(0);
    expect(raceXp(0)).toBe(0);
    expect(raceXp(1)).toBe(1);
    expect(raceXp(9)).toBe(4);
    expect(raceXp(50)).toBe(10);
  });

  it('rekor tenê bi xala bilindtir diguhere', () => {
    let p = { done: {} };
    expect(raceBest(p, 'alfabe')).toBe(0);
    p = setRaceBest(p, 'alfabe', 120);
    expect(raceBest(p, 'alfabe')).toBe(120);
    expect(setRaceBest(p, 'alfabe', 80)).toBe(p);
    p = setRaceBest(p, 'alfabe', 150);
    expect(raceBest(p, 'alfabe')).toBe(150);
    expect(raceBest(p, 'malbat')).toBe(0);
  });
});
