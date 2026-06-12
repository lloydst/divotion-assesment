import { ComponentHarness } from '@angular/cdk/testing';
import { MatButtonHarness } from '@angular/material/button/testing';

export class ShoppingCartItemHarness extends ComponentHarness {
  static hostSelector = 'app-shopping-cart-item';

  private readonly title = this.locatorFor('h3');
  private readonly quantity = this.locatorFor('.quantity-controls > span');
  private readonly image = this.locatorFor('img');
  private readonly removeOneButton = this.locatorFor(
    MatButtonHarness.with({ selector: 'button[aria-label="Remove one item"]' }),
  );
  private readonly addOneButton = this.locatorFor(
    MatButtonHarness.with({ selector: 'button[aria-label="Add one item"]' }),
  );
  private readonly removeAllButton = this.locatorFor(
    MatButtonHarness.with({ selector: 'button[aria-label="Remove item from cart"]' }),
  );

  async getTitleText(): Promise<string> {
    return (await this.title()).text();
  }

  async getQuantityText(): Promise<string> {
    return (await this.quantity()).text();
  }

  async getImageAlt(): Promise<string | null> {
    return (await this.image()).getAttribute('alt');
  }

  async clickRemoveOne(): Promise<void> {
    await (await this.removeOneButton()).click();
  }

  async clickAddOne(): Promise<void> {
    await (await this.addOneButton()).click();
  }

  async clickRemoveAll(): Promise<void> {
    await (await this.removeAllButton()).click();
  }
}
