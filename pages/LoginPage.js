// pages/LoginPage.js
// @copilot — Page Object for Login functionality

import { BasePage } from './BasePage.js';

export class LoginPage extends BasePage {
  constructor(page) {
    super(page);

    // ── Locators ─────────────────────────────────────────────────────────────
    this.emailInput    = page.locator('input[type="email"], input[name="email"], #email').first();
    this.passwordInput = page.locator('input[type="password"], input[name="password"], #password').first();
    this.submitButton  = page.getByRole('button', { name: /login|sign in|submit/i }).first();
    this.errorMessage  = page.locator('[class*="error"], [role="alert"], .alert').first();
    this.forgotLink    = page.getByRole('link', { name: /forgot/i }).first();
    this.signUpLink    = page.getByRole('link', { name: /sign up|register|create/i }).first();
  }

  // ── Actions ──────────────────────────────────────────────────────────────

  async open() {
    await this.goto('/login');
    await this.waitForLoad();
  }

  /** Login with valid credentials */
  async loginWith(email, password) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
    await this.waitForLoad();
  }

  /** Attempt login with empty fields */
  async submitEmpty() {
    await this.submitButton.click();
  }

  // ── Getters ──────────────────────────────────────────────────────────────

  async getErrorText() {
    return this.errorMessage.textContent();
  }

  async isErrorVisible() {
    return this.errorMessage.isVisible();
  }

  async isEmailFieldVisible() {
    return this.emailInput.isVisible();
  }

  async isPasswordFieldVisible() {
    return this.passwordInput.isVisible();
  }
}
