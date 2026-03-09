// MenuItem Model
export interface MenuItem {
  id: number;
  name: string;
  categoryId: number;
  categoryName: string;
  description: string;
  ingredients: string[];
  price: number;
  image: string;
  rating: number;
  isRecommended: boolean;
  isDiscounted: boolean;
  discountPercent: number;
  prepTime: string;
  calories: number;
  isVegetarian: boolean;
  isAvailable: boolean;
}

// Category Model
export interface Category {
  id: number;
  name: string;
  icon: string;
}

// Cart Item Model
export class CartItem {
  menuItem: MenuItem;
  quantity: number;
  specialInstructions: string;

  constructor(menuItem: MenuItem, quantity: number = 1, specialInstructions: string = '') {
    this.menuItem = menuItem;
    this.quantity = quantity;
    this.specialInstructions = specialInstructions;
  }

  get totalPrice(): number {
    const discountedPrice = this.menuItem.isDiscounted
      ? this.menuItem.price * (1 - this.menuItem.discountPercent / 100)
      : this.menuItem.price;
    return discountedPrice * this.quantity;
  }

  get unitPrice(): number {
    return this.menuItem.isDiscounted
      ? this.menuItem.price * (1 - this.menuItem.discountPercent / 100)
      : this.menuItem.price;
  }
}

// Customer Model
export class Customer {
  constructor(
    public firstName: string = '',
    public lastName: string = '',
    public email: string = '',
    public phone: string = '',
    public address: Address = new Address()
  ) {}

  get fullName(): string {
    return `${this.firstName} ${this.lastName}`;
  }
}

// Address Model
export class Address {
  constructor(
    public street: string = '',
    public city: string = '',
    public state: string = '',
    public zipCode: string = '',
    public country: string = 'USA'
  ) {}
}

// Order Model
export class Order {
  id: string;
  customer: Customer;
  items: CartItem[];
  orderDate: Date;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  subtotal: number;
  tax: number;
  deliveryFee: number;
  total: number;
  estimatedDelivery: string;
  specialNotes: string;

  constructor(
    customer: Customer,
    items: CartItem[],
    paymentMethod: PaymentMethod,
    specialNotes: string = ''
  ) {
    this.id = this.generateOrderId();
    this.customer = customer;
    this.items = items;
    this.orderDate = new Date();
    this.status = OrderStatus.PENDING;
    this.paymentMethod = paymentMethod;
    this.subtotal = this.calculateSubtotal();
    this.tax = parseFloat((this.subtotal * 0.08).toFixed(2));
    this.deliveryFee = this.subtotal >= 50 ? 0 : 5.99;
    this.total = parseFloat((this.subtotal + this.tax + this.deliveryFee).toFixed(2));
    this.estimatedDelivery = this.calculateDeliveryTime();
    this.specialNotes = specialNotes;
  }

  private generateOrderId(): string {
    return 'ORD-' + Date.now().toString(36).toUpperCase();
  }

  private calculateSubtotal(): number {
    return parseFloat(this.items.reduce((sum, item) => sum + item.totalPrice, 0).toFixed(2));
  }

  private calculateDeliveryTime(): string {
    const now = new Date();
    now.setMinutes(now.getMinutes() + 35);
    return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }
}

// Enums
export enum OrderStatus {
  PENDING = 'Pending',
  CONFIRMED = 'Confirmed',
  PREPARING = 'Preparing',
  READY = 'Ready',
  DELIVERED = 'Delivered',
  CANCELLED = 'Cancelled'
}

export enum PaymentMethod {
  CREDIT_CARD = 'Credit Card',
  DEBIT_CARD = 'Debit Card',
  CASH = 'Cash on Delivery',
  PAYPAL = 'PayPal'
}

// Filter Model
export interface MenuFilter {
  categoryId: number | null;
  searchTerm: string;
  minPrice: number | null;
  maxPrice: number | null;
  vegetarianOnly: boolean;
  sortBy: SortOption;
}

export enum SortOption {
  DEFAULT = 'default',
  PRICE_ASC = 'price_asc',
  PRICE_DESC = 'price_desc',
  RATING = 'rating',
  NAME = 'name'
}
