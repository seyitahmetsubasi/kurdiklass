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

// Piştî ku ders qediya û "Bidomîne" hat pêlêkirin: ders bixwe venabe
// (xwendekar bi xwe lê dixe), lê rê li ber dersa din tê nîşandan.
//   progress – pêşveçûna NÛ (ders jixwe wek qedandî hatiye nîşankirin)
// Encam: id-ya dersa ku divê li ber çavan be.
export function focusAfterLesson({ units, progress, lessonId, isAdmin = false }) {
  const next = nextLessonAfter(units, lessonId);
  // Dersa dawî ya hemû rêyê: li ber dersa ku niha qediya.
  if (!next) return lessonId;
  const state = lessonStateFor(units, progress.done, next.lesson.id);
  if (state === 'locked' && !isAdmin) {
    // Dersa din girtî ye: cihê ku xwendekar lê mabû (dersa vekirî ya yekem).
    const open = currentLessonIdsFor(units, progress.done);
    const current = units.flatMap((u) => u.lessons).find((l) => open.has(l.id));
    return current ? current.id : lessonId;
  }
  return next.lesson.id;
}
