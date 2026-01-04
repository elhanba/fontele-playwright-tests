class CheckoutPage {
    constructor(page) {
        this.page = page;
        // Exact IDs found in your codes2.docx
        this.fName = page.locator('#checkout-first_name');
        this.lName = page.locator('#checkout-last_name');
        this.email = page.locator('#checkout-email');
        this.phone = page.locator('#checkout-phone');
        this.address = page.locator('#checkout-address');
        this.city = page.locator('#checkout-city');
        this.zip = page.locator('#checkout-zip_code');
        this.submitBtn = page.locator('#submit-btn');
    }

    async fillForm(details) {
        await this.fName.fill(details.firstName);
        await this.lName.fill(details.lastName);
        await this.email.fill(details.email);
        await this.phone.fill(details.phone);
        await this.address.fill(details.address);
        await this.city.fill(details.city);
        await this.zip.fill(details.zip);
        await this.submitBtn.click();
    }
}
module.exports = { CheckoutPage };