require('dotenv').config();

const {
    Given,
    When,
    Then,
    After,
    setDefaultTimeout
} = require('@cucumber/cucumber');

const { chromium, expect } = require('@playwright/test');

setDefaultTimeout(60000);

const username = process.env.PARABANK_USERNAME;
const password = process.env.PARABANK_PASSWORD;

Given('user is on the ParaBank login page', async function () {

    this.browser = await chromium.launch({
        headless: false
    });

    this.context = await this.browser.newContext();

    this.page = await this.context.newPage();

    await this.page.goto(
        'https://parabank.parasoft.com/parabank/index.htm'
    );

    await this.page.locator('input[name="username"]').waitFor();

    console.log("Login page opened successfully");
});

When('user enters valid username and password', async function () {

    const usernameField = this.page.locator(
        'input[name="username"]'
    );

    const passwordField = this.page.locator(
        'input[name="password"]'
    );

    await usernameField.fill(username);
    await passwordField.fill(password);

    console.log(
        "Username entered correctly:",
        (await usernameField.inputValue()) === username
    );

    console.log(
        "Password entered correctly:",
        (await passwordField.inputValue()) === password
    );
});

When('user clicks on the login button', async function () {

    await this.page.locator(
        'input[value="Log In"]'
    ).click();

    console.log("Login button clicked");
});

Then('user should see the Accounts Overview page', async function () {

    const heading = this.page.locator('#rightPanel')
        .getByRole('heading', {
            name: 'Accounts Overview',
            exact: true
        });

    await expect(heading).toBeVisible({
        timeout: 15000
    });

    console.log("Accounts Overview page verified successfully");
});

Then('user should see the account details', async function () {

    const table = this.page.locator('#rightPanel table').first();

    await expect(table).toBeVisible({
        timeout: 15000
    });

    await expect(table).toContainText('Account Balance');

    console.log("Account details displayed successfully");
});

After(async function () {

    if (this.browser) {
        await this.browser.close();
    }
});