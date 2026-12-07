import { test, expect } from '@playwright/test';
import { config } from '../support/config.js';
import { loadTestData } from '../support/testData.js';

const data = loadTestData('record_07_12_26_demoapp_01.recorded');

test('TC1 - E2E - Add items, checkout, login with OTP, and logout', async ({ page }) => {
  await page.goto(new URL('/', config.baseUrl).toString());
  await page.getByRole('link', { name: 'Shop', exact: true }).click();
  await page.getByRole('article').filter({ hasText: 'ElectronicsWireless' }).getByRole('button', { name: 'Add to cart' }).click();
  await page.getByRole('button', { name: 'Add to cart' }).nth(2).click();
  await page.getByRole('link', { name: 'Cart, 2 items' }).click();
  await page.getByRole('button', { name: 'Checkout' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill(data.TC1.username);
  await page.getByRole('textbox', { name: 'Password' }).fill(data.TC1.password);
  await page.getByRole('button', { name: 'Sign in' }).click();
  await expect(page).toHaveURL(/\/otp\//);
  const otp = data.TC1.otp;
  await page.getByRole('textbox', { name: 'Digit 1' }).fill(otp[0]);
  await page.getByRole('textbox', { name: 'Digit 2' }).fill(otp[1]);
  await page.getByRole('textbox', { name: 'Digit 3' }).fill(otp[2]);
  await page.getByRole('textbox', { name: 'Digit 4' }).fill(otp[3]);
  await page.getByRole('textbox', { name: 'Digit 5' }).fill(otp[4]);
  await page.getByRole('textbox', { name: 'Digit 6' }).fill(otp[5]);
  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(page).toHaveURL(/\/dashboard\//);
  // The recording and test case both specify clicking the link.
  await page.getByRole('link', { name: 'Cart, 2 items' }).click();
  await page.getByRole('button', { name: 'Checkout' }).click();
  await page.getByRole('link', { name: 'Dashboard' }).click();
  await page.getByRole('button', { name: 'Logout' }).click();
  await expect(page.getByRole('link', { name: 'Login' })).toBeVisible();
  await expect(page).not.toHaveURL(/\/dashboard\//);
});
