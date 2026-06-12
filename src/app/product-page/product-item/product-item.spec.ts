import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { ProductItem } from './product-item';
import { ShoppingCart } from '../../services/shopping-cart';
import { ProductItemHarness } from '../../testing/product-item.harness';
import { ShoppingCartMockService } from '../../testing/mock-services';

@Component({
  standalone: true,
  imports: [ProductItem],
  template: '<app-product-item [product]="product"></app-product-item>',
})
class TestComponent {
  product = {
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
}

describe('ProductItem', () => {
  async function setup(product = (new TestComponent()).product) {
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
    fixture.componentInstance.product = product;
    fixture.detectChanges();
    const loader = TestbedHarnessEnvironment.loader(fixture);

    return {
      fixture,
      item: await loader.getHarness(ProductItemHarness),
      shoppingCartMock,
    };
  }

  it('creates the item', async () => {
    const { fixture } = await setup();

    expect(fixture.componentInstance).toBeTruthy();
  });

  it('renders the product details and adds the product to the cart', async () => {
    const { fixture, item, shoppingCartMock } = await setup();

    expect(await item.getTitleText()).toBe(fixture.componentInstance.product.name);
    expect(await item.getDescriptionText()).toContain(fixture.componentInstance.product.description);
    expect(await item.getStockText()).toContain('In Stock');
    expect(await item.getImageAlt()).toBe(fixture.componentInstance.product.name);
    expect(await item.isAddToCartDisabled()).toBe(false);

    await item.clickAddToCart();

    expect(shoppingCartMock.addItem).toHaveBeenCalledWith(fixture.componentInstance.product);
  });

  it('disables add to cart for out of stock products', async () => {
    const { item } = await setup({
      id: 1,
      name: 'Aurora Lamp',
      description: 'Compact smart lamp with warm and cool presets.',
      price: 129,
      rating: 4.8,
      reviews: 42,
      imageUrl: '/images/aurora-lamp.jpg',
      category: 'Lighting',
      inStock: false,
    });

    expect(await item.getStockText()).toContain('Out of Stock');
    expect(await item.isAddToCartDisabled()).toBe(true);
  });
});
