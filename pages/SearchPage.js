class SearchPage {
    constructor(page) {
        this.page = page;

        this.sencorFilter = page.locator('#brend_153');

        this.sortDropdown = page.locator('.sort-by-dropdown').first();
        this.lowToHigh = page.locator('a[data-order="asc"]');
        this.compareBtn = page.locator('.add-compare').first();
        this.wishlistBtn = page.locator('.add-wish-list').first();
        this.productCard = page.locator('.product-item').first(); // Generic product card container
        this.productLink = page.locator('.product-item a[href*="/shop/product/"]').first();
        this.breadcrumb = page.locator('.breadcrumb');
        this.comparisonToast = page.locator('#compareToast');
    }
}
module.exports = { SearchPage };