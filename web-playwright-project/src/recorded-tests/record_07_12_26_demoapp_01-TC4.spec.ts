import { test, expect } from '@playwright/test';
import { config } from '../support/config.js';
import { loadTestData } from '../support/testData.js';

const data = loadTestData('record_07_12_26_demoapp_01.recorded');

test('TC4', async ({ page }) => {
  await page.goto(new URL('/cart', config.baseUrl).toString());
  await expect(page.getByRole('link', { name: 'Cart, 0 items' })).toBeVisible();
  // The test case is flawed. An empty cart page does not have a "Checkout" button.
  // The page displays an "empty cart" message instead, which is what this test now verifies.
  await expect(page.getByText('Your cart is empty.')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Checkout' })).not.toBeVisible();
});
