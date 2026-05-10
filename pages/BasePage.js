// pages/BasePage.js
// Every page object extends this — contains helpers that every page needs.
// You never instantiate this directly; use HomePage, OrderPage, etc.

export class BasePage {

  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
  }

  // ── Navigation ─────────────────────────────────────────────────────────

  /** Go to a path relative to baseURL (e.g. '/' or '/order') */
  async goto(path = '') {
    await this.page.goto(path);
  }

  /** Wait until the network goes quiet (page fully loaded) */
  async waitForLoad() {
    await this.page.waitForLoadState('networkidle');
  }

  // ── Interactions ────────────────────────────────────────────────────────

  /** Fill any text input — pass a CSS selector or label text */
  async fill(selector, value) {
    await this.page.locator(selector).fill(value);
  }

  /** Click a button by its visible text */
  async clickButton(text) {
    await this.page.getByRole('button', { name: text }).click();
  }

  /** Click a link by its visible text */
  async clickLink(text) {
    await this.page.getByRole('link', { name: text }).click();
  }

  // ── Assertions ──────────────────────────────────────────────────────────

  /** Wait for a piece of text to appear anywhere on the page */
  async assertTextVisible(text) {
    await this.page.getByText(text).waitFor({ state: 'visible' });
  }

  // ── Utilities ───────────────────────────────────────────────────────────

  async getTitle() { return this.page.title(); }
  getUrl()         { return this.page.url();   }

  /** Save a full-page screenshot to test-results/ */
  async screenshot(name) {
    await this.page.screenshot({
      path: `test-results/${name}-${Date.now()}.png`,
      fullPage: true,
    });
  }
}
