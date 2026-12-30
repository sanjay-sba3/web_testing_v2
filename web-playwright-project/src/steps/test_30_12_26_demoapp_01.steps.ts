import { Given, When } from '@cucumber/cucumber';
import { CustomWorld } from '../support/world.js';
import { generateValue } from '../support/testDataGenerator.js';
import { loadTestData } from '../support/testData.js';
import { RegisterPage } from '../pages/RegisterPage.js';
import { LoginPage } from '../pages/LoginPage.js';
import { OtpPage } from '../pages/OtpPage.js';
import { DashboardPage } from '../pages/DashboardPage.js';
import { ProfilePage } from '../pages/ProfilePage.js';

type E2EWorld = CustomWorld & { email?: string; password?: string };

const testData = await loadTestData<{ password: string; otp: string }>('test_30_12_26_demoapp_01');

Given('I register a new user', async function (this: E2EWorld) {
  const registerPage = new RegisterPage(this.page);
  await registerPage.open('http://localhost:3000/register');
  this.email = generateValue('email');
  this.password = testData.password;

  await registerPage.register({
    firstName: 'Test',
    lastName: 'User',
    email: this.email,
    age: '30',
    gender: 'Prefer not to say',
    password: this.password,
  });
});

When('I sign in as the new user', async function (this: E2EWorld) {
  if (!this.email || !this.password) {
    throw new Error('User email and password must be set in the world context.');
  }
  const loginPage = new LoginPage(this.page);
  await loginPage.login(this.email, this.password);
});

When('I enter the OTP', async function (this: CustomWorld) {
  const otpPage = new OtpPage(this.page);
  await otpPage.enterOtp(testData.otp);
});

When('I navigate to my profile', async function (this: CustomWorld) {
  const dashboardPage = new DashboardPage(this.page);
  await dashboardPage.click(dashboardPage.viewProfileLink);
});

When('I navigate back to the dashboard', async function (this: CustomWorld) {
  const profilePage = new ProfilePage(this.page);
  await profilePage.click(profilePage.backToDashboardLink);
});

When('I log out', async function (this: CustomWorld) {
  const dashboardPage = new DashboardPage(this.page);
  await dashboardPage.click(dashboardPage.logoutButton);
});
