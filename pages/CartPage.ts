import { expect, Locator, Page } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly cartItems: Locator;
  readonly checkoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartItems = page.locator('.cart_item');
    this.checkoutButton = page.locator('[data-test="checkout"]');
  }

  async getItemCount() {
    return await this.cartItems.count();
  }

  async expectItemCount(count: number) {
    await expect(this.cartItems).toHaveCount(count);
  }

  async removeItem(itemId: string) {
    await this.page.locator(`[data-test="remove-${itemId}"]`).click();
  }

  async checkout() {
    await this.checkoutButton.click();
  }
}
