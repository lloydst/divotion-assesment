import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { Products } from './products';

describe('Products', () => {
  async function setup() {
    TestBed.resetTestingModule();
    await TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    return {
      service: TestBed.inject(Products),
      httpMock: TestBed.inject(HttpTestingController),
    };
  }

  it('loads product data once and replays it to later subscribers', async () => {
    const { service, httpMock } = await setup();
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
    ];
    const firstResults: unknown[] = [];
    const secondResults: unknown[] = [];

    service.products$.subscribe((value) => firstResults.push(value));

    const request = httpMock.expectOne('/data/products.json');
    expect(request.request.method).toBe('GET');
    request.flush(products);

    service.products$.subscribe((value) => secondResults.push(value));

    expect(firstResults).toEqual([products]);
    expect(secondResults).toEqual([products]);
    httpMock.verify();
  });
});
