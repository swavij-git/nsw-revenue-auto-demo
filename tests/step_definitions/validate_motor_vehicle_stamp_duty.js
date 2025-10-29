const { Given, When, Then} = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

// Base URL for Service NSW
Given('I navigate to the {string} page on Service NSW', async function (pageName) {
  const baseUrl = 'https://www.service.nsw.gov.au/transaction/';
  const urlPath = pageName.toLowerCase().replace(/\s+/g, '-');
  await this.page.goto(`${baseUrl}${urlPath}`);
});

// Click on button by its name
When('I click on {string} button', async function (buttonName) {
  await this.page.getByRole('button', { name: buttonName }).click();
});

// Verify navigation to a specific page by its title
Then('I should be navigated to {string} page', async function (pageTitle) {
  await this.page.waitForLoadState('networkidle');
  const title = await this.page.title();  
  expect(title).toContain(pageTitle);
});

// Select Yes for passenger vehicle
When('I select Yes for Is this registration for a passenger vehicle?', async function () {
  await this.page.locator('label[for="passenger_Y"]').click();
});

// Enter the purchase price of the vehicle
When('I enter the {string} of the vehicle', async function (amount) {
  await this.page.locator('#purchasePrice').fill(amount);
});

// Verify the calculated stamp duty based on the purchase price
Then('I should see the correct calculated stamp duty for {string}', async function (amount) {

  const price = parseFloat(amount);
  let expectedDuty;

  // Calculate expected stamp duty based on the given price
  if (price <= 44999) {
    expectedDuty = Math.ceil(price / 100) * 3;
  } else {
    expectedDuty = 1350 + Math.ceil((price - 45000) / 100) * 5;
  }

  // Format the expected duty to AUD for comparison
  const formattedDuty = expectedDuty.toLocaleString('en-AU', {
    style: 'currency',
    currency: 'AUD',
    minimumFractionDigits: 2
  });

  // Wait for the modal to appear
  await expect(this.page.locator('.modal-content')).toBeVisible();

  // Verify the details in the modal
  const yesText = await this.page.locator("//td[normalize-space()='Is this registration for a passenger vehicle?']/following-sibling::td").innerText();
  expect(yesText.trim()).toBe('Yes');
  
  // Format the input amount to AUD for comparison
  const formattedInputAmount = Number(price).toLocaleString('en-AU', {
    style: 'currency',
    currency: 'AUD',
    minimumFractionDigits: 2
  });
  const purchasePriceText = await this.page.locator("//td[normalize-space()='Purchase price or value']/following-sibling::td").innerText();
  // Verify purchase price
  await expect(purchasePriceText.trim()).toBe(formattedInputAmount);

  const resultText = await this.page.locator("//td[normalize-space()='Duty payable']/following-sibling::td").innerText();
  // Verify calculated duty
  await expect(resultText.trim()).toBe(formattedDuty);

});

