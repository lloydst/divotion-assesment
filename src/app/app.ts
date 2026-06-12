import { Component, signal } from '@angular/core';
import { ProductPage } from './product-page/product-page';

@Component({
  selector: 'app-root',
  imports: [ProductPage],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('divotion-product-page');
}
