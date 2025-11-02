import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, HttpClientModule, RouterModule, FormsModule],
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.css']
})
export class ProductDetailComponent implements OnInit {
  product: any = null;
  activeTab: string = 'info';
  reviews: any[] = [];
  selectedSize: string = '';
  selectedColor: string = '';
  quantity: number = 1;

  constructor(
    private http: HttpClient,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const productId = params['id'];
      this.fetchProductDetails(productId);
      this.fetchReviews(productId);
    });
  }

  fetchProductDetails(id: number): void {
    this.http.get<any>(`http://127.0.0.1:8000/api/detailed-view/${id}`).subscribe({
      next: (data) => {
        this.product = data;
      },
      error: (error) => {
        console.error('Error fetching product details:', error);
        // Redirect to error page or show error message
      }
    });
  }

  fetchReviews(productId: number): void {
    // In a real app, you would fetch reviews from your API
    this.reviews = []; // Empty array means no reviews
  }

  addToCart(): void {
    if (!this.selectedSize || !this.selectedColor) {
      alert('Please select size and color');
      return;
    }

    const cartItem = {
      productId: this.product.id,
      name: this.product.name,
      price: this.product.price,
      image: this.product.image,
      size: this.selectedSize,
      color: this.selectedColor,
      quantity: this.quantity
    };

    // In a real app, you would add to cart service or send to API
    console.log('Added to cart:', cartItem);
    alert('Product added to cart!');
  }

  buyNow(): void {
    this.addToCart();
    this.router.navigate(['/checkout']);
  }

  openReviewForm(): void {
    // In a real app, you would open a review form modal
    alert('Review form would open here');
  }
}