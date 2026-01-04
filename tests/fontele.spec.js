const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');
const { LoginPage } = require('../pages/LoginPage');
const { CheckoutPage } = require('../pages/CheckoutPage');
const { SearchPage } = require('../pages/SearchPage');
const { CartPage } = require('../pages/CartPage');

test.describe('fonTELe.ba Project Tests', () => {

    // SMOKE TESTS
    test('ST01: Homepage Title Check', async ({ page }) => {
        const home = new HomePage(page);
        await home.navigate();
        await expect(page).toHaveTitle(/fonTELe/);
    });

    test('ST02: Search Bar Visibility', async ({ page }) => {
        const home = new HomePage(page);
        await home.navigate();
        await expect(home.searchInput).toBeVisible();
    });

    test('ST03: Login Page Navigation', async ({ page }) => {
        const home = new HomePage(page);
        await home.navigate();
        await home.loginIcon.click();
        await expect(page).toHaveURL(/auth\/login/);
    });

    test('ST04: Cart Page Access', async ({ page }) => {
        const home = new HomePage(page);
        await home.navigate();
        await home.cartIcon.click();
        await expect(page).toHaveURL(/korpa/);
    });

    test('ST05: Footer Newsletter Check', async ({ page }) => {
        const home = new HomePage(page);
        await home.navigate();
        await expect(home.newsletterInput).toBeVisible();
    });

    // FUNCTIONAL TESTS
    test('FT01: Keyword Search Result Validation', async ({ page }) => {
        const home = new HomePage(page);
        await home.navigate();
        await home.searchFor('ss');
        await expect(page).toHaveURL(/keywords=ss/);
    });

    test('FT02: Negative Login - Invalid Password', async ({ page }) => {
        const login = new LoginPage(page);
        await page.goto('https://fontele.ba/auth/login');
        await login.login('student@ius.edu.ba', 'wrongpassword');
        await expect(login.errorAlert).toBeVisible();
    });

    test('FT03: Brand Filtering (Sencor)', async ({ page }) => {
        const search = new SearchPage(page);
        await page.goto('https://fontele.ba/pretraga?keywords=sencor');
        await search.sencorFilter.dispatchEvent('click');
        await expect(page).toHaveURL(/brandId=153/);
    });



    test('FT04: Guest Wishlist Redirect', async ({ page }) => {
        const search = new SearchPage(page);
        await page.goto('https://fontele.ba');
        await search.wishlistBtn.click();
        await expect(page).toHaveURL(/auth\/login/);
    });



    test('FT05: Breadcrumb Path Check', async ({ page }) => {
        const search = new SearchPage(page);
        await page.goto('https://fontele.ba/pretraga?keywords=ss');
        await expect(search.breadcrumb).toContainText('Pretraga');
    });

    test('FT06: Newsletter HTML5 Email Validation', async ({ page }) => {
        const home = new HomePage(page);
        await home.navigate();
        await home.newsletterInput.fill('invalid-email');
        await home.newsletterSubmitBtn.click();
        const isInvalid = await home.newsletterInput.evaluate(el => el.validity.typeMismatch);
        expect(isInvalid).toBeTruthy();
    });

    test('FT07: Contact Page Navigation', async ({ page }) => {
        const home = new HomePage(page);
        await home.navigate();
        await home.contactLink.first().click();
        await expect(page).toHaveURL(/kontakt/);
    });

    test('FT08: Social Media Presence', async ({ page }) => {
        const home = new HomePage(page);
        await home.navigate();
        await expect(home.facebookLink.first()).toBeVisible();
    });

    test('FT09: Invalid Search Validation', async ({ page }) => {
        const home = new HomePage(page);
        await home.navigate();
        await home.searchFor('sdjkhkjsdhfkjdsh');
        await expect(page.locator('body')).toContainText('Nema rezultata');
    });

    test('FT10: Cart Empty State Message', async ({ page }) => {
        const cart = new CartPage(page);
        await cart.navigate();
        await expect(cart.emptyCartMessage).toBeVisible();
    });
});