// @ts-check
export class InventoryPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.cartBadge = page.getByTestId('shopping-cart-badge');
    this.sortSelect = page.getByTestId('product-sort-container');
    this.itemNames = page.getByTestId('inventory-item-name');
    this.itemPrices = page.getByTestId('inventory-item-price');
  }

  toSlug(productName) {
    return productName
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-');
  }

  async addToCart(productName) {
    const slug = this.toSlug(productName);
    await this.page.getByTestId(`add-to-cart-${slug}`).click();
  }

  async removeFromCart(productName) {
    const slug = this.toSlug(productName);
    await this.page.getByTestId(`remove-${slug}`).click();
  }

  async sortBy(optionValue) {
    await this.sortSelect.selectOption(optionValue);
  }
}