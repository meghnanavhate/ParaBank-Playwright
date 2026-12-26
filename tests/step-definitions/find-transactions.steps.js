
const {
  When,
  Then,
  setDefaultTimeout
} = require('@cucumber/cucumber');

const assert = require('assert');

setDefaultTimeout(60000);

// Open Find Transactions page
When('user opens Find Transactions page', async function () {

  const page = this.page;

  await page.getByRole('link', {
    name: 'Find Transactions',
    exact: true
  }).click();

  const accountSelect = page.locator('#accountId');

  await page.waitForFunction(() => {
    const select = document.querySelector('#accountId');
    return select && select.options.length > 0;
  }, null, { timeout: 20000 });

  assert.ok(
    this.transferSourceAccount,
    'Transfer source account is missing'
  );

  await accountSelect.selectOption(this.transferSourceAccount);

  console.log('Current URL:', page.url());
  console.log('Selected Account:', this.transferSourceAccount);
  console.log('Find Transactions page opened successfully');

});

// Search transaction by amount
When('user searches for a transaction by amount', async function () {

  const page = this.page;
  const amount = this.transferAmount;

  assert.ok(amount, 'Transfer amount is missing');

  await page.locator('#amount').fill(amount);

  const account = this.transferSourceAccount;

  const responsePromise = page.waitForResponse(response =>
    response.url().includes(
      `/accounts/${account}/transactions/amount/${amount}`
    ),
    { timeout: 30000 }
  );

  await page.locator('#findByAmount').click();

  const response = await responsePromise;

  console.log('API URL:', response.url());
  console.log('HTTP Status:', response.status());

  assert.strictEqual(response.status(), 200);

  const body = await response.text();

  assert.ok(body.trim(), 'Transaction API returned empty body');

  this.transactionRecords = JSON.parse(body);

  console.log('Transaction API response:', this.transactionRecords);

});

// Verify transaction search results
Then('transaction search results should be displayed', async function () {

  const page = this.page;

  const results = page.locator('#transactionTable');

  await results.waitFor({
    state: 'visible',
    timeout: 20000
  });

  const tableText = await results.innerText();

  console.log('Transaction Search Results:');
  console.log(tableText);

  assert.ok(
    Array.isArray(this.transactionRecords),
    'Invalid transaction response'
  );

  const matchingTransaction = this.transactionRecords.find(
    transaction =>
      String(transaction.accountId) === this.transferSourceAccount &&
      Number(transaction.amount) === Number(this.transferAmount) &&
      transaction.type === 'Debit' &&
      transaction.description === 'Funds Transfer Sent'
  );

  assert.ok(
    matchingTransaction,
    'Matching transfer transaction not found'
  );

  assert.ok(
    !tableText.includes('NaN') &&
    !tableText.includes('undefined'),
    'Invalid transaction data displayed'
  );

  assert.ok(
    tableText.includes('Funds Transfer Sent'),
    'Transfer description not displayed'
  );

  assert.ok(
    tableText.includes('$10.00'),
    'Expected amount not displayed'
  );

  console.log('Transaction ID:', matchingTransaction.id);
  console.log('Transaction results verified successfully');

});
