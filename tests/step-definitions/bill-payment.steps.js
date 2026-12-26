
const {
  When,
  Then,
  setDefaultTimeout
} = require('@cucumber/cucumber');

const assert = require('assert');

setDefaultTimeout(60000);

// Open Bill Pay page
When('user clicks on Bill Pay', async function () {
  const page = this.page;

  await page.getByRole('link', {
    name: 'Bill Pay',
    exact: true
  }).click();

  await page.locator('#billpayForm').waitFor({
    state: 'visible',
    timeout: 20000
  });

  console.log('Bill Pay page opened');
});

// Enter payee details
When('user enters payee details', async function () {
  const page = this.page;

  const payeeData = {
    'payee.name': 'Utkarsh Marudkar',
    'payee.address.street': 'sector 1, Koparkhairane',
    'payee.address.city': 'Mumbai',
    'payee.address.state': 'MH',
    'payee.address.zipCode': '411001',
    'payee.phoneNumber': '1234567890',
    'payee.accountNumber': '123456',
    'verifyAccount': '123456',
    'amount': '10'
  };

  for (const [name, value] of Object.entries(payeeData)) {
    const field = page.locator(
      `#billpayForm input[name="${name}"]`
    );

    await field.fill(value);

    assert.strictEqual(
      await field.inputValue(),
      value,
      `Unable to fill ${name}`
    );
  }

  // Select an available source account
  const fromAccount = page.locator(
    '#billpayForm select[name="fromAccountId"]'
  );

  await fromAccount.waitFor({ state: 'visible' });

  const accountValue = await fromAccount.locator('option')
    .evaluateAll(options =>
      options.find(option =>
        option.value && !option.disabled
      )?.value
    );

  assert.ok(accountValue, 'No source account available');

  await fromAccount.selectOption(accountValue);

  console.log('Source account:', accountValue);
  console.log('Payee details entered');
});

// Submit bill payment
When('user submits the bill payment', async function () {
  const page = this.page;

  await page.getByRole('button', {
    name: 'Send Payment',
    exact: true
  }).click();

  console.log('Bill payment submitted');
});

// Verify bill payment
Then('bill payment should be completed successfully', async function () {
  const page = this.page;

  const result = page.locator('#billpayResult');

  try {
    await result.waitFor({
      state: 'visible',
      timeout: 20000
    });
  } catch (error) {
    const errors = await page.locator(
      '.error:visible, .errorMessage:visible'
    ).allTextContents();

    console.log('Payment errors:', errors);

    throw new Error(
      'Bill payment failed. Check the payment errors above.'
    );
  }

  await result.getByRole('heading', {
    name: /Bill Payment Complete/i
  }).waitFor({ state: 'visible' });

  console.log('Bill payment completed successfully');
});
