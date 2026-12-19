// Rêya dersan: kîjan ders vekirî ye û piştî qedandina dersekê "Bidomîne"
// xwendekar dibe ku derê.
//
//   units – yekîneyên rêzkirî (her yek bi lessons)
//   done  – progress.done ({ [lessonId]: { times, best, at } })

// Dersên vekirî: dersa yekem a neqedandî li ser hemû rêyê, û her wiha di
// yekîneyeke ku berê dest pê kiribû de dersa wê ya din (wek Silavdan, dema
// yekîneyek nû berî wê hat zêdekirin).
export function currentLessonIdsFor(units, done) {
  const open = new Set();
  for (const u of units) {
    const n = u.lessons.find((l) => !done[l.id]);
    if (n) {
      open.add(n.id);
      break;
    }
  }
  units.forEach((u) => {
    if (!u.lessons.some((l) => done[l.id])) return;
    const n = u.lessons.find((l) => !done[l.id]);
    if (n) open.add(n.id);
  });
  return open;
}

// Rewşa dersekê: 'done' | 'current' | 'locked'.
export function lessonStateFor(units, done, lessonId) {
  if (done[lessonId]) return 'done';
  if (currentLessonIdsFor(units, done).has(lessonId)) return 'current';
  return 'locked';
}

// Dersa li pey dersekê li ser rêyê (yekîneya din jî), an null.
export function nextLessonAfter(units, lessonId) {
  const flat = units.flatMap((u) => u.lessons.map((l) => ({ unit: u, lesson: l })));
  const i = flat.findIndex(({ lesson }) => lesson.id === lessonId);
  if (i < 0 || i + 1 >= flat.length) return null;
  return flat[i + 1];
}

// Piştî ku ders qediya û "Bidomîne" hat pêlêkirin, ka çi bibe.
//   progress – pêşveçûna NÛ (ders jixwe wek qedandî hatiye nîşankirin)
// Encam:
//   { start: { unitId, lessonId, practice } } – dersa din rasterast dest pê dike
//   { focus: lessonId }                      – vegera rêyê, li ber vê dersê
export function planAfterLesson({ units, progress, lessonId, isAdmin = false }) {
  const next = nextLessonAfter(units, lessonId);
  // Dersa dawî ya hemû rêyê: vegere rêyê, li ber dersa ku niha qediya.
  if (!next) return { focus: lessonId };
  const state = lessonStateFor(units, progress.done, next.lesson.id);
  const hearts = progress.hearts ?? 0;
  if (state === 'locked' && !isAdmin) {
    // Nabe ku xwendekar dersa girtî veke: vegere cihê ku lê mabû.
    const current = units
      .flatMap((u) => u.lessons)
      .find((l) => currentLessonIdsFor(units, progress.done).has(l.id));
    return { focus: current ? current.id : lessonId };
  }
  // Wek startLesson di LearnPath.jsx de.
  const practice = state === 'done' || state === 'locked' || (isAdmin && hearts <= 0);
  if (!practice && hearts <= 0) return { focus: next.lesson.id };
  return { start: { unitId: next.unit.id, lessonId: next.lesson.id, practice } };
}
