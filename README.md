# fonTELe.ba Automated Test Suite

This project contains an automated testing suite for **[fonTELe.ba](https://fontele.ba)**, implemented using **Playwright** and the **Page Object Model (POM)** architecture.

The project is designed to verify the core functionality and stability of the e-commerce platform through a diverse set of functional and smoke tests.

## 📋 Project Requirements & Features

-   **Framework:** Playwright (JavaScript)
-   **Architecture:** Page Object Model (POM) for maintainable and organized code.
-   **Total Tests:** 15 Automated Tests
    -   **5 Smoke Tests:** Verify critical paths (Homepage, Login, Cart, Footer).
    -   **10 Functional Tests:** Verify detailed features (Search, Filtering, Validation, Navigation).
-   **Assertions:** Strict usage of Playwright assertions (e.g., `toHaveURL`, `toBeVisible`, `toHaveTitle`).

## 📂 Project Structure

```bash
├── pages/              # Page Object Classes
│   ├── HomePage.js     # Home page locators & methods
│   ├── LoginPage.js    # Login page specific actions
│   ├── SearchPage.js   # Search results & filtering
│   ├── CartPage.js     # Cart functionality
│   └── CheckoutPage.js # Checkout process
├── tests/
│   └── fontele.spec.js # Main test suite containing all 15 tests
└── playwright.config.js # Playwright configuration
```

## 🚀 Getting Started

### Prerequisites
-   Node.js (v14 or higher)

### Installation
1.  Clone the repository:
    ```bash
    git clone https://github.com/elhanba/fontele-playwright-tests.git
    cd fontele-playwright-tests
    ```
2.  Install dependencies:
    ```bash
    npm install
    # Install Playwright browsers (if not already installed)
    npx playwright install
    ```

## 🧪 Running Tests

### Run All Tests
Execute the full test suite in headless mode:
```bash
npx playwright test
```

### Run Specific Test File
```bash
npx playwright test tests/fontele.spec.js
```

### View HTML Report
After the tests complete, generate and open the detailed HTML report:
```bash
npx playwright show-report
```

## 📝 Test Coverage Summary

| ID   | Type       | Description                          |
| :--- | :--------- | :----------------------------------- |
| ST01 | Smoke      | Homepage Title Check                 |
| ST02 | Smoke      | Search Bar Visibility                |
| ST03 | Smoke      | Login Page Navigation                |
| ST04 | Smoke      | Cart Page Access                     |
| ST05 | Smoke      | Footer Newsletter Check              |
| FT01 | Functional | Keyword Search Result Validation     |
| FT02 | Functional | Negative Login (Invalid Password)    |
| FT03 | Functional | Brand Filtering (Sencor)             |
| FT04 | Functional | Guest Wishlist Redirect              |
| FT05 | Functional | Breadcrumb Path Check                |
| FT06 | Functional | Newsletter HTML5 Email Validation    |
| FT07 | Functional | Contact Page Navigation              |
| FT08 | Functional | Social Media Presence                |
| FT09 | Functional | Invalid Search Validation (No Results)|
| FT10 | Functional | Cart Empty State Message             |
