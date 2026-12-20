// UNÎTE 2 Kar û pîşe: piştî Hevnasîn, diyalog û rêzkirina hevokan.
import { test, expect } from './fixtures';

const DONE_BEFORE = [
  ...Array.from({ length: 7 }, (_, i) => `alfabe-${i + 1}`),
  ...Array.from({ length: 5 }, (_, i) => `silavdan-${i + 1}`),
  ...Array.from({ length: 5 }, (_, i) => `hevnasin-${i + 1}`)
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

test('Kar û pîşe UNÎTE 2 e û dersa 1ê piştî Hevnasîn vedibe', async ({ page }) => {
  await seed(page);
  await page.goto('/hin-bibe?lang=ku');
  await expect(page.locator('[data-unit-id]').getByText(/UNÎTE 2 · 0\/8/)).toBeVisible();
  const lesson1 = page.getByRole('button', { name: 'Ders 1: Yek · Du · Sê' });
  await expect(lesson1).toBeEnabled();
  await lesson1.click();
  await expect(page.getByText('Peyva nû')).toBeVisible();
  await expect(page.getByText('Ez tenê yek dixwazim.')).toBeVisible();
});

test('dersa hejmarên heta 100 piştî dersa 1–10 vedibe', async ({ page }) => {
  await seed(page, ['karupise-1', 'karupise-deh']);
  await page.goto('/hin-bibe?lang=tr');
  const lesson = page.getByRole('button', { name: /: Yazdeh … Sed$/ });
  await expect(lesson).toBeEnabled();
  await lesson.click();
  await expect(page.getByText('yazdeh', { exact: true })).toBeVisible();
  await expect(page.getByText(/on bir \(11\)/)).toBeVisible();
});

test('diyaloga li kolanê bi Tirkî werger nîşan dide', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await seed(page, ['karupise-1', 'karupise-deh', 'karupise-sed', 'karupise-2', 'karupise-3', 'karupise-4']);
  await page.goto('/hin-bibe?lang=tr');
  await page.getByRole('button', { name: /: Li kolanê$/ }).click();
  await expect(page.getByText('Barîn, tu çi karî dikî?')).toBeVisible();
  await expect(page.getByText('Barîn, ne iş yapıyorsun?')).toBeVisible();
  await expect(page.getByText('Belê, heye, dibe.')).toBeVisible();
});

test('derketina ji dersê vedigere heman dersê, ne serê rêyê', async ({ page }) => {
  await seed(page);
  await page.goto('/hin-bibe?lang=ku');
  const lesson1 = page.getByRole('button', { name: 'Ders 1: Yek · Du · Sê' });
  await lesson1.click();
  await expect(page.getByText('Peyva nû')).toBeVisible();
  await page.getByRole('button', { name: 'Derkeve' }).click();
  await expect(lesson1).toBeInViewport();
});

test('vegera rêyê bê kişandina ji serî ye û balona "Dest pê bike" li ser dersê ye', async ({ page }) => {
  await seed(page);
  await page.goto('/hin-bibe?lang=ku');
  const lesson1 = page.getByRole('button', { name: 'Ders 1: Yek · Du · Sê' });
  const node = page.locator('[data-lesson-id="karupise-1"]');
  await expect(node.locator('[data-start-bubble]')).toHaveText(/Dest pê bike/i);
  await lesson1.click();
  await expect(page.getByText('Peyva nû')).toBeVisible();
  // Hemû cihên kişandinê piştî derketinê tên tomarkirin.
  await page.evaluate(() => {
    window.__scrolls = [];
    window.addEventListener('scroll', () => window.__scrolls.push(window.scrollY), { passive: true });
  });
  const before = await page.evaluate(() => window.scrollY);
  await page.getByRole('button', { name: 'Derkeve' }).click();
  await expect(lesson1).toBeInViewport();
  const scrolls = await page.evaluate(() => window.__scrolls);
  const end = await page.evaluate(() => window.scrollY);
  expect(end).toBeGreaterThan(before);
  // Rê yekser li ber dersê ye: tu cihekî navîn ê ber bi jêr nîn e.
  expect(scrolls.filter((y) => y > before + 5 && y < end - 50)).toEqual([]);
  // Balon li ser dersê ye û pê dersê vedike (bê lerizandin, da ku Playwright bikare lê bixe).
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await node.locator('[data-start-bubble]').click();
  await expect(page.getByText('Peyva nû')).toBeVisible();
});
