const {
    When,
    Then,
    setDefaultTimeout
} = require('@cucumber/cucumber');

const assert = require('assert');

setDefaultTimeout(60000);

// Open Accounts Overview page
When('user opens Accounts Overview page', async function () {

    await this.page.getByRole('link', {
        name: 'Accounts Overview'
    }).click();

    await this.page.waitForURL('**/overview.htm');

    console.log('Accounts Overview page opened successfully');
});

// Verify all accounts
Then('all accounts should be displayed', async function () {

    const accountNumbers = this.page.locator(
        '#accountTable a'
    );

    await accountNumbers.first().waitFor({
        state: 'visible',
        timeout: 15000
    });

    const count = await accountNumbers.count();

    assert.ok(count > 0, 'No accounts found');

    console.log('Total Accounts:', count);

    console.log(
        'Account Numbers:',
        await accountNumbers.allTextContents()
    );

    console.log('Accounts displayed successfully');
});

// Verify total account balance
Then('total account balance should be displayed', async function () {

    const pageText = await this.page.locator('body').innerText();

    console.log('Page Text:', pageText);

    assert.match(
        pageText,
        /Total/i,
        'Total account balance not found'
    );

    console.log('Total balance displayed successfully');
});
