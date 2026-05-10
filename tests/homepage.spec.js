// tests/homepage.spec.js
// Tests that the landing page loads correctly and key UI elements are present.
//
// REGRESSION CHECKLIST — Homepage
//   TC-001  Page loads (HTTP 200)
//   TC-002  Page title is not empty
//   TC-003  Navigation bar is visible
//   TC-004  Logo is present
//   TC-005  Hero heading (h1) exists and has text
//   TC-006  Footer is rendered
//   TC-007  No critical JS console errors
//   TC-008  Page renders on mobile viewport (375px)

import { test, expect } from '../fixtures/fixtures.js';

test.describe('Homepage', () => {

  // TC-001
  test('@smoke TC-001 — page loads with HTTP 200', async ({ page }) => {
    const response = await page.goto('/');
    expect(response.status()).toBe(200);
  });

  // TC-002
  test('@smoke TC-002 — page title is not empty', async ({ homePage }) => {
    await homePage.open();
    const title = await homePage.getTitle();
    expect(title.trim().length).toBeGreaterThan(0);
    console.log(`  Title: "${title}"`);
  });

  // TC-003
  test('@regression TC-003 — navigation bar is visible', async ({ homePage }) => {
    await homePage.open();
    expect(await homePage.isNavVisible()).toBe(true);
  });

  // TC-004
  test('@regression TC-004 — site logo is present', async ({ homePage }) => {
    await homePage.open();
    expect(await homePage.isLogoVisible()).toBe(true);
  });

  // TC-005
  test('@regression TC-005 — hero heading (h1) exists and has text', async ({ homePage }) => {
    await homePage.open();
    await expect(homePage.heroHeading).toBeVisible();
    const text = await homePage.getHeroText();
    expect(text.trim().length).toBeGreaterThan(0);
    console.log(`  Hero: "${text.trim()}"`);
  });

  // TC-006
  test('@regression TC-006 — footer is rendered', async ({ homePage }) => {
    await homePage.open();
    expect(await homePage.isFooterVisible()).toBe(true);
  });

  // TC-007
  test('@regression TC-007 — no critical JS console errors on load', async ({ page }) => {
    const errors = [];
    page.on('console', msg => {
      if (msg.type() === 'error') errors.push(msg.text());
    });
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    // Only fail on uncaught runtime errors, not network noise
    const fatal = errors.filter(e => e.toLowerCase().includes('uncaught'));
    if (fatal.length) console.warn('Fatal console errors:', fatal);
    expect(fatal.length).toBe(0);
  });

  // TC-008
  test('@regression TC-008 — page renders on mobile viewport (375px)', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    const response = await page.goto('/');
    expect(response.status()).toBe(200);
    await expect(page.locator('h1').first()).toBeVisible();
  });

});
