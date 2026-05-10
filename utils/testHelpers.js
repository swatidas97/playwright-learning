// utils/testHelpers.js
// Small, reusable helper functions shared across test files.
// Keep logic here so test files stay focused on behaviour.

/** Generate a unique customer name for test isolation */
export function randomName() {
  const names = ['Alice Test', 'Bob Tester', 'Carol QA', 'Dave SDET'];
  return names[Math.floor(Math.random() * names.length)] + ' ' + Date.now();
}

/** Generate a unique test email so order IDs don't collide */
export function randomEmail() {
  return `qa.test.${Date.now()}@testmail.com`;
}

/** Build a full URL from a base and a path */
export function buildUrl(base, path) {
  return new URL(path, base).toString();
}

/** Check if an HTTP status code is in the 2xx success range */
export function isSuccess(status) {
  return status >= 200 && status < 300;
}

/** Sample valid order details — use in happy-path tests */
export const VALID_ORDER = {
  name:     'QA Tester',
  email:    'qa@testmail.com',
  phone:    '9999999999',
  address:  '123 Test Street, Test City, 700001',
  quantity: '1',
  notes:    'Automated test order — please ignore',
};
