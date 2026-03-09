import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { Observable } from 'rxjs';
import { MenuItem } from '../../models/models';
import { MenuService } from '../../services/menu.service';
import { CartService } from '../../services/cart.service';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatChipsModule
  ],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  recommendedItems$!: Observable<MenuItem[]>;

  features = [
    { icon: 'restaurant', title: 'Quality Ingredients', desc: 'Farm-fresh, locally sourced ingredients in every dish' },
    { icon: 'delivery_dining', title: 'Fast Delivery', desc: 'Hot meals delivered to your door in 30-45 minutes' },
    { icon: 'star', title: 'Award Winning', desc: 'Recognized for excellence in taste and service' },
    { icon: 'eco', title: 'Sustainable', desc: 'Committed to eco-friendly packaging and practices' }
  ];

  constructor(
    private menuService: MenuService,
    private cartService: CartService,
    private notificationService: NotificationService
  ) {}

  ngOnInit(): void {
    this.recommendedItems$ = this.menuService.getRecommendedItems();
  }

  addToCart(item: MenuItem): void {
    this.cartService.addToCart(item);
    this.notificationService.success(`${item.name} added to cart!`);
  }

  getEffectivePrice(item: MenuItem): number {
    return this.menuService.getEffectivePrice(item);
  }
}
