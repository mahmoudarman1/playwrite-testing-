import { test, expect } from '@playwright/test';

test.describe('Sort Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
  });

  test('Sort A to Z', async ({ page }) => {
    await page.locator('[data-test="product-sort-container"]').selectOption('az');

    const items = await page.locator('.inventory_item_name').allTextContents();

    expect(items).toEqual([...items].sort());
  });

  test('Sort Z to A', async ({ page }) => {
    await page.locator('[data-test="product-sort-container"]').selectOption('za');

    const items = await page.locator('.inventory_item_name').allTextContents();

    expect(items).toEqual([...items].sort().reverse());
  });

  test('Sort price low to high', async ({ page }) => {
    await page.locator('[data-test="product-sort-container"]').selectOption('lohi');

    const prices = await page.locator('.inventory_item_price').allTextContents();

    const numeric = prices.map(p => parseFloat(p.replace('$', '')));

    expect(numeric).toEqual([...numeric].sort((a, b) => a - b));
  });

  test('Sort price high to low', async ({ page }) => {
    await page.locator('[data-test="product-sort-container"]').selectOption('hilo');

    const prices = await page.locator('.inventory_item_price').allTextContents();

    const numeric = prices.map(p => parseFloat(p.replace('$', '')));

    expect(numeric).toEqual([...numeric].sort((a, b) => b - a));
  });
});