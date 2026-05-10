// fixtures/fixtures.js
// Extends Playwright's built-in `test` object so every test file gets
// homePage, orderPage (etc.) ready to use — no manual imports needed in tests.
//
// USAGE in any test file:
//   import { test, expect } from '../fixtures/fixtures.js';

import { test as base } from '@playwright/test';
import { HomePage  } from '../pages/HomePage.js';
import { OrderPage } from '../pages/OrderPage.js';

export const test = base.extend({

  // Provides `homePage` to any test that lists it as a parameter
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },

  // Provides `orderPage` to any test that lists it as a parameter
  orderPage: async ({ page }, use) => {
    await use(new OrderPage(page));
  },

});

// Re-export `expect` so tests only need one import line
export { expect } from '@playwright/test';
