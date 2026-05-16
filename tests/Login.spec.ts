import { test, expect } from '@playwright/test';

const URL = 'https://www.saucedemo.com/';

const loginCases = [
  {
    name: 'Valid login',
    username: 'standard_user',
    password: 'secret_sauce',
    expectSuccess: true,
  },
  {
    name: 'Invalid login',
    username: 'standard_user',
    password: '123',
    expectError: true,
  },
  {
    name: 'Locked user login',
    username: 'locked_out_user',
    password: 'secret_sauce',
    errorText: 'locked out',
  },
  {
    name: 'Empty login fields',
    username: '',
    password: '',
    expectError: true,
  },
];

test.describe('Login Tests (Parameterized)', () => {
  for (const tc of loginCases) {
    test(tc.name, async ({ page }) => {
      await page.goto(URL);

      if (tc.username !== undefined) {
        await page.locator('[data-test="username"]').fill(tc.username);
      }

      if (tc.password !== undefined) {
        await page.locator('[data-test="password"]').fill(tc.password);
      }

      await page.locator('[data-test="login-button"]').click();

      // Assertions
      if (tc.expectSuccess) {
        await expect(page).toHaveURL(/inventory/);
      }

      if (tc.expectError) {
        await expect(page.locator('[data-test="error"]')).toBeVisible();
      }

      if (tc.errorText) {
        await expect(page.locator('[data-test="error"]'))
          .toContainText(tc.errorText);
      }
    });
  }
});