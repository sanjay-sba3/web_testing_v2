import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world.js';
import { requireEnv } from '../support/config.js';
import { LoginPage } from '../pages/LoginPage.js';
import { OtpPage } from '../pages/OtpPage.js';
import { ShopPage } from '../pages/ShopPage.js';
import { ProductDetailPage } from '../pages/ProductDetailPage.js';
import { DashboardPage } from '../pages/DashboardPage.js';

When('I add {string} to the cart', async function (this: CustomWorld, productName: string) {
  const shopPage = new ShopPage(this.page);
  await shopPage.addToCartOnShopPage(productName);
  await expect(shopPage.getProductCard(productName).getByRole('button', { name: 'Added ✓' })).toBeVisible();
});

When('I add {int} {string} to the cart via the product page', async function (this: CustomWorld, quantity: number, productName: string) {
  const shopPage = new ShopPage(this.page);
  await shopPage.openProductPage(productName);
  await this.page.waitForURL(/\/products\//);

  const productPage = new ProductDetailPage(this.page);
  await productPage.setQuantity(quantity);
  await productPage.addToCart();
});

When('I sign in as the environment user', async function (this: CustomWorld) {
  const loginPage = new LoginPage(this.page);
  await loginPage.open('http://localhost:3000/login');
  await loginPage.login(requireEnv('APP_USERNAME'), requireEnv('APP_PASSWORD'));

  const otpPage = new OtpPage(this.page);
  await otpPage.submitOtp(requireEnv('APP_OTP'));
});

Then('I am on the dashboard page', async function (this: CustomWorld) {
  await expect(this.page).toHaveURL(/.*\/dashboard/);
  await expect(this.page.getByRole('heading', { name: /Welcome back/ })).toBeVisible();
});

When('I click the cart link in the header', async function (this: CustomWorld) {
  await this.page.getByRole('link', { name: /Cart/ }).click();
});

Then('I should see an order confirmation for {string}', async function (this: CustomWorld, amount: string) {
  const confirmationMessage = this.page.getByText(/Order.*placed/i);
  await expect(confirmationMessage).toBeVisible();
  await expect(confirmationMessage).toContainText(amount);
});

Then('I should see the new order for {string} in recent orders', async function (this: CustomWorld, amount: string) {
  const dashboardPage = new DashboardPage(this.page);
  const orderRow = await dashboardPage.findOrderInTable(amount);
  await expect(orderRow).toBeVisible();
  await expect(orderRow).toContainText('Test User');
  await expect(orderRow).toContainText('Paid');
});
