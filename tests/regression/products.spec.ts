import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { ProductsPage } from '../../pages/ProductsPage';
import { appConfig } from '../../utils/env';

test.beforeEach(async ({ page }) => {
  const login = new LoginPage(page);
  await login.open();
  await login.login(appConfig.username(), appConfig.password());
});

test('@regression product catalogue displays products', async ({ page }) => {
  const products = new ProductsPage(page);
  await products.expectLoaded();
  await expect(products.inventoryItems).toHaveCount(6);
});

test('@regression product sorting by price low to high works', async ({ page }) => {
  const products = new ProductsPage(page);
  await products.expectLoaded();
  await products.sortBy('lohi');

  const prices = await page.locator('.inventory_item_price').allTextContents();
  const numericPrices = prices.map((price) => Number(price.replace('$', '')));
  expect(numericPrices).toEqual([...numericPrices].sort((a, b) => a - b));
});
