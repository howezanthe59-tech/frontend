import { Component, OnInit } from '@angular/core';
import { ProductService, Product } from '../../services/product.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
})
export class HomeComponent implements OnInit {
  bestSellers: Product[] = [];
  loading = true;
  addedProductId: number | null = null;

  constructor(
    private productService: ProductService,
    private cartService: CartService,
  ) {}

  ngOnInit(): void {
    this.productService.getProducts().subscribe({
      next: (products) => {
        this.bestSellers = products
          .filter((p) => p.badge === 'Bestseller')
          .slice(0, 3);
        this.loading = false;
      },
      error: () => {
        this.bestSellers = [
          {
            id: 1,
            name: 'One Love Backpack',
            price: 89.99,
            description:
              'A vibrant backpack featuring the Jamaican flag colors with a crowned lion emblem and the words “JAMAICA ONE LOVE,',
            image: 'assets/images/bag pack.jpeg',
            category: 'bags',
            stock: 30,
            badge: 'Bestseller',
          },
          {
            id: 4,
            name: 'Jamaica Long-sleeve Shirt',
            price: 40.99,
            description: 'Lightweight cotton shirt with Jamaican colours.',
            image: 'assets/images/Image_fx.png 9.jpeg',
            category: 'shirts',
            stock: 50,
            badge: 'Bestseller',
          },
          {
            id: 7,
            name: 'Jamaica Heritage Bandana',
            price: 64.99,
            description:
              'Carry the spirit of the island with this piece, celebrating the deep roots.',
            image: 'assets/images/bandana2.jpeg',
            category: 'bandana',
            stock: 60,
            badge: 'Bestseller',
          },
        ];
        this.loading = false;
      },
    });
  }

  addToCart(product: Product): void {
    this.cartService.addToCart(product);
    this.addedProductId = product.id;
    setTimeout(() => {
      this.addedProductId = null;
    }, 2000);
  }
}
