import { Pipe, PipeTransform } from '@angular/core';
import { MenuItem } from '../models/models';

// Filter by category pipe
@Pipe({
  name: 'filterByCategory',
  standalone: true
})
export class FilterByCategoryPipe implements PipeTransform {
  transform(items: MenuItem[], categoryId: number | null): MenuItem[] {
    if (!items || categoryId === null || categoryId === 0) {
      return items;
    }
    return items.filter(item => item.categoryId === categoryId);
  }
}

// Filter by price range pipe
@Pipe({
  name: 'filterByPrice',
  standalone: true
})
export class FilterByPricePipe implements PipeTransform {
  transform(items: MenuItem[], minPrice: number | null, maxPrice: number | null): MenuItem[] {
    if (!items) return items;
    return items.filter(item => {
      const price = item.isDiscounted ? item.price * (1 - item.discountPercent / 100) : item.price;
      const minOk = minPrice === null || price >= minPrice;
      const maxOk = maxPrice === null || price <= maxPrice;
      return minOk && maxOk;
    });
  }
}

// Search filter pipe
@Pipe({
  name: 'searchFilter',
  standalone: true
})
export class SearchFilterPipe implements PipeTransform {
  transform(items: MenuItem[], term: string): MenuItem[] {
    if (!items || !term || term.trim() === '') return items;
    const lower = term.toLowerCase().trim();
    return items.filter(item =>
      item.name.toLowerCase().includes(lower) ||
      item.description.toLowerCase().includes(lower) ||
      item.categoryName.toLowerCase().includes(lower) ||
      item.ingredients.some(ing => ing.toLowerCase().includes(lower))
    );
  }
}

// Sort pipe
@Pipe({
  name: 'sortMenuItems',
  standalone: true
})
export class SortMenuItemsPipe implements PipeTransform {
  transform(items: MenuItem[], sortBy: string): MenuItem[] {
    if (!items) return items;
    const sorted = [...items];
    switch (sortBy) {
      case 'price_asc':
        return sorted.sort((a, b) => a.price - b.price);
      case 'price_desc':
        return sorted.sort((a, b) => b.price - a.price);
      case 'rating':
        return sorted.sort((a, b) => b.rating - a.rating);
      case 'name':
        return sorted.sort((a, b) => a.name.localeCompare(b.name));
      default:
        return sorted;
    }
  }
}

// Effective price pipe (accounts for discounts)
@Pipe({
  name: 'effectivePrice',
  standalone: true
})
export class EffectivePricePipe implements PipeTransform {
  transform(item: MenuItem): number {
    return item.isDiscounted
      ? parseFloat((item.price * (1 - item.discountPercent / 100)).toFixed(2))
      : item.price;
  }
}

// Vegetarian filter pipe
@Pipe({
  name: 'vegetarianFilter',
  standalone: true
})
export class VegetarianFilterPipe implements PipeTransform {
  transform(items: MenuItem[], vegetarianOnly: boolean): MenuItem[] {
    if (!items || !vegetarianOnly) return items;
    return items.filter(item => item.isVegetarian);
  }
}
