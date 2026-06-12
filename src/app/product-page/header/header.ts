import { Component, inject } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatBadge } from '@angular/material/badge';
import { ShoppingCartDialog } from '../../shopping-cart-dialog/shopping-cart-dialog';
import { MatDialog } from '@angular/material/dialog';
import { ShoppingCart } from '../../services/shopping-cart';
import { map } from 'rxjs';
import { AsyncPipe } from '@angular/common';
@Component({
  selector: 'app-header',
  imports: [MatToolbarModule, MatButtonModule, MatIconModule, MatBadge, AsyncPipe],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  private dialog = inject(MatDialog);
  private cartService = inject(ShoppingCart);
  itemsInShoppingCart$ = this.cartService.cartItems$.pipe(
    map((items) => items.reduce((total, item) => total + item.quantity, 0)),
  );

  openShoppingCartDialog(): void {
    this.dialog.open(ShoppingCartDialog, {
      width: '400px',
      height: '100vh',
      maxHeight: '100vh',
      position: {
        top: '0',
        right: '0',
      },
      panelClass: 'wishlist-dialog',
    });
  }
}
