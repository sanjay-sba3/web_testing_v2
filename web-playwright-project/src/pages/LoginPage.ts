import { BasePage } from './BasePage.js';
import { config } from '../support/config.js';

export class LoginPage extends BasePage {
  get email() {
    return this.page.getByRole('textbox', { name: 'Email' });
  }

  get password() {
    return this.page.getByRole('textbox', { name: 'Password' });
  }

  get signIn() {
    return this.page.getByRole('button', { name: 'Sign in' });
  }

  async login(user: string, pass: string): Promise<void> {
    await this.fill(this.email, user);
    await this.fill(this.password, pass);
    await this.click(this.signIn);
  }

  async loginWithEnvUser(): Promise<void> {
    await this.login(config.username, config.password);
    await this.page.waitForURL('**/otp');
  }
}
