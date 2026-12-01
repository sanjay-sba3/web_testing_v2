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

interface E2EUser {
  email: string;
  password?: string;
  firstName?: string;
  lastName?: string;
  age?: string;
  gender?: string;
}
type E2EWorld = CustomWorld & { e2eUser?: E2EUser };

const testData = loadTestData<any>('Test_30_11_26_demoapp_02');

Given('I sign in as the environment user', async function (this: CustomWorld) {
  const loginPage = new LoginPage(this.page);
  await loginPage.open('http://localhost:3000/login');
  await loginPage.login(config.username, config.password);

  await expect(this.page).toHaveURL(/.*\/otp/);

  const otpPage = new OtpPage(this.page);
  await otpPage.enterOtp(requireEnv('APP_OTP'));
});

Given('I register a new user', async function (this: E2EWorld) {
  this.e2eUser = {
    email: generateValue('email'),
    ...testData.e2eUser,
  };
  const registerPage = new RegisterPage(this.page);
  await registerPage.open('http://localhost:3000/register');
  await registerPage.register(
    this.e2eUser.firstName!,
    this.e2eUser.lastName!,
    this.e2eUser.email,
    this.e2eUser.age!,
    this.e2eUser.gender!,
    this.e2eUser.password!
  );
});

When('I sign in as the new user with OTP', async function (this: E2EWorld) {
  if (!this.e2eUser || !this.e2eUser.password) {
    throw new Error('New user credentials not found in this scenario');
  }

  const loginPage = new LoginPage(this.page);
  await loginPage.login(this.e2eUser.email, this.e2eUser.password);

  await expect(this.page).toHaveURL(/.*\/otp/);
  const otpPage = new OtpPage(this.page);
  await otpPage.enterOtp(testData.otp);
});

When('I navigate from dashboard to profile and back', async function (this: CustomWorld) {
  const dashboardPage = new DashboardPage(this.page);
  await dashboardPage.click(dashboardPage.viewProfileLink);
  await expect(this.page).toHaveURL(/.*\/profile/);

  const profilePage = new ProfilePage(this.page);
  await profilePage.click(profilePage.backToDashboardLink);
});

When('I logout from the application', async function (this: CustomWorld) {
  const dashboardPage = new DashboardPage(this.page);
  await dashboardPage.click(dashboardPage.logoutButton);
});
