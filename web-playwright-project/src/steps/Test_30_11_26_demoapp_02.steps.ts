import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world.js';
import { config, requireEnv } from '../support/config.js';
import { loadTestData } from '../support/testData.js';
import { generateValue } from '../support/testDataGenerator.js';
import { LoginPage } from '../pages/LoginPage.js';
import { RegisterPage } from '../pages/RegisterPage.js';
import { OtpPage } from '../pages/OtpPage.js';
import { DashboardPage } from '../pages/DashboardPage.js';
import { ProfilePage } from '../pages/ProfilePage.js';

interface E2EWorld extends CustomWorld {
  newUser?: {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    age: string;
    gender: string;
  };
}

const testData = await loadTestData('Test_30_11_26_demoapp_02');

async function fullLogin(world: CustomWorld, user: string, pass: string) {
  const loginPage = new LoginPage(world.page);
  await loginPage.open('http://localhost:3000/login');
  await loginPage.login(user, pass);

  const otpPage = new OtpPage(world.page);
  await otpPage.submitOtp(requireEnv('APP_OTP'));
}

Given('I sign in as the environment user', async function (this: CustomWorld) {
  await fullLogin(this, config.username, config.password);
});

When('I perform a registration with the environment user\'s email', async function (this: CustomWorld) {
  const registerPage = new RegisterPage(this.page);
  await registerPage.fillAllFields({
    firstName: 'Test',
    lastName: 'User',
    email: requireEnv('APP_USERNAME'),
    age: '30',
    gender: 'Male',
    password: 'AValidPassword123!',
  });
  await registerPage.submit();
});

When('I attempt to register with age {string}', async function (this: CustomWorld, age: string) {
  const registerPage = new RegisterPage(this.page);
  await registerPage.fillAllFields({
    firstName: 'Test',
    lastName: 'User',
    email: generateValue('email'),
    age: age,
    gender: 'Male',
    password: 'AValidPassword123!',
  });
  await registerPage.submit();
});

Given('I register a new user and land on the success page', async function (this: E2EWorld) {
  this.newUser = {
    ...testData.e2eUser,
    email: generateValue('email'), // Ensure email is unique per run
  };
  await this.page.goto('http://localhost:3000/register');
  const registerPage = new RegisterPage(this.page);
  await registerPage.fillAllFields(this.newUser);
  await registerPage.submit();
  await expect(this.page.getByText('Registration successful')).toBeVisible();
});

When('I sign in as the new user', async function (this: E2EWorld) {
  if (!this.newUser) throw new Error('New user data not found in world context');
  await fullLogin(this, this.newUser.email, this.newUser.password);
});

When('I navigate from dashboard to profile and back', async function (this: CustomWorld) {
  const dashboardPage = new DashboardPage(this.page);
  await dashboardPage.viewProfileLink.click();
  await this.page.waitForURL('**/profile');

  const profilePage = new ProfilePage(this.page);
  await profilePage.backToDashboardLink.click();
  await this.page.waitForURL('**/dashboard');
});
