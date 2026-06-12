import { Component, inject, input } from '@angular/core';
import { Cart } from '../../models/cart';
import { CurrencyPipe } from '@angular/common';
import { ShoppingCart } from '../../services/shopping-cart';
import { Product } from '../../models/product';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-shopping-cart-item',
  imports: [CurrencyPipe, MatIconModule, MatButtonModule],
  templateUrl: './shopping-cart-item.html',
  styleUrl: './shopping-cart-item.scss',
})
export class ShoppingCartItem {
  item = input.required<Cart>();
  private cartService = inject(ShoppingCart);

  removeAll(id: number) {
    this.cartService.removeAllOfItem(id);
  }

  addItem(product: Product) {
    this.cartService.addItem(product);
  }

  removeOne(id: number) {
    this.cartService.removeItem(id);
  }
}
