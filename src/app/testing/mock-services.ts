import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Cart } from '../models/cart';
import { Product } from '../models/product';
import { vi } from 'vitest';

@Injectable()
export class ProductsMockService {
  private readonly productsSubject = new BehaviorSubject<Product[]>([]);
  readonly products$ = this.productsSubject.asObservable();

  setProducts(products: Product[]): void {
    this.productsSubject.next(products);
  }
}

@Injectable()
export class ShoppingCartMockService {
  private readonly cartItemsSubject = new BehaviorSubject<Cart[]>([]);
  readonly cartItems$ = this.cartItemsSubject.asObservable();

  readonly addItem = vi.fn((product: Product) => {
    const currentItems = this.cartItemsSubject.value;
    const existingItem = currentItems.find((item) => item.product.id === product.id);

    if (existingItem) {
      this.cartItemsSubject.next(
        currentItems.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        ),
      );
      return;
    }

    this.cartItemsSubject.next([...currentItems, { product, quantity: 1 }]);
  });

  readonly removeItem = vi.fn((productId: number) => {
    const updatedItems = this.cartItemsSubject.value
      .map((item) =>
        item.product.id === productId ? { ...item, quantity: item.quantity - 1 } : item,
      )
      .filter((item) => item.quantity > 0);

    this.cartItemsSubject.next(updatedItems);
  });

  readonly removeAllOfItem = vi.fn((productId: number) => {
    this.cartItemsSubject.next(
      this.cartItemsSubject.value.filter((item) => item.product.id !== productId),
    );
  });

  readonly clearCart = vi.fn(() => {
    this.cartItemsSubject.next([]);
  });

  setItems(items: Cart[]): void {
    this.cartItemsSubject.next(items);
  }
}
