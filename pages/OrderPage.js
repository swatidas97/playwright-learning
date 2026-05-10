// pages/OrderPage.js
// Represents the order-placing flow on virexforce.com/v1/
//
// WHAT THIS COVERS:
//   - Product listing / catalogue page
//   - Product selection / details
//   - Order / checkout form
//   - Order confirmation / success screen
//
// HOW TO USE:
//   1. Call orderPage.openCatalogue() to land on products
//   2. Call orderPage.selectProduct(name) to pick one
//   3. Call orderPage.fillOrderForm(details) to fill the form
//   4. Call orderPage.submitOrder() to place the order
//   5. Call orderPage.isConfirmationVisible() to assert success

import { BasePage } from './BasePage.js';

export class OrderPage extends BasePage {

  constructor(page) {
    super(page);

    // ── Product listing ─────────────────────────────────────────────────
    // Update these selectors to match the real site
    this.productCards    = page.locator('[class*="product"], [class*="item"], .card').first();
    this.allProductCards = page.locator('[class*="product"], [class*="item"], .card');
    this.productTitles   = page.locator('[class*="product"] h2, [class*="product"] h3, .card h2, .card h3');

    // ── Order form ───────────────────────────────────────────────────────
    this.nameInput       = page.locator('input[name="name"], input[placeholder*="name" i], #name').first();
    this.emailInput      = page.locator('input[type="email"], input[name="email"], #email').first();
    this.phoneInput      = page.locator('input[type="tel"], input[name="phone"], #phone').first();
    this.addressInput    = page.locator('textarea[name*="address"], input[name*="address"], #address').first();
    this.quantityInput   = page.locator('input[type="number"], input[name*="qty"], input[name*="quantity"]').first();
    this.notesInput      = page.locator('textarea[name*="note"], textarea[name*="comment"], #notes').first();

    // ── Submission ───────────────────────────────────────────────────────
    this.submitButton    = page.getByRole('button', { name: /place order|submit|confirm|buy/i }).first();

    // ── Post-order ───────────────────────────────────────────────────────
    this.confirmationMsg = page.locator('[class*="success"], [class*="confirm"], [role="alert"], h1').first();
    this.orderIdText     = page.locator('[class*="order-id"], [class*="reference"]').first();
    this.errorMessage    = page.locator('[class*="error"], [role="alert"].error, .alert-danger').first();
  }

  // ── Navigation ───────────────────────────────────────────────────────────

  /** Open the product catalogue / shop page */
  async openCatalogue() {
    await this.goto('/');
    await this.waitForLoad();
  }

  // ── Product interactions ─────────────────────────────────────────────────

  /** Count how many products are shown on the page */
  async getProductCount() {
    return this.allProductCards.count();
  }

  /** Click the first product that matches the given name (case-insensitive) */
  async selectProduct(name) {
    const card = this.page
      .locator('[class*="product"], [class*="item"], .card')
      .filter({ hasText: new RegExp(name, 'i') })
      .first();
    await card.click();
    await this.waitForLoad();
  }

  /** Click the very first product on the page */
  async selectFirstProduct() {
    await this.allProductCards.first().click();
    await this.waitForLoad();
  }

  /** Click an Add to Basket / Order Now button on a product */
  async addToBasket() {
    const addBtn = this.page
      .getByRole('button', { name: /add|order|basket|cart|buy/i })
      .first();
    await addBtn.click();
  }

  // ── Form filling ─────────────────────────────────────────────────────────

  /**
   * Fill the order form with the given details.
   * Pass only the fields that exist on the form — missing fields are skipped.
   *
   * @param {{ name?: string, email?: string, phone?: string, address?: string, quantity?: string, notes?: string }} details
   */
  async fillOrderForm({ name, email, phone, address, quantity, notes } = {}) {
    if (name     && await this.nameInput.isVisible().catch(() => false))
      await this.nameInput.fill(name);

    if (email    && await this.emailInput.isVisible().catch(() => false))
      await this.emailInput.fill(email);

    if (phone    && await this.phoneInput.isVisible().catch(() => false))
      await this.phoneInput.fill(phone);

    if (address  && await this.addressInput.isVisible().catch(() => false))
      await this.addressInput.fill(address);

    if (quantity && await this.quantityInput.isVisible().catch(() => false))
      await this.quantityInput.fill(quantity);

    if (notes    && await this.notesInput.isVisible().catch(() => false))
      await this.notesInput.fill(notes);
  }

  /** Click the submit / place order button */
  async submitOrder() {
    await this.submitButton.click();
    await this.waitForLoad();
  }

  // ── Assertions ───────────────────────────────────────────────────────────

  /** Returns true when a confirmation / success message is on screen */
  async isConfirmationVisible() {
    return this.confirmationMsg.isVisible().catch(() => false);
  }

  /** Returns the confirmation text (e.g. "Your order has been placed") */
  async getConfirmationText() {
    return this.confirmationMsg.textContent();
  }

  /** Returns the order reference number / ID if shown */
  async getOrderId() {
    const visible = await this.orderIdText.isVisible().catch(() => false);
    return visible ? this.orderIdText.textContent() : null;
  }

  /** Returns true if an error message is shown after submit */
  async isErrorVisible() {
    return this.errorMessage.isVisible().catch(() => false);
  }
}
