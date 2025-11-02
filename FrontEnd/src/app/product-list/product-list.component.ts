import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, HttpClientModule, RouterModule, FormsModule],
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit {
  products: any[] = [];
  filteredProducts: any[] = [];
  filters = {priceMax: 100,color: '',size: ''};
  isLoading = true;
  mobileMenuOpen = false;
  filtersOpen = false;

  constructor(private http: HttpClient, private router: Router) {}

  ngOnInit(): void {
    this.fetchProducts();
  }

  fetchProducts(): void {
    this.http.get<any[]>('http://127.0.0.1:8000/api/view-products/').subscribe({
      next: (data) => {
        this.products = data;
        this.filteredProducts = [...this.products];
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Exception occured  fetching products:',error);
        this.isLoading = false;
      }
    });
  }

  applyFilters(): void {
    this.filteredProducts = this.products.filter(product => {
      const priceMatch = product.price <= this.filters.priceMax;
      const colorMatch = !this.filters.color || product.colour.toLowerCase().includes(this.filters.color.toLowerCase());
      const sizeMatch = !this.filters.size || product.size.toLowerCase().includes(this.filters.size.toLowerCase());
      return priceMatch && colorMatch && sizeMatch;
    });
  }

  viewProductDetails(id: number): void {
    this.router.navigate(['/product', id]);
  }

  addToCart(product: any): void {
    // Implement cart functionality here
    console.log('Added to cart:', product);
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
    if (this.mobileMenuOpen) this.filtersOpen = false;
  }

  toggleFilters() {
  this.filtersOpen = !this.filtersOpen;
}
}