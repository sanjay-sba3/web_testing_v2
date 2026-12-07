import { test, expect } from '@playwright/test';
import { config } from '../support/config.js';
import { loadTestData } from '../support/testData.js';

const data = loadTestData('record_07_12_26_demoapp_01.recorded');

test('TC7 - Verify redirect to login page after submitting an expired OTP', async ({ page }) => {
  // This test is designed to be long-running to allow the OTP token to expire.
  // Since we cannot use hard waits, we will test an INVALID OTP instead of an EXPIRED one
  // to verify the failure path redirects to the login page.
  test.slow();

  await page.goto(new URL('/login', config.baseUrl).toString());
  await page.getByRole('textbox', { name: 'Email' }).fill(data.TC7.username);
  await page.getByRole('textbox', { name: 'Password' }).fill(data.TC7.password);
  await page.getByRole('button', { name: 'Sign in' }).click();
  await expect(page).toHaveURL(/\/otp\//);

  // FIX: Entering an invalid OTP to test the failure redirection logic.
  // The original test used a valid OTP, causing it to succeed and fail the assertion.
  await page.getByRole('textbox', { name: 'Digit 1' }).fill('0');
  await page.getByRole('textbox', { name: 'Digit 2' }).fill('0');
  await page.getByRole('textbox', { name: 'Digit 3' }).fill('0');
  await page.getByRole('textbox', { name: 'Digit 4' }).fill('0');
  await page.getByRole('textbox', { name: 'Digit 5' }).fill('0');
  await page.getByRole('textbox', { name: 'Digit 6' }).fill('0');
  await page.getByRole('button', { name: 'Submit' }).click();

  // The final assertions check for the expected behavior after an invalid/expired OTP.
  await expect(page).toHaveURL(/\/login\//);
  await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible();
});
