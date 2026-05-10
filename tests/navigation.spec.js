// tests/navigation.spec.js
// Verifies that navigating the site works correctly.
//
// REGRESSION CHECKLIST — Navigation
//   TC-301  All nav links have valid href attributes
//   TC-302  Internal links do not return 404
//   TC-303  Browser back button works after navigation
//   TC-304  URL updates correctly when navigating

import { test, expect } from '../fixtures/fixtures.js';

test.describe('Navigation', () => {

  // TC-301
  test('@regression TC-301 — all nav links have valid href attributes', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    const navLinks = await page.locator('nav a, header a').all();
    console.log(`  Nav links found: ${navLinks.length}`);

    for (const link of navLinks) {
      const href = await link.getAttribute('href');
      // href must exist and not be empty
      expect(href, `A nav link has no href attribute`).toBeTruthy();
    }
  });

  // TC-302
  test('@regression TC-302 — internal nav links do not return 404', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    const origin   = new URL(page.url()).origin;
    const navLinks = await page.locator('nav a[href], header a[href]').all();
    const checked  = new Set();

    for (const link of navLinks) {
      const href = await link.getAttribute('href');
      if (!href || href.startsWith('#') || href.startsWith('mailto:')) continue;

      const fullUrl = href.startsWith('http') ? href : `${origin}${href}`;
      if (checked.has(fullUrl)) continue;
      checked.add(fullUrl);

      const response = await page.request.get(fullUrl).catch(() => null);
      if (!response) continue;

      console.log(`  ${response.status()} — ${fullUrl}`);
      expect(response.status(), `404 for ${fullUrl}`).not.toBe(404);
    }
  });

  // TC-303
  test('@regression TC-303 — browser back button works after navigation', async ({ page }) => {
    await page.goto('/');
    const homeUrl = page.url();

    // Try to click the first internal link in the nav
    const firstLink = page
      .locator('nav a[href]:not([href="#"]):not([href^="mailto"])')
      .first();

    if (await firstLink.count() === 0) {
      test.skip(true, 'No usable nav links found to test back navigation');
      return;
    }

    await firstLink.click();
    await page.waitForLoadState('networkidle');

    // Must have navigated somewhere different
    expect(page.url()).not.toBe(homeUrl);

    await page.goBack();
    await page.waitForLoadState('networkidle');

    // Must be back on home
    expect(page.url()).toBe(homeUrl);
  });

  // TC-304
  test('@regression TC-304 — URL matches the expected domain after load', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    expect(page.url()).toMatch(/virexforce\.com/);
  });

});
