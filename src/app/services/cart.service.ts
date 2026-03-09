import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { CartItem, MenuItem } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItemsSubject = new BehaviorSubject<CartItem[]>([]);
  cartItems$ = this.cartItemsSubject.asObservable();

  get cartItems(): CartItem[] {
    return this.cartItemsSubject.value;
  }

  getCartItems(): Observable<CartItem[]> {
    return this.cartItems$;
  }

  getCartCount(): Observable<number> {
    return this.cartItems$.pipe(
      map(items => items.reduce((count, item) => count + item.quantity, 0))
    );
  }

  getSubtotal(): Observable<number> {
    return this.cartItems$.pipe(
      map(items => parseFloat(items.reduce((sum, item) => sum + item.totalPrice, 0).toFixed(2)))
    );
  }

  getTax(): Observable<number> {
    return this.getSubtotal().pipe(
      map(subtotal => parseFloat((subtotal * 0.08).toFixed(2)))
    );
  }

  getDeliveryFee(): Observable<number> {
    return this.getSubtotal().pipe(
      map(subtotal => subtotal >= 50 ? 0 : 5.99)
    );
  }

  getTotal(): Observable<number> {
    return this.cartItems$.pipe(
      map(items => {
        const subtotal = items.reduce((sum, item) => sum + item.totalPrice, 0);
        const tax = subtotal * 0.08;
        const delivery = subtotal >= 50 ? 0 : 5.99;
        return parseFloat((subtotal + tax + delivery).toFixed(2));
      })
    );
  }

  isInCart(menuItemId: number): boolean {
    return this.cartItems.some(item => item.menuItem.id === menuItemId);
  }

  getItemQuantity(menuItemId: number): number {
    const item = this.cartItems.find(item => item.menuItem.id === menuItemId);
    return item ? item.quantity : 0;
  }

  addToCart(menuItem: MenuItem, quantity: number = 1, specialInstructions: string = ''): void {
    const currentItems = this.cartItems;
    const existingIndex = currentItems.findIndex(item => item.menuItem.id === menuItem.id);

    if (existingIndex > -1) {
      const updatedItems = [...currentItems];
      updatedItems[existingIndex] = new CartItem(
        menuItem,
        updatedItems[existingIndex].quantity + quantity,
        specialInstructions || updatedItems[existingIndex].specialInstructions
      );
      this.cartItemsSubject.next(updatedItems);
    } else {
      this.cartItemsSubject.next([...currentItems, new CartItem(menuItem, quantity, specialInstructions)]);
    }
  }

  updateQuantity(menuItemId: number, quantity: number): void {
    if (quantity <= 0) {
      this.removeFromCart(menuItemId);
      return;
    }
    const updatedItems = this.cartItems.map(item =>
      item.menuItem.id === menuItemId
        ? new CartItem(item.menuItem, quantity, item.specialInstructions)
        : item
    );
    this.cartItemsSubject.next(updatedItems);
  }

  removeFromCart(menuItemId: number): void {
    this.cartItemsSubject.next(this.cartItems.filter(item => item.menuItem.id !== menuItemId));
  }

  clearCart(): void {
    this.cartItemsSubject.next([]);
  }

  hasItems(): boolean {
    return this.cartItems.length > 0;
  }
}
