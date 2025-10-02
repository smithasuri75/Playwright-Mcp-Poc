import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class QuickTransactionPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async makeTransfer(amount: string, toAccount: string, description: string) {
    await this.page.getByRole('combobox', { name: 'Transaction Type: *' }).selectOption('Transfer');
    await this.page.getByRole('spinbutton', { name: 'Amount ($): *' }).fill(amount);
    await this.page.getByRole('textbox', { name: 'Transfer to Account: *' }).fill(toAccount);
    await this.page.getByRole('textbox', { name: 'Description: *' }).fill(description);
    await this.page.getByRole('button', { name: 'Submit' }).click();
    await this.page.getByRole('button', { name: 'Confirm' }).click();
  }

  async getTransactionReference() {
    const refLabel = this.page.getByText('Transaction Reference:');
    const refValue = refLabel.locator('xpath=following-sibling::*[1]');
    return (await refValue.textContent())?.trim();
  }

  async viewHistory() {
    await this.page.getByRole('button', { name: 'View History' }).click();
  }
}
