// Li ser telefonê: barika jêrîn beşan vedike.
import { test, expect } from './fixtures';

test('barika jêrîn diçe Ferheng û Hîn Bibe', async ({ page }) => {
  await page.goto('/?lang=ku');
  const bar = page.getByRole('navigation', { name: 'Beşên sereke' });
  await bar.getByText('Ferheng', { exact: true }).click();
  await expect(page).toHaveURL(/\/ferheng/);
  await expect(page.getByPlaceholder('Peyvekê bi Kurdî, Tirkî an Îngilîzî binivîse...')).toBeVisible();
  await bar.getByText('Hîn Bibe', { exact: true }).click();
  await expect(page).toHaveURL(/\/hin-bibe/);
  await expect(page.getByRole('button', { name: 'Ders 1: A · B · C · Ç · D' })).toBeVisible();
});

test('rêbera yekîneyê li ser telefonê tê xwendin', async ({ page }) => {
  await page.goto('/hin-bibe?lang=ku');
  await page.getByRole('button', { name: /Rêber/ }).first().click();
  const guide = page.getByRole('region', { name: 'Rêbera yekîneyê: çawa dixebite?' });
  await expect(guide.getByRole('heading', { name: /Dengdêrên kurt û dirêj/ })).toBeVisible();
  // Not ji ekranê derdikeve nayê: tu pelika horizontal tune ye.
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(1);
});
