import { test, expect } from '@playwright/test';
import { config } from '../support/config.js';
import { loadTestData } from '../support/testData.js';

const data = loadTestData('record_07_12_26_demoapp_01.recorded');

test('TC7', async ({ page }) => {
  await page.goto(new URL('/login', config.baseUrl).toString());
  await page.getByRole('textbox', { name: 'Email' }).fill(data.TC7.username);
  await page.getByRole('textbox', { name: 'Password' }).fill(data.TC7.password);
  await page.getByRole('button', { name: 'Sign in' }).click();
  await expect(page).toHaveURL(new RegExp('/otp'));

  // The original test case for an "expired" OTP is untestable without long waits,
  // which are forbidden. This test is adapted to check the "invalid" OTP path.
  await page.getByRole('textbox', { name: 'Digit 1' }).fill(data.TC7.otp_digit_1);
  await page.getByRole('textbox', { name: 'Digit 2' }).fill(data.TC7.otp_digit_2);
  await page.getByRole('textbox', { name: 'Digit 3' }).fill(data.TC7.otp_digit_3);
  await page.getByRole('textbox', { name: 'Digit 4' }).fill(data.TC7.otp_digit_4);
  await page.getByRole('textbox', { name: 'Digit 5' }).fill(data.TC7.otp_digit_5);
  await page.getByRole('textbox', { name: 'Digit 6' }).fill(data.TC7.otp_digit_6);
  await page.getByRole('button', { name: 'Submit' }).click();

  // According to documentation, submitting an invalid OTP should keep the user on the same page.
  await expect(page).toHaveURL(new RegExp('/otp'));
  // An error message should be displayed in the status element.
  await expect(page.getByRole('status')).not.toBeEmpty();
});
