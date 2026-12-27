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
  await expect(card.locator('button[data-qad-heading="read"]')).toBeEnabled();
  await expect(card.locator('button[data-qad-heading="words"]')).toBeEnabled();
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
  await expect(page.locator('[data-race-over]')).toHaveText('Oyun bitti!');
  await expect(page.locator('[data-race-end]')).toHaveText('Süre bitti!');
  await expect(page.locator('[data-race-record]')).toContainText('Yeni rekor');
  await expect(page.locator('[data-race-missed]')).toBeVisible();
  const best = await page.evaluate(() => JSON.parse(localStorage.getItem('kurdiklass_path_v1')).race.alfabe);
  expect(best).toBe(10);
  await page.locator('[data-race-back]').click();
  await expect(page.locator('[data-race-game]')).toHaveCount(0);
  await expect(card.locator('[data-qad-unit="alfabe"]')).toContainText('Rekor: 10');
});

test('Pêşbirk: peyv qediyan, lîstik diqede (Silavdan 4 peyv), bi zimanê malperê', async ({ page }) => {
  await page.clock.install();
  await seed(page, [...ALFABE, 'silavdan-1', 'silavdan-2', 'silavdan-3', 'silavdan-4', 'silavdan-5']);
  await page.goto('/hin-bibe?lang=en');
  const card = page.locator('[data-qad-card]');
  await card.locator('button[data-qad-heading="race"]').first().click();
  await card.locator('[data-qad-unit="silavdan"]').click();
  await page.locator('[data-race-start]').click();
  await page.clock.runFor(3000);
  for (let i = 1; i <= 4; i += 1) {
    await expect(page.locator('[data-race-progress]')).toHaveText(`${i}/4`);
    await page.locator('[data-race-option][data-correct="true"]').click();
    await page.clock.runFor(500);
  }
  await expect(page.locator('[data-race-result]')).toBeVisible();
  await expect(page.locator('[data-race-end]')).toHaveAttribute('data-race-end', 'words');
  await expect(page.locator('[data-race-end]')).toHaveText('You’ve done all the words!');
  await expect(page.locator('[data-race-over]')).toHaveText('Game over!');
  await expect(page.locator('[data-race-final]')).toHaveText('50');
});

test('Xwendin: nivîs, wateya peyvê, werger û pirs bi ravekirinê', async ({ page }) => {
  await seed(page, ALFABE);
  await page.goto('/hin-bibe?lang=tr');
  const card = page.locator('[data-qad-card]');
  await card.locator('button[data-qad-heading="read"]').first().click();
  await expect(card.locator('[data-qad-unit="silavdan"]')).toBeDisabled();
  await card.locator('[data-qad-unit="alfabe"]').click();
  const game = page.locator('[data-read-game="alfabe"]');
  await expect(game.getByText('Ji sibehê heta şevê')).toBeVisible();
  await game.locator('[data-read-word="cemed"]').first().click();
  await expect(game.locator('[data-read-meaning]')).toContainText('buz');
  await game.locator('[data-read-toggle="tr"]').click();
  await expect(game.locator('[data-read-translation]')).toContainText('Dedem şoför.');
  const answers = [0, 1, 0, 1];
  for (let i = 0; i < answers.length; i += 1) {
    await expect(game.locator('[data-read-step]')).toContainText(`Soru ${i + 1} / 4`);
    await game.locator(`[data-read-option="${answers[i]}"]`).click();
    await game.locator('[data-read-check]').click();
    await expect(game.locator('[data-read-feedback="right"]')).toBeVisible();
    await game.locator('[data-read-next]').click();
  }
  await expect(game.locator('[data-read-score]')).toContainText('4 / 4 doğru');
  await expect(game.getByText('+8 XP')).toBeVisible();
  await game.locator('[data-read-back]').click();
  await expect(page.locator('[data-qad-card]')).toBeVisible();
});

test('Xwendin: bersiva şaş bersiva rast û ravekirinê nîşan dide (EN)', async ({ page }) => {
  await seed(page, ALFABE);
  await page.goto('/hin-bibe?lang=en');
  const card = page.locator('[data-qad-card]');
  await card.locator('button[data-qad-heading="read"]').first().click();
  await card.locator('[data-qad-unit="alfabe"]').click();
  const game = page.locator('[data-read-game="alfabe"]');
  await game.locator('[data-read-option="1"]').click();
  await game.locator('[data-read-check]').click();
  await expect(game.locator('[data-read-feedback="wrong"]')).toContainText('Correct answer: ajokar');
  await expect(game.locator('[data-read-feedback="wrong"]')).toContainText('My grandfather is a driver.');
});

test('Peyvên Sereke: kategorî, set, peyv û pirs', async ({ page }) => {
  await seed(page, []);
  await page.goto('/hin-bibe?lang=tr');
  const card = page.locator('[data-qad-card]');
  await card.locator('button[data-qad-heading="words"]').first().click();
  const panel = card.locator('[data-qad-core]');
  await expect(panel.locator('[data-core-cat]')).toHaveCount(40);
  await panel.locator('[data-core-cat="8"]').click();
  await expect(panel.locator('[data-core-sets]')).toContainText('Fêkî');
  await panel.locator('[data-core-set="0"]').click();
  // Peyva yekem: fêkî = meyve
  await expect(page.getByText('fêkî', { exact: true }).first()).toBeVisible();
  await expect(page.getByText('meyve', { exact: true }).first()).toBeVisible();
});

test('Peyvên Sereke: di ingilîzî de wate bi ingilîzî ne', async ({ page }) => {
  await seed(page, []);
  await page.goto('/hin-bibe?lang=en');
  const card = page.locator('[data-qad-card]');
  await card.locator('button[data-qad-heading="words"]').first().click();
  const panel = card.locator('[data-qad-core]');
  await expect(panel.locator('[data-core-cat="2"]')).toContainText('Colors');
  await panel.locator('[data-core-cat="2"]').click();
  await panel.locator('[data-core-set="0"]').click();
  await expect(page.getByText('reng', { exact: true }).first()).toBeVisible();
  await expect(page.getByText('color', { exact: true }).first()).toBeVisible();
  await expect(page.getByText('renk', { exact: true })).toHaveCount(0);
});
