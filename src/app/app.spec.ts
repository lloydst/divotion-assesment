import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { MatDialog } from '@angular/material/dialog';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { vi } from 'vitest';
import { App } from './app';
import { Products } from './services/products';
import { ShoppingCart } from './services/shopping-cart';
import { AppHarness } from './testing/app.harness';
import { ProductsMockService, ShoppingCartMockService } from './testing/mock-services';

@Component({
  standalone: true,
  imports: [App],
  template: '<app-root></app-root>',
})
class TestComponent {}

describe('App', () => {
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
    const productsMock = new ProductsMockService();
    productsMock.setProducts([product]);
    const shoppingCartMock = new ShoppingCartMockService();
    shoppingCartMock.setItems([{ product, quantity: 2 }]);

    await TestBed.configureTestingModule({
      imports: [TestComponent],
      providers: [
        {
          provide: Products,
          useValue: productsMock,
        },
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
      app: await loader.getHarness(AppHarness),
    };
  }

  it('creates the app shell', async () => {
    const { fixture } = await setup();

    expect(fixture.componentInstance).toBeTruthy();
  });

  it('renders the product page and header badge', async () => {
    const { app } = await setup();
    const page = await app.getProductPageHarness();
    const header = await page.getHeaderHarness();
    const productItem = (await page.getProductItemHarnesses())[0];

    expect(await header.getToolbarText()).toContain('Product Details');
    expect(await header.getBadgeText()).toBe('2');
    expect(await productItem.getTitleText()).toBe(product.name);
    expect(await productItem.getImageAlt()).toBe(product.name);
    expect(await productItem.isAddToCartDisabled()).toBe(false);
  });
});
