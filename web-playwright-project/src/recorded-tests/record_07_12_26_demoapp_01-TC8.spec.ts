import { test, expect } from '@playwright/test';
import { config } from '../support/config.js';
import { loadTestData } from '../support/testData.js';

const data = loadTestData('record_07_12_26_demoapp_01.recorded');

test('TC8 - Direct navigation to /otp without session redirects to /login', async ({ page }) => {
  await page.goto(new URL('/otp', config.baseUrl).toString());
  await expect(page).toHaveURL(/\/login/);
  await expect(page.getByRole('textbox', { name: 'Email' })).toBeVisible();
});
