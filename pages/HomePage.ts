import { Page, expect, test } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async expectOnHome() {
    await this.expectUrlContains('Banking-Project-Demo.html');
    await this.expectVisible(this.page.getByRole('heading', { name: '🏦 Sample Banking Application' }));
    await this.expectVisible(this.page.getByText('Welcome to the Testers Talk Banking Application'));
  }

  async gotoQuickTransactions() {
    await this.page.getByRole('link', { name: '💳 Quick Transactions' }).click();
  }


  async expectTransfersTabVisible() {
    const locator = this.page.getByRole('button', { name: 'Transfers' });
    await this.expectVisible(locator);
    const screenshot = await locator.screenshot();
    test.info().attach('Transfers Tab', { body: screenshot, contentType: 'image/png' });
  }

  async expectBillPaymentsTabVisible() {
    const locator = this.page.getByRole('button', { name: 'Bill Payments' });
    await this.expectVisible(locator);
    const screenshot = await locator.screenshot();
    test.info().attach('Bill Payments Tab', { body: screenshot, contentType: 'image/png' });
  }
}
