import { test, expect } from '@playwright/test';
import { config } from '../support/config.js';
import { loadTestData } from '../support/testData.js';

const data = loadTestData('record_07_12_26_demoapp_01.recorded');

test('TC5', async ({ page }) => {
  await page.goto(new URL('/shop', config.baseUrl).toString());
  await page.getByRole('button', { name: 'Add to cart' }).first().click();
  await page.getByRole('link', { name: 'Cart, 1 item' }).click();
  await page.getByRole('button', { name: 'Checkout' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill(data.TC5.username);
  await page.getByRole('textbox', { name: 'Password' }).fill(data.TC5.password);
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.getByRole('textbox', { name: 'Digit 1' }).fill(data.TC5.otp_digit_1);
  await page.getByRole('textbox', { name: 'Digit 2' }).fill(data.TC5.otp_digit_2);
  await page.getByRole('textbox', { name: 'Digit 3' }).fill(data.TC5.otp_digit_3);
  await page.getByRole('textbox', { name: 'Digit 4' }).fill(data.TC5.otp_digit_4);
  await page.getByRole('textbox', { name: 'Digit 5' }).fill(data.TC5.otp_digit_5);
  await page.getByRole('textbox', { name: 'Digit 6' }).fill(data.TC5.otp_digit_6);
  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(page).toHaveURL(new RegExp('/dashboard'));
  await page.getByRole('button', { name: 'Logout' }).click();
  await expect(page.getByRole('link', { name: 'Login' })).toBeVisible();
  await page.getByRole('link', { name: 'Shop', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Shop' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Cart, 1 item' })).not.toBeVisible();
  await expect(page.getByRole('link', { name: 'Cart, 0 items' })).toBeVisible();
});
