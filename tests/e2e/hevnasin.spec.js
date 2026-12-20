// UNÎTE Hevnasîn: piştî Silavdan, hevoksazî û diyaloga bi anîmasyon.
import { test, expect } from './fixtures';

const DONE_BEFORE = [
  ...Array.from({ length: 7 }, (_, i) => `alfabe-${i + 1}`),
  ...Array.from({ length: 5 }, (_, i) => `silavdan-${i + 1}`)
];

function seed(page, extraDone = []) {
  return page.addInitScript((ids) => {
    if (sessionStorage.getItem('seeded')) return;
    sessionStorage.setItem('seeded', '1');
    const done = {};
    ids.forEach((id) => {
      done[id] = { times: 1, best: 0, at: '2026-01-01T10:00:00.000Z' };
    });
    localStorage.setItem(
      'kurdiklass_path_v1',
      JSON.stringify({ done, hearts: 5, heartsAt: Date.now(), srs: {} })
    );
  }, [...DONE_BEFORE, ...extraDone]);
}

test('Hevnasîn UNÎTE 1 e û dersa 1ê piştî Silavdan vedibe', async ({ page }) => {
  await seed(page);
  await page.goto('/hin-bibe?lang=ku');
  await expect(page.locator('[data-unit-id]').getByText(/UNÎTE 1 · 0\/5/)).toBeVisible();
  // Alfabe û Silavdan ne UNÎTE ne: bi navê xwe tên nîşandan.
  await expect(page.getByText(/^ALFABE · 7\/7/)).toBeVisible();
  await expect(page.getByText(/^SILAVDAN · 5\/5/)).toBeVisible();
  const lesson1 = page.getByRole('button', { name: 'Ders 1: Nav · Heval · Bajar' });
  await expect(lesson1).toBeEnabled();
  await lesson1.click();
  await expect(page.getByText('Peyva nû')).toBeVisible();
  await expect(page.getByText('Ev nav pir xweş e.')).toBeVisible();
  await expect(page.getByText('Barîn', { exact: true }).first()).toBeVisible();
});

test('diyaloga Barîn û Çiyager bi Tirkî werger nîşan dide', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await seed(page, ['hevnasin-1', 'hevnasin-2', 'hevnasin-3']);
  await page.goto('/hin-bibe?lang=tr');
  await page.getByRole('button', { name: /: Barîn û Çiyager$/ }).click();
  await expect(page.getByRole('heading', { name: 'Diyaloğu oku' })).toBeVisible();
  await expect(page.getByText('Silav! Navê te çi ye?')).toBeVisible();
  await expect(page.getByText('Selam! Adın ne?')).toBeVisible();
  await expect(page.getByText('Ev pirtûka me ye.')).toBeVisible();
});

test('diyalog rêz bi rêz tê', async ({ page }) => {
  await seed(page, ['hevnasin-1', 'hevnasin-2', 'hevnasin-3']);
  await page.goto('/hin-bibe?lang=ku');
  await page.getByRole('button', { name: 'Ders 4: Barîn û Çiyager' }).click();
  await expect(page.getByText('Silav! Navê te çi ye?')).toBeVisible();
  await expect(page.getByText('Ev pirtûka me ye.')).toHaveCount(0);
  // Rêz di panela rêveber de dikare were guhertin; tenê destpêka wê tê kontrolkirin.
  await expect(page.getByText(/^Navê min \S+ e\./).first()).toBeVisible();
});
