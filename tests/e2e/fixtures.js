// Her test: heke di gerokê de şaşiyeke JavaScript çêbibe, test têk diçe.
import { test as base, expect } from '@playwright/test';

export const test = base.extend({
  page: async ({ page }, use) => {
    const errors = [];
    page.on('pageerror', (err) => errors.push(err.message));
    await use(page);
    expect(errors, 'şaşiyên JavaScript di rûpelê de').toEqual([]);
  }
});

export { expect };
