import { test } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { ProductsPage } from '../../pages/ProductsPage';
import { CartPage } from '../../pages/CartPage';
import { CheckoutPage } from '../../pages/CheckoutPage';
import { appConfig } from '../../utils/env';

test('@regression checkout requires a first name', async ({ page }) => {
  const login = new LoginPage(page);
  const products = new ProductsPage(page);
  const cart = new CartPage(page);
  const checkout = new CheckoutPage(page);

  await login.open();
  await login.login(appConfig.username(), appConfig.password());
  await products.addItem('Sauce Labs Backpack');
  await products.openCart();
  await cart.checkout();

  await checkout.continueWithDetails('', 'Tester', '600001');
  await checkout.expectValidationError(/First Name is required/i);
});
