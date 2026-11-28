import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

test('Tambah dua produk lalu hapus satu per satu', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);

  // Login
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');

  // Tambahkan dua produk
  await inventoryPage.addToCart('Sauce Labs Backpack');
  await inventoryPage.addToCart('Sauce Labs Bike Light');

  // Buka keranjang
  await inventoryPage.openCart();

  // Pastikan dua produk masuk keranjang
  const cartItems = page.locator('.cart_item');

  await expect(cartItems).toHaveCount(2);

  // Hapus produk pertama
  await inventoryPage.removeFromCart('Sauce Labs Backpack');

  await expect(cartItems).toHaveCount(1);

  // Hapus produk kedua
  await inventoryPage.removeFromCart('Sauce Labs Bike Light');

  await expect(cartItems).toHaveCount(0);

  // Pastikan badge keranjang hilang
  await expect(
    page.getByTestId('shopping-cart-badge')
  ).toBeHidden();
});