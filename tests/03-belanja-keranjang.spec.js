import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';

test.describe('Alur Belanja & Keranjang', () => {
  test('tambah satu produk ke keranjang dan checkout hingga selesai', async ({ page }) => {
    // 1. Login
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/inventory\.html/);

    // 2. Tambah produk pertama ke keranjang
    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');

    // 3. Buka halaman keranjang & verifikasi item
    await page.getByTestId('shopping-cart-link').click();
    await expect(page).toHaveURL(/cart\.html/);
    await expect(page.getByTestId('inventory-item-name')).toHaveText(
      'Sauce Labs Backpack'
    );

    // 4. Lanjut ke checkout
    await page.getByTestId('checkout').click();
    await expect(page).toHaveURL(/checkout-step-one\.html/);

    await page.getByTestId('firstName').fill('Budi');
    await page.getByTestId('lastName').fill('Santoso');
    await page.getByTestId('postalCode').fill('28112');
    await page.getByTestId('continue').click();

    await expect(page).toHaveURL(/checkout-step-two\.html/);
    await page.getByTestId('finish').click();

    // 5. Verifikasi pesanan selesai
    await expect(page).toHaveURL(/checkout-complete\.html/);
    await expect(page.getByTestId('complete-header')).toHaveText(
      'Thank you for your order!'
    );
  });
});