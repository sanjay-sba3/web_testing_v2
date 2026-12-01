import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world.js';
import { requireEnv } from '../support/config.js';
import { LoginPage } from '../pages/LoginPage.js';
import { OtpPage } from '../pages/OtpPage.js';
import { ShopPage } from '../pages/ShopPage.js';

When('I sign in as the environment user', async function (this: CustomWorld) {
  const loginPage = new LoginPage(this.page);
  await loginPage.open('http://localhost:3000/login');
  await loginPage.login(requireEnv('APP_USERNAME'), requireEnv('APP_PASSWORD'));

  await this.page.waitForURL('**/otp');
  const otpPage = new OtpPage(this.page);
  await otpPage.enterOtp(requireEnv('APP_OTP'));

  await this.page.waitForURL('**/dashboard');
});

Then('I should see a {string} button for {string}', async function (this: CustomWorld, buttonName: string, productName: string) {
  console.log(`Step not implemented for @needs-review scenario: check for "${buttonName}" button for "${productName}"`);
});

Then('the {string} button for {string} should be disabled', async function (this: CustomWorld, buttonName: string, productName: string) {
  console.log(`Step not implemented for @needs-review scenario: check if "${buttonName}" button for "${productName}" is disabled`);
});

When('I click the {string} product link', async function (this: CustomWorld, productName: string) {
  await this.page.getByRole('heading', { name: productName }).getByRole('link').click();
});

Then('the {string} button should be disabled', async function (this: CustomWorld, buttonName: string) {
  console.log(`Step not implemented for @needs-review scenario: check if "${buttonName}" button is disabled`);
});

When('I set the product quantity to {string}', async function (this: CustomWorld, quantity: string) {
  console.log(`Step not implemented for @needs-review scenario: set quantity to ${quantity}`);
});

When('I open the cart page', async function (this: CustomWorld) {
  await this.page.getByRole('link', { name: /Cart/ }).click();
});

When('I click the checkout button', async function (this: CustomWorld) {
  console.log('Step not implemented for @needs-review scenario: click checkout');
});

When('I click the {string} button for {string}', async function (this: CustomWorld, buttonName: string, productName: string) {
  const shopPage = new ShopPage(this.page);
  await shopPage.productButton(productName, buttonName).click();
});

Then('I should see {string} with quantity {string} in the cart', async function (this: CustomWorld, productName: string, quantity: string) {
  console.log(`Step not implemented for @needs-review scenario: check cart for ${productName} with quantity ${quantity}`);
});

Then('the cart icon should show {string} items', async function (this: CustomWorld, count: string) {
  const expectedName = count === '0' ? 'Cart, 0 items' : new RegExp(`Cart, ${count} items?`);
  await expect(this.page.getByRole('link', { name: expectedName })).toBeVisible();
});

Then('the "Recent orders" table should contain the new order', async function (this: CustomWorld) {
  console.log('Step not implemented for @needs-review scenario: check recent orders');
});

When('I increase the quantity for {string}', async function (this: CustomWorld, productName: string) {
  console.log(`Step not implemented for @needs-review scenario: increase quantity for ${productName}`);
});

When('I decrease the quantity for {string}', async function (this: CustomWorld, productName: string) {
  console.log(`Step not implemented for @needs-review scenario: decrease quantity for ${productName}`);
});

Then('I should see {string} in the cart', async function (this: CustomWorld, productName: string) {
  console.log(`Step not implemented for @needs-review scenario: check cart for ${productName}`);
});

Then('the button for {string} should show {string}', async function (this: CustomWorld, productName: string, text: string) {
  const shopPage = new ShopPage(this.page);
  await expect(shopPage.productButton(productName, text)).toBeVisible();
});
