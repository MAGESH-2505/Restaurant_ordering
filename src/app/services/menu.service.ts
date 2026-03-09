import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, throwError, of } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';
import { MenuItem, Category } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class MenuService {
  private dataUrl = 'assets/data/db.json';
  private menuItemsSubject = new BehaviorSubject<MenuItem[]>([]);
  private categoriesSubject = new BehaviorSubject<Category[]>([]);

  menuItems$ = this.menuItemsSubject.asObservable();
  categories$ = this.categoriesSubject.asObservable();

  constructor(private http: HttpClient) {
    this.loadData();
  }

  private loadData(): void {
    this.http.get<{ menuItems: MenuItem[]; categories: Category[] }>(this.dataUrl)
      .pipe(
        catchError(error => {
          console.error('Error loading menu data:', error);
          return throwError(() => new Error('Failed to load menu data'));
        })
      )
      .subscribe(data => {
        this.menuItemsSubject.next(data.menuItems);
        this.categoriesSubject.next(data.categories);
      });
  }

  getMenuItems(): Observable<MenuItem[]> {
    return this.menuItems$;
  }

  getCategories(): Observable<Category[]> {
    return this.categories$;
  }

  getMenuItemById(id: number): Observable<MenuItem | undefined> {
    return this.menuItems$.pipe(
      map(items => items.find(item => item.id === id))
    );
  }

  getMenuItemsByCategory(categoryId: number): Observable<MenuItem[]> {
    return this.menuItems$.pipe(
      map(items => items.filter(item => item.categoryId === categoryId))
    );
  }

  getRecommendedItems(): Observable<MenuItem[]> {
    return this.menuItems$.pipe(
      map(items => items.filter(item => item.isRecommended))
    );
  }

  getDiscountedItems(): Observable<MenuItem[]> {
    return this.menuItems$.pipe(
      map(items => items.filter(item => item.isDiscounted))
    );
  }

  searchMenuItems(term: string): Observable<MenuItem[]> {
    return this.menuItems$.pipe(
      map(items => items.filter(item =>
        item.name.toLowerCase().includes(term.toLowerCase()) ||
        item.description.toLowerCase().includes(term.toLowerCase()) ||
        item.categoryName.toLowerCase().includes(term.toLowerCase())
      ))
    );
  }

  filterByPriceRange(min: number, max: number): Observable<MenuItem[]> {
    return this.menuItems$.pipe(
      map(items => items.filter(item => item.price >= min && item.price <= max))
    );
  }

  getEffectivePrice(item: MenuItem): number {
    return item.isDiscounted
      ? parseFloat((item.price * (1 - item.discountPercent / 100)).toFixed(2))
      : item.price;
  }
}
