import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { ProductPage } from './product-page';
import { ProductPageHarness } from '../testing/product-page.harness';
import { Products } from '../services/products';
import { ProductsMockService } from '../testing/mock-services';

@Component({
  standalone: true,
  imports: [ProductPage],
  template: '<app-product-page></app-product-page>',
})
class TestComponent {}

describe('ProductPage', () => {
  const products = [
    {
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
    {
      id: 2,
      name: 'Atlas Speaker',
      description: 'Portable speaker with 20 hour battery life.',
      price: 89,
      rating: 4.5,
      reviews: 18,
      imageUrl: '/images/atlas-speaker.jpg',
      category: 'Audio',
      inStock: false,
    },
  ];

  async function setup() {
    TestBed.resetTestingModule();
    const productsMock = new ProductsMockService();
    productsMock.setProducts(products);

    await TestBed.configureTestingModule({
      imports: [TestComponent],
      providers: [
        {
          provide: Products,
          useValue: productsMock,
        },
      ],
    }).compileComponents();

    const fixture = TestBed.createComponent(TestComponent);
    fixture.detectChanges();
    const loader = TestbedHarnessEnvironment.loader(fixture);

    return {
      fixture,
      page: await loader.getHarness(ProductPageHarness),
    };
  }

  it('creates the page', async () => {
    const { fixture } = await setup();

    expect(fixture.componentInstance).toBeTruthy();
  });

  it('renders the header and product list', async () => {
    const { page } = await setup();
    const header = await page.getHeaderHarness();
    const itemHarnesses = await page.getProductItemHarnesses();

    expect(await header.getToolbarText()).toContain('Product Details');
    expect(itemHarnesses.length).toBe(2);
    expect(await itemHarnesses[0].getTitleText()).toBe(products[0].name);
    expect(await itemHarnesses[1].getStockText()).toContain('Out of Stock');
  });
});
