import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { ProductsPage } from '../../pages/ProductsPage';
import { appConfig } from '../../utils/env';

test(' @smoke valid practice user can sign in', async ({ page }) => {
  const login = new LoginPage(page);
  const products = new ProductsPage(page);

  await login.open();
  await login.login(appConfig.username(), appConfig.password());

  await expect(page).toHaveURL(/inventory\.html/);
  await products.expectLoaded();
});
