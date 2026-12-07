import { test, expect } from '@playwright/test';
import { config } from '../support/config.js';
import { loadTestData } from '../support/testData.js';

const data = loadTestData('record_07_12_26_demoapp_01.recorded');

test('TC2 - Guest checkout redirects to login and preserves cart after sign-in', async ({ page }) => {
  await page.goto(new URL('/shop', config.baseUrl).toString());
  await page.getByRole('button', { name: 'Add to cart' }).first().click();
  await page.getByRole('button', { name: 'Add to cart' }).nth(1).click();
  await expect(page.getByRole('link', { name: 'Cart, 2 items' })).toBeVisible();
  await page.getByRole('link', { name: 'Cart, 2 items' }).click();
  await expect(page).toHaveURL(/\/cart\//);
  await page.getByRole('button', { name: 'Checkout' }).click();
  await expect(page).toHaveURL(/\/login\//);
  await page.getByRole('textbox', { name: 'Email' }).fill(data.TC2.username);
  // FIX: Add Tab press to mimic user behavior and prevent button instability issues.
  await page.getByRole('textbox', { name: 'Email' }).press('Tab');
  await page.getByRole('textbox', { name: 'Password' }).fill(data.TC2.password);
  await page.getByRole('button', { name: 'Sign in' }).click();
  await expect(page).toHaveURL(/\/otp\//);
  const otp = data.TC2.otp;
  await page.getByRole('textbox', { name: 'Digit 1' }).fill(otp[0]);
  await page.getByRole('textbox', { name: 'Digit 2' }).fill(otp[1]);
  await page.getByRole('textbox', { name: 'Digit 3' }).fill(otp[2]);
  await page.getByRole('textbox', { name: 'Digit 4' }).fill(otp[3]);
  await page.getByRole('textbox', { name: 'Digit 5' }).fill(otp[4]);
  await page.getByRole('textbox', { name: 'Digit 6' }).fill(otp[5]);
  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(page).toHaveURL(/\/dashboard\//);
  await expect(page.getByRole('link', { name: 'Cart, 2 items' })).toBeVisible();
  await page.getByRole('link', { name: 'Cart, 2 items' }).click();
  await expect(page).toHaveURL(/\/cart\//);
  await expect(page.getByRole('link', { name: 'Cart, 2 items' })).toBeVisible();
});
