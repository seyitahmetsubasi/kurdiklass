// Qutiya "Hejmarên malperê" li /reveber, bi rêveberekî teqlîdî (aal2) û daneyên teqlîdî.
// Li localhost malper ti carî stat_track naşîne.
import { test, expect } from './fixtures';

const SUPABASE = 'https://mzsxryxuvyllljvbrzul.supabase.co';
const b64url = (obj) => Buffer.from(JSON.stringify(obj)).toString('base64url');

const SUMMARY = {
  today: '2027-01-01',
  from: '2026-12-26',
  days: ['2026-12-26', '2026-12-27', '2026-12-28', '2026-12-29', '2026-12-30', '2026-12-31', '2027-01-01'].map(
    (day, i) => ({ day, visitors: i * 3, views: i * 7 })
  ),
  weeks: [{ week: '2026-12-21', visitors: 12 }, { week: '2026-12-28', visitors: 20 }],
  months: [],
  totals: { visitors_today: 18, views: 240, visitor_days: 63, lesson_starts: 40, lesson_done: 25, google: 9 },
  pages: [{ page: 'learn', views: 120 }, { page: 'ferheng', views: 80 }],
  words: [{ word: 'pirtûk', views: 6 }],
  refs: [{ ref: 'google.com', visitors: 9 }],
  langs: [{ lang: 'TR', visitors: 40 }],
  devices: [{ device: 'phone', visitors: 45 }],
  countries: [{ country: 'TR', visitors: 30 }],
  lessons: [{ unit: 'alfabe', lesson: 'alfabe-1', starts: 20, done: 8, exits: 6, fails: 2, exit_pct: 30, replays: 3 }]
};

const PLACES = {
  countries: [{ country: 'TR', visitors: 30, views: 90 }, { country: 'DE', visitors: 8, views: 20 }],
  regions: [{ country: 'TR', region: '21', visitors: 12, views: 40 }],
  cities: [{ country: 'TR', region: '21', city: 'Diyarbakır', visitors: 12, views: 40 }]
};

function mockAdmin(page, calls) {
  const now = Math.floor(Date.now() / 1000);
  const user = {
    id: '00000000-0000-0000-0000-000000000001',
    aud: 'authenticated',
    role: 'authenticated',
    email: 'reveber@example.test',
    app_metadata: { role: 'admin', provider: 'email' },
    user_metadata: {},
    created_at: '2026-12-01T00:00:00Z',
    factors: [{
      id: 'f1', factor_type: 'totp', status: 'verified', friendly_name: 'KurdiKlass test',
      created_at: '2026-12-21T10:00:00Z', updated_at: '2026-12-21T10:00:00Z'
    }]
  };
  const access = `${b64url({ alg: 'HS256', typ: 'JWT' })}.${b64url({
    sub: user.id, aud: 'authenticated', role: 'authenticated', email: user.email,
    app_metadata: { role: 'admin' }, aal: 'aal2', amr: [{ method: 'totp', timestamp: now }], session_id: 's1', iat: now, exp: now + 3600
  })}.sig`;
  const session = { access_token: access, token_type: 'bearer', expires_in: 3600, expires_at: now + 3600, refresh_token: 'r1', user };
  const json = (route, body) => route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(body) });
  return page.route(`${SUPABASE}/**`, async (route) => {
    const req = route.request();
    const path = new URL(req.url()).pathname;
    if (path.startsWith('/rest/v1/rpc/stat_')) {
      calls.push(path);
      if (path.endsWith('stat_places_summary')) return json(route, PLACES);
      if (path.endsWith('/stat_summary')) return json(route, SUMMARY);
      return route.fulfill({ status: 204, body: '' });
    }
    if (path === '/auth/v1/token') return json(route, session);
    if (path === '/auth/v1/user') return json(route, user);
    if (path === '/auth/v1/logout') return route.fulfill({ status: 204, body: '' });
    if (path.startsWith('/auth/v1/')) return json(route, {});
    const headers = { ...req.headers() };
    if (headers.apikey) headers.authorization = `Bearer ${headers.apikey}`;
    return route.continue({ headers });
  });
}

test('/reveber: hejmarên malperê tên nîşandan', async ({ page }) => {
  const calls = [];
  await mockAdmin(page, calls);
  await page.goto('/reveber?lang=tr');
  await page.locator('input[type="email"]').fill('reveber@example.test');
  await page.locator('input[type="password"]').fill('test-sifre-123');
  await page.locator('form button[type="submit"]').first().click();

  const box = page.locator('[data-site-stats]');
  await expect(box).toBeVisible();
  await expect(box).toContainText('Bugün ziyaretçi');
  await expect(box).toContainText('18');
  await expect(box).toContainText("Google'dan gelen");
  await box.locator('[data-stat-unit="alfabe"] button').first().click();
  const row = box.locator('[data-stat-lesson="alfabe-1"]');
  await expect(row).toContainText('20');
  await expect(row).toContainText('%40');
  const places = box.locator('[data-stat-places]');
  await expect(places).toContainText('Türkiye');
  await expect(places).toContainText('Diyarbakır, Türkiye');
  await expect(places).toContainText('Almanya');
  await box.getByRole('button', { name: 'Son 7 gün' }).click();
  await expect.poll(() => calls.filter((c) => c.endsWith('/stat_summary')).length).toBeGreaterThan(1);
  expect(calls.some((c) => c.endsWith('stat_track'))).toBe(false);
});

test('li localhost rûpel û ders nayên şandin', async ({ page }) => {
  const sent = [];
  await page.route(`${SUPABASE}/rest/v1/rpc/stat_track`, (route) => {
    sent.push(route.request().url());
    return route.fulfill({ status: 204, body: '' });
  });
  await page.goto('/hin-bibe?lang=tr');
  await expect(page.locator('[data-unit-id]').first()).toBeVisible();
  await page.goto('/ferheng?lang=tr');
  await page.waitForTimeout(1000);
  expect(sent).toHaveLength(0);
});
