import { test, expect } from '@playwright/test';
import { config } from '../support/config.js';
import { loadTestData } from '../support/testData.js';

const data = loadTestData('record_07_12_26_demoapp_01.recorded');

test('TC3', async ({ page }) => {
  await page.goto(new URL('/shop', config.baseUrl).toString());
  await page.getByRole('button', { name: 'Add to cart' }).first().click();
  await expect(page.getByRole('link', { name: 'Cart, 1 item' })).toBeVisible();
  await page.getByRole('link', { name: 'Cart, 1 item' }).click();
  await page.getByRole('button', { name: 'Checkout' }).click();
  await expect(page).toHaveURL(new RegExp('/login'));
  await page.getByRole('link', { name: 'Shop', exact: true }).click();
  await expect(page).toHaveURL(new RegExp('/shop'));
  await expect(page.getByRole('link', { name: 'Cart, 1 item' })).toBeVisible();
});
