import { ComponentHarness } from '@angular/cdk/testing';
import { MatButtonHarness } from '@angular/material/button/testing';
import { MatBadgeHarness } from '@angular/material/badge/testing';
import { MatToolbarHarness } from '@angular/material/toolbar/testing';

export class HeaderHarness extends ComponentHarness {
  static hostSelector = 'app-header';

  private readonly toolbar = this.locatorFor(MatToolbarHarness);
  private readonly badge = this.locatorFor(MatBadgeHarness);
  private readonly cartButton = this.locatorFor(
    MatButtonHarness.with({ selector: 'button[aria-label="ShoppingCart"]' }),
  );

  async getToolbarText(): Promise<string> {
    return (await this.toolbar()).getRowsAsText().then((rows) => rows.join(' '));
  }

  async getBadgeText(): Promise<string> {
    return (await this.badge()).getText();
  }

  async clickCartButton(): Promise<void> {
    await (await this.cartButton()).click();
  }
}
