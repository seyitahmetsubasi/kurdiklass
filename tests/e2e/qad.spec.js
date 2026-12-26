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
  await expect(card.locator('button[data-qad-heading="race"]')).toBeEnabled();
  await expect(card.locator('button[data-qad-heading="read"]')).toBeDisabled();
  await card.locator('button[data-qad-heading="build"]').first().click();
  await expect(card.locator('[data-qad-unit="alfabe"]')).toBeEnabled();
  await expect(card.locator('[data-qad-unit="silavdan"]')).toBeDisabled();
});

test('Hevokê ava bike: kutuyan rêz dike û rast e', async ({ page }) => {
  await seed(page, ALFABE);
  await page.goto('/hin-bibe?lang=tr');
  const card = page.locator('[data-qad-card]');
  await card.locator('button[data-qad-heading="build"]').first().click();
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
  await card.locator('button[data-qad-heading="transform"]').first().click();
  await card.locator('[data-qad-unit="alfabe"]').click();
  await expect(page.getByText('Olumsuz yap')).toBeVisible();
  await expect(page.locator('[data-qad-given]')).toContainText('Çay sar e.');
  const input = page.locator('[data-type-input]');
  await input.fill('Çay sar e.');
  await input.press('Enter');
  await expect(page.locator('[data-wrong-feedback]')).toBeVisible();
});

test('Pêşbirk: 45 çirke, bersiva rast xal dide, dawiyê rekor tê tomarkirin', async ({ page }) => {
  await page.clock.install();
  await seed(page, ALFABE);
  await page.goto('/hin-bibe?lang=tr');
  const card = page.locator('[data-qad-card]');
  await card.locator('button[data-qad-heading="race"]').first().click();
  await expect(card.locator('[data-qad-unit="silavdan"]')).toBeDisabled();
  await card.locator('[data-qad-unit="alfabe"]').click();
  await expect(page.locator('[data-race-intro]')).toContainText('45 saniyen var');
  await page.locator('[data-race-start]').click();
  await page.clock.runFor(3000);
  await expect(page.locator('[data-race-question]')).toBeVisible();
  await page.locator('[data-race-option][data-correct="true"]').click();
  await expect(page.locator('[data-race-score]')).toContainText('10');
  await page.clock.runFor(500);
  await page.locator('[data-race-option]:not([data-correct])').first().click();
  await expect(page.locator('[data-race-score]')).toContainText('10');
  await page.clock.runFor(70000);
  await expect(page.locator('[data-race-result]')).toBeVisible();
  await expect(page.locator('[data-race-final]')).toHaveText('10');
  await expect(page.locator('[data-race-record]')).toContainText('Yeni rekor');
  await expect(page.locator('[data-race-missed]')).toBeVisible();
  const best = await page.evaluate(() => JSON.parse(localStorage.getItem('kurdiklass_path_v1')).race.alfabe);
  expect(best).toBe(10);
  await page.locator('[data-race-back]').click();
  await expect(page.locator('[data-race-game]')).toHaveCount(0);
  await expect(card.locator('[data-qad-unit="alfabe"]')).toContainText('Rekor: 10');
});
