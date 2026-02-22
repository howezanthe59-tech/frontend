import { Component, OnInit } from '@angular/core';
import { CartService, CartItem } from '../../services/cart.service';
import { AuthService } from '../../services/auth.service';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {
  cartItems: CartItem[] = [];
  total = 0;
  orderPlaced = false;
  loading = false;

  constructor(
    private cartService: CartService,
    private authService: AuthService,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    this.cartService.cartItems$.subscribe(items => {
      this.cartItems = items;
      this.total = this.cartService.getTotal();
    });
  }

  updateQuantity(productId: number, qty: number): void {
    this.cartService.updateQuantity(productId, qty);
  }

  removeItem(productId: number): void {
    this.cartService.removeFromCart(productId);
  }

  checkout(): void {
    if (this.cartItems.length === 0) return;
    this.loading = true;
    const payload = {
      items: this.cartItems.map(i => ({
        product_id: i.product.id,
        quantity: i.quantity,
        price: i.product.price
      })),
      total_amount: this.total
    };
    this.http.post(`${environment.apiUrl}/orders`, payload).subscribe({
      next: () => {
        this.cartService.clearCart();
        this.orderPlaced = true;
        this.loading = false;
      },
      error: () => { this.loading = false; }
    });
  }
}
