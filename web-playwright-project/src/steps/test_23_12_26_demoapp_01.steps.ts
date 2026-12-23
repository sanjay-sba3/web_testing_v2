import { When, Then } from '@cucumber/cucumber';
import { CustomWorld } from '../support/world.js';
import { config, requireEnv } from '../support/config.js';
import { generateValue, resolveTokens } from '../support/testDataGenerator.js';
import { LoginPage } from '../pages/LoginPage.js';
import { RegisterPage } from '../pages/RegisterPage.js';
import { OtpPage } from '../pages/OtpPage.js';

type JourneyWorld = CustomWorld & { email?: string; password?: string };

When('I register a new user for the E2E test', async function (this: JourneyWorld) {
  const registerPage = new RegisterPage(this.page);
  this.email = generateValue('email');
  this.password = resolveTokens('${APP_PASSWORD}'); // Use a valid password format

  await registerPage.register({
    firstName: 'John',
    lastName: 'Doe',
    email: this.email,
    age: '30',
    gender: 'Male',
    password: this.password,
    confirmPassword: this.password,
    acceptTerms: true,
  });
});

When('I log in as the new user', async function (this: JourneyWorld) {
  if (!this.email || !this.password) {
    throw new Error('User details not found. Ensure a registration step ran first.');
  }
  const loginPage = new LoginPage(this.page);
  await loginPage.login(this.email, this.password);
});

When('I complete the OTP verification', async function (this: CustomWorld) {
  const otpPage = new OtpPage(this.page);
  await otpPage.enterOtp(requireEnv('APP_OTP'));
});

When('I sign in as the environment user', async function (this: CustomWorld) {
  const loginPage = new LoginPage(this.page);
  await loginPage.open('http://localhost:3000/login');
  await loginPage.login(config.username, config.password);

  const otpPage = new OtpPage(this.page);
  await otpPage.enterOtp(requireEnv('APP_OTP'));

  await this.page.waitForURL('**/dashboard');
});
