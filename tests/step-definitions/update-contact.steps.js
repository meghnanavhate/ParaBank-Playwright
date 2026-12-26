const {
  When,
  Then,
  setDefaultTimeout
} = require('@cucumber/cucumber');

const assert = require('assert');

setDefaultTimeout(60000);


// ==========================================
// 1. Open Update Contact Info Page
// ==========================================

When('user opens Update Contact Info page', async function () {

  const page = this.page;

  const customerResponsePromise = page.waitForResponse(
    response =>
      response.url().includes('/services_proxy/bank/customers/') &&
      response.request().method() === 'GET',
    { timeout: 30000 }
  );

  await page.getByRole('link', {
    name: 'Update Contact Info',
    exact: true
  }).click();

  await page.getByRole('heading', {
    name: 'Update Profile',
    exact: true
  }).waitFor({
    state: 'visible',
    timeout: 20000
  });

  const customerResponse = await customerResponsePromise;

  console.log(
    'Customer GET Status:',
    customerResponse.status()
  );

  assert.ok(
    customerResponse.ok(),
    'Customer details API failed'
  );

  await page.waitForFunction(() => {

    const firstName = document.querySelector(
      'input[name="customer.firstName"]'
    );

    const lastName = document.querySelector(
      'input[name="customer.lastName"]'
    );

    return firstName &&
      lastName &&
      firstName.value.trim() !== '' &&
      lastName.value.trim() !== '';

  }, null, { timeout: 20000 });

  console.log('Customer data loaded successfully');

});


// ==========================================
// 2. Enter Contact Information
// ==========================================

When('user updates contact information', async function () {

  const page = this.page;

  this.contactData = {

    'customer.firstName': 'Test',
    'customer.lastName': 'User',
    'customer.address.street': 'Mumbai Street',
    'customer.address.city': 'Mumbai',
    'customer.address.state': 'Maharashtra',
    'customer.address.zipCode': '400001',
    'customer.phoneNumber': '9876543210'

  };

  for (const [name, value] of Object.entries(this.contactData)) {

    const field = page.locator(
      `input[name="${name}"]`
    );

    await field.fill(value);

    const actualValue = await field.inputValue();

    assert.strictEqual(
      actualValue,
      value,
      `Unable to enter ${name}`
    );

  }

  console.log('Contact information entered successfully');

});


// ==========================================
// 3. Save Contact Information
// ==========================================

When('user saves contact information', async function () {

  const page = this.page;

  // Check available form fields before submission
  const formFields = await page.locator('form').evaluate(form => {

    return Array.from(form.elements).map(field => ({
      name: field.name,
      type: field.type,
      hasValue: Boolean(field.value)
    }));

  });

  console.log(
    'Form Fields Before Update:',
    JSON.stringify(formFields, null, 2)
  );

  // Wait for update API response
  const updateResponsePromise = page.waitForResponse(
    response =>
      response.url().includes('/customers/update/') &&
      response.request().method() === 'POST',
    { timeout: 35000 }
  );

  // Click Update Profile
  await page.locator(
    'input[type="button"][value="Update Profile"]'
  ).click();

  console.log('Update Profile button clicked');

  const updateResponse = await updateResponsePromise;

  console.log(
    'Update Status:',
    updateResponse.status()
  );

  // Check which parameters are empty
  const requestUrl = new URL(updateResponse.url());

  const emptyParameters = [];

  for (const [key, value] of requestUrl.searchParams) {

    if (value.trim() === '') {
      emptyParameters.push(key);
    }

  }

  console.log(
    'Empty Request Parameters:',
    emptyParameters
  );

  // Check API status
  assert.strictEqual(
    updateResponse.status(),
    200,
    `Profile update API failed with HTTP ${updateResponse.status()}`
  );

  await page.locator(
    '#updateProfileResult'
  ).waitFor({
    state: 'visible',
    timeout: 20000
  });

  console.log('Profile Updated result displayed');

});


// ==========================================
// 4. Verify Contact Information
// ==========================================

Then('contact information should be updated successfully', async function () {

  const page = this.page;

  const successHeading = page.locator(
    '#updateProfileResult h1.title'
  );

  await successHeading.waitFor({
    state: 'visible',
    timeout: 15000
  });

  assert.strictEqual(
    await successHeading.innerText(),
    'Profile Updated'
  );

  console.log(
    'Contact information updated successfully'
  );

});