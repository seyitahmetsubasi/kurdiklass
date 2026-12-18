// Vegera li rahênaneke berê di nav dersê de.
import { describe, expect, it } from 'vitest';
import {
  canGoBack,
  createLessonNav,
  currentExercise,
  goBack,
  goForward,
  isRevisit,
  markWrong,
  progressPercent
} from '../../src/learnPath/lessonNav';
import { getLearnTexts, LEARN_LANGS } from '../../src/learnPath/i18n';

const forward = (nav) => goForward(nav).nav;

describe('lessonNav', () => {
  it('li rahênana yekem paşve naçe', () => {
    const nav = createLessonNav(3);
    expect(canGoBack(nav)).toBe(false);
    expect(goBack(nav)).toBe(nav);
  });

  it('vedigere rahênana berê û dîsa tê cihê xwe', () => {
    let nav = forward(forward(createLessonNav(4))); // li rahênana 3yan
    expect(currentExercise(nav)).toBe(2);
    nav = goBack(nav, false);
    expect(currentExercise(nav)).toBe(1);
    expect(isRevisit(nav)).toBe(true);
    nav = goBack(nav, false);
    expect(currentExercise(nav)).toBe(0);
    expect(canGoBack(nav)).toBe(false);
    nav = forward(forward(nav));
    expect(isRevisit(nav)).toBe(false);
    expect(currentExercise(nav)).toBe(2);
  });

  it('rahênana ku bersiva wê hatibû dayîn dubare nabe', () => {
    let nav = forward(createLessonNav(3)); // li 2yan, bersiv hat dayîn
    nav = goBack(nav, true);
    expect(nav.pos).toBe(2);
    nav = forward(nav); // dîsa li 2yan, wek dîsa lîstin
    expect(currentExercise(nav)).toBe(1);
    expect(isRevisit(nav)).toBe(true);
    nav = forward(nav);
    expect(currentExercise(nav)).toBe(2);
    expect(isRevisit(nav)).toBe(false);
  });

  it('di dîsa lîstinê de şaşî rêzê naguhere', () => {
    let nav = forward(createLessonNav(3));
    nav = goBack(nav, false);
    expect(markWrong(nav)).toBe(nav);
    nav = forward(nav);
    const wrong = markWrong(nav);
    expect(wrong.queue).toEqual([0, 1, 2, 1]);
    expect(markWrong(wrong).queue).toEqual([0, 1, 2, 1]);
  });

  it('ders piştî rahênana dawî bi dawî dibe, herwiha piştî vegerê', () => {
    let nav = forward(createLessonNav(2)); // li ya dawî
    expect(goForward(nav).finished).toBe(true);
    nav = goBack(nav, true); // ya dawî bersiv dabû, vegeriya
    expect(progressPercent(nav)).toBe(100);
    nav = forward(nav); // dîsa li ya dawî
    expect(isRevisit(nav)).toBe(true);
    expect(goForward(nav).finished).toBe(true);
  });

  it('nivîsên bişkokê û agahiyê bi hemû zimanan hene', () => {
    for (const lang of LEARN_LANGS) {
      const t = getLearnTexts(lang);
      expect(t.back_btn, lang).toBeTruthy();
      expect(t.revisit_note, lang).toBeTruthy();
    }
  });
});
