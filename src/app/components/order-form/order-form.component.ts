import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatRadioModule } from '@angular/material/radio';
import { MatDividerModule } from '@angular/material/divider';
import { MatStepperModule } from '@angular/material/stepper';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { Observable } from 'rxjs';
import { CartItem, Customer, Address, PaymentMethod } from '../../models/models';
import { CartService } from '../../services/cart.service';
import { OrderService } from '../../services/order.service';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-order-form',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    ReactiveFormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatRadioModule,
    MatDividerModule,
    MatStepperModule,
    MatCheckboxModule
  ],
  templateUrl: './order-form.component.html',
  styleUrls: ['./order-form.component.scss']
})
export class OrderFormComponent implements OnInit {
  customerForm!: FormGroup;
  paymentForm!: FormGroup;

  cartItems$!: Observable<CartItem[]>;
  subtotal$!: Observable<number>;
  tax$!: Observable<number>;
  deliveryFee$!: Observable<number>;
  total$!: Observable<number>;

  isSubmitting = false;

  paymentMethods = [
    { value: PaymentMethod.CREDIT_CARD, label: 'Credit Card', icon: 'credit_card' },
    { value: PaymentMethod.DEBIT_CARD, label: 'Debit Card', icon: 'payment' },
    { value: PaymentMethod.PAYPAL, label: 'PayPal', icon: 'account_balance_wallet' },
    { value: PaymentMethod.CASH, label: 'Cash on Delivery', icon: 'local_atm' }
  ];

  usStates = ['AL','AK','AZ','AR','CA','CO','CT','DE','FL','GA','HI','ID','IL','IN','IA',
    'KS','KY','LA','ME','MD','MA','MI','MN','MS','MO','MT','NE','NV','NH','NJ','NM','NY',
    'NC','ND','OH','OK','OR','PA','RI','SC','SD','TN','TX','UT','VT','VA','WA','WV','WI','WY'];

  constructor(
    private fb: FormBuilder,
    private cartService: CartService,
    private orderService: OrderService,
    private notificationService: NotificationService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cartItems$ = this.cartService.getCartItems();
    this.subtotal$ = this.cartService.getSubtotal();
    this.tax$ = this.cartService.getTax();
    this.deliveryFee$ = this.cartService.getDeliveryFee();
    this.total$ = this.cartService.getTotal();

    this.customerForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^\+?[\d\s\-\(\)]{10,15}$/)]],
      street: ['', [Validators.required, Validators.minLength(5)]],
      city: ['', [Validators.required]],
      state: ['', [Validators.required]],
      zipCode: ['', [Validators.required, Validators.pattern(/^\d{5}(-\d{4})?$/)]],
      specialNotes: ['']
    });

    this.paymentForm = this.fb.group({
      paymentMethod: [PaymentMethod.CREDIT_CARD, Validators.required],
      cardNumber: [''],
      cardHolder: [''],
      expiryDate: [''],
      cvv: [''],
      agreeTerms: [false, Validators.requiredTrue]
    });

    this.paymentForm.get('paymentMethod')?.valueChanges.subscribe(method => {
      this.updatePaymentValidators(method);
    });

    this.updatePaymentValidators(PaymentMethod.CREDIT_CARD);
  }

  updatePaymentValidators(method: PaymentMethod): void {
    const cardFields = ['cardNumber', 'cardHolder', 'expiryDate', 'cvv'];
    const isCard = method === PaymentMethod.CREDIT_CARD || method === PaymentMethod.DEBIT_CARD;

    cardFields.forEach(field => {
      const control = this.paymentForm.get(field);
      if (isCard) {
        if (field === 'cardNumber') control?.setValidators([Validators.required, Validators.pattern(/^\d{16}$/)]);
        else if (field === 'cardHolder') control?.setValidators([Validators.required]);
        else if (field === 'expiryDate') control?.setValidators([Validators.required, Validators.pattern(/^(0[1-9]|1[0-2])\/\d{2}$/)]);
        else if (field === 'cvv') control?.setValidators([Validators.required, Validators.pattern(/^\d{3,4}$/)]);
      } else {
        control?.clearValidators();
      }
      control?.updateValueAndValidity();
    });
  }

  isCardPayment(): boolean {
    const method = this.paymentForm.get('paymentMethod')?.value;
    return method === PaymentMethod.CREDIT_CARD || method === PaymentMethod.DEBIT_CARD;
  }

  onSubmit(): void {
    if (this.customerForm.invalid || this.paymentForm.invalid) {
      this.customerForm.markAllAsTouched();
      this.paymentForm.markAllAsTouched();
      this.notificationService.error('Please fill in all required fields correctly.');
      return;
    }

    this.isSubmitting = true;

    const customer = new Customer(
      this.customerForm.value.firstName,
      this.customerForm.value.lastName,
      this.customerForm.value.email,
      this.customerForm.value.phone,
      new Address(
        this.customerForm.value.street,
        this.customerForm.value.city,
        this.customerForm.value.state,
        this.customerForm.value.zipCode
      )
    );

    const items = this.cartService.cartItems;
    const paymentMethod = this.paymentForm.value.paymentMethod;
    const specialNotes = this.customerForm.value.specialNotes;

    setTimeout(() => {
      const order = this.orderService.placeOrder(customer, items, paymentMethod, specialNotes);
      this.cartService.clearCart();
      this.isSubmitting = false;
      this.router.navigate(['/order-confirmation']);
    }, 1500);
  }

  getError(form: FormGroup, field: string): string {
    const control = form.get(field);
    if (control?.hasError('required')) return 'This field is required';
    if (control?.hasError('email')) return 'Please enter a valid email';
    if (control?.hasError('minlength')) return `Minimum ${control.errors?.['minlength']?.requiredLength} characters`;
    if (control?.hasError('pattern')) return 'Invalid format';
    return '';
  }
}
