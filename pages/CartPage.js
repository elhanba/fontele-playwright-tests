class CartPage {
    constructor(page) {
        this.page = page;
        this.emptyCartMessage = page.locator('.cart-empty');
    }

    async navigate() {
        await this.page.goto('https://fontele.ba/korpa');
    }
}
module.exports = { CartPage };
