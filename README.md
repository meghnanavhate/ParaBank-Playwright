# ParaBank Playwright Automation

## Project Overview

This project automates the ParaBank demo web application using Playwright, Cucumber BDD, and JavaScript.

The project uses the Page Object Model (POM) to organize reusable page actions.

## Technologies Used

- JavaScript
- Playwright
- Cucumber BDD
- Node.js and npm
- Page Object Model (POM)
- Git and GitHub

## Test Scenarios

- Login and Logout
- Invalid Login
- Accounts Overview
- Bill Payment
- Find Transactions
- Open New Account
- Request Loan
- Transfer Funds
- Update Contact Information

## Project Structure

```text
ParaBank-Playwright/
├── .github/workflows/
├── tests/
│   ├── features/
│   ├── pages/
│   ├── step-definitions/
│   ├── login.spec.js
│   ├── logout.spec.js
│   └── negative-login.spec.js
├── .gitignore
├── package.json
├── package-lock.json
└── playwright.config.js
```

## Installation

Clone the repository:

```bash
git clone https://github.com/meghnanavhate/ParaBank-Playwright.git
cd ParaBank-Playwright
```

Install dependencies and the Chromium browser:

```bash
npm install
npx playwright install chromium
```

## Environment Configuration

Create a `.env` file in the project root and add your ParaBank test credentials:

```env
PARABANK_USERNAME=your_username
PARABANK_PASSWORD=your_password
```

The `.env` file is excluded from Git using `.gitignore`. Do not upload your credentials to GitHub.

## Run Tests

Run Cucumber BDD tests:

```bash
npm test
```

Run tests with an HTML report:

```bash
npm run test:report
```

The report is saved in `reports/cucumber-report.html`.

## Application Under Test

[ParaBank Demo Application](https://parabank.parasoft.com/parabank/index.htm)