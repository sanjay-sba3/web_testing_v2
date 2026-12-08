import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world.js';
import { config, requireEnv } from '../support/config.js';
import { LoginPage } from '../pages/LoginPage.js';
import { OtpPage } from '../pages/OtpPage.js';
import { ShopPage } from '../pages/ShopPage.js';
import { DashboardPage } from '../pages/DashboardPage.js';

When('I click the {string} button for {string}', async function (this: CustomWorld, buttonName: string, productName: string) {
  const shopPage = new ShopPage(this.page);
  await shopPage.buttonForProduct(buttonName, productName).click();
});

When('I click the {string} product link', async function (this: CustomWorld, productName: string) {
  const shopPage = new ShopPage(this.page);
  await shopPage.productLink(productName).click();
  await this.page.waitForURL('**/products/*');
});

When('I sign in as the environment user', async function (this: CustomWorld) {
  const loginPage = new LoginPage(this.page);
  await loginPage.open('http://localhost:3000/login');
  await loginPage.login(config.username, config.password);
  await this.page.waitForURL('**/otp');

  const otpPage = new OtpPage(this.page);
  await otpPage.enterOtp(requireEnv('APP_OTP'));
  await otpPage.submitButton.click();
  await this.page.waitForURL('**/dashboard');
});

When('I paste the environment OTP into the first OTP input box', async function (this: CustomWorld) {
  const otpPage = new OtpPage(this.page);
  await otpPage.pasteOtp(requireEnv('APP_OTP'));
});

When('I click the {string} textbox', async function (this: CustomWorld, name: string) {
    await this.page.getByRole('textbox', { name }).click();
});

Then('I should see a confirmation for an order with total {string}', async function (this: CustomWorld, total: string) {
  const confirmationMessage = this.page.getByRole('alert');
  await expect(confirmationMessage).toBeVisible();
  await expect(confirmationMessage).toContainText(/order/i);
  await expect(confirmationMessage).toContainText(total);
});

Then('I should see the new order in the recent orders list with amount {string}', async function (this: CustomWorld, amount: string) {
  const dashboardPage = new DashboardPage(this.page);
  const lastRow = dashboardPage.lastOrderRow;
  await expect(lastRow).toBeVisible();
  await expect(lastRow).toContainText('Test User');
  await expect(lastRow).toContainText(amount);
  await expect(lastRow).toContainText('Paid');
});
