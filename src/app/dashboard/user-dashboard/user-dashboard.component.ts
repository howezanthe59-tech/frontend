import { Component, OnInit } from '@angular/core';
import { AuthService, User } from '../../services/auth.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-user-dashboard',
  templateUrl: './user-dashboard.component.html',
  styleUrls: ['./user-dashboard.component.css']
})
export class UserDashboardComponent implements OnInit {
  currentUser: User | null = null;
  cartCount = 0;

  constructor(private authService: AuthService, private cartService: CartService) {}

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();
    this.cartService.cartItems$.subscribe(() => {
      this.cartCount = this.cartService.getCartCount();
    });
  }
}
