import { Routes } from '@angular/router';
import { CartGuard } from './guards/cart.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: 'home',
    loadComponent: () => import('./components/home/home.component').then(m => m.HomeComponent)
  },
  {
    path: 'menu',
    loadComponent: () => import('./components/menu-list/menu-list.component').then(m => m.MenuListComponent)
  },
  {
    path: 'menu/:id',
    loadComponent: () => import('./components/menu-detail/menu-detail.component').then(m => m.MenuDetailComponent)
  },
  {
    path: 'cart',
    loadComponent: () => import('./components/cart/cart.component').then(m => m.CartComponent)
  },
  {
    path: 'checkout',
    loadComponent: () => import('./components/order-form/order-form.component').then(m => m.OrderFormComponent),
    canActivate: [CartGuard]
  },
  {
    path: 'order-confirmation',
    loadComponent: () => import('./components/order-confirmation/order-confirmation.component').then(m => m.OrderConfirmationComponent)
  },
  {
    path: '**',
    redirectTo: 'home'
  }
];
