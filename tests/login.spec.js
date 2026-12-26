
require('dotenv').config();

const { test, expect } = require('@playwright/test');
const LoginPage = require('./pages/LoginPage');

const username = process.env.PARABANK_USERNAME;
const password = process.env.PARABANK_PASSWORD;

test('ParaBank login test', async ({ page }) => {

  await page.goto('https://parabank.parasoft.com/parabank/index.htm');

  const loginPage = new LoginPage(page);

  await loginPage.login(username, password);

  await expect(
    page.getByRole('heading', { name: 'Accounts Overview' })
  ).toBeVisible();
});
