import { test, expect } from './fixtures';

// Komputer (≥ 1024 px): rê li navê, panela alî li kêlekê (wek Duolingo).
// Ekrana teng (telefon, tableta rast): wek berê, bê panela alî.

test('li ser komputerê panela alî rêzik, XP, dil, UNÎTE, armanc û dubarekirinê nîşan dide', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/hin-bibe?lang=tr');
  const side = page.locator('aside[data-learn-side]');
  await expect(side).toBeVisible();
  await expect(side.locator('[data-learn-side="stats"]')).toContainText('XP');
  await expect(side.locator('[data-learn-side="unit"]')).toContainText('Alfabe');
  // Armanca rojane tenê carekê ye û di panela alî de ye.
  await expect(page.locator('[data-daily-goal]')).toHaveCount(1);
  await expect(side.locator('[data-daily-goal]')).toHaveCount(1);
  // XP û rêzik di serê rûpelê de careke din nayên nîşandan.
  await expect(page.locator('[data-learn-head-xp]')).toBeHidden();

  // Rêza rêyê li navê ye, panela alî li rastê.
  const path = page.locator('[data-learn-layout="wide"] > div').first();
  const pathBox = await path.boundingBox();
  const sideBox = await side.boundingBox();
  expect(sideBox.x).toBeGreaterThan(pathBox.x + pathBox.width - 1);

  // "Başla" ya panelê dersa vekirî dest pê dike.
  await side.getByRole('button', { name: 'Başla' }).click();
  await expect(page.getByRole('button', { name: 'Çık' })).toBeVisible();
});

test('bi Erebî panela alî li çepê ye (rast ber bi çep)', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/hin-bibe?lang=ar');
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  const side = page.locator('aside[data-learn-side]');
  await expect(side).toBeVisible();
  const path = page.locator('[data-learn-layout="wide"] > div').first();
  const pathBox = await path.boundingBox();
  const sideBox = await side.boundingBox();
  expect(sideBox.x + sideBox.width).toBeLessThan(pathBox.x + 1);
});

test('rêbera panela alî notên UNÎTE-yê di rêyê de vedike', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/hin-bibe?lang=tr');
  await page.locator('aside[data-learn-side]').getByRole('button', { name: /Rehber/ }).click();
  const guide = page.getByRole('region', { name: 'Ünite rehberi: nasıl çalışır?' });
  await expect(guide.getByRole('heading', { name: /Kısa ve uzun ünlüler/ })).toBeVisible();
});

test('li ser ekrana teng (tablet rast) tu panela alî tune, wek berê ye', async ({ page }) => {
  await page.setViewportSize({ width: 820, height: 1100 });
  await page.goto('/hin-bibe?lang=tr');
  await expect(page.locator('[data-daily-goal]')).toBeVisible();
  await expect(page.locator('aside[data-learn-side]')).toHaveCount(0);
  await expect(page.locator('[data-learn-layout="wide"]')).toHaveCount(0);
  await expect(page.locator('[data-learn-head-xp]')).toBeVisible();
});
