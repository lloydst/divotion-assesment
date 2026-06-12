import { Component, inject, input } from '@angular/core';
import { Product } from '../../models/product';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { CurrencyPipe } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { ShoppingCart } from '../../services/shopping-cart';

@Component({
  selector: 'app-product-item',
  imports: [MatCardModule, MatIconModule, CurrencyPipe, MatButtonModule],
  templateUrl: './product-item.html',
  styleUrl: './product-item.scss',
})
export class ProductItem {
  private cartService = inject(ShoppingCart);
  product = input.required<Product>();
  addToCart(product: Product) {
    this.cartService.addItem(product);
  }
}
