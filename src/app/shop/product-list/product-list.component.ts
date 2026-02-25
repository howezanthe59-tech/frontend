import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService, Product } from '../../services/product.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css'],
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  loading = true;
  selectedCategory = 'all';
  addedProductId: number | null = null;
  viewMode: 'grid' | 'list' = 'grid';

  categories = [
    { value: 'all', label: 'All', icon: '🛍️' },
    { value: 'bags', label: 'Bags', icon: '🎒' },
    { value: 'shirts', label: 'Shirts', icon: '👕' },
    { value: 'bandana', label: 'Bandanas', icon: '🧣' },
  ];

  private fallbackProducts: Product[] = [
    {
      id: 1,
      name: 'One Love Backpack',
      price: 89.99,
      description:
        "A vibrant backpack featuring the Jamaican flag colors with a crowned lion emblem and the words “JAMAICA ONE LOVE,",
      image:
        'assets/images/bagpack.webp',
      category: 'bags',
      stock: 30,
      badge: 'Bestseller',
    },
    {
      id: 2,
      name: 'Rasta Bag',
      price: 54.99,
      description:
        'Handwoven bag in red, gold, and green. Perfect for daily use.',
      image:
        'assets/images/rastabag.webp',
      category: 'bags',
      stock: 25,
      badge: undefined,
    },
    {
      id: 3,
      name: 'Real JamDown',
      price: 34.99,
      description: 'Eco-friendly bag with authentic Jamaican artwork.',
      image:
        'assets/images/onestrap.webp',
      category: 'bags',
      stock: 40,
      badge: 'New',
    },
    {
      id: 4,
      name: 'Jamaica Long-sleeve Shirt',
      price: 40.99,
      description:
        'Lightweight cotton shirt with Jamaican colours.',
      image:
        'assets/images/longshirt.webp',
      category: 'shirts',
      stock: 50,
      badge: 'Bestseller',
    },
    {
      id: 5,
      name: 'Bob Marley Tribute Shirt',
      price: 59.99,
      description: 'Premium reggae inspired graphic tee, 100% organic cotton.',
      image:
        'assets/images/Bobshirt.webp',
      category: 'shirts',
      stock: 35,
      badge: undefined,
    },
    {
      id: 6,
      name: 'Yardie Pride Shirt',
      price: 24.99,
      description: 'Casual shirt celebrating Jamaican culture and pride. Soft jersey knit fabric and a relaxed fit',
      image:
        'assets/images/Maarina.webp',
      category: 'shirts',
      stock: 45,
      badge: 'New',
    },
    {
      id: 7,
      name: 'Jamaica Heritage Bandana',
      price: 64.99,
      description:'Carry the spirit of the island with this piece, celebrating the deep roots.',
      image:
        'assets/images/bandana2.webp',
      category: 'bandana',
      stock: 60,
      badge: 'Bestseller',
    },
    {
      id: 8,
      name: 'Jamaica Dress',
      price: 20.99,
      description: 'A vibrant, festive dress featuring the bold green, gold, and black of the Jamaican flag, designed for dance and Independence Day events.',
      image:
        'assets/images/bandana.webp',
      category: 'bandana',
      stock: 55,
      badge: undefined,
    },
    {
      id: 9,
      name: 'One Love Bandana',
      price: 11.99,
      description: 'A classic, lightweight button-down in Jamaica’s iconic red madras plaid perfect for Heritage celebrations and cultural pride',
      image:
        'assets/images/bandana3.webp',
      category: 'bandana',
      stock: 70,
      badge: undefined,
    },
  ];

  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private route: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      if (params['category']) this.selectedCategory = params['category'];
      this.loadProducts();
    });
  }

  loadProducts(): void {
    this.loading = true;
    this.productService.getProducts().subscribe({
      next: (products) => {
        this.products = products;
        this.filterProducts();
        this.loading = false;
      },
      error: () => {
        this.products = this.fallbackProducts;
        this.filterProducts();
        this.loading = false;
      },
    });
  }

  filterProducts(): void {
    this.filteredProducts =
      this.selectedCategory === 'all'
        ? this.products
        : this.products.filter((p) => p.category === this.selectedCategory);
  }

  selectCategory(category: string): void {
    this.selectedCategory = category;
    this.filterProducts();
  }

  addToCart(product: Product): void {
    this.cartService.addToCart(product);
    this.addedProductId = product.id;
    setTimeout(() => {
      this.addedProductId = null;
    }, 2000);
  }
}
