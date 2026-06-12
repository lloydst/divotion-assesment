import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { ShoppingCartItem } from './shopping-cart-item';
import { ShoppingCart } from '../../services/shopping-cart';
import { ShoppingCartItemHarness } from '../../testing/shopping-cart-item.harness';
import { ShoppingCartMockService } from '../../testing/mock-services';

@Component({
  standalone: true,
  imports: [ShoppingCartItem],
  template: '<app-shopping-cart-item [item]="item"></app-shopping-cart-item>',
})
class TestComponent {
  item = {
    product: {
      id: 1,
      name: 'Aurora Lamp',
      description: 'Compact smart lamp with warm and cool presets.',
      price: 129,
      rating: 4.8,
      reviews: 42,
      imageUrl: '/images/aurora-lamp.jpg',
      category: 'Lighting',
      inStock: true,
    },
    quantity: 2,
  };
}

describe('ShoppingCartItem', () => {
  async function setup(item = new TestComponent().item) {
    TestBed.resetTestingModule();
    const shoppingCartMock = new ShoppingCartMockService();

    await TestBed.configureTestingModule({
      imports: [TestComponent],
      providers: [
        {
          provide: ShoppingCart,
          useValue: shoppingCartMock,
        },
      ],
    }).compileComponents();

    const fixture = TestBed.createComponent(TestComponent);
    fixture.componentInstance.item = item;
    fixture.detectChanges();
    const loader = TestbedHarnessEnvironment.loader(fixture);

    return {
      fixture,
      itemHarness: await loader.getHarness(ShoppingCartItemHarness),
      shoppingCartMock,
    };
  }

  it('creates the item', async () => {
    const { fixture } = await setup();

    expect(fixture.componentInstance).toBeTruthy();
  });

  it('renders the item and forwards button actions', async () => {
    const { fixture, itemHarness, shoppingCartMock } = await setup();

    expect(await itemHarness.getTitleText()).toBe(fixture.componentInstance.item.product.name);
    expect(await itemHarness.getQuantityText()).toBe('2');
    expect(await itemHarness.getImageAlt()).toBe(fixture.componentInstance.item.product.name);

    await itemHarness.clickRemoveOne();
    await itemHarness.clickAddOne();
    await itemHarness.clickRemoveAll();

    expect(shoppingCartMock.removeItem).toHaveBeenCalledWith(1);
    expect(shoppingCartMock.addItem).toHaveBeenCalledWith(fixture.componentInstance.item.product);
    expect(shoppingCartMock.removeAllOfItem).toHaveBeenCalledWith(1);
  });
});
