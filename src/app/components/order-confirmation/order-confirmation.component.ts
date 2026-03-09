import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatStepperModule } from '@angular/material/stepper';
import { Observable } from 'rxjs';
import { Order, OrderStatus } from '../../models/models';
import { OrderService } from '../../services/order.service';

@Component({
  selector: 'app-order-confirmation',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatDividerModule,
    MatStepperModule
  ],
  templateUrl: './order-confirmation.component.html',
  styleUrls: ['./order-confirmation.component.scss']
})
export class OrderConfirmationComponent implements OnInit {
  currentOrder$!: Observable<Order | null>;
  orderSteps = [
    { label: 'Order Placed', icon: 'check_circle', status: OrderStatus.PENDING },
    { label: 'Confirmed', icon: 'thumb_up', status: OrderStatus.CONFIRMED },
    { label: 'Preparing', icon: 'restaurant', status: OrderStatus.PREPARING },
    { label: 'On the Way', icon: 'delivery_dining', status: OrderStatus.READY },
    { label: 'Delivered', icon: 'home', status: OrderStatus.DELIVERED }
  ];

  constructor(private orderService: OrderService) {}

  ngOnInit(): void {
    this.currentOrder$ = this.orderService.getCurrentOrder();
  }

  getActiveStep(order: Order): number {
    const statusOrder = [
      OrderStatus.PENDING, OrderStatus.CONFIRMED,
      OrderStatus.PREPARING, OrderStatus.READY, OrderStatus.DELIVERED
    ];
    return statusOrder.indexOf(order.status) + 1;
  }
}
