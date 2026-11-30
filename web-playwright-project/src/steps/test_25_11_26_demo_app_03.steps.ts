import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world.js';
import { resolveTokens } from '../support/testDataGenerator.js';
import { loadTestData } from '../support/testData.js';
import { RegisterPage } from '../pages/RegisterPage.js';
import { LoginPage } from '../pages/LoginPage.js';
import { OtpPage } from '../pages/OtpPage.js';

type JourneyWorld = CustomWorld & { firstName?: string; email?: string; password?: string };

When('I register a new user with valid details', async function (this: JourneyWorld) {
  const testData = await loadTestData('test_25_11_26_demo_app_03');
  this.firstName = testData.firstName;
  this.email = resolveTokens(testData.email);
  this.password = testData.password;

  const registerPage = new RegisterPage(this.page);
  await registerPage.register(
    this.firstName,
    testData.lastName,
    this.email,
    '30',
    'Male',
    this.password
  );
});

When('I sign in as the newly registered user', async function (this: JourneyWorld) {
  if (!this.email || !this.password) {
    throw new Error('User credentials not found in world context for login');
  }
  const loginPage = new LoginPage(this.page);
  await loginPage.login(this.email, this.password);
});

When('I submit the OTP code', async function (this: CustomWorld) {
  const otpPage = new OtpPage(this.page);
  await otpPage.submitOtp('123456');
});

Then('I should see a personalized welcome message', async function (this: JourneyWorld) {
  if (!this.firstName) {
    throw new Error('First name not found in world context for welcome message');
  }
  await expect(this.page.getByText(`Hi, ${this.firstName}`)).toBeVisible();
});
