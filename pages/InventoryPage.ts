import { expect, Locator, Page } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  readonly sortSelect: Locator;
  readonly itemNames: Locator;
  readonly itemPrices: Locator;
  readonly cartLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.sortSelect = page.locator('[data-test="product-sort-container"]');
    this.itemNames = page.locator('.inventory_item_name');
    this.itemPrices = page.locator('.inventory_item_price');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
  }

  private itemButton(itemId: string, action: 'add-to-cart' | 'remove') {
    return this.page.locator(`[data-test="${action}-${itemId}"]`);
  }

  async addItemToCart(itemId: string) {
    await this.itemButton(itemId, 'add-to-cart').click();
  }

  async removeItemFromCart(itemId: string) {
    await this.itemButton(itemId, 'remove').click();
  }

  async selectSort(option: 'az' | 'za' | 'lohi' | 'hilo') {
    await this.sortSelect.selectOption(option);
  }

  async getProductNames() {
    return await this.itemNames.allTextContents();
  }

  async getProductPrices() {
    const rawPrices = await this.itemPrices.allTextContents();
    return rawPrices.map((price) => parseFloat(price.replace('$', '')));
  }

  async openCart() {
    await this.cartLink.click();
  }
}
