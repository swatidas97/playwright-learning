// tests/order.spec.js
// Tests the order-placing functionality — the core feature of virexforce.com/v1/
//
// REGRESSION CHECKLIST — Order Flow
//   TC-201  Products / items are displayed on the page
//   TC-202  Each product has a name and a price
//   TC-203  Clicking a product opens details / a form
//   TC-204  Order form has the required input fields
//   TC-205  Submit button is present and enabled
//   TC-206  Empty form submission triggers validation
//   TC-207  Valid order details can be filled in without errors
//   TC-208  Submitting a valid order shows a success / confirmation message
//   TC-209  Confirmation screen shows an order reference or thank-you message
//   TC-210  Page title changes after a successful order (or URL changes)

import { test, expect }   from '../fixtures/fixtures.js';
import { VALID_ORDER }    from '../utils/testHelpers.js';

test.describe('Order Flow', () => {

  // TC-201: Products are visible
  test('@smoke TC-201 — products / items are displayed on the page', async ({ orderPage }) => {
    await orderPage.openCatalogue();

    const count = await orderPage.getProductCount();
    console.log(`  Products found: ${count}`);
    expect(count).toBeGreaterThan(0);
  });

  // TC-202: Product has name and price
  test('@regression TC-202 — each product shows a name and price', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    // Look for any element that looks like a currency (₹, $, £ or digits followed by .XX)
    const priceElements = await page
      .locator('[class*="price"], [class*="cost"], [class*="amount"]')
      .all();

    // Also check for currency symbols in page text
    const pageText = await page.textContent('body');
    const hasCurrency = /₹|Rs\.?|\$|£|\d+\.\d{2}/.test(pageText);

    console.log(`  Price elements found: ${priceElements.length}, currency in text: ${hasCurrency}`);
    expect(priceElements.length > 0 || hasCurrency, 'Expected prices to be visible on the page').toBeTruthy();
  });

  // TC-203: Clicking a product opens details or a form
  test('@regression TC-203 — clicking a product reveals details or an order form', async ({ orderPage, page }) => {
    await orderPage.openCatalogue();

    const before = page.url();
    await orderPage.selectFirstProduct();
    const after = page.url();

    // Either the URL changes (new page) OR new content appears on the same page
    const urlChanged   = before !== after;
    const formAppeared = await page.locator('form, [class*="order"], [class*="detail"]').isVisible().catch(() => false);

    expect(urlChanged || formAppeared, 'Expected product click to open details or a form').toBeTruthy();
  });

  // TC-204: Form has required fields
  test('@regression TC-204 — order form has required input fields', async ({ orderPage, page }) => {
    await orderPage.openCatalogue();
    await orderPage.selectFirstProduct();

    // At minimum we need some kind of input — could be name, phone, address, etc.
    const inputs = await page.locator('input, textarea, select').count();
    console.log(`  Form inputs found: ${inputs}`);
    expect(inputs).toBeGreaterThan(0);
  });

  // TC-205: Submit button is present
  test('@regression TC-205 — submit / order button is present and enabled', async ({ orderPage, page }) => {
    await orderPage.openCatalogue();
    await orderPage.selectFirstProduct();

    await expect(orderPage.submitButton).toBeVisible();
    await expect(orderPage.submitButton).toBeEnabled();
  });

  // TC-206: Empty form triggers validation
  test('@regression TC-206 — submitting an empty form shows validation errors', async ({ orderPage, page }) => {
    await orderPage.openCatalogue();
    await orderPage.selectFirstProduct();

    // Click submit without filling anything
    const submitExists = await orderPage.submitButton.isVisible().catch(() => false);
    if (!submitExists) { test.skip(true, 'No submit button found'); return; }

    await orderPage.submitButton.click();
    await page.waitForTimeout(500);

    // Check HTML5 validation OR a visible error message
    const errorMsgVisible = await orderPage.isErrorVisible();
    const requiredField   = await page.evaluate(() => {
      const invalid = document.querySelector(':invalid');
      return !!invalid;
    });

    expect(
      errorMsgVisible || requiredField,
      'Expected validation to prevent empty form submission'
    ).toBeTruthy();
  });

  // TC-207: Valid details fill without errors
  test('@regression TC-207 — valid order details can be filled without error', async ({ orderPage }) => {
    await orderPage.openCatalogue();
    await orderPage.selectFirstProduct();

    // Fill form — only fills fields that actually exist on the page
    await orderPage.fillOrderForm(VALID_ORDER);

    // No error should appear just from filling the form
    const errorVisible = await orderPage.isErrorVisible();
    expect(errorVisible, 'An error appeared after filling in valid details').toBe(false);
  });

  // TC-208: Successful order shows confirmation
  test('@smoke TC-208 — submitting valid details shows a confirmation message', async ({ orderPage }) => {
    await orderPage.openCatalogue();
    await orderPage.selectFirstProduct();
    await orderPage.fillOrderForm(VALID_ORDER);
    await orderPage.submitOrder();

    const confirmed = await orderPage.isConfirmationVisible();
    const text      = confirmed ? await orderPage.getConfirmationText() : '';
    console.log(`  Confirmation text: "${text?.trim()}"`);

    expect(confirmed, 'Expected an order confirmation / success message after submission').toBe(true);
  });

  // TC-209: Confirmation includes a reference
  test('@regression TC-209 — confirmation shows an order reference or thank-you text', async ({ orderPage, page }) => {
    await orderPage.openCatalogue();
    await orderPage.selectFirstProduct();
    await orderPage.fillOrderForm(VALID_ORDER);
    await orderPage.submitOrder();

    const pageText = await page.textContent('body');
    // Look for: order ID, reference number, thank you, or success language
    const hasConfirmContent = /order|reference|thank|success|placed|received/i.test(pageText);
    expect(hasConfirmContent, 'Expected confirmation text on the page after ordering').toBeTruthy();
  });

  // TC-210: URL or title changes after order
  test('@regression TC-210 — URL or title changes after a successful order', async ({ orderPage, page }) => {
    const titleBefore = await page.title().catch(() => '');
    const urlBefore   = page.url();

    await orderPage.openCatalogue();
    await orderPage.selectFirstProduct();
    await orderPage.fillOrderForm(VALID_ORDER);
    await orderPage.submitOrder();

    const titleAfter = await page.title().catch(() => '');
    const urlAfter   = page.url();

    const titleChanged = titleBefore !== titleAfter;
    const urlChanged   = urlBefore   !== urlAfter;

    expect(
      titleChanged || urlChanged,
      'Expected the URL or page title to change after a successful order'
    ).toBeTruthy();
  });

});
