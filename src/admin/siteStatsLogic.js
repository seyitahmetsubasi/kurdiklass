// Hesabên qutiya "Hejmarên malperê" (bê React, ji bo testan jî).

// Her dersa Rêya Hînbûnê bi rêz, bi hejmarên ji stat_summary().lessons.
export function lessonRows(units, stats) {
  const byLesson = new Map((stats || []).map((s) => [s.lesson, s]));
  const rows = [];
  for (const u of units) {
    u.lessons.forEach((l, i) => {
      const s = byLesson.get(l.id) || {};
      const starts = Number(s.starts) || 0;
      const done = Number(s.done) || 0;
      const exits = Number(s.exits) || 0;
      const fails = Number(s.fails) || 0;
      rows.push({
        unitId: u.id,
        lessonId: l.id,
        index: i + 1,
        title: l.title,
        starts,
        done,
        exits,
        fails,
        closed: Math.max(0, starts - done - exits - fails),
        exitPct: Number(s.exit_pct) || 0,
        replays: Number(s.replays) || 0,
        donePct: starts ? Math.round((done / starts) * 100) : 0,
        // Kêmtir ji nîvê dersê diqedînin (bi kêmî 5 destpêk): li vir tiştek heye.
        warn: starts >= 5 && done / starts < 0.5
      });
    });
  }
  return rows;
}

export function unitTotals(rows) {
  return rows.reduce(
    (t, r) => ({ starts: t.starts + r.starts, done: t.done + r.done }),
    { starts: 0, done: 0 }
  );
}
