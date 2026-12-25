// UNÎTE 5 Hobî, 6 Hêvî û daxwaz, 7 Pêdivî: piştî Jiyana rojane; dersa yekem û diyalog.
import { test, expect } from './fixtures';

const DONE_BEFORE = [
  ...Array.from({ length: 7 }, (_, i) => `alfabe-${i + 1}`),
  ...Array.from({ length: 5 }, (_, i) => `silavdan-${i + 1}`),
  ...Array.from({ length: 5 }, (_, i) => `hevnasin-${i + 1}`),
  'karupise-1',
  'karupise-deh',
  'karupise-sed',
  ...Array.from({ length: 5 }, (_, i) => `karupise-${i + 2}`),
  ...Array.from({ length: 7 }, (_, i) => `malbat-${i + 1}`),
  ...Array.from({ length: 15 }, (_, i) => `jiyana-${i + 1}`)
];
const range = (id, n) => Array.from({ length: n }, (_, i) => `${id}-${i + 1}`);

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

test('Hobî UNÎTE 5 e û dersa 1ê bi "stran" dest pê dike', async ({ page }) => {
  await seed(page);
  await page.goto('/hin-bibe?lang=tr');
  await expect(page.locator('[data-unit-id="hobi"]').getByText(/5 · 0\/12/)).toBeVisible();
  await expect(page.locator('[data-unit-id="hevi"]').getByText(/6 · 0\/12/)).toBeVisible();
  await expect(page.locator('[data-unit-id="pedivi"]').getByText(/7 · 0\/17/)).toBeVisible();
  const lesson1 = page.getByRole('button', { name: /: Stran û dengbêj$/ });
  await expect(lesson1).toBeEnabled();
  await lesson1.click();
  await expect(page.getByText('stran', { exact: true })).toBeVisible();
  await expect(page.getByText('Ez ji stranên kurdî hez dikim.')).toBeVisible();
  await expect(page.getByText('Kürtçe şarkıları severim.')).toBeVisible();
});

test('Hêvî û daxwaz: diyaloga malê bi Tirkî werger', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await seed(page, [...range('hobi', 12), ...range('hevi', 10)]);
  await page.goto('/hin-bibe?lang=tr');
  await page.getByRole('button', { name: /: Plana dawîya hefteyê$/ }).click();
  await expect(page.getByText('Barîn, sibê şemî ye. Em çi bikin?')).toBeVisible();
  await expect(page.getByText('Barîn, yarın cumartesi. Ne yapalım?')).toBeVisible();
});

test('Pêdivî: diyaloga sûkê', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await seed(page, [...range('hobi', 12), ...range('hevi', 12), ...range('pedivi', 14)]);
  await page.goto('/hin-bibe?lang=tr');
  await page.getByRole('button', { name: /: Li sûkê$/ }).click();
  await expect(page.getByText('Rojîn, lîsteya me li cem te ye?')).toBeVisible();
  await expect(page.getByText('Rojîn, listemiz sende mi?')).toBeVisible();
});
