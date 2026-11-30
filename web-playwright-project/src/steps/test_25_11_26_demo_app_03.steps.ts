import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world.js';
import { loadTestData } from '../support/testData.js';
import { generateValue } from '../support/testDataGenerator.js';
import { RegisterPage } from '../pages/RegisterPage.js';
import { LoginPage } from '../pages/LoginPage.js';
import { OtpPage } from '../pages/OtpPage.js';
import { DashboardPage } from '../pages/DashboardPage.js';
import { ProfilePage } from '../pages/ProfilePage.js';

type JourneyWorld = CustomWorld & { email?: string; password?: string };

const testData = loadTestData<{ password: string }>('test_25_11_26_demo_app_03');

When('I register a new user', async function (this: JourneyWorld) {
  this.email = generateValue('email');
  this.password = testData.password;
  const registerPage = new RegisterPage(this.page);
  await registerPage.register(
    generateValue('firstName'),
    generateValue('lastName'),
    this.email,
    '30',
    'Male',
    this.password
  );
});

When('I log in as the new user', async function (this: JourneyWorld) {
  if (!this.email || !this.password) {
    throw new Error('User not registered in this scenario. Cannot log in.');
  }
  const loginPage = new LoginPage(this.page);
  await loginPage.login(this.email, this.password);

  await this.page.waitForURL(/\/otp/);

  const otpPage = new OtpPage(this.page);
  await otpPage.enterOtp('123456');
});

When('I navigate to the profile page', async function (this: CustomWorld) {
  const dashboardPage = new DashboardPage(this.page);
  await dashboardPage.viewProfile();
});

When('I navigate back to the dashboard', async function (this: CustomWorld) {
  const profilePage = new ProfilePage(this.page);
  await profilePage.backToDashboard();
});

When('I log out', async function (this: CustomWorld) {
  const dashboardPage = new DashboardPage(this.page);
  await dashboardPage.logout();
});
