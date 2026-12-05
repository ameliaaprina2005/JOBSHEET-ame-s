import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';

const users = [
  { username: 'standard_user', password: 'secret_sauce', isProblemUser: false },
  { username: 'problem_user', password: 'secret_sauce', isProblemUser: true },
];

test.describe('Tugas 2 — Data-Driven Login, Sort Harga Termurah & Checkout Overview', () => {
  for (const user of users) {
    test(`alur login, sort harga termurah, dan form checkout untuk ${user.username}`, async ({ page }) => {
      // Bug pada problem_user di Sauce Demo: pengurutan harga termurah ke tertinggi (lohi)
      // tidak mengurutkan daftar produk dengan benar, sehingga test diharapkan gagal.
      if (user.isProblemUser) {
        test.fail(
          true,
          'Known bug pada problem_user: sorting harga termurah ke tertinggi (lohi) gagal mengurutkan produk secara berurutan'
        );
      }

      const loginPage = new LoginPage(page);
      await loginPage.goto();
      await loginPage.login(user.username, user.password);
      await expect(page).toHaveURL(/inventory\.html/);

      // Urutkan harga dari termurah ke tertinggi (lohi)
      await page.getByTestId('product-sort-container').selectOption('lohi');
      const priceTexts = await page.getByTestId('inventory-item-price').allTextContents();
      const prices = priceTexts.map((text) => parseFloat(text.replace(/[^0-9.]/g, '')));
      const sortedLowHigh = [...prices].sort((a, b) => a - b);
      expect(prices).toEqual(sortedLowHigh);

      // Tambah produk pertama ke keranjang lalu masuk ke checkout step one
      await page.locator('[data-test^="add-to-cart-"]').first().click();
      await page.getByTestId('shopping-cart-link').click();
      await page.getByTestId('checkout').click();
      await expect(page).toHaveURL(/checkout-step-one\.html/);

      // Isi form checkout sampai halaman Overview
      await page.getByTestId('firstName').fill('Budi');
      await page.getByTestId('lastName').fill('Santoso');
      await page.getByTestId('postalCode').fill('28112');
      await page.getByTestId('continue').click();
      await expect(page).toHaveURL(/checkout-step-two\.html/);
    });
  }
});