import { test, expect } from '@playwright/test';
import { config } from '../support/config.js';
import { loadTestData } from '../support/testData.js';

const data = loadTestData('record_07_12_26_demoapp_01.recorded');

test('TC13 - Verify login submission is blocked with an empty email field', async ({ page }) => {
  await page.goto(new URL('/login', config.baseUrl).toString());
  const emailField = page.getByRole('textbox', { name: 'Email' });
  await page.getByRole('textbox', { name: 'Password' }).fill(data.TC13.password);
  await page.getByRole('button', { name: 'Sign in' }).click();
  await expect(page).toHaveURL(/\/login/);
  expect(await emailField.evaluate((el: HTMLInputElement) => el.checkValidity())).toBe(false);
  await expect(page.getByRole('status')).toHaveText('Please enter a valid email and password');
});
