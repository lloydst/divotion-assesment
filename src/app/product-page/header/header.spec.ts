import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { Header } from './header';
import { ShoppingCart } from '../../services/shopping-cart';
import { MatDialog } from '@angular/material/dialog';
import { ShoppingCartDialog } from '../../shopping-cart-dialog/shopping-cart-dialog';
import { HeaderHarness } from '../../testing/header.harness';
import { ShoppingCartMockService } from '../../testing/mock-services';

@Component({
  standalone: true,
  imports: [Header],
  template: '<app-header></app-header>',
})
class TestComponent {}

describe('Header', () => {
  const product = {
    id: 1,
    name: 'Aurora Lamp',
    description: 'Compact smart lamp with warm and cool presets.',
    price: 129,
    rating: 4.8,
    reviews: 42,
    imageUrl: '/images/aurora-lamp.jpg',
    category: 'Lighting',
    inStock: true,
  };

  async function setup() {
    TestBed.resetTestingModule();
    const shoppingCartMock = new ShoppingCartMockService();
    shoppingCartMock.setItems([
      { product, quantity: 2 },
      { product: { ...product, id: 2, name: 'Atlas Speaker' }, quantity: 1 },
    ]);

    await TestBed.configureTestingModule({
      imports: [TestComponent],
      providers: [
        {
          provide: ShoppingCart,
          useValue: shoppingCartMock,
        },
        {
          provide: MatDialog,
          useValue: {
            open: vi.fn(),
          },
        },
      ],
    }).compileComponents();

    const fixture = TestBed.createComponent(TestComponent);
    fixture.detectChanges();
    const loader = TestbedHarnessEnvironment.loader(fixture);

    return {
      fixture,
      header: await loader.getHarness(HeaderHarness),
      shoppingCartMock,
    };
  }

  it('creates the header', async () => {
    const { fixture } = await setup();

    expect(fixture.componentInstance).toBeTruthy();
  });

  it('shows the cart item count and opens the cart dialog', async () => {
    const { header } = await setup();
    const dialog = TestBed.inject(MatDialog) as any;

    expect(await header.getToolbarText()).toContain('Product Details');
    expect(await header.getBadgeText()).toBe('3');

    await header.clickCartButton();

    expect(dialog.open).toHaveBeenCalledWith(ShoppingCartDialog, {
      width: '400px',
      height: '100vh',
      maxHeight: '100vh',
      position: {
        top: '0',
        right: '0',
      },
      panelClass: 'wishlist-dialog',
    });
  });

  it('updates the badge when cart quantities change', async () => {
    const { fixture, header, shoppingCartMock } = await setup();

    expect(await header.getBadgeText()).toBe('3');

    shoppingCartMock.setItems([{ product, quantity: 4 }]);
    fixture.detectChanges();

    expect(await header.getBadgeText()).toBe('4');
  });
});
