// Dengên dersan: bişkoka dengê tenê li cihê ku tomar heye xuya dibe.
import { test, expect } from './fixtures';

// WAV-a piçûk a bêdeng (0.1 s) ji bo ceribandinê.
function silentWav() {
  const rate = 8000;
  const n = 800;
  const buf = Buffer.alloc(44 + n);
  buf.write('RIFF', 0);
  buf.writeUInt32LE(36 + n, 4);
  buf.write('WAVEfmt ', 8);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(1, 22);
  buf.writeUInt32LE(rate, 24);
  buf.writeUInt32LE(rate, 28);
  buf.writeUInt16LE(1, 32);
  buf.writeUInt16LE(8, 34);
  buf.write('data', 36);
  buf.writeUInt32LE(n, 40);
  buf.fill(128, 44);
  return buf;
}

async function mockAudio(page, rows) {
  await page.route('**/rest/v1/lesson_audio*', (route) =>
    route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(rows) })
  );
  await page.route('https://deng.test/**', (route) =>
    route.fulfill({ status: 200, contentType: 'audio/wav', body: silentWav() })
  );
}

test('peyva bi tomar bişkoka dengê nîşan dide', async ({ page }) => {
  await mockAudio(page, [
    { key: 'agir', url: 'https://deng.test/agir.wav' },
    { key: 'tîp:a', url: 'https://deng.test/a.wav' }
  ]);
  const played = [];
  page.on('request', (r) => r.url().startsWith('https://deng.test/') && played.push(r.url()));
  await page.goto('/hin-bibe?lang=ku');
  await page.getByRole('button', { name: 'Ders 1: A · B · C · Ç · D' }).click();
  await expect(page.getByText('Tîpa nû')).toBeVisible();
  const speak = page.locator('[data-speak]');
  await expect(speak).toHaveCount(2);
  await speak.last().click();
  await expect.poll(() => played.some((u) => u.endsWith('/agir.wav'))).toBe(true);
});

test('bê tomar bişkoka dengê tune', async ({ page }) => {
  await mockAudio(page, []);
  await page.goto('/hin-bibe?lang=ku');
  await page.getByRole('button', { name: 'Ders 1: A · B · C · Ç · D' }).click();
  await expect(page.getByText('Tîpa nû')).toBeVisible();
  await expect(page.locator('[data-speak]')).toHaveCount(0);
});
