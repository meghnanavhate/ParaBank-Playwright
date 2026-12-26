const {
  When,
  Then,
  setDefaultTimeout
} = require('@cucumber/cucumber');

const assert = require('assert');

setDefaultTimeout(30000);

When('user opens Request Loan page', async function () {

  await this.page.getByRole('link', {
    name: 'Request Loan'
  }).click();

  await this.page.locator('#amount').waitFor({
    state: 'visible',
    timeout: 15000
  });

  console.log('Request Loan page opened');
});

When('user enters loan details', async function () {

  await this.page.locator('#amount').fill('1000');

  await this.page.locator('#downPayment').fill('100');

  const accountSelect = this.page.locator('#fromAccountId');

  const options = await accountSelect.locator('option')
    .evaluateAll(elements =>
      elements.map(option => ({
        value: option.value,
        text: option.textContent.trim()
      }))
    );

  const account = options.find(option => option.value);

  assert.ok(account, 'No funding account available');

  await accountSelect.selectOption(account.value);

  console.log('Loan amount entered: 1000');
  console.log('Down payment entered: 100');
  console.log('Funding account selected:', account.text);
});

When('user submits the loan request', async function () {

  await this.page.getByRole('button', {
    name: /apply now/i
  }).click();

  console.log('Loan request submitted');
});

Then('loan request result should be displayed', async function () {

  const resultHeading = this.page.getByRole('heading', {
    name: 'Loan Request Processed',
    exact: true
  });

  try {

    await resultHeading.waitFor({
      state: 'visible',
      timeout: 15000
    });

    console.log('Loan Request Processed heading displayed');

    const resultText = await this.page.locator('body').innerText();

    console.log('Loan Result:', resultText);

    assert.ok(
      await resultHeading.isVisible(),
      'Loan request result is not visible'
    );

    console.log('Loan request result displayed successfully');

  } catch (error) {

    console.log('Current URL:', this.page.url());

    console.log(
      'Actual Page Text:',
      await this.page.locator('body').innerText()
    );

    await this.page.screenshot({
      path: 'loan-result-error.png',
      fullPage: true
    });

    throw error;
  }
});