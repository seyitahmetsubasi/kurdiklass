// Civat (/civat): mêvanê nû qaîde û forma tevlêbûnê dibîne.
import { test, expect } from './fixtures';

test('/civat qaîdeyan û forma tevlêbûnê nîşan dide', async ({ page }) => {
  await page.goto('/civat?lang=tr');
  await expect(page.getByRole('heading', { level: 2, name: 'Oda kuralları' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'İsteği gönder' })).toBeVisible();
});

test('onay kutuları işaretlenmeden istek gitmez', async ({ page }) => {
  await page.goto('/civat?lang=tr');
  await page.getByLabel('Odada görünecek adın').fill('Deneme');
  await page.getByRole('button', { name: 'İsteği gönder' }).click();
  await expect(page.getByRole('alert')).toBeVisible();
});
