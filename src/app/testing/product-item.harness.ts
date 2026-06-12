import { ComponentHarness } from '@angular/cdk/testing';
import { MatButtonHarness } from '@angular/material/button/testing';

export class ProductItemHarness extends ComponentHarness {
  static hostSelector = 'app-product-item';

  private readonly title = this.locatorFor('h3');
  private readonly description = this.locatorFor('.description');
  private readonly stockLabel = this.locatorFor('.stock');
  private readonly image = this.locatorFor('img');
  private readonly addToCartButton = this.locatorFor(
    MatButtonHarness.with({ text: 'Add to Cart' }),
  );

  async getTitleText(): Promise<string> {
    return (await this.title()).text();
  }

  async getDescriptionText(): Promise<string> {
    return (await this.description()).text();
  }

  async getStockText(): Promise<string> {
    return (await this.stockLabel()).text();
  }

  async getImageAlt(): Promise<string | null> {
    return (await this.image()).getAttribute('alt');
  }

  async isAddToCartDisabled(): Promise<boolean> {
    return (await this.addToCartButton()).isDisabled();
  }

  async clickAddToCart(): Promise<void> {
    await (await this.addToCartButton()).click();
  }
}
