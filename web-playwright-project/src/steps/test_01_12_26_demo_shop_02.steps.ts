import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world.js';
import { config, requireEnv } from '../support/config.js';
import { LoginPage } from '../pages/LoginPage.js';
import { OtpPage } from '../pages/OtpPage.js';
import { ShopPage } from '../pages/ShopPage.js';
import { ProductDetailPage } from '../pages/ProductDetailPage.js';
import { CartPage } from '../pages/CartPage.js';
import { DashboardPage } from '../pages/DashboardPage.js';

When('I add {string} to the cart', async function (this: CustomWorld, productName: string) {
  const shopPage = new ShopPage(this.page);
  await shopPage.addProductToCart(productName);
});

When('I go to the {string} product page', async function (this: CustomWorld, productName: string) {
  const shopPage = new ShopPage(this.page);
  await shopPage.goToProductDetail(productName);
});

When('I set the quantity to {string}', async function (this: CustomWorld, quantity: string) {
  const productDetailPage = new ProductDetailPage(this.page);
  await productDetailPage.setQuantity(quantity);
});

Then('I should see {string} in the cart with quantity {int}', async function (this: CustomWorld, productName: string, quantity: number) {
  const cartPage = new CartPage(this.page);
  await cartPage.expectProductQuantity(productName, quantity);
});

When('I sign in as the environment user', async function (this: CustomWorld) {
  const loginPage = new LoginPage(this.page);
  await loginPage.login(config.username, config.password);
  await this.page.waitForURL('**/otp');

  const otpPage = new OtpPage(this.page);
  await otpPage.enterOtp(requireEnv('APP_OTP'));
  await this.page.waitForURL('**/dashboard');
});

Then('I should see a success message for an order of {string}', async function (this: CustomWorld, amount: string) {
  // The requirement mentions a "green message". Alerts are a good candidate for this.
  const successMessage = this.page.getByRole('alert');
  await expect(successMessage).toBeVisible();
  await expect(successMessage).toContainText('Order');
  await expect(successMessage).toContainText(amount);
});

Then('I should see a recent order for {string} with status {string}', async function (this: CustomWorld, amount: string, status: string) {
  const dashboardPage = new DashboardPage(this.page);
  await dashboardPage.expectOrderVisible(amount, status);
});
