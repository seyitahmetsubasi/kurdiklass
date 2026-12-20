// Armanca rojane li ser Rêya Hînbûnê.
import { test, expect } from './fixtures';

test('mêvanê nû armanca rojane hildibijêre û ew dimîne', async ({ page }) => {
  await page.goto('/hin-bibe?lang=tr');
  const card = page.locator('[data-daily-goal="pick"]');
  await expect(card.getByText('Günlük hedefini seç')).toBeVisible();
  await card.locator('[data-goal="20"]').click();
  const ring = page.locator('[data-daily-goal="ring"]');
  await expect(ring.locator('[data-daily-xp]')).toHaveText('0 / 20 XP');
  await expect(ring.getByText('Hedefe 20 XP kaldı')).toBeVisible();
  await expect(ring.locator('[data-daily-week] > div')).toHaveCount(7);
  await page.reload();
  await expect(page.locator('[data-daily-goal="ring"] [data-daily-xp]')).toHaveText('0 / 20 XP');
  // Değiştir → 50 XP
  await page.getByRole('button', { name: 'Değiştir' }).click();
  await page.locator('[data-goal="50"]').click();
  await expect(page.locator('[data-daily-xp]')).toHaveText('0 / 50 XP');
});

test('armanc pêk hat: xelek û roja îro tên nîşandan', async ({ page }) => {
  await page.addInitScript(() => {
    const d = new Date();
    const day = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    localStorage.setItem(
      'kurdiklass_path_v1',
      JSON.stringify({ done: {}, hearts: 5, heartsAt: Date.now(), goal: 20, daily: { [day]: 25 } })
    );
  });
  await page.goto('/hin-bibe?lang=ku');
  const ring = page.locator('[data-daily-goal="ring"]');
  await expect(ring.locator('[data-daily-xp]')).toHaveText('25 / 20 XP');
  await expect(ring.getByText('Armanca îro pêk hat!')).toBeVisible();
});

test('bi Erebî kartê armancê ji rastê ber bi çepê ye', async ({ page }) => {
  await page.goto('/hin-bibe?lang=ar');
  const card = page.locator('[data-daily-goal="pick"]');
  await expect(card.getByText('اختر هدفك اليومي')).toBeVisible();
  const dir = await card.evaluate((el) => getComputedStyle(el).direction);
  expect(dir).toBe('rtl');
});
