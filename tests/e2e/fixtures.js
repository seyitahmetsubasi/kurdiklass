// Her test: heke di gerokê de şaşiyeke JavaScript çêbibe, test têk diçe.
// Diyaloga kurt a destpêka dersê (scene, 2026-12-26) di testan de bixweber tê
// derbaskirin, da ku testên kevn rasterast rahênana yekem bibînin. Testa ku
// diyalogê bi xwe kontrol dike `test.use({ keepScenes: true })` bi kar tîne.
import { test as base, expect } from '@playwright/test';

export const test = base.extend({
  keepScenes: [false, { option: true }],
  page: async ({ page, keepScenes }, use) => {
    const errors = [];
    page.on('pageerror', (err) => errors.push(err.message));
    if (!keepScenes) {
      await page.addLocatorHandler(page.locator('[data-kk-scene]'), async () => {
        await page.locator('[data-kk-continue]').click();
      });
    }
    await use(page);
    expect(errors, 'şaşiyên JavaScript di rûpelê de').toEqual([]);
  }
});

export { expect };
