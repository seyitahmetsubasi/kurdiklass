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

// Navên parêzgehên Tirkiyeyê li gorî koda ISO 3166-2:TR (jimara plakayê).
const TR_PROVINCES = [
  'Adana', 'Adıyaman', 'Afyonkarahisar', 'Ağrı', 'Amasya', 'Ankara', 'Antalya', 'Artvin', 'Aydın', 'Balıkesir',
  'Bilecik', 'Bingöl', 'Bitlis', 'Bolu', 'Burdur', 'Bursa', 'Çanakkale', 'Çankırı', 'Çorum', 'Denizli',
  'Diyarbakır', 'Edirne', 'Elazığ', 'Erzincan', 'Erzurum', 'Eskişehir', 'Gaziantep', 'Giresun', 'Gümüşhane', 'Hakkari',
  'Hatay', 'Isparta', 'Mersin', 'İstanbul', 'İzmir', 'Kars', 'Kastamonu', 'Kayseri', 'Kırklareli', 'Kırşehir',
  'Kocaeli', 'Konya', 'Kütahya', 'Malatya', 'Manisa', 'Kahramanmaraş', 'Mardin', 'Muğla', 'Muş', 'Nevşehir',
  'Niğde', 'Ordu', 'Rize', 'Sakarya', 'Samsun', 'Siirt', 'Sinop', 'Sivas', 'Tekirdağ', 'Tokat',
  'Trabzon', 'Tunceli', 'Şanlıurfa', 'Uşak', 'Van', 'Yozgat', 'Zonguldak', 'Aksaray', 'Bayburt', 'Karaman',
  'Kırıkkale', 'Batman', 'Şırnak', 'Bartın', 'Ardahan', 'Iğdır', 'Yalova', 'Karabük', 'Kilis', 'Osmaniye', 'Düzce'
];

export function countryName(code) {
  const c = String(code || '').toUpperCase();
  if (!/^[A-Z]{2}$/.test(c)) return c || '?';
  try {
    return new Intl.DisplayNames(['tr'], { type: 'region' }).of(c) || c;
  } catch {
    return c;
  }
}

export function regionName(country, region) {
  const r = String(region || '');
  if (String(country).toUpperCase() === 'TR' && /^\d{1,2}$/.test(r)) {
    const name = TR_PROVINCES[Number(r) - 1];
    if (name) return name;
  }
  return r ? `${String(country).toUpperCase()}-${r}` : '';
}

export function placeLabel({ country, region, city }) {
  const parts = [];
  if (city) parts.push(city);
  const reg = region ? regionName(country, region) : '';
  if (reg && reg !== city) parts.push(reg);
  parts.push(countryName(country));
  return parts.join(', ');
}
