import { BasePage } from './BasePage.js';

export class ShopPage extends BasePage {
  productCard(productName: string) {
    return this.page.getByRole('article').filter({ hasText: productName });
  }

  productAddToCartButton(productName: string) {
    return this.productCard(productName).getByRole('button', { name: 'Add to cart' });
  }

  productHeadingLink(productName: string) {
    // Per project memory, click the heading link to avoid ambiguity with the image link
    return this.page.getByRole('heading', { name: productName }).getByRole('link');
  }

  async addProductToCart(productName: string): Promise<void> {
    const button = this.productAddToCartButton(productName);
    await this.click(button);
  }

  async goToProductDetail(productName: string): Promise<void> {
    await this.click(this.productHeadingLink(productName));
  }
}
