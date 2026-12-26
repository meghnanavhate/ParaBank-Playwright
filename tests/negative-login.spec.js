

const { test, expect } = require('@playwright/test');

const LoginPage = require('./pages/LoginPage');

test('ParaBank login with invalid password', async ({ page }) => {
  await page.goto('https://parabank.parasoft.com/parabank/index.htm');

  const loginPage = new LoginPage(page);

  await loginPage.login('meghna_test123', 'WrongPassword123');

  await expect(page.locator('#rightPanel')).toContainText(
    'Error'
  );
});
