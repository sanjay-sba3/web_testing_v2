import { test, expect } from '@playwright/test';
import { config } from '../support/config.js';
import { loadTestData } from '../support/testData.js';

const data = loadTestData('record_07_12_26_demoapp_01.recorded');

test('TC11 - Verify unauthenticated user is redirected from Dashboard to Login page', async ({ page }) => {
  await page.goto(new URL('/dashboard', config.baseUrl).toString());
  await expect(page).toHaveURL(/\/login/);
  await expect(page.getByRole('button', { name: 'Sign in' })).toBeVisible();
});
