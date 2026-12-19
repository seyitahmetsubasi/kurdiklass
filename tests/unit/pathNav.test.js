// Piştî qedandina dersê "Bidomîne" rêyê li ber dersa din nîşan dide (ne serê rêyê).
import { describe, expect, it } from 'vitest';
import LEARN_PATH_UNITS from '../../src/learnPath/units/index.js';
import {
  currentLessonIdsFor,
  lessonStateFor,
  nextLessonAfter,
  focusAfterLesson
} from '../../src/learnPath/pathNav';

const U = [
  { id: 'a', lessons: [{ id: 'a1' }, { id: 'a2' }] },
  { id: 'b', lessons: [{ id: 'b1' }, { id: 'b2' }] }
];
const doneOf = (...ids) => Object.fromEntries(ids.map((id) => [id, { times: 1, best: 0 }]));
const prog = (done, hearts = 5) => ({ done, hearts });

describe('rêya dersan', () => {
  it('dersa vekirî ya yekem û ya yekîneya dest pê kirî', () => {
    expect([...currentLessonIdsFor(U, {})]).toEqual(['a1']);
    expect([...currentLessonIdsFor(U, doneOf('a1'))]).toEqual(['a2']);
    // Yekîneya b berê dest pê kiribû, a hîn ne temam e.
    expect([...currentLessonIdsFor(U, doneOf('b1'))].sort()).toEqual(['a1', 'b2']);
    expect(lessonStateFor(U, doneOf('a1'), 'a1')).toBe('done');
    expect(lessonStateFor(U, doneOf('a1'), 'a2')).toBe('current');
    expect(lessonStateFor(U, doneOf('a1'), 'b1')).toBe('locked');
  });

  it('dersa din, yekîneya din jî', () => {
    expect(nextLessonAfter(U, 'a1').lesson.id).toBe('a2');
    expect(nextLessonAfter(U, 'a2')).toMatchObject({ unit: { id: 'b' }, lesson: { id: 'b1' } });
    expect(nextLessonAfter(U, 'b2')).toBeNull();
    expect(nextLessonAfter(U, 'tune')).toBeNull();
  });
});

describe('Bidomîne piştî dersê', () => {
  const f = (units, done, lessonId, isAdmin = false) =>
    focusAfterLesson({ units, progress: prog(done), lessonId, isAdmin });
  const U3 = [...U, { id: 'c', lessons: [{ id: 'c1' }] }];

  it('li ber dersa din, yekîneya din jî', () => {
    expect(f(U, doneOf('a1'), 'a1')).toBe('a2');
    expect(f(U, doneOf('a1', 'a2'), 'a2')).toBe('b1');
  });

  it('dersa dawî ya hemû rêyê: li ber wê dersê', () => {
    expect(f(U, doneOf('a1', 'a2', 'b1', 'b2'), 'b2')).toBe('b2');
  });

  it('dubarekirina dersa qedandî: li ber dersa din', () => {
    expect(f(U, doneOf('a1', 'a2', 'b1'), 'a1')).toBe('a2');
  });

  it('dersa din girtî: vedigere cihê ku xwendekar lê mabû', () => {
    // Piştî b2, c1 girtî ye (a2 hîn ne qedandî): li ber a2.
    expect(f(U3, doneOf('a1', 'b1', 'b2'), 'b2')).toBe('a2');
    // Rêveber: dersa girtî jî vedibe, loma li ber c1.
    expect(f(U3, doneOf('a1', 'b1', 'b2'), 'b2', true)).toBe('c1');
  });

  it('rêya rastîn: Alfabe → Silavdan → Hevnasîn → Kar û pîşe', () => {
    const order = LEARN_PATH_UNITS.flatMap((u) => u.lessons.map((l) => l.id));
    const done = {};
    for (let i = 0; i < order.length; i += 1) {
      done[order[i]] = { times: 1, best: 0 };
      expect(f(LEARN_PATH_UNITS, { ...done }, order[i])).toBe(order[Math.min(i + 1, order.length - 1)]);
    }
    const unit = (id) => LEARN_PATH_UNITS.find((u) => u.id === id).lessons;
    const upTo = (id) => Object.fromEntries(order.slice(0, order.indexOf(id) + 1).map((x) => [x, {}]));
    const lastSil = unit('silavdan').at(-1).id;
    expect(f(LEARN_PATH_UNITS, upTo(lastSil), lastSil)).toBe(unit('hevnasin')[0].id);
    const lastHev = unit('hevnasin').at(-1).id;
    expect(f(LEARN_PATH_UNITS, upTo(lastHev), lastHev)).toBe(unit('karupise')[0].id);
  });
});
