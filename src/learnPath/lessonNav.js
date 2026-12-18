// Rêveçûna di nav dersê de: xwendekar (û rêveber) dikare vegere rahênaneke
// ku berê derbas kiriye û dîsa bilîze.
//
//   queue – rêza rahênanan (indeksên lesson.exercises; yên şaş dîsa li dawiyê)
//   pos   – rahênana yekem a ku hîn nehatiye qedandin ("pêş")
//   view  – rahênana ku niha tê nîşandan (view <= pos)
//
// Dema view < pos, xwendekar li rahênaneke berê ye ("dîsa lîstin"):
// bersiv dikare were kontrolkirin, lê dil, şaşî û XP naguherin.

export function createLessonNav(exerciseCount) {
  return {
    queue: Array.from({ length: exerciseCount }, (_, i) => i),
    pos: 0,
    view: 0,
    requeued: []
  };
}

export const isRevisit = (nav) => nav.view < nav.pos;

export const canGoBack = (nav) => nav.view > 0;

export const currentExercise = (nav) => nav.queue[nav.view];

// Vegere rahênana berê. Heke rahênana "pêş" berê hatibe kontrolkirin
// (bersiv hat dayîn), ew wek qedandî tê hesibandin, da ku ne dubare bibe.
export function goBack(nav, frontierAnswered = false) {
  if (!canGoBack(nav)) return nav;
  const pos = nav.view === nav.pos && frontierAnswered ? Math.min(nav.queue.length, nav.pos + 1) : nav.pos;
  return { ...nav, pos, view: nav.view - 1 };
}

// Bersiva şaş li "pêş": rahênan carekê dîsa li dawiya rêzê tê zêdekirin.
// Di dîsa lîstinê de rêz naguhere.
export function markWrong(nav) {
  if (isRevisit(nav)) return nav;
  const exIdx = currentExercise(nav);
  if (nav.requeued.includes(exIdx)) return nav;
  return { ...nav, queue: [...nav.queue, exIdx], requeued: [...nav.requeued, exIdx] };
}

// Bidomîne. finished: true gava ders bi dawî bû.
export function goForward(nav) {
  if (isRevisit(nav)) {
    const view = nav.view + 1;
    if (view >= nav.queue.length) return { nav: { ...nav, view, pos: nav.queue.length }, finished: true };
    return { nav: { ...nav, view }, finished: false };
  }
  const next = nav.pos + 1;
  if (next >= nav.queue.length) return { nav: { ...nav, pos: nav.queue.length, view: nav.queue.length }, finished: true };
  return { nav: { ...nav, pos: next, view: next }, finished: false };
}

// Ji bo xêza pêşveçûnê (0–100), li gorî "pêş".
export const progressPercent = (nav) =>
  nav.queue.length ? Math.round((Math.min(nav.pos, nav.queue.length) / nav.queue.length) * 100) : 0;
