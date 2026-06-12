import { ComponentHarness } from '@angular/cdk/testing';
import { MatButtonHarness } from '@angular/material/button/testing';

export class ShoppingCartDialogHarness extends ComponentHarness {
  static hostSelector = 'app-shopping-cart-dialog';

  private readonly toolbar = this.locatorFor('mat-toolbar');
  private readonly clearButton = this.locatorFor(MatButtonHarness.with({ text: 'remove all' }));
  private readonly emptyState = this.locatorForOptional('.empty-cart');
  private readonly totalValue = this.locatorFor('.cart-footer span');

  async getToolbarText(): Promise<string> {
    return (await this.toolbar()).text();
  }

  async clickClearCart(): Promise<void> {
    await (await this.clearButton()).click();
  }

  async getEmptyStateText(): Promise<string | null> {
    const emptyState = await this.emptyState();

    return emptyState ? emptyState.text() : null;
  }

  async getTotalText(): Promise<string> {
    return (await this.totalValue()).text();
  }
}
