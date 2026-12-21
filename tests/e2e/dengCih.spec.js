// Dengê cihekî: tomara ku rêveber tenê ji bo rêzekê kiriye tenê li wir lê dide.
import { test, expect } from './fixtures';

function silentWav() {
  const n = 800;
  const buf = Buffer.alloc(44 + n);
  buf.write('RIFF', 0);
  buf.writeUInt32LE(36 + n, 4);
  buf.write('WAVEfmt ', 8);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(1, 22);
  buf.writeUInt32LE(8000, 24);
  buf.writeUInt32LE(8000, 28);
  buf.writeUInt16LE(1, 32);
  buf.writeUInt16LE(8, 34);
  buf.write('data', 36);
  buf.writeUInt32LE(n, 40);
  buf.fill(128, 44);
  return buf;
}

const ALFABE = Array.from({ length: 7 }, (_, i) => `alfabe-${i + 1}`);

test('Beyanîbaş: rêza Çiyager dengê xwe yê taybet, rêza Barîn dengê hevpar lê dide', async ({ page }) => {
  await page.addInitScript((list) => {
    if (sessionStorage.getItem('seeded')) return;
    sessionStorage.setItem('seeded', '1');
    const done = {};
    list.forEach((id) => {
      done[id] = { times: 1, best: 0, at: '2026-01-01T10:00:00.000Z' };
    });
    localStorage.setItem('kurdiklass_path_v1', JSON.stringify({ done, hearts: 5, heartsAt: Date.now(), srs: {} }));
  }, ALFABE);
  await page.route('**/rest/v1/lesson_audio*', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([
        { key: 'beyanîbaş', url: 'https://deng.test/hevpar.wav', text: 'Beyanîbaş' },
        { key: 'yer:silavdan.silavdan-1.0.line1', url: 'https://deng.test/ciyager.wav', text: 'Beyanîbaş!' }
      ])
    })
  );
  await page.route('https://deng.test/**', (route) =>
    route.fulfill({ status: 200, contentType: 'audio/wav', body: silentWav() })
  );
  const played = [];
  page.on('request', (r) => r.url().startsWith('https://deng.test/') && played.push(r.url()));

  await page.goto('/hin-bibe?lang=ku');
  await page.getByRole('button', { name: /: Beyanîbaş · Rojbaş$/ }).click();
  const speak = page.locator('[data-lesson-body] [data-speak]');
  // Peyv + rêza Barîn + rêza Çiyager.
  await expect(speak).toHaveCount(3);
  // Peyva nû bixwe dengê hevpar lê dide.
  await expect.poll(() => played.some((u) => u.endsWith('/hevpar.wav'))).toBe(true);
  expect(played.some((u) => u.endsWith('/ciyager.wav'))).toBe(false);
  await speak.nth(2).click();
  await expect.poll(() => played.some((u) => u.endsWith('/ciyager.wav'))).toBe(true);
  // Xwendekar ti amûra rêveber nabîne.
  await expect(page.locator('[data-kk-audio-spot]')).toHaveCount(0);
  await expect(page.locator('[data-option-spots]')).toHaveCount(0);
});
