// Rêya Hînbûnê: dersa yekem û dubarekirina peyvan.
import { test, expect } from './fixtures';

test('dersa 1ê ya Alfabeyê vedibe', async ({ page }) => {
  await page.goto('/hin-bibe?lang=ku');
  const lesson1 = page.getByRole('button', { name: 'Ders 1: A · B · C · Ç · D' });
  await expect(lesson1).toBeEnabled();
  // Ders 2 hîn girtî ye.
  await expect(page.getByRole('button', { name: /^Ders 2: / }).first()).toBeDisabled();
  await lesson1.click();
  await expect(page.getByText('Tîpa nû')).toBeVisible();
  await expect(page.getByText('Agir', { exact: true }).first()).toBeVisible();
  await page.getByRole('button', { name: 'Derkeve' }).click();
  await expect(lesson1).toBeVisible();
});

test('posterê Alfabeyê dersa 1ê dide destpêkirin', async ({ page }) => {
  await page.goto('/hin-bibe?lang=ku');
  await page.getByRole('button', { name: 'Dersa 1ê dest pê bike' }).click();
  await expect(page.getByText('Tîpa nû')).toBeVisible();
});

test('kartê dubarekirinê peyvên îro dide dubarekirin', async ({ page }) => {
  // Mêvanekî ku dersa 1ê qedandiye û du peyv li benda dubarekirinê ne.
  await page.addInitScript(() => {
    if (sessionStorage.getItem('seeded')) return;
    sessionStorage.setItem('seeded', '1');
    localStorage.setItem(
      'kurdiklass_path_v1',
      JSON.stringify({
        done: { 'alfabe-1': { times: 1, best: 0, at: '2026-01-01T10:00:00.000Z' } },
        hearts: 5,
        heartsAt: Date.now(),
        srs: {
          'alfabe:a': { box: 1, due: '2026-01-02', seen: '2026-01-01' },
          'alfabe:b': { box: 2, due: '2026-01-04', seen: '2026-01-01' }
        }
      })
    );
  });
  await page.goto('/hin-bibe?lang=ku');
  await expect(page.getByText('Dubarekirina peyvan')).toBeVisible();
  await expect(page.getByText(/Îro \d+ peyv li benda dubarekirinê ne/)).toBeVisible();
  await page.getByRole('button', { name: 'Dubare bike' }).click();
  await expect(page.getByRole('button', { name: 'Derkeve' })).toBeVisible();
  // Dersa dubarekirinê dil naxwe: li şûna dil, navê wê tê nîşandan.
  await expect(page.getByText('Dubarekirina peyvan').first()).toBeVisible();
});

test('rêbera yekîneyê bi Tirkî notên rêzimanê vedike', async ({ page }) => {
  await page.goto('/hin-bibe?lang=tr');
  const guideBtn = page.getByRole('button', { name: /Rehber/ }).first();
  await expect(guideBtn).toHaveAttribute('aria-expanded', 'false');
  await guideBtn.click();
  const guide = page.getByRole('region', { name: 'Ünite rehberi: nasıl çalışır?' });
  await expect(guide.getByRole('heading', { name: /Kısa ve uzun ünlüler/ })).toBeVisible();
  await expect(guide.getByText('Bu balık. (masî ünlüyle biter → ye)')).toBeVisible();
  await guideBtn.click();
  await expect(guide).toHaveCount(0);
});

test('rêbera Silavdan bi Erebî ji rastê ber bi çepê ye', async ({ page }) => {
  await page.goto('/hin-bibe?lang=ar');
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await page.getByRole('button', { name: /الدليل/ }).nth(1).click();
  const guide = page.getByRole('region', { name: 'دليل الوحدة: كيف يعمل؟' });
  await expect(guide.getByRole('heading', { name: /ردّ بالتحية نفسها/ })).toBeVisible();
  await expect(guide.getByText('Beyanîbaş! — Beyanîbaş!')).toBeVisible();
});

test('di nav dersê de vedigere rahênana berê', async ({ page }) => {
  await page.goto('/hin-bibe?lang=ku');
  await page.getByRole('button', { name: 'Ders 1: A · B · C · Ç · D' }).click();
  const back = page.getByRole('button', { name: 'Rahênana berê' });
  await expect(page.getByText('Agir', { exact: true }).first()).toBeVisible();
  await page.getByRole('button', { name: 'Bidomîne' }).click();
  await expect(page.getByText('Bilbil', { exact: true }).first()).toBeVisible();
  await back.click();
  await expect(page.getByText('Agir', { exact: true }).first()).toBeVisible();
  await expect(page.getByText(/Tu vegeriyayî rahênaneke berê/)).toBeVisible();
  await page.getByRole('button', { name: 'Bidomîne' }).click();
  await expect(page.getByText('Bilbil', { exact: true }).first()).toBeVisible();
  await expect(page.getByText(/Tu vegeriyayî rahênaneke berê/)).toHaveCount(0);
});

test('bi Tirkî "Önceki oyun" bişkok heye', async ({ page }) => {
  await page.goto('/hin-bibe?lang=tr');
  await page.getByRole('button', { name: /^Ders 1: / }).first().click();
  await page.getByRole('button', { name: /^(Devam|Devam et)/ }).first().click();
  await page.getByRole('button', { name: 'Önceki oyun' }).click();
  await expect(page.getByText('Önceki bir oyuna döndün. Burada yanlışlar kalp götürmez ve sayılmaz.')).toBeVisible();
});

test('li ser komputerê ders ekrana tevahî ye û bişkoka Kontrolê azad e', async ({ page }) => {
  await page.goto('/hin-bibe?lang=ku');
  await page.getByRole('button', { name: 'Ders 1: A · B · C · Ç · D' }).click();
  await expect(page.locator('[data-lesson-screen]')).toBeVisible();
  await expect(page.locator('header[data-kk-chrome]')).toBeHidden();
  await expect(page.locator('[data-kk-chat]')).toBeHidden();
  const footerBtn = page.locator('[data-lesson-footer] button');
  await expect(footerBtn).toBeInViewport({ ratio: 1 });
  const free = await footerBtn.evaluate((el) => {
    const r = el.getBoundingClientRect();
    return el.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2));
  });
  expect(free).toBe(true);
  await page.getByRole('button', { name: 'Derkeve' }).click();
  await expect(page.locator('header[data-kk-chrome]')).toBeVisible();
});

test('pirsa rahênanê mifteya xwe ya taybet heye (guhertin tenê li vê rahênanê ye)', async ({ page }) => {
  await page.goto('/hin-bibe?lang=ku');
  await page.getByRole('button', { name: 'Ders 1: A · B · C · Ç · D' }).click();
  await expect(page.getByText('Tîpa nû')).toBeVisible();
  // Du tîpên nû, paşê rahênana wêneyê ya yekem (rêz 2).
  await page.getByRole('button', { name: 'Bidomîne' }).click();
  await page.getByRole('button', { name: 'Bidomîne' }).click();
  const q = page.locator('h3[data-kk-text-key]');
  await expect(q).toHaveAttribute('data-kk-text-key', 'unit.alfabe.prompt.alfabe-1.2');
  await expect(q).toHaveText('Ev çi ye?');
});

test.describe('diyaloga destpêka dersê', () => {
  test.use({ keepScenes: true });

  test('dersa 1ê ya Alfabeyê bi diyaloga Barîn û Çiyager dest pê dike', async ({ page }) => {
    await page.goto('/hin-bibe?lang=tr');
    await page.getByRole('button', { name: /^Ders 1: A · B/ }).first().click();
    const scene = page.locator('[data-kk-scene]');
    await expect(scene).toBeVisible();
    await expect(page.getByRole('button', { name: 'Önceki oyun' })).toBeDisabled();
    await expect(scene.getByText('Ev çi ye?').first()).toBeVisible();
    await expect(scene.getByText('Ev agir e. Agir germ e.')).toBeVisible({ timeout: 10000 });
    await expect(scene.getByText('Bu ne?').first()).toBeVisible();
    await page.locator('[data-kk-continue]').click();
    await expect(scene).toHaveCount(0);
    await expect(page.getByText('Agir', { exact: true }).first()).toBeVisible();
  });
});
