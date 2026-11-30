import { When } from '@cucumber/cucumber';
import { CustomWorld } from '../support/world.js';
import { generateValue } from '../support/testDataGenerator.js';
import { requireEnv } from '../support/config.js';
import { RegisterPage } from '../pages/RegisterPage.js';
import { LoginPage } from '../pages/LoginPage.js';
import { OtpPage } from '../pages/OtpPage.js';

type JourneyWorld = CustomWorld & { email?: string; password?: string };

When('I register a new user', async function (this: JourneyWorld) {
  this.email = generateValue('email');
  this.password = 'ValidPassword123';
  const registerPage = new RegisterPage(this.page);
  await registerPage.registerNewUser(this.email, this.password);
});

When('I attempt to register with the same user details', async function (this: JourneyWorld) {
  if (!this.email) {
    throw new Error('Email from previous registration step is not available.');
  }
  const registerPage = new RegisterPage(this.page);
  await registerPage.registerNewUser(this.email, 'AnotherPassword456');
});

When('I sign in as the new user', async function (this: JourneyWorld) {
  if (!this.email || !this.password) {
    throw new Error('Email or password from registration step is not available.');
  }
  const loginPage = new LoginPage(this.page);
  await loginPage.login(this.email, this.password);
});

When('I enter the OTP', async function (this: CustomWorld) {
  const otpPage = new OtpPage(this.page);
  await otpPage.enterOtp(requireEnv('APP_OTP'));
});
