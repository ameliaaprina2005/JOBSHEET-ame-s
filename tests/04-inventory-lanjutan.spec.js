import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { InventoryPage } from '../pages/InventoryPage.js';

test.describe('Tugas 1 — Perluasan Test Suite (Keranjang & Sorting)', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test('tambah dua produk, hapus satu hingga badge 1, lalu hapus produk terakhir hingga badge hilang', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);

    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.addToCart('Sauce Labs Bike Light');
    await expect(inventoryPage.cartBadge).toHaveText('2');

    await inventoryPage.removeFromCart('Sauce Labs Backpack');
    await expect(inventoryPage.cartBadge).toHaveText('1');

    await inventoryPage.removeFromCart('Sauce Labs Bike Light');
    await expect(inventoryPage.cartBadge).toBeHidden();
  });

  test('mengurutkan produk berdasarkan nama Z ke A (za)', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.sortBy('za');

    const names = await inventoryPage.itemNames.allTextContents();
    const sortedZA = [...names].sort((a, b) => b.localeCompare(a));
    expect(names).toEqual(sortedZA);
  });

  test('mengurutkan produk berdasarkan harga tertinggi ke terendah (hilo)', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.sortBy('hilo');

    const priceTexts = await inventoryPage.itemPrices.allTextContents();
    const prices = priceTexts.map((text) => parseFloat(text.replace(/[^0-9.]/g, '')));
    const sortedHiLo = [...prices].sort((a, b) => b - a);
    expect(prices).toEqual(sortedHiLo);
  });
});