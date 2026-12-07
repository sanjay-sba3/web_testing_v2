import { test, expect } from '@playwright/test';
import { config } from '../support/config.js';
import { loadTestData } from '../support/testData.js';

const data = loadTestData('record_07_12_26_demoapp_01.recorded');

test('TC2', async ({ page }) => {
  await page.goto(new URL('/shop', config.baseUrl).toString());
  await page.getByRole('button', { name: 'Add to cart' }).first().click();
  await page.getByRole('button', { name: 'Add to cart' }).nth(1).click();
  await expect(page.getByRole('link', { name: 'Cart, 2 items' })).toBeVisible();
  await page.getByRole('link', { name: 'Cart, 2 items' }).click();
  await expect(page).toHaveURL(new RegExp('/cart'));
  await page.getByRole('button', { name: 'Checkout' }).click();
  await expect(page).toHaveURL(new RegExp('/login'));
  await page.getByRole('textbox', { name: 'Email' }).fill(data.TC2.username);
  await page.getByRole('textbox', { name: 'Password' }).fill(data.TC2.password);
  await page.getByRole('button', { name: 'Sign in' }).click();
  await expect(page).toHaveURL(new RegExp('/otp'));
  await page.getByRole('textbox', { name: 'Digit 1' }).fill(data.TC2.otp_digit_1);
  await page.getByRole('textbox', { name: 'Digit 2' }).fill(data.TC2.otp_digit_2);
  await page.getByRole('textbox', { name: 'Digit 3' }).fill(data.TC2.otp_digit_3);
  await page.getByRole('textbox', { name: 'Digit 4' }).fill(data.TC2.otp_digit_4);
  await page.getByRole('textbox', { name: 'Digit 5' }).fill(data.TC2.otp_digit_5);
  await page.getByRole('textbox', { name: 'Digit 6' }).fill(data.TC2.otp_digit_6);
  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(page).toHaveURL(new RegExp('/dashboard'));
  await expect(page.getByRole('link', { name: 'Cart, 2 items' })).toBeVisible();
  await page.getByRole('link', { name: 'Cart, 2 items' }).click();
  await expect(page).toHaveURL(new RegExp('/cart'));
  await expect(page.getByText('Your cart is empty.')).not.toBeVisible();
});
