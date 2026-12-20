// Bersiva şaş: li jêr bersiva rast, bersiva şagirt bi wateya wê û nota Rêberê xuya dibin.
import { test, expect } from './fixtures';

function seed(page) {
  return page.addInitScript(() => {
    if (sessionStorage.getItem('seeded')) return;
    sessionStorage.setItem('seeded', '1');
    const done = {};
    for (let i = 1; i <= 7; i += 1) done[`alfabe-${i}`] = { times: 1, best: 0, at: '2026-01-01T10:00:00.000Z' };
    localStorage.setItem('kurdiklass_path_v1', JSON.stringify({ done, hearts: 5, heartsAt: Date.now(), srs: {} }));
  });
}

test('bersiva şaş tê ravekirin (TR)', async ({ page }) => {
  await seed(page);
  await page.goto('/hin-bibe?lang=tr');
  await page.getByRole('button', { name: /: Beyanîbaş · Rojbaş$/ }).click();
  // Peyva nû → werger: "Beyanîbaş" ne demek?
  await page.getByRole('button', { name: 'Devam' }).click();
  await page.getByRole('button', { name: 'İyi geceler', exact: true }).click();
  await page.getByRole('button', { name: 'Kontrol Et' }).click();

  const fb = page.locator('[data-wrong-feedback]');
  await expect(fb).toContainText('Doğru cevap:');
  await expect(fb).toContainText('Günaydın');
  await expect(fb).toContainText('Beyanîbaş');
  const mine = fb.locator('[data-your-answer]');
  await expect(mine).toContainText('Senin cevabın:');
  await expect(mine).toContainText('İyi geceler');
  await expect(mine).toContainText('Şevbaş');
  // Nota Rêberê girtî ye, bi tikandinê vedibe.
  const tip = fb.locator('[data-wrong-tip]');
  await expect(tip).toContainText('Rehber');
  await tip.locator('summary').click();
  await expect(tip).toContainText('baş');
});
