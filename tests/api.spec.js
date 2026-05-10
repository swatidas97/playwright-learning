// tests/api.spec.js
// Lightweight checks: is the server responding? Is it fast enough?
//
// REGRESSION CHECKLIST — API & Performance
//   TC-401  GET /v1/ returns a non-error status
//   TC-402  Response has a Content-Type header
//   TC-403  Page loads in under 5 seconds
//   TC-404  API response comes back in under 3 seconds

import { test, expect } from '@playwright/test';

const BASE = 'https://virexforce.com/v1/';

test.describe('API & Performance', () => {

  // TC-401
  test('@smoke TC-401 — site is reachable (non-5xx status)', async ({ request }) => {
    const response = await request.get(BASE);
    const status = response.status();
    console.log(`  Status: ${status}`);
    // Accept 200, 301, 302, 403 (server running but may block bot requests)
    expect([200, 301, 302, 403]).toContain(status);
  });

  // TC-402
  test('@regression TC-402 — response has a Content-Type header', async ({ request }) => {
    const response = await request.get(BASE);
    const ct = response.headers()['content-type'];
    console.log(`  Content-Type: ${ct}`);
    expect(ct).toBeTruthy();
  });

  // TC-403
  test('@regression TC-403 — page loads in under 5 seconds', async ({ page }) => {
    const start = Date.now();
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    const elapsed = Date.now() - start;
    console.log(`  Load time: ${elapsed}ms`);
    expect(elapsed, `Load time ${elapsed}ms exceeded 5000ms`).toBeLessThan(5000);
  });

  // TC-404
  test('@regression TC-404 — API response time is under 3 seconds', async ({ request }) => {
    const start = Date.now();
    await request.get(BASE);
    const elapsed = Date.now() - start;
    console.log(`  API response: ${elapsed}ms`);
    expect(elapsed, `API response ${elapsed}ms exceeded 3000ms`).toBeLessThan(3000);
  });

});
