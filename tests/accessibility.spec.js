// tests/accessibility.spec.js
// @copilot — Basic accessibility & performance regression checks
//
// REGRESSION CHECKLIST:
//  ✅ TC-301  Images have alt attributes
//  ✅ TC-302  Page has a single h1
//  ✅ TC-303  Buttons have accessible names
//  ✅ TC-304  Links have descriptive text (not just "click here")
//  ✅ TC-305  Page load time under 5 seconds

import { test, expect } from '../fixtures/fixtures.js';

test.describe('Accessibility & Performance — Regression', () => {

  // ── TC-301: Images Have Alt Text ────────────────────────────────────────
  test('@regression TC-301 — all images have alt attributes', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    const images = await page.locator('img').all();
    console.log(`✔ Found ${images.length} images`);

    const missing = [];
    for (const img of images) {
      const alt = await img.getAttribute('alt');
      if (alt === null) {
        const src = await img.getAttribute('src');
        missing.push(src);
      }
    }

    if (missing.length) console.warn('Images missing alt:', missing);
    expect(missing.length, `${missing.length} image(s) missing alt attribute`).toBe(0);
  });

  // ── TC-302: Single H1 ───────────────────────────────────────────────────
  test('@regression TC-302 — page has exactly one h1 heading', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    const h1Count = await page.locator('h1').count();
    console.log(`✔ h1 count: ${h1Count}`);
    expect(h1Count).toBe(1);
  });

  // ── TC-303: Buttons Are Accessible ──────────────────────────────────────
  test('@regression TC-303 — all buttons have accessible names', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    const buttons = await page.getByRole('button').all();
    const unnamed = [];

    for (const btn of buttons) {
      const name = await btn.getAttribute('aria-label')
        || await btn.textContent()
        || await btn.getAttribute('title');
      if (!name || name.trim().length === 0) unnamed.push(await btn.innerHTML());
    }

    if (unnamed.length) console.warn('Buttons without accessible name:', unnamed);
    expect(unnamed.length, `${unnamed.length} button(s) lack accessible name`).toBe(0);
  });

  // ── TC-304: Links Have Descriptive Text ─────────────────────────────────
  test('@regression TC-304 — links are not labelled as generic "click here"', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    const badLinks = await page.locator('a').filter({ hasText: /^(click here|here|more|read more)$/i }).all();
    if (badLinks.length) {
      console.warn(`Found ${badLinks.length} generic link(s)`);
    }
    expect(badLinks.length).toBe(0);
  });

  // ── TC-305: Page Load Performance ───────────────────────────────────────
  test('@regression TC-305 — page load time is under 5 seconds', async ({ page }) => {
    const start = Date.now();
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    const duration = Date.now() - start;

    console.log(`✔ Page loaded in ${duration}ms`);
    expect(duration, `Load time ${duration}ms exceeded 5000ms`).toBeLessThan(5000);
  });

});
