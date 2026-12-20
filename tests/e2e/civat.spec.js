// Civat (/civat): mêvanê nû qaîde û forma tevlêbûnê dibîne.
import { test, expect } from './fixtures';

test('/civat qaîdeyan û forma tevlêbûnê nîşan dide', async ({ page }) => {
  await page.goto('/civat?lang=tr');
  const rules = page.getByRole('heading', { name: 'Oda kuralları' });
  await expect(rules).toBeVisible();
  await expect(page.getByRole('button', { name: 'İsteği gönder' })).toBeVisible();
  // Kurallar formun içinde, "kuralları okudum" kutusunun üstünde.
  const form = page.locator('form').filter({ has: page.getByRole('button', { name: 'İsteği gönder' }) });
  await expect(form.getByRole('heading', { name: 'Oda kuralları' })).toBeVisible();
  const boxes = form.getByRole('checkbox');
  const rulesY = (await rules.boundingBox()).y;
  const boxY = (await boxes.last().boundingBox()).y;
  expect(rulesY).toBeLessThan(boxY);
});

test('onay kutuları işaretlenmeden istek gitmez', async ({ page }) => {
  await page.goto('/civat?lang=tr');
  await page.getByLabel('Odada görünecek adın').fill('Deneme');
  await page.getByRole('button', { name: 'İsteği gönder' }).click();
  await expect(page.getByRole('alert')).toBeVisible();
});
