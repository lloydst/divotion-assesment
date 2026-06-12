import { AsyncPipe, CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { MatButton, MatButtonModule } from '@angular/material/button';
import { MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { Product } from '../models/product';
import { ShoppingCart } from '../services/shopping-cart';
import { map } from 'rxjs';
import { ShoppingCartItem } from './shopping-cart-item/shopping-cart-item';
@Component({
  selector: 'app-shopping-cart-dialog',
  imports: [
    MatDialogModule,
    MatButtonModule,
    MatIconModule,
    AsyncPipe,
    CurrencyPipe,
    ShoppingCartItem,
  ],
  templateUrl: './shopping-cart-dialog.html',
  styleUrl: './shopping-cart-dialog.scss',
})
export class ShoppingCartDialog {
  private cartService = inject(ShoppingCart);
  cartItems$ = this.cartService.cartItems$;
  cartTotal$ = this.cartItems$.pipe(
    map((items) => items.reduce((total, item) => total + item.product.price * item.quantity, 0)),
  );

  removeAll(id: number) {
    this.cartService.removeAllOfItem(id);
  }

  addItem(product: Product) {
    this.cartService.addItem(product);
  }

  removeOne(id: number) {
    this.cartService.removeItem(id);
  }

  clearCart() {
    this.cartService.clearCart();
  }
}
