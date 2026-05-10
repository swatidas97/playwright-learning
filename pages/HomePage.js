// pages/HomePage.js
// Represents the landing / home page of virexforce.com/v1/
// HOW TO USE: call homePage.open(), then call the action or getter you need.
// UPDATE the locators below once you can inspect the real site's HTML.

import { BasePage } from './BasePage.js';

export class HomePage extends BasePage {

  constructor(page) {
    super(page);

    // ── Locators ────────────────────────────────────────────────────────
    // These are the elements we interact with on the home page.
    // Selector priority: role > text > data-testid > CSS class
    this.logo          = page.locator('img[alt*="logo"], .logo, [class*="logo"]').first();
    this.navBar        = page.locator('nav, header, [role="navigation"]').first();
    this.heroHeading   = page.locator('h1').first();
    this.heroSubtext   = page.locator('h2, .hero p, .subtitle').first();
    this.primaryCTA    = page.getByRole('link', { name: /order|shop|buy|start|get/i }).first();
    this.footerSection = page.locator('footer').first();
    this.cookieBanner  = page.locator('[class*="cookie"], [id*="cookie"], [class*="consent"]').first();
  }

  // ── Actions ─────────────────────────────────────────────────────────────

  /** Open the homepage and wait for it to fully load */
  async open() {
    await this.goto('/');
    await this.waitForLoad();
  }

  /** Dismiss a cookie / consent banner if it appears */
  async dismissCookieBanner() {
    const hasBanner = await this.cookieBanner.isVisible().catch(() => false);
    if (hasBanner) {
      const acceptBtn = this.page.getByRole('button', { name: /accept|ok|agree/i }).first();
      await acceptBtn.click();
    }
  }

  /** Click the main call-to-action button to start ordering */
  async clickOrderCTA() {
    await this.primaryCTA.click();
    await this.waitForLoad();
  }

  // ── Getters ──────────────────────────────────────────────────────────────

  async getHeroText()     { return this.heroHeading.textContent(); }
  async isNavVisible()    { return this.navBar.isVisible(); }
  async isLogoVisible()   { return this.logo.isVisible(); }
  async isFooterVisible() { return this.footerSection.isVisible(); }
}
