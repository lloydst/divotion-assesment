import { TestBed } from '@angular/core/testing';
import { ShoppingCart } from './shopping-cart';
import { Cart } from '../models/cart';

describe('ShoppingCart', () => {
  const storage = (() => {
    let state: Record<string, string> = {};

    return {
      getItem: (key: string) => (key in state ? state[key] : null),
      setItem: (key: string, value: string) => {
        state[key] = value;
      },
      removeItem: (key: string) => {
        delete state[key];
      },
      clear: () => {
        state = {};
      },
    };
  })();

  const productA = {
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

  const productB = {
    id: 2,
    name: 'Atlas Speaker',
    description: 'Portable speaker with 20 hour battery life.',
    price: 89,
    rating: 4.5,
    reviews: 18,
    imageUrl: '/images/atlas-speaker.jpg',
    category: 'Audio',
    inStock: true,
  };

  async function setup(initialState?: Record<string, string>) {
    TestBed.resetTestingModule();
    storage.clear();
    Object.defineProperty(globalThis, 'localStorage', {
      configurable: true,
      value: storage,
    });
    if (initialState) {
      for (const [key, value] of Object.entries(initialState)) {
        storage.setItem(key, value);
      }
    }

    await TestBed.configureTestingModule({}).compileComponents();

    return TestBed.inject(ShoppingCart);
  }

  it('loads cart state from local storage', async () => {
    const storedState: Cart[] = [{ product: productA, quantity: 2 }];
    const service = await setup({ 'shopping-cart': JSON.stringify(storedState) });
    let snapshot: Cart[] = [];

    service.cartItems$.subscribe((items) => {
      snapshot = items;
    });

    expect(snapshot).toEqual(storedState);
  });

  it('adds items, increments existing quantities and persists the result', async () => {
    const service = await setup();
    let snapshot: Cart[] = [];

    service.cartItems$.subscribe((items) => {
      snapshot = items;
    });

    service.addItem(productA);
    service.addItem(productA);
    service.addItem(productB);

    expect(snapshot).toEqual([
      { product: productA, quantity: 2 },
      { product: productB, quantity: 1 },
    ]);
    expect(localStorage.getItem('shopping-cart')).toContain('"quantity":2');
  });

  it('persists quantity increments for an existing item', async () => {
    const service = await setup();
    let snapshot: Cart[] = [];

    service.cartItems$.subscribe((items) => {
      snapshot = items;
    });

    service.addItem(productA);
    service.addItem(productA);

    expect(snapshot).toEqual([{ product: productA, quantity: 2 }]);
    expect(localStorage.getItem('shopping-cart')).toContain('"quantity":2');
  });

  it('removes items and clears the cart', async () => {
    const service = await setup();
    let snapshot: Cart[] = [];

    service.cartItems$.subscribe((items) => {
      snapshot = items;
    });

    service.addItem(productA);
    service.addItem(productA);
    service.addItem(productB);
    service.removeItem(productA.id);

    expect(snapshot).toEqual([
      { product: productA, quantity: 1 },
      { product: productB, quantity: 1 },
    ]);

    service.removeAllOfItem(productA.id);

    expect(snapshot).toEqual([{ product: productB, quantity: 1 }]);

    service.clearCart();

    expect(snapshot).toEqual([]);
    expect(localStorage.getItem('shopping-cart')).toBe('[]');
  });

  it('recovers from invalid stored data', async () => {
    const service = await setup({ 'shopping-cart': 'not-json' });
    let snapshot: Cart[] = [];

    service.cartItems$.subscribe((items) => {
      snapshot = items;
    });

    expect(snapshot).toEqual([]);
  });
});
