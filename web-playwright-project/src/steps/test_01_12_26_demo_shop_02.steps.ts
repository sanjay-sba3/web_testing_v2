import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world.js';
import { requireEnv } from '../support/config.js';
import { ShopPage } from '../pages/ShopPage.js';
import { ProductDetailPage } from '../pages/ProductDetailPage.js';
import { CartPage } from '../pages/CartPage.js';
import { LoginPage } from '../pages/LoginPage.js';
import { OtpPage } from '../pages/OtpPage.js';
import { DashboardPage } from '../pages/DashboardPage.js';

When('I add {string} to the cart from the shop page', async function (this: CustomWorld, productName: string) {
  const shopPage = new ShopPage(this.page);
  await shopPage.addProductToCart(productName);
});

When('I click the {string} product link', async function (this: CustomWorld, productName: string) {
  const shopPage = new ShopPage(this.page);
  await shopPage.productHeadingLink(productName).click();
});

When('I sign in as the environment user', async function (this: CustomWorld) {
  const loginPage = new LoginPage(this.page);
  if (!this.page.url().includes('/login')) {
    await loginPage.open('http://localhost:3000/login');
  }
  await loginPage.login(requireEnv('APP_USERNAME'), requireEnv('APP_PASSWORD'));

  const otpPage = new OtpPage(this.page);
  await otpPage.submitOtp(requireEnv('APP_OTP'));
});

Then('I should see a success message containing {string} and {string}', async function (this: CustomWorld, text1: string, text2: string) {
  const successMessage = this.page.getByRole('alert');
  await expect(successMessage).toBeVisible();
  await expect(successMessage).toContainText(text1);
  await expect(successMessage).toContainText(text2);
});

Then('I should see the order for {string} with amount {string} and status {string}', async function (this: CustomWorld, customer: string, amount: string, status: string) {
  const dashboardPage = new DashboardPage(this.page);
  await expect(dashboardPage.orderRow(customer, amount, status)).toBeVisible();
});

When('I increase the quantity for {string}', async function (this: CustomWorld, productName: string) {
  const cartPage = new CartPage(this.page);
  await cartPage.increaseQuantity(productName);
});

When('I decrease the quantity for {string}', async function (this: CustomWorld, productName: string) {
  const cartPage = new CartPage(this.page);
  await cartPage.decreaseQuantity(productName);
});

Then('I should see the quantity for {string} is {string}', async function (this: CustomWorld, productName: string, quantity: string) {
  const cartPage = new CartPage(this.page);
  await expect(cartPage.quantityInput(productName)).toHaveValue(quantity);
});
