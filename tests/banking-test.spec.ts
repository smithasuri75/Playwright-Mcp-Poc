import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';
import { QuickTransactionPage } from '../pages/QuickTransactionPage';
import { TransactionHistoryPage } from '../pages/TransactionHistoryPage';
import config from '../config.json';
import transferData from '../test-data/Transfer_TestData.json';

test('Verify tab names in the homepage', async ({ page }) => {
  // Instantiate page objects
  const loginPage = new LoginPage(page);
  const homePage = new HomePage(page);

  // Navigate to login page and login
  await loginPage.goto(config.url);
  await loginPage.login(config.username, config.password, config.appName);

  // Verify home page loaded
  await homePage.expectOnHome();

  // Check Transfers and Bill Payments tabs are visible
  await homePage.expectTransfersTabVisible();
  await homePage.expectBillPaymentsTabVisible();
});

test('Verify Quick Transactions Flow', async ({ page }) => {
  // Page object instantiations
  const loginPage = new LoginPage(page);
  const homePage = new HomePage(page);
  const quickTransactionPage = new QuickTransactionPage(page);
  const transactionHistoryPage = new TransactionHistoryPage(page);

  // Navigate and login using config values
  await loginPage.goto(config.url);
  await loginPage.login(config.username, config.password, config.appName);

  // Home page assertions
  await homePage.expectOnHome();
  await homePage.gotoQuickTransactions();

  // Quick transaction flow using test data
  await quickTransactionPage.makeTransfer(
    transferData.amount,
    transferData.toAccount,
    transferData.description
  );
  const transactionRef = await quickTransactionPage.getTransactionReference();
  console.log('****************** Transaction Reference:', transactionRef);
  expect(transactionRef).toBeTruthy();
  await quickTransactionPage.viewHistory();

  // Transaction history assertion
  expect(typeof transactionRef).toBe('string');
  await transactionHistoryPage.expectTransactionInHistory(transactionRef as string);
});

