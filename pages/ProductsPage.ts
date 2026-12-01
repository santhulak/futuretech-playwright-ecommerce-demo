import { Page, Locator, expect } from '@playwright/test';

export class ProductsPage {
  readonly pageTitle: Locator;
  readonly inventoryItems: Locator;
  readonly sortSelect: Locator;
  readonly cartLink: Locator;

  constructor(private readonly page: Page) {
    this.pageTitle = page.getByText('Products', { exact: true });
    this.inventoryItems = page.locator('.inventory_item');
    this.sortSelect = page.getByRole('combobox', { name: 'Sort' });
    this.cartLink = page.locator('.shopping_cart_link');
  }

  async expectLoaded(): Promise<void> {
    await expect(this.pageTitle).toBeVisible();
    await expect(this.inventoryItems.first()).toBeVisible();
  }

  itemByName(name: string): Locator {
    return this.inventoryItems.filter({ has: this.page.getByText(name, { exact: true }) });
  }

  async addItem(name: string): Promise<void> {
    const item = this.itemByName(name);
    await expect(item).toHaveCount(1);
    await item.getByRole('button', { name: 'Add to cart' }).click();
  }

  async removeItem(name: string): Promise<void> {
    const item = this.itemByName(name);
    await expect(item).toHaveCount(1);
    await item.getByRole('button', { name: 'Remove' }).click();
  }

  async sortBy(value: 'az' | 'za' | 'lohi' | 'hilo'): Promise<void> {
    await this.sortSelect.selectOption(value);
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }
}
