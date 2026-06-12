import { ComponentHarness } from '@angular/cdk/testing';
import { HeaderHarness } from './header.harness';
import { ProductItemHarness } from './product-item.harness';

export class ProductPageHarness extends ComponentHarness {
  static hostSelector = 'app-product-page';

  private readonly header = this.locatorFor(HeaderHarness);
  private readonly productItems = this.locatorForAll(ProductItemHarness);

  async getHeaderHarness(): Promise<HeaderHarness> {
    return this.header();
  }

  async getProductItemHarnesses(): Promise<ProductItemHarness[]> {
    return this.productItems();
  }
}
