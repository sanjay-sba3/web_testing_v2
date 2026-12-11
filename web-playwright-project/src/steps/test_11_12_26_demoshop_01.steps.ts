import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world.js';
import { requireEnv } from '../support/config.js';
import { LoginPage } from '../pages/LoginPage.js';
import { OtpPage } from '../pages/OtpPage.js';
import { ShopPage } from '../pages/ShopPage.js';
import { DashboardPage } from '../pages/DashboardPage.js';

type TestWorld = CustomWorld & {
  initialOrderCount?: number;
  initialRevenue?: number;
  initialStock?: number;
  productPrices: { [key: string]: number };
};

const productPrices: { [key: string]: number } = {
  'Wireless Headphones': 129.99,
  'Running Sneakers': 74.99,
};

When('I sign in as the environment user', async function (this: CustomWorld) {
  const loginPage = new LoginPage(this.page);
  await loginPage.open('http://localhost:3000/login');
  await loginPage.login(requireEnv('APP_USERNAME'), requireEnv('APP_PASSWORD'));

  const otpPage = new OtpPage(this.page);
  await this.page.waitForURL('**/otp');
  await otpPage.enterOtpAndSubmit(requireEnv('APP_OTP'));

  await this.page.waitForURL('**/dashboard');
});

Given('I have {string} with quantity {int} and {string} with quantity {int} in my cart', async function (this: CustomWorld, product1: string, qty1: number, product2: string, qty2: number) {
  return 'pending';
});

Then('I should see a success message containing {string} and {string}', async function (this: CustomWorld, msg1: string, msg2: string) {
  return 'pending';
});

Then('I should see an order for {string} with amount {string} and status {string} in recent orders', async function (this: CustomWorld, customer: string, amount: string, status: string) {
  const dashboardPage = new DashboardPage(this.page);
  await dashboardPage.verifyOrderExists(customer, amount, status);
});

When('I record the current order and revenue counts', async function (this: TestWorld) {
  const dashboardPage = new DashboardPage(this.page);
  this.initialOrderCount = await dashboardPage.getOrdersCount();
  this.initialRevenue = await dashboardPage.getRevenueValue();
  this.productPrices = productPrices;
});

When('I add {string} to the cart from the shop page', async function (this: CustomWorld, productName: string) {
  const shopPage = new ShopPage(this.page);
  await shopPage.open('http://localhost:3000/shop');
  await shopPage.addToCartButtonFor(productName).click();
});

When('I check out the items in my cart', async function (this: CustomWorld) {
  return 'pending';
});

Then('the order count should be increased by 1', async function (this: TestWorld) {
  const dashboardPage = new DashboardPage(this.page);
  const newOrderCount = await dashboardPage.getOrdersCount();
  expect(newOrderCount).toBe(this.initialOrderCount! + 1);
});

Then('the revenue should be increased by the price of {string}', async function (this: TestWorld, productName: string) {
  const dashboardPage = new DashboardPage(this.page);
  const newRevenue = await dashboardPage.getRevenueValue();
  const productPrice = this.productPrices[productName];
  expect(newRevenue).toBeCloseTo(this.initialRevenue! + productPrice, 2);
});

Then('I should see a success message with order number', async function (this: CustomWorld) {
  return 'pending';
});

When('I navigate to the {string} product page', async function (this: CustomWorld, productName: string) {
  const shopPage = new ShopPage(this.page);
  await shopPage.open('http://localhost:3000/shop');
  await shopPage.productHeadingLink(productName).click();
});

When('I record the current stock level', async function (this: TestWorld) {
  return 'pending';
});

When('I add the item to the cart from the product page', async function (this: CustomWorld) {
  return 'pending';
});

Then('the stock level should be reduced by 1', async function (this: TestWorld) {
  return 'pending';
});

When('I navigate to the {string} product page', async function (this: CustomWorld, productName: string) {
  const shopPage = new ShopPage(this.page);
  await shopPage.productHeadingLink(productName).click();
});

When('I set the quantity to {string}', async function (this: CustomWorld, quantity: string) {
  return 'pending';
});

Then('I should see quantity {string} for {string} in the cart', async function (this: CustomWorld, quantity: string, productName: string) {
  return 'pending';
});

Then('I should see {string} with quantity {string} in the cart', async function (this: CustomWorld, productName: string, quantity: string) {
  return 'pending';
});

Then('I should see a success message containing {string} and {string}', async function (this: CustomWorld, msg1: string, msg2: string) {
  return 'pending';
});

When('I increase the quantity for {string}', async function (this: CustomWorld, productName: string) {
  return 'pending';
});

When('I decrease the quantity for {string}', async function (this: CustomWorld, productName: string) {
  return 'pending';
});

Then('I should see a success message containing {string}', async function (this: CustomWorld, message: string) {
  return 'pending';
});
