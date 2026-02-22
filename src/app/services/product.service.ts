import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
  stock: number;
  badge?: string;
}

function fixProduct(p: Product): Product {
  return { ...p, image: p.image || '' };
}

@Injectable({ providedIn: 'root' })
export class ProductService {
  private apiUrl = `${environment.apiUrl}/products`;

  constructor(private http: HttpClient) {}

  getProducts(category?: string): Observable<Product[]> {
    const url =
      category && category !== 'all'
        ? `${this.apiUrl}?category=${category}`
        : this.apiUrl;
    return this.http
      .get<Product[]>(url)
      .pipe(map((products) => products.map(fixProduct)));
  }

  getProduct(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.apiUrl}/${id}`).pipe(map(fixProduct));
  }
}
