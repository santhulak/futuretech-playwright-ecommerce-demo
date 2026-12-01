import { test } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { ProductsPage } from '../../pages/ProductsPage';
import { CartPage } from '../../pages/CartPage';
import { appConfig } from '../../utils/env';

test.beforeEach(async ({ page }) => {
  const login = new LoginPage(page);
  await login.open();
  await login.login(appConfig.username(), appConfig.password());
});

test('@regression user can add a product to the cart', async ({ page }) => {
  const products = new ProductsPage(page);
  const cart = new CartPage(page);

  await products.addItem('Sauce Labs Backpack');
  await products.openCart();
  await cart.expectItem('Sauce Labs Backpack');
});

test('@regression user can remove a product from the cart', async ({ page }) => {
  const products = new ProductsPage(page);
  const cart = new CartPage(page);

  await products.addItem('Sauce Labs Backpack');
  await products.openCart();
  await cart.expectItem('Sauce Labs Backpack');
  await page.getByRole('button', { name: 'Remove' }).click();
  await cart.expectEmpty();
});
