import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world.js';
import { config, requireEnv } from '../support/config.js';
import { LoginPage } from '../pages/LoginPage.js';
import { OtpPage } from '../pages/OtpPage.js';
import { ShopPage } from '../pages/ShopPage.js';

When('I sign in as the environment user', async function (this: CustomWorld) {
  const loginPage = new LoginPage(this.page);
  await loginPage.open('http://localhost:3000/login');
  await loginPage.submitCredentials(config.username, config.password);

  await this.page.waitForURL('**/otp');
  const otpPage = new OtpPage(this.page);
  await otpPage.enterOtp(requireEnv('APP_OTP'));

  await this.page.waitForURL('**/dashboard');
});

When('I add {string} to the cart', async function (this: CustomWorld, productName: string) {
  const shopPage = new ShopPage(this.page);
  await shopPage.addToCart(productName);
});

Then('the "Add to cart" button for {string} should show {string}', async function (this: CustomWorld, productName: string, text: string) {
  const shopPage = new ShopPage(this.page);
  const button = shopPage.productCard(productName).getByRole('button', { name: text });
  await expect(button).toBeVisible();
});

Then('I should see the {string} textbox', async function (this: CustomWorld, name: string) {
  await expect(this.page.getByRole('textbox', { name })).toBeVisible();
});
