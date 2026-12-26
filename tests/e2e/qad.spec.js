// Qad (Kurdizan): beşa Lîstikê bi pênc sernivîsan; unîte piştî qedandinê vedibe.
import { test, expect } from './fixtures';

const ALFABE = Array.from({ length: 7 }, (_, i) => `alfabe-${i + 1}`);

function seed(page, ids) {
  return page.addInitScript((list) => {
    if (sessionStorage.getItem('seeded')) return;
    sessionStorage.setItem('seeded', '1');
    const done = {};
    list.forEach((id) => {
      done[id] = { times: 1, best: 0, at: '2026-01-01T10:00:00.000Z' };
    });
    localStorage.setItem('kurdiklass_path_v1', JSON.stringify({ done, hearts: 5, heartsAt: Date.now(), srs: {} }));
  }, ids);
}

test('Qad: pênc sernivîs, unîteya qedandî vedibe, ya din girtî ye', async ({ page }) => {
  await seed(page, ALFABE);
  await page.goto('/hin-bibe?lang=tr');
  const card = page.locator('[data-qad-card]');
  await expect(card.getByText('Qad', { exact: true })).toBeVisible();
  for (const h of ['Hevokê ava bike', 'Hevokê veguherîne', 'Pêşbirk', 'Xwendin', 'Peyvên Sereke']) {
    await expect(card.getByText(h, { exact: true })).toBeVisible();
  }
  await expect(card.locator('[data-qad-heading="race"] button')).toBeDisabled();
  await card.locator('[data-qad-heading="build"] button').first().click();
  await expect(card.locator('[data-qad-unit="alfabe"]')).toBeEnabled();
  await expect(card.locator('[data-qad-unit="silavdan"]')).toBeDisabled();
});

test('Hevokê ava bike: kutuyan rêz dike û rast e', async ({ page }) => {
  await seed(page, ALFABE);
  await page.goto('/hin-bibe?lang=tr');
  const card = page.locator('[data-qad-card]');
  await card.locator('[data-qad-heading="build"] button').first().click();
  await card.locator('[data-qad-unit="alfabe"]').click();
  await expect(page.getByText('Buz soğuktur.')).toBeVisible();
  for (const w of ['Cemed', 'sar', 'e']) {
    await page.locator('[data-kbd]', { hasText: new RegExp(`^${w}$`) }).first().click();
  }
  await page.getByRole('button', { name: 'Kontrol Et' }).click();
  await expect(page.locator('[data-wrong-feedback]')).toHaveCount(0);
});

test('Hevokê veguherîne: hevoka nû tê nivîsîn', async ({ page }) => {
  await seed(page, ALFABE);
  await page.goto('/hin-bibe?lang=tr');
  const card = page.locator('[data-qad-card]');
  await card.locator('[data-qad-heading="transform"] button').first().click();
  await card.locator('[data-qad-unit="alfabe"]').click();
  await expect(page.getByText('Olumsuz yap')).toBeVisible();
  await expect(page.locator('[data-qad-given]')).toContainText('Çay sar e.');
  const input = page.locator('[data-type-input]');
  await input.fill('Çay sar e.');
  await input.press('Enter');
  await expect(page.locator('[data-wrong-feedback]')).toBeVisible();
});
