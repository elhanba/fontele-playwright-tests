class HomePage {
    constructor(page) {
        this.page = page;
        // Selectors from codes.docx
        this.searchInput = page.locator('#autocomplete');
        this.searchButton = page.locator('#search_form_header button.btn-submit');
        this.loginIcon = page.locator('a[href*="auth/login"]').first();
        this.cartIcon = page.locator('a[href*="korpa"]').first();
        this.newsletterInput = page.locator('#newsletter_email');

        this.newsletterSubmitBtn = page.locator('#newsletter_email').locator('..').locator('button');
        this.logo = page.locator('.header-logo');
        this.facebookLink = page.locator('a[href*="facebook.com"]');
        this.contactLink = page.locator('a[href*="kontakt"]');
    }

    async navigate() {
        await this.page.goto('https://fontele.ba');
    }

    async searchFor(keyword) {
        await this.searchInput.fill(keyword);
        await this.searchButton.click();
    }
}
module.exports = { HomePage };