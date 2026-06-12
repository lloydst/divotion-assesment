import { Component, inject } from '@angular/core';
import { Header } from './header/header';
import { Products } from '../services/products';
import { AsyncPipe } from '@angular/common';
import { ProductItem } from './product-item/product-item';

@Component({
  selector: 'app-product-page',
  imports: [Header, AsyncPipe, ProductItem],
  templateUrl: './product-page.html',
  styleUrl: './product-page.scss',
})
export class ProductPage {
  private readonly productService = inject(Products);
  products$ = this.productService.products$;
}
