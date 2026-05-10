// tests/ui.spec.js
// Verifies UI elements: layout, responsiveness, images, fonts, buttons.
// These are the "does it look right?" checks a QA engineer does before release.
//
// REGRESSION CHECKLIST — UI Checks
//   TC-101  Images load (no broken images)
//   TC-102  All images have alt attributes (accessibility)
//   TC-103  Page has exactly one h1 heading
//   TC-104  Buttons have accessible labels
//   TC-105  No "click here" generic link text
//   TC-106  Font is applied (not falling back to default serif)
//   TC-107  Layout does not overflow horizontally
//   TC-108  Sticky header stays visible on scroll

import { test, expect } from '../fixtures/fixtures.js';

test.describe('UI Checks', () => {

  // TC-101: No broken images
  test('@regression TC-101 — all images load successfully (no broken src)', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    // Check each image's naturalWidth — 0 means it failed to load
    const brokenImages = await page.evaluate(() =>
      Array.from(document.images)
        .filter(img => img.naturalWidth === 0)
        .map(img => img.src)
    );

    if (brokenImages.length) console.warn('Broken images:', brokenImages);
    expect(brokenImages.length, `${brokenImages.length} broken image(s) found`).toBe(0);
  });

  // TC-102: Alt attributes
  test('@regression TC-102 — all images have alt attributes', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    const missing = await page.evaluate(() =>
      Array.from(document.images)
        .filter(img => img.getAttribute('alt') === null)
        .map(img => img.src)
    );

    if (missing.length) console.warn('Images missing alt:', missing);
    expect(missing.length, `${missing.length} image(s) missing alt`).toBe(0);
  });

  // TC-103: Single h1
  test('@regression TC-103 — page has exactly one h1 heading', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    const count = await page.locator('h1').count();
    console.log(`  h1 count: ${count}`);
    expect(count).toBe(1);
  });

  // TC-104: Buttons labelled
  test('@regression TC-104 — all buttons have accessible names', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    const unnamed = await page.evaluate(() =>
      Array.from(document.querySelectorAll('button'))
        .filter(b => {
          const name = b.textContent?.trim() || b.getAttribute('aria-label') || b.getAttribute('title');
          return !name || name.length === 0;
        })
        .map(b => b.outerHTML.slice(0, 80))
    );

    if (unnamed.length) console.warn('Unlabelled buttons:', unnamed);
    expect(unnamed.length, `${unnamed.length} button(s) without accessible name`).toBe(0);
  });

  // TC-105: No generic link text
  test('@regression TC-105 — no links labelled "click here" or "read more"', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    const badLinks = await page.locator('a').filter({ hasText: /^(click here|here|read more|more)$/i }).count();
    expect(badLinks).toBe(0);
  });

  // TC-106: Font applied
  test('@regression TC-106 — body font is not the default browser serif', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    const fontFamily = await page.evaluate(() =>
      getComputedStyle(document.body).fontFamily
    );
    console.log(`  Body font: ${fontFamily}`);
    // Fail if the page is still using unspecified browser default serif
    expect(fontFamily.toLowerCase()).not.toBe('serif');
  });

  // TC-107: No horizontal scroll
  test('@regression TC-107 — page does not overflow horizontally (no sideways scroll)', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    const overflow = await page.evaluate(() =>
      document.body.scrollWidth > window.innerWidth
    );
    expect(overflow, 'Horizontal overflow detected — check for elements wider than viewport').toBe(false);
  });

  // TC-108: Sticky header on scroll
  test('@regression TC-108 — header remains visible after scrolling down', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    // Scroll to middle of page
    await page.evaluate(() => window.scrollTo(0, 600));
    await page.waitForTimeout(500);

    const header = page.locator('header, nav, [class*="header"]').first();
    if (await header.count() > 0) {
      await expect(header).toBeVisible();
    } else {
      test.skip(true, 'No header/nav element found — skipping sticky check');
    }
  });

});
