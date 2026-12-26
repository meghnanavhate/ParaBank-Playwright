const {
  When,
  Then,
  setDefaultTimeout
} = require('@cucumber/cucumber');

const assert = require('assert');

setDefaultTimeout(60000);

// Open New Account page
When('user clicks on Open New Account', async function () {
  const page = this.page;

  await page.getByRole('link', {
    name: 'Open New Account',
    exact: true
  }).click();

  await page.locator('#type').waitFor({
    state: 'visible',
    timeout: 20000
  });

  console.log('Open New Account page opened');
});

// Select Savings account
When('user selects Savings account', async function () {
  const accountType = this.page.locator('#type');

  await accountType.selectOption({
    label: 'SAVINGS'
  });

  const selectedType = await accountType.locator(
    'option:checked'
  ).innerText();

  assert.strictEqual(
    selectedType.trim().toUpperCase(),
    'SAVINGS'
  );

  console.log('Savings account selected');
});

// Submit new account request
When('user submits the new account request', async function () {
  const page = this.page;
  const accountDropdown = page.locator('#fromAccountId');

  await page.waitForFunction(() => {
    const dropdown = document.querySelector('#fromAccountId');

    return dropdown &&
      Array.from(dropdown.options).some(
        option => option.value && !option.disabled
      );
  }, null, { timeout: 20000 });

  const account = await accountDropdown.locator('option')
    .evaluateAll(options =>
      options.find(option =>
        option.value && !option.disabled
      )?.value
    );

  assert.ok(account, 'No existing account available');

  await accountDropdown.selectOption(account);

  console.log('Funding Account:', account);

  await page.locator('input[value="Open New Account"]').click();

  console.log('New account request submitted');
});

// Verify new account creation
Then('new account should be created successfully', async function () {
  const page = this.page;

  await page.getByText(
    'Congratulations, your account is now open.'
  ).waitFor({
    state: 'visible',
    timeout: 20000
  });

  const accountLink = page.locator('#newAccountId');

  await accountLink.waitFor({
    state: 'visible',
    timeout: 15000
  });

  const accountNumber = (await accountLink.innerText()).trim();

  assert.ok(
    accountNumber.length > 0,
    'New account number is missing'
  );

  console.log('New Account Number:', accountNumber);
  console.log('New account created successfully');
});