import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, NavigationEnd } from '@angular/router';
import { RouterOutlet } from '@angular/router';
import { RouterLink } from '@angular/router';
import { filter } from 'rxjs';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet , RouterLink],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'ecommerce-frontend';

  menuOpen = false;
  cartItemCount = 0; 
  showNav = true;

  constructor(private router: Router) {
    this.router.events.pipe(filter(event => event instanceof NavigationEnd))
    .subscribe((event:any) => {
      this.showNav = event.url !== '/product/' && event.url !== '/cart';
  });
}
  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }
}