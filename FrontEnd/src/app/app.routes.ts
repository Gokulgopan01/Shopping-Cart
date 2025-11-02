import { Routes } from '@angular/router';
import { ProductListComponent } from './product-list/product-list.component';
import { ProductDetailComponent } from './product-detail/product-detail.component';
import { HomeComponent } from './home/home.component';
import { AuthComponent } from './auth/auth.component';
import { CartComponent } from './cart/cart.component';  // 👈 import cart

export const routes: Routes = [
  { path: 'home', component: HomeComponent },  
  { path: 'product', component: ProductListComponent },
  { path: 'product/:id', component: ProductDetailComponent },
  { path: 'cart', component: CartComponent },   // 👈 new route
  { path: '', component: HomeComponent }
];
