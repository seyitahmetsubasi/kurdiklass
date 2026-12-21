// Têketina rêveberiyê bi piştrastkirina du-gavî (TOTP).
// Supabase Auth li vir tê teqlîdkirin (tu hesabê rastîn nayê bikaranîn); bangên din
// wek mêvanekî bê têketin diçin Supabase ya rastîn (tenê xwendin).
import { test, expect } from './fixtures';

const SUPABASE = 'https://mzsxryxuvyllljvbrzul.supabase.co';
const RIGHT = '123456';
const b64url = (obj) => Buffer.from(JSON.stringify(obj)).toString('base64url');
const QR = `data:image/svg+xml;utf-8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"><rect width="10" height="10"/></svg>')}`;

function mockAuth(page, { enrolled }) {
  const state = { factor: enrolled ? { id: 'f1', status: 'verified' } : null, aal: 'aal1', calls: [] };
  const user = () => ({
    id: '00000000-0000-0000-0000-000000000001',
    aud: 'authenticated',
    role: 'authenticated',
    email: 'reveber@example.test',
    app_metadata: { role: 'admin', provider: 'email' },
    user_metadata: {},
    created_at: '2026-12-01T00:00:00Z',
    factors: state.factor
      ? [{
          id: state.factor.id,
          factor_type: 'totp',
          status: state.factor.status,
          friendly_name: 'KurdiKlass test',
          created_at: '2026-12-21T10:00:00Z',
          updated_at: '2026-12-21T10:00:00Z'
        }]
      : []
  });
  const session = () => {
    const now = Math.floor(Date.now() / 1000);
    const access = `${b64url({ alg: 'HS256', typ: 'JWT' })}.${b64url({
      sub: user().id,
      aud: 'authenticated',
      role: 'authenticated',
      email: user().email,
      app_metadata: { role: 'admin' },
      aal: state.aal,
      amr: [{ method: state.aal === 'aal2' ? 'totp' : 'password', timestamp: now }],
      session_id: 's1',
      iat: now,
      exp: now + 3600
    })}.sig`;
    return { access_token: access, token_type: 'bearer', expires_in: 3600, expires_at: now + 3600, refresh_token: 'r1', user: user() };
  };
  const json = (route, body, status = 200) =>
    route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(body) });

  return page
    .route(`${SUPABASE}/**`, async (route) => {
      const req = route.request();
      const url = new URL(req.url());
      const path = url.pathname;
      if (!path.startsWith('/auth/v1/')) {
        // Wek mêvan: tokena teqlîdî naşîne.
        const headers = { ...req.headers() };
        if (headers.apikey) headers.authorization = `Bearer ${headers.apikey}`;
        return route.continue({ headers });
      }
      state.calls.push(`${req.method()} ${path}`);
      if (path === '/auth/v1/token') return json(route, session());
      if (path === '/auth/v1/user') return json(route, user());
      if (path === '/auth/v1/logout') return route.fulfill({ status: 204, body: '' });
      if (path === '/auth/v1/factors' && req.method() === 'POST') {
        state.factor = { id: 'f1', status: 'unverified' };
        return json(route, {
          id: 'f1',
          type: 'totp',
          friendly_name: 'KurdiKlass test',
          totp: { qr_code: QR, secret: 'JBSWY3DPEHPK3PXP', uri: 'otpauth://totp/KurdiKlass:reveber?secret=JBSWY3DPEHPK3PXP&issuer=KurdiKlass' }
        });
      }
      const m = path.match(/^\/auth\/v1\/factors\/([^/]+)(?:\/(challenge|verify))?$/);
      if (m && m[2] === 'challenge') {
        return json(route, { id: 'c1', type: 'totp', expires_at: Math.floor(Date.now() / 1000) + 300 });
      }
      if (m && m[2] === 'verify') {
        const body = JSON.parse(req.postData() || '{}');
        if (body.code !== RIGHT) {
          return json(route, { code: 'mfa_verification_failed', message: 'Invalid TOTP code entered' }, 422);
        }
        state.factor = { id: m[1], status: 'verified' };
        state.aal = 'aal2';
        return json(route, session());
      }
      if (m && req.method() === 'DELETE') {
        state.factor = null;
        return json(route, { id: m[1] });
      }
      return json(route, {});
    })
    .then(() => state);
}

async function signIn(page) {
  await page.goto('/reveber?lang=tr');
  await page.locator('input[type="email"]').fill('reveber@example.test');
  await page.locator('input[type="password"]').fill('test-sifre-123');
  await page.locator('form button[type="submit"]').first().click();
}

test('ilk girişte telefon kurulumu istenir, kod doğru olunca panel açılır', async ({ page }) => {
  await mockAuth(page, { enrolled: false });
  await signIn(page);

  await expect(page.getByTestId('mfa-enroll')).toBeVisible();
  await expect(page.getByText('Yönetici girişini telefonla koru')).toBeVisible();
  await expect(page.getByText('Panela Rêveberiyê (KurdiKlass)')).toHaveCount(0);
  await expect(page.getByTestId('mfa-enroll').locator('img[alt="QR"]')).toBeVisible();
  await expect(page.getByText('JBSWY3DPEHPK3PXP')).toBeVisible();

  const code = page.getByTestId('mfa-code');
  await code.fill('000000');
  await page.getByRole('button', { name: 'Kurulumu bitir' }).click();
  await expect(page.getByTestId('mfa-enroll').getByRole('alert')).toContainText('Kod doğru değil');
  await expect(page.getByText('Panela Rêveberiyê (KurdiKlass)')).toHaveCount(0);

  await code.fill(RIGHT);
  await page.getByRole('button', { name: 'Kurulumu bitir' }).click();
  await expect(page.getByText('Panela Rêveberiyê (KurdiKlass)')).toBeVisible();
  await expect(page.getByTestId('mfa-security')).toContainText('İki adımlı doğrulama açık');
});

test('telefonu kayıtlı yönetici şifreden sonra kod yazmadan panele giremez', async ({ page }) => {
  await mockAuth(page, { enrolled: true });
  await signIn(page);

  await expect(page.getByTestId('mfa-code-step')).toBeVisible();
  await expect(page.getByText('Panela Rêveberiyê (KurdiKlass)')).toHaveCount(0);
  // Yeniden yüklemek de paneli açmaz.
  await page.reload();
  await expect(page.getByTestId('mfa-code-step')).toBeVisible();
  await expect(page.getByText('Panela Rêveberiyê (KurdiKlass)')).toHaveCount(0);

  await page.getByTestId('mfa-code').fill(RIGHT);
  await page.getByRole('button', { name: 'Doğrula' }).click();
  await expect(page.getByText('Panela Rêveberiyê (KurdiKlass)')).toBeVisible();
});

test('kod ekranında vazgeçince çıkış yapılır', async ({ page }) => {
  await mockAuth(page, { enrolled: true });
  await signIn(page);
  await expect(page.getByTestId('mfa-code-step')).toBeVisible();
  await page.getByRole('button', { name: 'Vazgeç ve çıkış yap' }).click();
  await expect(page.locator('input[type="password"]')).toBeVisible();
});
