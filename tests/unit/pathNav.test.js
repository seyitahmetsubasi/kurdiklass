// Piştî qedandina dersê "Bidomîne" dersa din vedike (ne serê rêyê).
import { describe, expect, it } from 'vitest';
import LEARN_PATH_UNITS from '../../src/learnPath/units/index.js';
import {
  currentLessonIdsFor,
  lessonStateFor,
  nextLessonAfter,
  planAfterLesson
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
  it('dersa nû ya din rasterast dest pê dike', () => {
    expect(planAfterLesson({ units: U, progress: prog(doneOf('a1')), lessonId: 'a1' })).toEqual({
      start: { unitId: 'a', lessonId: 'a2', practice: false }
    });
  });

  it('dersa dawî ya yekîneyê: dersa yekem a yekîneya din', () => {
    expect(planAfterLesson({ units: U, progress: prog(doneOf('a1', 'a2')), lessonId: 'a2' })).toEqual({
      start: { unitId: 'b', lessonId: 'b1', practice: false }
    });
  });

  it('dersa dawî ya hemû rêyê: vegere rêyê li ber wê dersê', () => {
    const done = doneOf('a1', 'a2', 'b1', 'b2');
    expect(planAfterLesson({ units: U, progress: prog(done), lessonId: 'b2' })).toEqual({ focus: 'b2' });
  });

  it('dubarekirina dersa qedandî: dersa din jî wek dubarekirin', () => {
    const done = doneOf('a1', 'a2', 'b1');
    expect(planAfterLesson({ units: U, progress: prog(done), lessonId: 'a1' })).toEqual({
      start: { unitId: 'a', lessonId: 'a2', practice: true }
    });
    // Piştî dersên qedandî, dersa vekirî bi dil e.
    expect(planAfterLesson({ units: U, progress: prog(done), lessonId: 'a2' })).toEqual({
      start: { unitId: 'b', lessonId: 'b1', practice: true }
    });
    expect(planAfterLesson({ units: U, progress: prog(done), lessonId: 'b1' })).toEqual({
      start: { unitId: 'b', lessonId: 'b2', practice: false }
    });
  });

  it('bê dil: dersa nû dest pê nake, rêyê li ber wê nîşan dide', () => {
    expect(planAfterLesson({ units: U, progress: prog(doneOf('a1'), 0), lessonId: 'a1' })).toEqual({
      focus: 'a2'
    });
  });

  it('xwendekar dersa girtî venake: vedigere cihê ku lê mabû', () => {
    // b2 qedandî ye, lê a2 û b1 na: piştî b2 tiştek tune; piştî a1 → a2.
    const done = doneOf('a1', 'b1');
    // Yekîneya b dest pê kiriye: b2 vekirî ye; a2 jî vekirî ye.
    expect(planAfterLesson({ units: U, progress: prog(done), lessonId: 'b1' }).start.lessonId).toBe('b2');
    const U3 = [...U, { id: 'c', lessons: [{ id: 'c1' }] }];
    const done3 = doneOf('a1', 'b1', 'b2');
    // Piştî b2, c1 girtî ye (a2 hîn ne qedandî): vegere a2.
    expect(planAfterLesson({ units: U3, progress: prog(done3), lessonId: 'b2' })).toEqual({ focus: 'a2' });
  });

  it('rêveber: dersa girtî jî wek dubarekirin vedike', () => {
    const U3 = [...U, { id: 'c', lessons: [{ id: 'c1' }] }];
    expect(
      planAfterLesson({ units: U3, progress: prog(doneOf('a1', 'b1', 'b2')), lessonId: 'b2', isAdmin: true })
    ).toEqual({ start: { unitId: 'c', lessonId: 'c1', practice: true } });
    expect(
      planAfterLesson({ units: U, progress: prog({}, 0), lessonId: 'a1', isAdmin: true })
    ).toEqual({ start: { unitId: 'a', lessonId: 'a2', practice: true } });
  });

  it('rêya rastîn: Alfabe → Silavdan → Hevnasîn → Kar û pîşe', () => {
    const order = LEARN_PATH_UNITS.flatMap((u) => u.lessons.map((l) => l.id));
    const done = {};
    for (let i = 0; i < order.length; i += 1) {
      done[order[i]] = { times: 1, best: 0 };
      const plan = planAfterLesson({ units: LEARN_PATH_UNITS, progress: prog({ ...done }), lessonId: order[i] });
      if (i + 1 < order.length) {
        expect(plan).toEqual({
          start: expect.objectContaining({ lessonId: order[i + 1], practice: false })
        });
      } else {
        expect(plan).toEqual({ focus: order[i] });
      }
    }
    const last = (id) => LEARN_PATH_UNITS.find((u) => u.id === id).lessons.at(-1).id;
    const first = (id) => LEARN_PATH_UNITS.find((u) => u.id === id).lessons[0].id;
    const upTo = (id) => Object.fromEntries(order.slice(0, order.indexOf(id) + 1).map((x) => [x, { times: 1, best: 0 }]));
    expect(planAfterLesson({ units: LEARN_PATH_UNITS, progress: prog(upTo(last('silavdan'))), lessonId: last('silavdan') }))
      .toEqual({ start: { unitId: 'hevnasin', lessonId: first('hevnasin'), practice: false } });
    expect(planAfterLesson({ units: LEARN_PATH_UNITS, progress: prog(upTo(last('hevnasin'))), lessonId: last('hevnasin') }))
      .toEqual({ start: { unitId: 'karupise', lessonId: first('karupise'), practice: false } });
  });
});
