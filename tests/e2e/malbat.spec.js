// UNÎTE 3 Malbat: piştî Kar û pîşe, dara malbatê û diyaloga wêneyê malbatê.
import { test, expect } from './fixtures';

const DONE_BEFORE = [
  ...Array.from({ length: 7 }, (_, i) => `alfabe-${i + 1}`),
  ...Array.from({ length: 5 }, (_, i) => `silavdan-${i + 1}`),
  ...Array.from({ length: 5 }, (_, i) => `hevnasin-${i + 1}`),
  'karupise-1',
  'karupise-deh',
  'karupise-sed',
  ...Array.from({ length: 5 }, (_, i) => `karupise-${i + 2}`)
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

test('Malbat UNÎTE 3 e û dersa 1ê piştî Kar û pîşe vedibe', async ({ page }) => {
  await seed(page);
  await page.goto('/hin-bibe?lang=ku');
  await expect(page.locator('[data-unit-id]').getByText(/UNÎTE 3 · 0\/7/)).toBeVisible();
  const lesson1 = page.getByRole('button', { name: 'Ders 1: Dayik · Bav · Xwişk · Bira' });
  await expect(lesson1).toBeEnabled();
  await lesson1.click();
  await expect(page.getByText('Peyva nû')).toBeVisible();
  await expect(page.getByText('Ev malbata min e.')).toBeVisible();
});

test('dersa ap, met, xal, xaltî bi Tirkî wateyan nîşan dide', async ({ page }) => {
  await seed(page, ['malbat-1', 'malbat-2']);
  await page.goto('/hin-bibe?lang=tr');
  await page.getByRole('button', { name: /: Ap · Met · Xal · Xaltî$/ }).click();
  await expect(page.getByText('Ev apê min e. Ew birayê bavê min e.')).toBeVisible();
  await expect(page.getByText('amca', { exact: true })).toBeVisible();
});

test('diyaloga wêneyê malbatê bi Tirkî werger nîşan dide', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await seed(page, ['malbat-1', 'malbat-2', 'malbat-3', 'malbat-4', 'malbat-5']);
  await page.goto('/hin-bibe?lang=tr');
  await page.getByRole('button', { name: /: Wêneyê malbatê$/ }).click();
  await expect(page.getByText('Barîn, ev kî ye?')).toBeVisible();
  await expect(page.getByText('Barîn, bu kim?')).toBeVisible();
  await expect(page.getByText('Navê wê Xecê ye.')).toBeVisible();
});
