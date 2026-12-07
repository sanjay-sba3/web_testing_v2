import { test, expect } from '@playwright/test';
import { config } from '../support/config.js';
import { loadTestData } from '../support/testData.js';

const data = loadTestData('record_07_12_26_demoapp_01.recorded');

test('TC12 - Verify expired/invalid OTP redirects user to the login page', async ({ page }) => {
  await page.goto(new URL('/login', config.baseUrl).toString());
  await page.getByRole('textbox', { name: 'Email' }).fill(data.TC12.username);
  // FIX: Add Tab press to mimic user behavior and prevent button instability issues.
  await page.getByRole('textbox', { name: 'Email' }).press('Tab');
  await page.getByRole('textbox', { name: 'Password' }).fill(data.TC12.password);
  await page.getByRole('button', { name: 'Sign in' }).click();
  await expect(page).toHaveURL(/\/otp\//);
  await page.getByRole('textbox', { name: 'Digit 1' }).fill('9');
  await page.getByRole('textbox', { name: 'Digit 2' }).fill('9');
  await page.getByRole('textbox', { name: 'Digit 3' }).fill('9');
  await page.getByRole('textbox', { name: 'Digit 4' }).fill('9');
  await page.getByRole('textbox', { name: 'Digit 5' }).fill('9');
  await page.getByRole('textbox', { name: 'Digit 6' }).fill('9');
  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(page).toHaveURL(/\/login\//);
  await expect(page.getByRole('button', { name: 'Sign in' })).toBeVisible();
});
