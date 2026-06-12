import { ComponentHarness } from '@angular/cdk/testing';
import { ProductPageHarness } from './product-page.harness';

export class AppHarness extends ComponentHarness {
  static hostSelector = 'app-root';

  private readonly productPage = this.locatorFor(ProductPageHarness);

  async getProductPageHarness(): Promise<ProductPageHarness> {
    return this.productPage();
  }
}
