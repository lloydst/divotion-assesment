import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, map, Observable, shareReplay } from 'rxjs';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root',
})
export class Products {
  private readonly http = inject(HttpClient);

  readonly products$ = this.http
    .get<Product[]>('/data/products.json')
    .pipe(shareReplay(1));
}
