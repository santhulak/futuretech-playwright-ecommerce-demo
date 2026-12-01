import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { appConfig } from '../../utils/env';

test('@regression invalid credentials show a validation message', async ({ page }) => {
  const login = new LoginPage(page);
  await login.open();
  await login.login('invalid_user_example', 'invalid_password_example');
  await login.expectLoginError(/Username and password do not match/i);
  await expect(page).toHaveURL(/saucedemo\.com/);
});

test('@regression locked-out user receives an explanatory message', async ({ page }) => {
  const login = new LoginPage(page);
  await login.open();
  await login.login('locked_out_user', appConfig.password());
  await login.expectLoginError(/locked out/i);
});
