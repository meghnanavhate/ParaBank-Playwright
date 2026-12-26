const {
  When,
  Then,
  setDefaultTimeout
} = require('@cucumber/cucumber');

const assert = require('assert');

setDefaultTimeout(60000);

// Open Transfer Funds page
When('user clicks on Transfer Funds', async function () {

  const page = this.page;

  await page.getByRole('link', {
    name: 'Transfer Funds',
    exact: true
  }).click();

  await page.locator('#amount').waitFor({
    state: 'visible',
    timeout: 30000
  });

  console.log('Transfer Funds page opened');
});

// Select accounts and enter amount
When('user enters transfer amount', async function () {

  const page = this.page;

  const fromSelect = page.locator('#fromAccountId');
  const toSelect = page.locator('#toAccountId');

  // Wait for dropdowns
  await fromSelect.waitFor({
    state: 'visible',
    timeout: 20000
  });

  await toSelect.waitFor({
    state: 'visible',
    timeout: 20000
  });

  // Wait for source accounts to load
  await page.waitForFunction(() => {

    const select = document.querySelector('#fromAccountId');

    return select &&
      Array.from(select.options).some(
        option => option.value && !option.disabled
      );

  }, null, { timeout: 30000 });

  // Get source accounts
  const fromAccounts = await fromSelect.locator('option')
    .evaluateAll(options =>
      options
        .filter(option => option.value && !option.disabled)
        .map(option => option.value)
    );

  console.log('Available source accounts:', fromAccounts);

  assert.ok(
    fromAccounts.length > 0,
    'No source account available'
  );

  const fromAccount = fromAccounts[0];

  // Select source account
  await fromSelect.selectOption(fromAccount);

  // Wait for destination account
  await page.waitForFunction((source) => {

    const select = document.querySelector('#toAccountId');

    return select &&
      Array.from(select.options).some(
        option =>
          option.value &&
          !option.disabled &&
          option.value !== source
      );

  }, fromAccount, { timeout: 30000 });

  // Get destination accounts
  const toAccounts = await toSelect.locator('option')
    .evaluateAll(options =>
      options
        .filter(option => option.value && !option.disabled)
        .map(option => option.value)
    );

  console.log('Available destination accounts:', toAccounts);

  const toAccount = toAccounts.find(
    account => account !== fromAccount
  );

  assert.ok(
    toAccount,
    'No different destination account available'
  );

  // Select destination account
  await toSelect.selectOption(toAccount);

  // Enter transfer amount
  await page.locator('#amount').fill('10');

  // Store values for Find Transactions test
  this.transferSourceAccount = fromAccount;
  this.transferDestinationAccount = toAccount;
  this.transferAmount = '10';

  console.log('Source account:', fromAccount);
  console.log('Destination account:', toAccount);
  console.log('Transfer amount: 10');
});

// Submit transfer
When('user submits the transfer', async function () {

  const page = this.page;

  await page.locator(
    'input[value="Transfer"]'
  ).click();

  console.log('Transfer submitted');
});

// Verify transfer
Then('transfer should be completed successfully', async function () {

  const page = this.page;

  const successMessage = page.getByText(
    /Transfer Complete!/i
  );

  await successMessage.waitFor({
    state: 'visible',
    timeout: 20000
  });

  assert.ok(
    await successMessage.isVisible(),
    'Transfer was not completed'
  );

  console.log('Transfer completed successfully');
});