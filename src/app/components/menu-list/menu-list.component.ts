import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatBadgeModule } from '@angular/material/badge';
import { Subject, combineLatest } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { MenuItem, Category, SortOption } from '../../models/models';
import { MenuService } from '../../services/menu.service';
import { CartService } from '../../services/cart.service';
import { NotificationService } from '../../services/notification.service';
import { FilterByCategoryPipe, FilterByPricePipe, SearchFilterPipe, SortMenuItemsPipe, VegetarianFilterPipe } from '../../pipes/menu-filter.pipe';
import { HighlightRecommendedDirective } from '../../directives/highlight.directive';
import { HighlightDiscountDirective } from '../../directives/highlight.directive';

@Component({
  selector: 'app-menu-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    FormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatSlideToggleModule,
    MatProgressSpinnerModule,
    MatTooltipModule,
    MatBadgeModule,
    FilterByCategoryPipe,
    FilterByPricePipe,
    SearchFilterPipe,
    SortMenuItemsPipe,
    VegetarianFilterPipe,
    HighlightRecommendedDirective,
    HighlightDiscountDirective
  ],
  templateUrl: './menu-list.component.html',
  styleUrls: ['./menu-list.component.scss']
})
export class MenuListComponent implements OnInit, OnDestroy {
  menuItems: MenuItem[] = [];
  categories: Category[] = [];
  isLoading = true;

  selectedCategoryId: number = 0;
  searchTerm: string = '';
  sortBy: string = SortOption.DEFAULT;
  vegetarianOnly: boolean = false;
  minPrice: number | null = null;
  maxPrice: number | null = null;

  sortOptions = [
    { value: SortOption.DEFAULT, label: 'Default' },
    { value: SortOption.PRICE_ASC, label: 'Price: Low to High' },
    { value: SortOption.PRICE_DESC, label: 'Price: High to Low' },
    { value: SortOption.RATING, label: 'Top Rated' },
    { value: SortOption.NAME, label: 'Name A-Z' }
  ];

  private destroy$ = new Subject<void>();

  constructor(
    private menuService: MenuService,
    private cartService: CartService,
    private notificationService: NotificationService
  ) {}

  ngOnInit(): void {
    combineLatest([
      this.menuService.getMenuItems(),
      this.menuService.getCategories()
    ]).pipe(takeUntil(this.destroy$))
      .subscribe(([items, categories]) => {
        this.menuItems = items;
        this.categories = categories;
        this.isLoading = false;
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  selectCategory(categoryId: number): void {
    this.selectedCategoryId = categoryId;
  }

  addToCart(item: MenuItem, event: Event): void {
    event.stopPropagation();
    this.cartService.addToCart(item);
    this.notificationService.success(`${item.name} added to cart!`);
  }

  isInCart(itemId: number): boolean {
    return this.cartService.isInCart(itemId);
  }

  getItemQuantity(itemId: number): number {
    return this.cartService.getItemQuantity(itemId);
  }

  getEffectivePrice(item: MenuItem): number {
    return this.menuService.getEffectivePrice(item);
  }

  clearFilters(): void {
    this.searchTerm = '';
    this.selectedCategoryId = 0;
    this.sortBy = SortOption.DEFAULT;
    this.vegetarianOnly = false;
    this.minPrice = null;
    this.maxPrice = null;
  }

  trackByFn(index: number, item: MenuItem): number {
    return item.id;
  }
}
