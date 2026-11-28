import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

test.describe('Pengujian Sorting Produk', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
  });

  test('Mengurutkan nama produk Z-A', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);

    await inventoryPage.sortBy('za');

    const names = await inventoryPage.itemNames.allTextContents();

    const sortedNames = [...names].sort((a, b) =>
      b.localeCompare(a)
    );

    expect(names).toEqual(sortedNames);
  });

  test('Mengurutkan harga tertinggi ke terendah', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);

    await inventoryPage.sortBy('hilo');

    const prices = await inventoryPage.itemPrices.allTextContents();

    const numericPrices = prices.map(price =>
      Number(price.replace('$', ''))
    );

    const sortedPrices = [...numericPrices].sort((a, b) => b - a);

    expect(numericPrices).toEqual(sortedPrices);
  });
});