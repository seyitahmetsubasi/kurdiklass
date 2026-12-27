// Seviye testi: kart, 15 pirs, encam û unîteyên derbaskirî.
import { test, expect } from './fixtures';

test('Seviye testi: hemû rast → A1 temam, unîte qedandî, Qad vedibe', async ({ page }) => {
  await page.goto('/hin-bibe?lang=tr');
  const card = page.locator('[data-placement-card]');
  await expect(card.getByText('Kurmancî biliyor musun? Seviyeni bul.')).toBeVisible();
  await expect(page.locator('[data-level-head="a11"]')).toContainText('A1.1 · Temel 1');
  await expect(page.locator('[data-unit-id="hevnasin"] [data-level-chip]')).toHaveText('A1.1');
  await card.locator('[data-placement-open]').click();
  await page.locator('[data-placement-start]').click();
  for (let i = 0; i < 15; i += 1) {
    await page.locator('[data-placement-option="right"]').click();
    await page.locator('[data-placement-next]').click();
  }
  const result = page.locator('[data-placement="result"]');
  await expect(result).toHaveAttribute('data-placement-result', '3');
  await expect(result.getByText('Seviyen: A1 ✓')).toBeVisible();
  await result.locator('[data-placement-go]').click();
  await expect(page.locator('[data-placement-card]')).toHaveCount(0);
  await expect(page.locator('[data-lesson-id="levegerin-1"]')).toHaveAttribute('data-highlight', 'true');
  await expect(page.locator('[data-unit-id="pedivi"]')).toContainText('17/17');
  const qad = page.locator('[data-qad-card]');
  await qad.locator('button[data-qad-heading="build"]').first().click();
  await expect(qad.locator('[data-qad-unit="pedivi"]')).toBeEnabled();
});

test('Seviye testi: Bilmiyorum → A1 öncesi, hiçbir ders işaretlenmez', async ({ page }) => {
  await page.goto('/hin-bibe?lang=en');
  await page.locator('[data-placement-card] [data-placement-open]').click();
  await page.locator('[data-placement-start]').click();
  for (let i = 0; i < 5; i += 1) await page.locator('[data-placement-skip]').click();
  const result = page.locator('[data-placement="result"]');
  await expect(result).toHaveAttribute('data-placement-result', '0');
  await expect(result.getByText('Your level: Pre-A1')).toBeVisible();
  await result.locator('[data-placement-go]').click();
  await expect(page.locator('[data-unit-id="alfabe"]')).toContainText('0/7');
});
