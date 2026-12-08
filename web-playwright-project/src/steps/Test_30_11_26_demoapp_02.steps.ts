import { When, Given } from '@cucumber/cucumber';
import { CustomWorld } from '../support/world.js';
import { config, requireEnv } from '../support/config.js';
import { generateValue } from '../support/testDataGenerator.js';
import { RegisterPage } from '../pages/RegisterPage.js';
import { LoginPage } from '../pages/LoginPage.js';
import { OtpPage } from '../pages/OtpPage.js';

type E2EWorld = CustomWorld & { email?: string; password?: string };

async function fillCommonRegistrationFields(page: RegisterPage, overrides: { [key: string]: string } = {}) {
  await page.fillFirstName(overrides.firstName ?? 'Test');
  await page.fillLastName(overrides.lastName ?? 'User');
  await page.fillEmail(overrides.email ?? generateValue('email'));
  await page.fillAge(overrides.age ?? '25');
  await page.selectGender(overrides.gender ?? 'Male');
  await page.fillPassword(overrides.password ?? 'ValidPass123!');
  await page.fillConfirmPassword(overrides.confirmPassword ?? 'ValidPass123!');
  await page.checkTerms();
}

Given('I sign in as the environment user', async function (this: CustomWorld) {
  const loginPage = new LoginPage(this.page);
  await loginPage.open('http://localhost:3000/login');
  await loginPage.login(config.username, config.password);
  await this.page.waitForURL('**/otp');

  const otpPage = new OtpPage(this.page);
  await otpPage.enterOtp(requireEnv('APP_OTP'));
  await this.page.waitForURL('**/dashboard');
});

When('I register a new user with a valid password {string}', async function (this: E2EWorld, password: string) {
  this.email = generateValue('email');
  this.password = password;
  const registerPage = new RegisterPage(this.page);
  await fillCommonRegistrationFields(registerPage, { email: this.email, password: this.password, confirmPassword: this.password });
  await registerPage.clickCreateAccount();
});

When('I sign in as the new user', async function (this: E2EWorld) {
  if (!this.email || !this.password) {
    throw new Error('New user credentials not found in world context.');
  }
  const loginPage = new LoginPage(this.page);
  await loginPage.login(this.email, this.password);
  await this.page.waitForURL('**/otp');

  const otpPage = new OtpPage(this.page);
  await otpPage.enterOtp(requireEnv('APP_OTP'));
  await this.page.waitForURL('**/dashboard');
});

When('I attempt to register with an existing email', async function (this: CustomWorld) {
  const registerPage = new RegisterPage(this.page);
  await fillCommonRegistrationFields(registerPage, { email: config.username });
  await registerPage.clickCreateAccount();
});

When('I fill the registration form with mismatched passwords', async function (this: CustomWorld) {
  const registerPage = new RegisterPage(this.page);
  await fillCommonRegistrationFields(registerPage, { password: 'ValidPass123!', confirmPassword: 'MismatchedPass456!' });
});

When('I fill the registration form with valid data except for age {string}', async function (this: CustomWorld, age: string) {
  const registerPage = new RegisterPage(this.page);
  await fillCommonRegistrationFields(registerPage, { age });
});
