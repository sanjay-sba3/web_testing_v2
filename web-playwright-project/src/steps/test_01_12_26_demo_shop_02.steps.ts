import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world.js';
import { LoginPage } from '../pages/LoginPage.js';
import { OtpPage } from '../pages/OtpPage.js';
import { ShopPage } from '../pages/ShopPage.js';
import { NavbarPage } from '../pages/NavbarPage.js';
import { DashboardPage } from '../pages/DashboardPage.js';

type JourneyWorld = CustomWorld & { orderId?: string };

When('I sign in as the environment user', async function (this: CustomWorld) {
  const loginPage = new LoginPage(this.page);
  // If not already on login page, open it.
  if (!this.page.url().includes('/login')) {
    await loginPage.open('http://localhost:3000/login');
  }
  await loginPage.loginWithEnvUser();

  const otpPage = new OtpPage(this.page);
  await otpPage.enterOtpFromEnv();
});

When('I click the "Logout" button in the header', async function (this: CustomWorld) {
  await new NavbarPage(this.page).logoutButton.click();
});

When('I add {string} to the cart from the shop page', async function (this: CustomWorld, productName: string) {
  const shopPage = new ShopPage(this.page);
  await shopPage.getAddToCartButtonForProduct(productName).click();
});

When('I go to the {string} product page', async function (this: CustomWorld, productName: string) {
  const shopPage = new ShopPage(this.page);
  await shopPage.getProductLinkInHeading(productName).click();
  // The product detail page is not captured, so this step is pending full implementation.
  return 'pending';
});

When('I set the quantity to {string}', async function (this: CustomWorld, quantity: string) {
  // This step interacts with the un-captured product detail page.
  // Assuming a standard quantity input field.
  await this.page.getByRole('spinbutton', { name: 'Quantity' }).fill(quantity);
  return 'pending';
});

When('I click the "Add to cart" button on the product page', async function (this: CustomWorld) {
  // This step interacts with the un-captured product detail page.
  await this.page.getByRole('button', { name: 'Add to cart' }).click();
  return 'pending';
});

Then('I should see {string} in the cart with quantity {string}', async function (this: CustomWorld, productName: string, quantity: string) {
  // This step interacts with the un-captured non-empty cart page.
  const productRow = this.page.locator('div').filter({ hasText: productName });
  await expect(productRow.getByRole('spinbutton')).toHaveValue(quantity);
  return 'pending';
});

Then('the cart total should be {string}', async function (this: CustomWorld, total: string) {
  // This step interacts with the un-captured non-empty cart page.
  await expect(this.page.getByText(`Total: ${total}`)).toBeVisible();
  return 'pending';
});

Then('I should see a success message with the order number and amount {string}', async function (this: JourneyWorld, amount: string) {
  // This step interacts with the un-captured checkout success page.
  const successMessage = this.page.locator('div[role="alert"]'); // Generic selector for success message
  await expect(successMessage).toContainText('Order');
  await expect(successMessage).toContainText(amount);

  const messageText = await successMessage.textContent();
  const match = messageText?.match(/#(\d+)/);
  if (!match) {
    console.log('Order number not found in success message, storing placeholder.');
    this.orderId = 'ORDER_ID_NOT_FOUND';
  } else {
    this.orderId = `#${match[1]}`;
  }
  return 'pending';
});

Then('I should see my recent order in the dashboard with amount {string} and status {string}', async function (this: JourneyWorld, amount: string, status: string) {
  if (!this.orderId) throw new Error('Order ID not found in world context');
  const dashboardPage = new DashboardPage(this.page);
  // The row's accessible name includes the order ID, customer, amount, and status.
  const row = dashboardPage.recentOrdersTable.getByRole('row', { name: new RegExp(this.orderId) });
  await expect(row).toBeVisible();
  await expect(row).toContainText('Test User');
  await expect(row).toContainText(amount);
  await expect(row).toContainText(status);
});
