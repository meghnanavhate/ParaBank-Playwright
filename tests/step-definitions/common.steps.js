
require('dotenv').config();

const { Given } = require('@cucumber/cucumber');
const { chromium } = require('playwright');
const assert = require('assert');

const username = process.env.PARABANK_USERNAME;
const password = process.env.PARABANK_PASSWORD;

Given('user is logged in to ParaBank', async function () {

    this.browser = await chromium.launch({
        headless: false
    });

    this.page = await this.browser.newPage();

    await this.page.goto(
        'https://parabank.parasoft.com/parabank/index.htm'
    );

    await this.page.locator('input[name="username"]').fill(username);

    await this.page.locator('input[name="password"]').fill(password);

    await this.page.locator('input[value="Log In"]').click();

    await this.page.waitForTimeout(3000);

    const currentURL = this.page.url();

    const pageText = await this.page.locator('body').innerText();

    console.log("Current URL:", currentURL);

    if (pageText.includes('The username and password could not be verified')) {
        throw new Error('Login failed: Invalid username or password');
    }

    assert.ok(
        currentURL.includes('overview.htm'),
        'Login failed. Accounts Overview page not opened.'
    );

    console.log('Login successful');
});

module.exports = { username, password };
