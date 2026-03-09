# 🍕 La Bella Cucina — Restaurant Menu & Ordering System

A full-featured Angular 17 restaurant ordering application built with TypeScript and Angular Material.

---

## 📦 Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | Angular 17 (Standalone Components) |
| Language | TypeScript 5.2 |
| UI Library | Angular Material 17 |
| State | RxJS BehaviorSubject |
| Forms | Reactive Forms + Template-driven |
| HTTP | Angular HttpClient |
| Mock API | Static JSON / JSON Server compatible |
| Styles | SCSS |

---

## 🚀 Setup & Run

### Prerequisites
- Node.js >= 18.x
- Angular CLI >= 17.x

```bash
npm install -g @angular/cli
```

### Installation

```bash
cd restaurant-ordering-system
npm install
```

### Development Server

```bash
ng serve
```
Open: [http://localhost:4200](http://localhost:4200)

### Build

```bash
ng build --configuration=production
```

### Optional: Run JSON Server (mock REST API)

```bash
npm install -g json-server
json-server --watch src/assets/data/db.json --port 3000
```

---

## 🗂️ Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── navbar/            # App-wide navigation
│   │   ├── home/              # Landing page with hero + featured items
│   │   ├── menu-list/         # Full menu with filters + search
│   │   ├── menu-detail/       # Individual item detail page
│   │   ├── cart/              # Cart management
│   │   ├── order-form/        # Multi-step checkout (reactive forms)
│   │   └── order-confirmation/ # Post-order confirmation + tracking
│   ├── services/
│   │   ├── menu.service.ts    # Menu data + filtering
│   │   ├── cart.service.ts    # Cart state management
│   │   ├── order.service.ts   # Order placement
│   │   └── notification.service.ts # Snackbar notifications
│   ├── models/
│   │   └── models.ts          # TypeScript classes/interfaces
│   ├── guards/
│   │   └── cart.guard.ts      # Route guard for checkout
│   ├── interceptors/
│   │   └── error.interceptor.ts # HTTP error handling
│   ├── pipes/
│   │   └── menu-filter.pipe.ts # Custom filter/sort pipes
│   ├── directives/
│   │   └── highlight.directive.ts # Custom highlight directives
│   ├── app.routes.ts          # Route config with lazy loading
│   ├── app.config.ts          # App providers config
│   └── app.component.ts       # Root component
├── assets/
│   └── data/
│       └── db.json            # Menu + categories mock data
├── environments/
│   └── environment.ts
├── index.html
├── main.ts
└── styles.scss
```

---

## 🎯 Features Implemented

### Angular Architecture
- ✅ Standalone components (Angular 17)
- ✅ Lazy-loaded routes
- ✅ Route guards (CartGuard)
- ✅ Dynamic route parameters (`/menu/:id`)
- ✅ HTTP Interceptor for error handling

### Components
- ✅ `NavbarComponent` — sticky navigation with live cart badge
- ✅ `HomeComponent` — hero section, features, recommended items
- ✅ `MenuListComponent` — grid with search, category filter, price range, veg toggle, sort
- ✅ `MenuDetailComponent` — full item detail with quantity selector
- ✅ `CartComponent` — item management, free delivery progress, summary
- ✅ `OrderFormComponent` — multi-step stepper with reactive form validation
- ✅ `OrderConfirmationComponent` — order tracking timeline, full summary

### TypeScript Models
- `MenuItem` interface
- `Category` interface
- `CartItem` class (with computed `totalPrice`)
- `Customer` class (with `fullName` getter)
- `Address` class
- `Order` class (auto-calculates tax, delivery, total)
- `OrderStatus` enum
- `PaymentMethod` enum
- `SortOption` enum

### Services
- `MenuService` — loads menu data via HttpClient, provides observables and filtering methods
- `CartService` — full BehaviorSubject-based cart state (add, remove, update, clear, totals)
- `OrderService` — places orders, stores current order for confirmation page
- `NotificationService` — snackbar success/error/info/warning

### Forms & Validation
- Reactive form in checkout with `FormBuilder` + `Validators`
- Dynamic card field validators based on payment method
- Custom validation messages
- `agreeTerms` checkbox required
- Multi-step stepper (delivery info → payment)

### Custom Pipes
- `FilterByCategoryPipe` — filter menu by category
- `FilterByPricePipe` — filter by min/max price
- `SearchFilterPipe` — full-text search
- `SortMenuItemsPipe` — sort by price, rating, or name
- `VegetarianFilterPipe` — filter to veg items
- `EffectivePricePipe` — compute discounted price

### Custom Directives
- `HighlightRecommendedDirective` — orange border on recommended items
- `HighlightDiscountDirective` — adds discount CSS class

### Angular Material Components
- MatToolbar, MatButton, MatIcon, MatBadge
- MatCard, MatChips, MatDivider
- MatFormField, MatInput, MatSelect, MatRadio, MatCheckbox
- MatStepper, MatProgressBar, MatProgressSpinner
- MatSlideToggle, MatTooltip
- MatSnackBar (via NotificationService)

---

## 🌐 Routes

| Path | Component | Guard |
|------|-----------|-------|
| `/` | → redirect to `/home` | — |
| `/home` | HomeComponent | — |
| `/menu` | MenuListComponent | — |
| `/menu/:id` | MenuDetailComponent | — |
| `/cart` | CartComponent | — |
| `/checkout` | OrderFormComponent | CartGuard |
| `/order-confirmation` | OrderConfirmationComponent | — |

---

## 🧩 Component Hierarchy

```
AppComponent
└── NavbarComponent
└── RouterOutlet
    ├── HomeComponent
    ├── MenuListComponent
    ├── MenuDetailComponent
    ├── CartComponent
    ├── OrderFormComponent
    └── OrderConfirmationComponent
```

---

## 💡 Key Design Decisions

1. **BehaviorSubject for cart state** — reactive, no need for NgRx for this scale
2. **Standalone components** — modern Angular 17 approach, no NgModules
3. **Lazy loading** — all routes use `loadComponent()` for performance
4. **Pipes over service methods in templates** — filter/sort logic stays in templates cleanly
5. **JSON asset file** — works without a backend, easy to switch to real API

---

## 📸 Screenshots

The app includes:
- A visually rich landing page with hero section and featured dishes
- A full menu with sidebar filters (category, search, price, vegetarian, sort)
- Detailed item pages with ingredients, nutrition info
- A cart with free delivery progress indicator
- A 2-step checkout with full reactive form validation
- An order confirmation page with step-by-step status tracker
