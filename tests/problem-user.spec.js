import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

const users = [
  {
    username: 'standard_user',
    shouldFail: false
  },
  {
    username: 'problem_user',
    shouldFail: true
  }
];

for (const user of users) {
  test(`Checkout dengan ${user.username}`, async ({ page }) => {

    if (user.shouldFail) {
      test.fail(true, 'Menguji bug pada problem_user');
    }

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await loginPage.goto();
    await loginPage.login(user.username, 'secret_sauce');

    await inventoryPage.sortBy('lohi');

    await inventoryPage.addToCart('Sauce Labs Backpack');

    await inventoryPage.openCart();

    await cartPage.checkout();

    await checkoutPage.fillInformation({
      firstName: 'Nila',
      lastName: 'Narandita',
      postalCode: '12345'
    });

    await expect(page.getByTestId('title'))
      .toHaveText('Checkout: Overview');

  });
}