import { Injectable } from '@angular/core';
import { Cart } from '../models/cart';
import { BehaviorSubject } from 'rxjs';
import { Product } from '../models/product';

const STORAGE_KEY = 'shopping-cart';

@Injectable({
  providedIn: 'root',
})
export class ShoppingCart {
  private readonly cartItemsSubject = new BehaviorSubject<Cart[]>(this.loadFromStorage());

  readonly cartItems$ = this.cartItemsSubject.asObservable();

  addItem(product: Product): void {
    const currentItems = this.cartItemsSubject.value;
    const existingItem = currentItems.find((item) => item.product.id === product.id);

    if (existingItem) {
      const updatedItems = currentItems.map((item) =>
        item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
      );

      this.updateState(updatedItems);
      return;
    }
    this.updateState([...currentItems, { product, quantity: 1 }]);
  }

  removeItem(productId: number): void {
    const currentItems = this.cartItemsSubject.value;

    const updatedItems = currentItems
      .map((item) =>
        item.product.id === productId ? { ...item, quantity: item.quantity - 1 } : item,
      )
      .filter((item) => item.quantity > 0);

    this.updateState(updatedItems);
  }

  removeAllOfItem(productId: number): void {
    const updatedItems = this.cartItemsSubject.value.filter(
      (item) => item.product.id !== productId,
    );
    this.updateState(updatedItems);
  }

  clearCart(): void {
    this.updateState([]);
  }

  private updateState(items: Cart[]): void {
    this.cartItemsSubject.next(items);
    this.saveToStorage(items);
  }

  private saveToStorage(items: Cart[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }

  private loadFromStorage(): Cart[] {
    try {
      const data = localStorage.getItem(STORAGE_KEY);

      if (!data) {
        return [];
      }

      return JSON.parse(data) as Cart[];
    } catch {
      return [];
    }
  }
}
