import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { switchMap } from 'rxjs/operators';
import { of } from 'rxjs';
import { MenuItem } from '../../models/models';
import { MenuService } from '../../services/menu.service';
import { CartService } from '../../services/cart.service';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-menu-detail',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    FormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatProgressSpinnerModule,
    MatDividerModule,
    MatFormFieldModule,
    MatInputModule
  ],
  templateUrl: './menu-detail.component.html',
  styleUrls: ['./menu-detail.component.scss']
})
export class MenuDetailComponent implements OnInit {
  menuItem: MenuItem | undefined;
  isLoading = true;
  quantity = 1;
  specialInstructions = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private menuService: MenuService,
    private cartService: CartService,
    private notificationService: NotificationService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.pipe(
      switchMap(params => {
        const id = Number(params.get('id'));
        return id ? this.menuService.getMenuItemById(id) : of(undefined);
      })
    ).subscribe(item => {
      this.menuItem = item;
      this.isLoading = false;
      if (!item) {
        this.notificationService.error('Menu item not found');
        this.router.navigate(['/menu']);
      }
    });
  }

  addToCart(): void {
    if (this.menuItem) {
      this.cartService.addToCart(this.menuItem, this.quantity, this.specialInstructions);
      this.notificationService.success(`${this.menuItem.name} (x${this.quantity}) added to cart!`);
    }
  }

  incrementQuantity(): void {
    this.quantity++;
  }

  decrementQuantity(): void {
    if (this.quantity > 1) this.quantity--;
  }

  getEffectivePrice(): number {
    return this.menuItem ? this.menuService.getEffectivePrice(this.menuItem) : 0;
  }

  isInCart(): boolean {
    return this.menuItem ? this.cartService.isInCart(this.menuItem.id) : false;
  }

  generateStars(rating: number): number[] {
    return Array(5).fill(0).map((_, i) => i < Math.floor(rating) ? 1 : (i < rating ? 0.5 : 0));
  }
}
