import type { Locator, Page } from '@playwright/test';

export class CartPage {
  readonly list: Locator;
  readonly items: Locator;
  readonly checkoutButton: Locator;

  constructor(private readonly page: Page) {
    // Items are searched only inside the cart list. The products page uses the same
    // 'inventory-item' test id, so an unscoped locator could match the wrong page
    // while the single-page app is still switching screens.
    this.list = page.getByTestId('cart-list');
    this.items = this.list.getByTestId('inventory-item');
    this.checkoutButton = page.getByTestId('checkout');
  }

  async removeItem(productName: string) {
    await this.items
      .filter({ hasText: productName })
      .getByRole('button', { name: 'Remove' })
      .click();
  }

  async checkout() {
    await this.checkoutButton.click();
    await this.page.waitForURL('**/checkout-step-one.html');
  }
}
