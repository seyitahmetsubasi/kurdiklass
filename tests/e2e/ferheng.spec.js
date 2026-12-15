// Ferheng: lêgerîn û rûpela peyvê (ji Supabase ya rastîn tenê dixwîne).
import { test, expect } from './fixtures';

test('lêgerîna "pirtûk" encam dide', async ({ page }) => {
  await page.goto('/ferheng?lang=ku');
  await page.getByPlaceholder('Peyvekê bi Kurdî, Tirkî an Îngilîzî binivîse...').fill('pirtûk');
  await expect(page.getByRole('main').getByText('pirtûk', { exact: true }).first()).toBeVisible();
  await expect(page.getByRole('main').getByText('kitap').first()).toBeVisible();
});

test('lêgerîna bi Tirkî ("kitap") jî pirtûk dibîne', async ({ page }) => {
  await page.goto('/ferheng?lang=ku');
  await page.getByPlaceholder('Peyvekê bi Kurdî, Tirkî an Îngilîzî binivîse...').fill('kitap');
  await expect(page.getByRole('main').getByText('pirtûk', { exact: true }).first()).toBeVisible();
});

test('forma peyvê ("pirtûkên") peyva bingehîn nîşan dide', async ({ page }) => {
  await page.goto('/ferheng?lang=ku');
  await page.getByPlaceholder('Peyvekê bi Kurdî, Tirkî an Îngilîzî binivîse...').fill('pirtûkên');
  await expect(page.getByText(/«pirtûkên» formeke peyva/)).toBeVisible();
});

test('rûpela peyvê /ferheng/pirtûk vedibe', async ({ page }) => {
  await page.goto('/ferheng/pirt%C3%BBk?lang=ku');
  await expect(page.getByRole('heading', { level: 1, name: 'pirtûk' })).toBeVisible();
  await expect(page.getByText('kitap').first()).toBeVisible();
  await expect(page).toHaveTitle(/pirtûk/);
});
