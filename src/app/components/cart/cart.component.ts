import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatTableModule } from '@angular/material/table';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { Observable } from 'rxjs';
import { CartItem } from '../../models/models';
import { CartService } from '../../services/cart.service';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatDividerModule,
    MatTableModule,
    MatProgressBarModule
  ],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss']
})
export class CartComponent implements OnInit {
  cartItems$!: Observable<CartItem[]>;
  subtotal$!: Observable<number>;
  tax$!: Observable<number>;
  deliveryFee$!: Observable<number>;
  total$!: Observable<number>;
  cartCount$!: Observable<number>;

  readonly FREE_DELIVERY_THRESHOLD = 50;

  constructor(
    private cartService: CartService,
    private notificationService: NotificationService
  ) {}

  ngOnInit(): void {
    this.cartItems$ = this.cartService.getCartItems();
    this.subtotal$ = this.cartService.getSubtotal();
    this.tax$ = this.cartService.getTax();
    this.deliveryFee$ = this.cartService.getDeliveryFee();
    this.total$ = this.cartService.getTotal();
    this.cartCount$ = this.cartService.getCartCount();
  }

  increaseQty(item: CartItem): void {
    this.cartService.updateQuantity(item.menuItem.id, item.quantity + 1);
  }

  decreaseQty(item: CartItem): void {
    if (item.quantity === 1) {
      this.removeItem(item);
    } else {
      this.cartService.updateQuantity(item.menuItem.id, item.quantity - 1);
    }
  }

  removeItem(item: CartItem): void {
    this.cartService.removeFromCart(item.menuItem.id);
    this.notificationService.info(`${item.menuItem.name} removed from cart`);
  }

  clearCart(): void {
    this.cartService.clearCart();
    this.notificationService.info('Cart cleared');
  }

  getProgressToFreeDelivery(subtotal: number): number {
    return Math.min((subtotal / this.FREE_DELIVERY_THRESHOLD) * 100, 100);
  }

  getRemainingForFreeDelivery(subtotal: number): number {
    return Math.max(this.FREE_DELIVERY_THRESHOLD - subtotal, 0);
  }
}
