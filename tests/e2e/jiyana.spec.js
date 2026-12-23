// UNÎTE 4 Jiyana rojane: piştî Malbat; dersa yekem 10 lêker, paşê diyaloga rawestgehê.
import { test, expect } from './fixtures';

const DONE_BEFORE = [
  ...Array.from({ length: 7 }, (_, i) => `alfabe-${i + 1}`),
  ...Array.from({ length: 5 }, (_, i) => `silavdan-${i + 1}`),
  ...Array.from({ length: 5 }, (_, i) => `hevnasin-${i + 1}`),
  'karupise-1',
  'karupise-deh',
  'karupise-sed',
  ...Array.from({ length: 5 }, (_, i) => `karupise-${i + 2}`),
  ...Array.from({ length: 7 }, (_, i) => `malbat-${i + 1}`)
];

function seed(page, extraDone = []) {
  return page.addInitScript((ids) => {
    if (sessionStorage.getItem('seeded')) return;
    sessionStorage.setItem('seeded', '1');
    const done = {};
    ids.forEach((id) => {
      done[id] = { times: 1, best: 0, at: '2026-01-01T10:00:00.000Z' };
    });
    localStorage.setItem('kurdiklass_path_v1', JSON.stringify({ done, hearts: 5, heartsAt: Date.now(), srs: {} }));
  }, [...DONE_BEFORE, ...extraDone]);
}

test('Jiyana rojane UNÎTE 4 e û dersa 1ê bi lêkera "bûn" dest pê dike', async ({ page }) => {
  await seed(page);
  await page.goto('/hin-bibe?lang=tr');
  await expect(page.locator('[data-unit-id="jiyana"]').getByText(/UNÎTE 4 · 0\/15/)).toBeVisible();
  const lesson1 = page.getByRole('button', { name: /: Deh lêker$/ });
  await expect(lesson1).toBeEnabled();
  await lesson1.click();
  await expect(page.getByText('bûn', { exact: true })).toBeVisible();
  await expect(page.getByText('Ez baş im.')).toBeVisible();
  await expect(page.getByText('Ben iyiyim.')).toBeVisible();
});

test('diyaloga rawestgehê bi Tirkî werger nîşan dide', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await seed(page, Array.from({ length: 13 }, (_, i) => `jiyana-${i + 1}`));
  await page.goto('/hin-bibe?lang=tr');
  await page.getByRole('button', { name: /: Li rawestgehê$/ }).click();
  await expect(page.getByText('Beyanîbaş Barîn! Saet çend e?')).toBeVisible();
  await expect(page.getByText('Günaydın Barîn! Saat kaç?')).toBeVisible();
});
