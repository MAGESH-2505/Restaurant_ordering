import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Order, CartItem, Customer, PaymentMethod } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private ordersSubject = new BehaviorSubject<Order[]>([]);
  private currentOrderSubject = new BehaviorSubject<Order | null>(null);

  orders$ = this.ordersSubject.asObservable();
  currentOrder$ = this.currentOrderSubject.asObservable();

  placeOrder(customer: Customer, items: CartItem[], paymentMethod: PaymentMethod, specialNotes: string = ''): Order {
    const order = new Order(customer, items, paymentMethod, specialNotes);
    const currentOrders = this.ordersSubject.value;
    this.ordersSubject.next([...currentOrders, order]);
    this.currentOrderSubject.next(order);
    return order;
  }

  getCurrentOrder(): Observable<Order | null> {
    return this.currentOrder$;
  }

  getOrders(): Observable<Order[]> {
    return this.orders$;
  }

  clearCurrentOrder(): void {
    this.currentOrderSubject.next(null);
  }
}
