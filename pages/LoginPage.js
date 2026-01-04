class LoginPage {
    constructor(page) {
        this.page = page;
        // Selectors from codes.docx login section
        this.emailField = page.locator('#login-email');
        this.passwordField = page.locator('#login-password');
        this.submitBtn = page.locator('button.btn-submit', { hasText: 'Prijavi se' });
        this.errorAlert = page.locator('.alert.alert-danger');
    }

    async login(email, pass) {
        await this.emailField.fill(email);
        await this.passwordField.fill(pass);
        await this.submitBtn.click();
    }
}
module.exports = { LoginPage };