// Dubarekirina peyvan (src/learnPath/review.js): qutî, roj û dersa dubarekirinê.
import { describe, expect, test } from 'vitest';
import {
  REVIEW_INTERVALS,
  REVIEW_MAX_WORDS,
  addDays,
  applyWordResults,
  buildReviewRefs,
  dueWordKeys,
  exerciseWordIds,
  lessonWordResults,
  nextDueDay,
  reviewPool,
  seedFromDone,
  wordKey
} from '../../src/learnPath/review';
import units from '../../src/learnPath/units';
import { LEARN_LANGS, localizeUnit } from '../../src/learnPath/i18n';

const TODAY = '2026-12-15';

describe('roj', () => {
  test('addDays meh û sal derbas dike', () => {
    expect(addDays(TODAY, 1)).toBe('2026-12-16');
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01');
    expect(addDays('2027-02-28', 1)).toBe('2027-03-01');
    expect(addDays(TODAY, 30)).toBe('2027-01-14');
  });

  test('navber 1/3/7/14/30 roj in', () => {
    expect(REVIEW_INTERVALS.slice(1)).toEqual([1, 3, 7, 14, 30]);
  });
});

describe('exerciseWordIds', () => {
  test('intro nayê hesibandin', () => {
    expect(exerciseWordIds({ type: 'intro', word: 'a' })).toEqual([]);
  });
  test('match hemû peyvan dide', () => {
    expect(exerciseWordIds({ type: 'match', words: ['a', 'b'] })).toEqual(['a', 'b']);
  });
  test('rahênanên din peyva xwe didin', () => {
    expect(exerciseWordIds({ type: 'picture', word: 'a' })).toEqual(['a']);
    expect(exerciseWordIds({ type: 'translate', wordIds: ['x'] })).toEqual(['x']);
  });
});

describe('applyWordResults', () => {
  const res = (entries) => new Map(entries);

  test('peyva nû ya rast: qutiya 2, 3 roj şûnde', () => {
    const next = applyWordResults({}, res([['u:a', true]]), TODAY);
    expect(next['u:a']).toEqual({ box: 2, due: '2026-12-18', seen: TODAY });
  });

  test('peyva nû ya şaş: qutiya 1, roja din', () => {
    const next = applyWordResults({}, res([['u:a', false]]), TODAY);
    expect(next['u:a']).toEqual({ box: 1, due: '2026-12-16', seen: TODAY });
  });

  test('şaşî peyvê vedigerîne qutiya 1', () => {
    const srs = { 'u:a': { box: 4, due: TODAY, seen: '2026-12-01' } };
    const next = applyWordResults(srs, res([['u:a', false]]), TODAY);
    expect(next['u:a']).toEqual({ box: 1, due: '2026-12-16', seen: TODAY });
  });

  test('dema wê hatibe, bersiva rast qutiyê pêş de dibe', () => {
    const srs = { 'u:a': { box: 2, due: TODAY, seen: '2026-12-12' } };
    const next = applyWordResults(srs, res([['u:a', true]]), TODAY);
    expect(next['u:a']).toEqual({ box: 3, due: '2026-12-22', seen: TODAY });
  });

  test('di dersê de, berî dema wê, qutî naguhere', () => {
    const srs = { 'u:a': { box: 3, due: '2026-12-20', seen: '2026-12-13' } };
    const next = applyWordResults(srs, res([['u:a', true]]), TODAY);
    expect(next['u:a']).toEqual({ box: 3, due: '2026-12-20', seen: TODAY });
  });

  test('di dubarekirinê de bersiva rast her tim pêş de diçe', () => {
    const srs = { 'u:a': { box: 3, due: '2026-12-20', seen: '2026-12-13' } };
    const next = applyWordResults(srs, res([['u:a', true]]), TODAY, { review: true });
    expect(next['u:a'].box).toBe(4);
    expect(next['u:a'].due).toBe('2026-12-29');
  });

  test('qutiya herî mezin 5 e (30 roj)', () => {
    const srs = { 'u:a': { box: 5, due: TODAY, seen: '2026-11-15' } };
    const next = applyWordResults(srs, res([['u:a', true]]), TODAY);
    expect(next['u:a']).toEqual({ box: 5, due: '2027-01-14', seen: TODAY });
  });

  test('srs-a kevn nayê guhertin', () => {
    const srs = { 'u:a': { box: 2, due: TODAY, seen: TODAY } };
    const copy = JSON.parse(JSON.stringify(srs));
    applyWordResults(srs, res([['u:a', false], ['u:b', true]]), TODAY);
    expect(srs).toEqual(copy);
  });
});

describe('lessonWordResults', () => {
  test('peyvek ku carekê şaş bû, şaş tê hesibandin', () => {
    const exercises = [
      { type: 'translate', unitId: 'u', wordIds: ['a'] },
      { type: 'picture', unitId: 'u', wordIds: ['a'] },
      { type: 'picture', unitId: 'u', wordIds: ['b'] }
    ];
    const results = lessonWordResults(exercises, new Set([1]));
    expect(results.get('u:a')).toBe(false);
    expect(results.get('u:b')).toBe(true);
  });
});

describe('dueWordKeys û nextDueDay', () => {
  const pool = new Map([
    ['u:a', [{ lessonId: 'l', idx: 0 }]],
    ['u:b', [{ lessonId: 'l', idx: 1 }]],
    ['u:c', [{ lessonId: 'l', idx: 2 }]]
  ]);
  const srs = {
    'u:a': { box: 2, due: '2026-12-14' },
    'u:b': { box: 1, due: '2026-12-10' },
    'u:c': { box: 3, due: '2026-12-20' },
    'u:gone': { box: 1, due: '2026-12-01' }
  };

  test('tenê yên ku dema wan hatiye, ya herî kevn pêşî', () => {
    expect(dueWordKeys(srs, pool, TODAY)).toEqual(['u:b', 'u:a']);
  });

  test('peyva ku rahênana wê tune nayê pirsîn', () => {
    expect(dueWordKeys(srs, pool, TODAY)).not.toContain('u:gone');
  });

  test('roja dubarekirina din', () => {
    expect(nextDueDay(srs, pool, TODAY)).toBe('2026-12-20');
    expect(nextDueDay({}, pool, TODAY)).toBe(null);
  });
});

describe('dersa dubarekirinê bi yekîneyên rastîn', () => {
  // Wek di LearnPath de: hewz ji yekîneyên lokalîzekirî (bi rahênanên nivîskî re).
  const pool = reviewPool(units.map((u) => localizeUnit(u, 'KU')));

  test('her peyva ku di dersê de tê pirsîn rahênanek dubarekirinê heye', () => {
    expect(pool.size).toBeGreaterThan(0);
    units.forEach((unit) => {
      const lessonIds = new Set(unit.lessons.map((l) => l.id));
      pool.forEach((refs, key) => {
        if (!key.startsWith(`${unit.id}:`)) return;
        refs.forEach((ref) => expect(lessonIds.has(ref.lessonId)).toBe(true));
      });
    });
  });

  test('herî zêde 10 peyv, her yek carekê', () => {
    const keys = [...pool.keys()];
    expect(keys.length).toBeGreaterThan(REVIEW_MAX_WORDS);
    const refs = buildReviewRefs(keys, pool);
    expect(refs).toHaveLength(REVIEW_MAX_WORDS);
    refs.forEach((ref) => {
      // ref.idx rêza rahênanê di dersa lokalîzekirî de ye (bi diyaloga destpêkê û rahênanên nivîskî).
      const unit = units.find((u) => u.lessons.some((l) => l.id === ref.lessonId));
      const lesson = localizeUnit(unit, 'KU').lessons.find((l) => l.id === ref.lessonId);
      const ex = lesson.exercises[ref.idx];
      expect(ex).toBeTruthy();
      expect(['intro', 'match']).not.toContain(ex.type);
    });
  });

  test('rahênanên dubarekirinê di hemû zimanan de amade ne', () => {
    const keys = [...pool.keys()];
    LEARN_LANGS.forEach((lang) => {
      const lessons = new Map();
      units.map((u) => localizeUnit(u, lang)).forEach((u) => u.lessons.forEach((l) => lessons.set(l.id, l)));
      keys.forEach((key) => {
        pool.get(key).forEach(({ lessonId, idx }) => {
          const ex = lessons.get(lessonId).exercises[idx];
          expect(ex.prompt, `${lang} ${lessonId} #${idx}`).toBeTruthy();
          expect(wordKey(ex.unitId, ex.wordIds[0])).toBe(key);
        });
      });
    });
  });

  test('dersên berê qedandî dikevin dubarekirinê (seedFromDone)', () => {
    const first = units[0].lessons[0];
    const done = { [first.id]: { times: 1, best: 0, at: '2026-12-10T10:00:00Z' } };
    const srs = seedFromDone({}, units, done, TODAY);
    const keys = Object.keys(srs);
    expect(keys.length).toBeGreaterThan(0);
    keys.forEach((k) => {
      expect(k.startsWith(`${units[0].id}:`)).toBe(true);
      expect(srs[k].box).toBe(2);
      expect(srs[k].due >= TODAY).toBe(true);
    });
    // Dema tiştek nû tune, heman objekt vedigere.
    expect(seedFromDone(srs, units, done, TODAY)).toBe(srs);
  });
});
