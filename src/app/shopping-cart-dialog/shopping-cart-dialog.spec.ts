import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { ShoppingCartDialog } from './shopping-cart-dialog';
import { ShoppingCartDialogHarness } from '../testing/shopping-cart-dialog.harness';
import { ShoppingCartItemHarness } from '../testing/shopping-cart-item.harness';
import { ShoppingCart } from '../services/shopping-cart';
import { ShoppingCartMockService } from '../testing/mock-services';

@Component({
  standalone: true,
  imports: [ShoppingCartDialog],
  template: '<app-shopping-cart-dialog></app-shopping-cart-dialog>',
})
class TestComponent {}

describe('ShoppingCartDialog', () => {
  const cartState = [
    {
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
    },
    {
      product: {
        id: 2,
        name: 'Atlas Speaker',
        description: 'Portable speaker with 20 hour battery life.',
        price: 89,
        rating: 4.5,
        reviews: 18,
        imageUrl: '/images/atlas-speaker.jpg',
        category: 'Audio',
        inStock: true,
      },
      quantity: 1,
    },
  ];

  async function setup() {
    TestBed.resetTestingModule();
    const shoppingCartMock = new ShoppingCartMockService();
    shoppingCartMock.setItems(cartState);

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
    fixture.detectChanges();
    const loader = TestbedHarnessEnvironment.loader(fixture);

    return {
      fixture,
      dialog: await loader.getHarness(ShoppingCartDialogHarness),
      loader,
      shoppingCartMock,
    };
  }

  it('creates the dialog content', async () => {
    const { fixture } = await setup();

    expect(fixture.componentInstance).toBeTruthy();
  });

  it('shows cart items, total and clears the cart', async () => {
    const { dialog, loader } = await setup();
    const items = await loader.getAllHarnesses(ShoppingCartItemHarness);

    expect(await dialog.getToolbarText()).toContain('Shopping Cart');
    expect(items.length).toBe(2);
    expect(await items[0].getTitleText()).toBe(cartState[0].product.name);
    expect(await dialog.getTotalText()).toContain('347');
    expect(await dialog.getEmptyStateText()).toBeNull();

    await dialog.clickClearCart();

    expect(await dialog.getEmptyStateText()).toBe('Your cart is empty.');
    expect(await dialog.getTotalText()).toContain('0');
  });
});
