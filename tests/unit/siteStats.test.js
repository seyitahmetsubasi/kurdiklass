import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { hostKind, referrerHost, statsAllowed, storedAdminSession } from '../../src/stats.js';
import { countryName, lessonRows, placeLabel, regionName, unitTotals } from '../../src/admin/siteStatsLogic.js';
import geoHandler, { geoFromHeaders } from '../../api/geo.js';
import LEARN_PATH_UNITS from '../../src/learnPath/units/index.js';

const root = new URL('../../', import.meta.url);
const read = (p) => readFileSync(new URL(p, root), 'utf8');

const visitor = {
  prod: true,
  hostname: 'kurdiklass1.vercel.app',
  userAgent: 'Mozilla/5.0 (iPhone) Safari',
  webdriver: false,
  admin: false
};

describe('hejmarên malperê: kengê tê şandin', () => {
  it('malpera rastîn, pêşdîtin û localhost ji hev cuda dike', () => {
    expect(hostKind('kurdiklass1.vercel.app')).toBe('live');
    expect(hostKind('kurdiklass1-git-ziyaretci-sayaci-kurdi-klass.vercel.app')).toBe('preview');
    expect(hostKind('kurdiklass.com')).toBe('live');
    expect(hostKind('localhost')).toBe(null);
    expect(hostKind('127.0.0.1')).toBe(null);
  });

  it('tenê ji mêvanên rastîn dişîne', () => {
    expect(statsAllowed(visitor)).toBe(true);
    expect(statsAllowed({ ...visitor, hostname: 'kurdiklass1-abc-kurdi-klass.vercel.app' })).toBe(true);
    expect(statsAllowed({ ...visitor, prod: false })).toBe(false);
    expect(statsAllowed({ ...visitor, hostname: 'localhost' })).toBe(false);
    expect(statsAllowed({ ...visitor, webdriver: true })).toBe(false);
    expect(statsAllowed({ ...visitor, admin: true })).toBe(false);
    expect(statsAllowed({ ...visitor, userAgent: 'Mozilla/5.0 (compatible; Googlebot/2.1)' })).toBe(false);
    expect(statsAllowed({ ...visitor, userAgent: 'Mozilla/5.0 HeadlessChrome/120' })).toBe(false);
  });

  it('ji navnîşana ku jê hat tenê domainê digire', () => {
    expect(referrerHost('https://www.google.com/search?q=kurdi', 'kurdiklass1.vercel.app')).toBe('google.com');
    expect(referrerHost('https://kurdiklass1.vercel.app/ferheng', 'kurdiklass1.vercel.app')).toBe(null);
    expect(referrerHost('', 'kurdiklass1.vercel.app')).toBe(null);
    expect(referrerHost('not a url', 'x')).toBe(null);
  });

  it('danişîna rêveber a tomarkirî dinase', () => {
    const store = (obj) => ({
      length: Object.keys(obj).length,
      key: (i) => Object.keys(obj)[i],
      getItem: (k) => obj[k] ?? null
    });
    const admin = JSON.stringify({ user: { app_metadata: { role: 'admin' } } });
    expect(storedAdminSession(store({ 'sb-mzsx-auth-token': admin }))).toBe(true);
    expect(storedAdminSession(store({ 'sb-mzsx-auth-token': JSON.stringify({ user: { app_metadata: {} } }) }))).toBe(false);
    expect(storedAdminSession(store({ other: admin }))).toBe(false);
  });
});

describe('qutiya /reveber', () => {
  it('her dersê bi rêz nîşan dide û "kapattı" hesab dike', () => {
    const rows = lessonRows(LEARN_PATH_UNITS, [
      { unit: 'alfabe', lesson: 'alfabe-1', starts: 10, done: 4, exits: 3, fails: 1, exit_pct: 35, replays: 2 }
    ]);
    const total = LEARN_PATH_UNITS.reduce((n, u) => n + u.lessons.length, 0);
    expect(rows).toHaveLength(total);
    const a1 = rows.find((r) => r.lessonId === 'alfabe-1');
    expect(a1).toMatchObject({ index: 1, starts: 10, done: 4, closed: 2, donePct: 40, exitPct: 35, warn: true });
    const other = rows.find((r) => r.lessonId !== 'alfabe-1');
    expect(other).toMatchObject({ starts: 0, done: 0, closed: 0, warn: false });
    expect(unitTotals(rows.filter((r) => r.unitId === 'alfabe'))).toEqual({ starts: 10, done: 4 });
  });

  it('qutî li panelê ye', () => {
    expect(read('src/admin/AdminPanel.jsx')).toMatch(/<SiteStats \/>/);
  });
});

describe('malper rûpel û dersan dişîne', () => {
  it('App her rûpelê dişîne, ne /reveber', () => {
    const app = read('src/App.jsx');
    expect(app).toMatch(/trackView\(/);
    expect(app).toMatch(/if \(activeView === 'admin'\) return;/);
    expect(app).toMatch(/markAdminDevice\(\)/);
  });

  it('LearnPath destpêk, qedandin û derketinê dişîne', () => {
    const lp = read('src/learnPath/LearnPath.jsx');
    for (const kind of ['lesson_start', 'lesson_done', 'lesson_exit']) {
      expect(lp).toContain(`trackLesson('${kind}'`);
    }
  });
});

describe('veritabanı: daneyên kesane tune', () => {
  const sql = read('supabase/migrations/20270101120000_site_stats.sql');
  it('IP nayê tomarkirin, tenê hash', () => {
    const table = sql.slice(sql.indexOf('create table if not exists public.stat_events'), sql.indexOf('create index'));
    expect(table).not.toMatch(/\bip\b/i);
    expect(table).not.toMatch(/user_agent|email/i);
    expect(sql).toMatch(/extensions\.hmac/);
  });
  it('tablo RLS bi wan re ye, xwendin tenê ji rêveber re', () => {
    for (const t of ['stat_salt', 'stat_events', 'stat_days']) {
      expect(sql).toContain(`alter table public.${t} enable row level security;`);
    }
    expect(sql).toMatch(/revoke all on function public\.stat_summary\(integer, boolean\) from public, anon;/);
    expect(sql).toMatch(/kk_admin_aal_ok/);
  });
});

describe('welat, il û bajar', () => {
  it('/api/geo tenê welat, herêm û bajar dide, bê IP', () => {
    const req = { headers: { 'x-vercel-ip-country': 'tr', 'x-vercel-ip-country-region': '21', 'x-vercel-ip-city': 'Diyarbak%C4%B1r', 'x-forwarded-for': '1.2.3.4' } };
    expect(geoFromHeaders(req)).toEqual({ country: 'TR', region: '21', city: 'Diyarbakır' });
    expect(geoFromHeaders({ headers: {} })).toEqual({ country: null, region: null, city: null });
    let body = '';
    const headers = {};
    geoHandler(req, { setHeader: (k, v) => { headers[k] = v; }, end: (b) => { body = b; } });
    expect(body).not.toContain('1.2.3.4');
    expect(headers['Cache-Control']).toMatch(/no-store/);
  });

  it('navên il û welatan', () => {
    expect(regionName('TR', '21')).toBe('Diyarbakır');
    expect(regionName('TR', '02')).toBe('Adıyaman');
    expect(regionName('TR', '81')).toBe('Düzce');
    expect(regionName('DE', 'BE')).toBe('DE-BE');
    expect(countryName('TR')).toBe('Türkiye');
    expect(placeLabel({ country: 'TR', region: '21', city: 'Diyarbakır' })).toBe('Diyarbakır, Türkiye');
    expect(placeLabel({ country: 'TR', region: '21', city: 'Bağlar' })).toBe('Bağlar, Diyarbakır, Türkiye');
  });

  it('cih tenê wek hejmara giştî tê tomarkirin', () => {
    const sql = read('supabase/migrations/20270101130000_site_stats_places.sql');
    const table = sql.slice(sql.indexOf('create table if not exists public.stat_places'), sql.indexOf('alter table public.stat_places'));
    expect(table).not.toMatch(/visitor_d|visitor_w|\bip\b/);
    expect(sql).toContain('alter table public.stat_places enable row level security;');
    expect(sql).toMatch(/revoke all on function public\.stat_places_summary\(integer, boolean\) from public, anon;/);
    expect(read('src/stats.js')).toContain("fetch('/api/geo'");
  });
});
