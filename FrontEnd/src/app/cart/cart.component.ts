// cart.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

interface CartItem {
  id: number;
  product: {
    id: number;
    name: string;
    price: number;
    size: string;
    colour: string;
    image: string;
  };
  quantity: number;
  order_status: string;
}

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cart.component.html'
})
export class CartComponent implements OnInit {
  cartItems: CartItem[] = [];
  loading = true;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadCart();
  }

  loadCart() {
    this.loading = true;
    this.http.get<CartItem[]>('http://127.0.0.1:8000/api/cart/', {
      headers: { Authorization: `Bearer ${localStorage.getItem('access')}` }
    }).subscribe({
      next: (data) => {
        this.cartItems = data;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  updateQuantity(item: CartItem) {
    this.http.put(`http://127.0.0.1:8000/api/cart/${item.id}/`, 
      { quantity: item.quantity }, 
      { headers: { Authorization: `Bearer ${localStorage.getItem('access')}` } }
    ).subscribe(() => this.loadCart());
  }

  removeItem(item: CartItem) {
    this.http.delete(`http://127.0.0.1:8000/api/cart/${item.id}/`, {
      headers: { Authorization: `Bearer ${localStorage.getItem('access')}` }
    }).subscribe(() => this.loadCart());
  }

  buyNow() {
    // You handle redirect logic later
    window.location.href = '#';
  }

  get totalPrice() {
    return this.cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  }
}
