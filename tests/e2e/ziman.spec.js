// Destpêk û guhertina zimanê malperê.
import { test, expect } from './fixtures';

test('destpêk bi Kurmancî vedibe', async ({ page }) => {
  await page.goto('/?lang=ku');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Kurdî hîn bibe');
  await expect(page.locator('html')).toHaveAttribute('lang', 'ku');
});

test('Tirkî hilbijartin nivîsan diguherîne', async ({ page }) => {
  await page.goto('/?lang=ku');
  await page.getByRole('combobox', { name: 'Ziman' }).selectOption('TR');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Kürtçe öğren');
  await expect(page.getByRole('navigation', { name: 'Ana menü' }).getByText('Sözlük')).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('lang', 'tr');
});

test('Erebî ji rastê ber bi çepê ye', async ({ page }) => {
  await page.goto('/?lang=ku');
  await page.getByRole('combobox', { name: 'Ziman' }).selectOption('AR');
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await page.getByRole('combobox', { name: 'اللغة' }).selectOption('KU');
  await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
});

test('ziman piştî vekirina nû tê bîrê', async ({ page }) => {
  await page.goto('/?lang=ku');
  await page.getByRole('combobox', { name: 'Ziman' }).selectOption('TR');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Kürtçe öğren');
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Kürtçe öğren');
});

test('serdana yekem: kartê bixêrhatinê zimanê gerokê nîşan dide', async ({ browser }) => {
  const context = await browser.newContext({ locale: 'tr-TR' });
  const page = await context.newPage();
  await page.goto('/');
  const card = page.getByRole('region', { name: 'Hoş geldin!' });
  await expect(card).toBeVisible();
  await card.getByRole('button', { name: 'Kurmancî' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Kurdî hîn bibe');
  await context.close();
});
