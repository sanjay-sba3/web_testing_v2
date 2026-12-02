import { BasePage } from './BasePage.js';
import { Locator } from '@playwright/test';

export class NavbarPage extends BasePage {
  getCartLinkWithCount(count: number): Locator {
    const itemText = count === 1 ? 'item' : 'items';
    return this.page.getByRole('link', { name: `Cart, ${count} ${itemText}`, exact: true });
  }

  get logoutButton(): Locator {
    return this.page.getByRole('button', { name: 'Logout' });
  }

  get loginLink(): Locator {
    return this.page.getByRole('link', { name: 'Login' });
  }

  get dashboardLink(): Locator {
    return this.page.getByRole('link', { name: 'Dashboard' });
  }
}
