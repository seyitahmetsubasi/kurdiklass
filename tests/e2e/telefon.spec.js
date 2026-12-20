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
  const guide = page.getByRole('region', { name: 'Rêbera unîteyê: çawa dixebite?' });
  await expect(guide.getByRole('heading', { name: /Dengdêrên kurt û dirêj/ })).toBeVisible();
  // Not ji ekranê derdikeve nayê: tu pelika horizontal tune ye.
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(1);
});

test('li ser telefonê derketina ji dersê rê li ber heman dersê vedike, bi balonê', async ({ page }) => {
  await page.goto('/hin-bibe?lang=ku');
  const lesson1 = page.getByRole('button', { name: 'Ders 1: A · B · C · Ç · D' });
  await expect(page.locator('[data-lesson-id="alfabe-1"] [data-start-bubble]')).toBeVisible();
  await lesson1.click();
  await page.getByRole('button', { name: 'Derkeve' }).click();
  await expect(lesson1).toBeInViewport();
  await expect(page.locator('[data-lesson-id="alfabe-1"] [data-start-bubble]')).toBeInViewport();
});

// Bişkoka li ser xala navendê ya hêmanê ya herî jor e (tiştek li ser wê nîne)?
const onTop = (locator) =>
  locator.evaluate((el) => {
    const r = el.getBoundingClientRect();
    const top = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
    return el.contains(top);
  });

for (const lang of ['ku', 'ar']) {
  test(`li ser telefonê ders ekrana tevahî ye, tiştek li ser bişkoka jêrîn nîne (${lang})`, async ({ page }) => {
    await page.goto(`/hin-bibe?lang=${lang}`);
    await page.locator('[data-lesson-id="alfabe-1"] button').first().click();
    const screen = page.locator('[data-lesson-screen]');
    await expect(screen).toBeVisible();
    // Serî, barika jêrîn û bişkoka peyamê di dersê de nayên dîtin.
    await expect(page.locator('header[data-kk-chrome]')).toBeHidden();
    await expect(page.locator('nav[data-kk-chrome]')).toBeHidden();
    await expect(page.locator('[data-kk-chat]')).toHaveCount(1);
    await expect(page.locator('[data-kk-chat]')).toBeHidden();
    const footerBtn = page.locator('[data-lesson-footer] button');
    await expect(footerBtn).toBeInViewport({ ratio: 1 });
    expect(await onTop(footerBtn)).toBe(true);
    // Rûpel li pişt dersê nakişe.
    expect(await page.evaluate(() => getComputedStyle(document.body).overflow)).toBe('hidden');
    // Derketin: her tişt vedigere.
    await screen.getByRole('button').first().click();
    await expect(screen).toHaveCount(0);
    await expect(page.locator('nav[data-kk-chrome]')).toBeVisible();
    await expect(page.locator('[data-kk-chat]')).toBeVisible();
    expect(await page.evaluate(() => getComputedStyle(document.body).overflow)).not.toBe('hidden');
  });
}

test('barika jêrîn 4 beş e (E-Pirtûk tune), rêveberî ji mêvanan re veşartî ye', async ({ page }) => {
  await page.goto('/?lang=tr');
  await expect(page.locator('nav[data-kk-chrome] a')).toHaveCount(4);
  await expect(page.locator('nav[data-kk-chrome]').getByText('E-Kitap')).toHaveCount(0);
  // Binê rûpelê û menuya telefonê: girêdana /reveber tune.
  await expect(page.locator('footer a[href="/reveber"]')).toHaveCount(0);
  await page.getByRole('button', { name: 'Menü' }).click();
  await expect(page.locator('#kk-menu a[href="/reveber"]')).toHaveCount(0);
  await expect(page.locator('#kk-menu').getByText('Yakında')).toBeVisible();
  // Navnîşana rasterast hîn vedibe.
  await page.goto('/reveber?lang=tr');
  await expect(page.locator('input[type="password"]').first()).toBeVisible();
});
