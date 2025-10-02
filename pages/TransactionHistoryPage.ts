import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class TransactionHistoryPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async expectTransactionInHistory(transactionRef: string) {
    await expect(this.page.getByText(`Ref: ${transactionRef}`, { exact: true })).toBeVisible({ timeout: 5000 });
  }
}
