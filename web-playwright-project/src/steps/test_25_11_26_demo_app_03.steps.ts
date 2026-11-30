import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world.js';
import { generateValue } from '../support/testDataGenerator.js';
import { RegisterPage } from '../pages/RegisterPage.js';
import { LoginPage } from '../pages/LoginPage.js';
import { OtpPage } from '../pages/OtpPage.js';
import { ProfilePage } from '../pages/ProfilePage.js';

type JourneyWorld = CustomWorld & { email?: string; password?: string; firstName?: string };

When('I register a new user with first name {string}', async function (this: JourneyWorld, firstName: string) {
  this.firstName = firstName;
  this.email = generateValue('email');
  this.password = 'TestPass123!';
  const registerPage = new RegisterPage(this.page);
  await registerPage.registerNewUser(this.firstName, this.email, this.password);
});

When('I attempt to register with an existing email', async function (this: CustomWorld) {
  const registerPage = new RegisterPage(this.page);
  // Use an email that is known to exist, like the demo account's
  await registerPage.registerNewUser('Test', 'test@test.com', 'SomePassword123');
});

When('I sign in as the new user', async function (this: JourneyWorld) {
  if (!this.email || !this.password) {
    throw new Error('User credentials for new user not found in world context.');
  }
  const loginPage = new LoginPage(this.page);
  await loginPage.login(this.email, this.password);
});

When('I enter the OTP', async function (this: CustomWorld) {
  const otpPage = new OtpPage(this.page);
  await otpPage.enterOtp('123456'); // Demo OTP from page capture
});

Then('I should see the welcome message for the new user', async function (this: JourneyWorld) {
  if (!this.firstName) {
    throw new Error('First name for new user not found in world context.');
  }
  await expect(this.page.getByText(`Hi, ${this.firstName}`)).toBeVisible();
});

Then('I should see my details on the profile page', async function (this: JourneyWorld) {
  if (!this.firstName || !this.email) {
    throw new Error('User details for new user not found in world context.');
  }
  const profilePage = new ProfilePage(this.page);
  await expect(profilePage.firstNameValue).toHaveText(this.firstName);
  await expect(profilePage.emailValue).toHaveText(this.email);
});

When('I fill the registration form with invalid data {string}', async function (this: CustomWorld, fieldToInvalidate: string) {
  const registerPage = new RegisterPage(this.page);
  await registerPage.fillWithInvalidData(fieldToInvalidate);
});
