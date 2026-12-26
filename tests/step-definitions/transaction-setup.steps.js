
const {
  When,
  setDefaultTimeout
} = require('@cucumber/cucumber');

const assert = require('assert');

setDefaultTimeout(60000);

When('user has at least two accounts for transaction search', async function () {

  const page = this.page;

  // Open New Account page
  await page.getByRole('link', {
    name: 'Open New Account',
    exact: true
  }).click();

  const accountDropdown = page.locator('#fromAccountId');

  await accountDropdown.waitFor({
    state: 'visible',
    timeout: 20000
  });

  // Wait for existing accounts
  await page.waitForFunction(() => {

    const dropdown = document.querySelector('#fromAccountId');

    return dropdown &&
      Array.from(dropdown.options).some(
        option => option.value && !option.disabled
      );

  }, null, { timeout: 20000 });

  // Get available accounts
  const accounts = await accountDropdown.locator('option')
    .evaluateAll(options =>
      options
        .filter(option => option.value && !option.disabled)
        .map(option => option.value)
    );

  const uniqueAccounts = [...new Set(accounts)];

  console.log('Existing Accounts:', uniqueAccounts);

  assert.ok(
    uniqueAccounts.length > 0,
    'No existing account available'
  );

  // Create new account only if required
  if (uniqueAccounts.length < 2) {

    console.log('Creating a new Savings account');

    await page.locator('#type').selectOption({
      label: 'SAVINGS'
    });

    await accountDropdown.selectOption(uniqueAccounts[0]);

    await page.locator(
      'input[value="Open New Account"]'
    ).click();

    await page.getByText(
      'Congratulations, your account is now open.'
    ).waitFor({
      state: 'visible',
      timeout: 20000
    });

    const newAccount = page.locator('#newAccountId');

    await newAccount.waitFor({
      state: 'visible',
      timeout: 15000
    });

    console.log(
      'New Account Created:',
      await newAccount.innerText()
    );

  } else {

    console.log('Two or more accounts already available');

  }

  // Return to Accounts Overview
  await page.getByRole('link', {
    name: 'Accounts Overview',
    exact: true
  }).click();

  await page.getByRole('heading', {
    name: 'Accounts Overview',
    exact: true
  }).waitFor({
    state: 'visible',
    timeout: 20000
  });

  console.log('Transaction setup completed');

});