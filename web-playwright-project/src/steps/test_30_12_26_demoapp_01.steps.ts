import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world.js';
import { generateValue } from '../support/testDataGenerator.js';
import { loadTestData } from '../support/testData.js';
import { config } from '../support/config.js';
import { RegisterPage } from '../pages/RegisterPage.js';
import { LoginPage } from '../pages/LoginPage.js';
import { OtpPage } from '../pages/OtpPage.js';
import { DashboardPage } from '../pages/DashboardPage.js';
import { ProfilePage } from '../pages/ProfilePage.js';

type JourneyWorld = CustomWorld & { email?: string; password?: string };

Given('I am on the registration page', async function (this: CustomWorld) {
  await new RegisterPage(this.page).open('http://localhost:3000/register');
});

When('I fill the registration form with mismatched passwords', async function (this: CustomWorld) {
  const registerPage = new RegisterPage(this.page);
  await registerPage.fillForm({
    firstName: 'Test',
    lastName: 'User',
    email: generateValue('email'),
    age: '25',
    gender: 'Male',
    password: 'ValidPass123',
    confirmPassword: 'MismatchedPass456',
    acceptTerms: true,
  });
});

When('I submit a valid registration form', async function (this: CustomWorld) {
  const registerPage = new RegisterPage(this.page);
  await registerPage.fillForm({
    firstName: 'Test',
    lastName: 'User',
    email: generateValue('email'),
    age: '25',
    gender: 'Prefer not to say',
    password: 'ValidPass123',
    confirmPassword: 'ValidPass123',
    acceptTerms: true,
  });
  await registerPage.createAccount.click();
});

When('I attempt to register with the environment user\'s email', async function (this: CustomWorld) {
  const registerPage = new RegisterPage(this.page);
  await registerPage.fillForm({
    firstName: 'Test',
    lastName: 'User',
    email: config.username, // This will be resolved from env
    age: '25',
    gender: 'Prefer not to say',
    password: 'ValidPass123!',
    confirmPassword: 'ValidPass123!',
    acceptTerms: true,
  });
  await registerPage.createAccount.click();
});

Given('I register a new user', async function (this: JourneyWorld) {
  const testData = await loadTestData('test_30_12_26_demoapp_01');
  const registerPage = new RegisterPage(this.page);
  this.email = generateValue('email');
  this.password = testData.password;

  await registerPage.open('http://localhost:3000/register');
  await registerPage.fillForm({
    firstName: 'Test',
    lastName: 'User',
    email: this.email,
    age: '30',
    gender: 'Prefer not to say',
    password: this.password,
    confirmPassword: this.password,
    acceptTerms: true,
  });
  await registerPage.createAccount.click();
  await expect(this.page.getByText('Registration successful')).toBeVisible();
});

When('I log in as the new user', async function (this: JourneyWorld) {
  if (!this.email || !this.password) {
    throw new Error('User credentials not found. Ensure `I register a new user` step runs first.');
  }
  const testData = await loadTestData('test_30_12_26_demoapp_01');
  const registerPage = new RegisterPage(this.page);
  const loginPage = new LoginPage(this.page);
  const otpPage = new OtpPage(this.page);

  await registerPage.goToLoginLink.click();
  await this.page.waitForURL('**/login');
  await loginPage.login(this.email, this.password);
  await this.page.waitForURL('**/otp');
  await otpPage.enterOtp(testData.otp);
  await this.page.waitForURL('**/dashboard');
});

Then('I should be on the dashboard page', async function (this: CustomWorld) {
  await expect(this.page).toHaveURL(/\/dashboard/);
  await expect(this.page.getByRole('heading', { name: 'Welcome back, Test' })).toBeVisible();
});

When('I navigate to my profile and back', async function (this: CustomWorld) {
  const dashboardPage = new DashboardPage(this.page);
  const profilePage = new ProfilePage(this.page);

  await dashboardPage.viewProfileLink.click();
  await this.page.waitForURL('**/profile');
  await profilePage.backToDashboardLink.click();
  await this.page.waitForURL('**/dashboard');
});

When('I log out', async function (this: CustomWorld) {
  const dashboardPage = new DashboardPage(this.page);
  await dashboardPage.logoutButton.click();
  await this.page.waitForURL('**/login');
});
