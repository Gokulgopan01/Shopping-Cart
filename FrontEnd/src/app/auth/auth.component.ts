import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './auth.component.html',
  styleUrl: './auth.component.css'
})
export class AuthComponent {
  loginData = { user_email: '', password: '' };
  registerData = {user_name: '', user_email: '', password: '' };

  constructor(private http: HttpClient,  private router: Router) {}

  login() {
    this.http.post('http://127.0.0.1:8000/api/auth/login/', this.loginData)
      .subscribe({
        next: (response) => {
          console.log('Login success:', response);
          this.router.navigate(['/home']);
        },
        error: (err) => {
          console.error('Login error:', err);
          alert('Invalid email or password');
        }
      });
  }

  register() {
    this.http.post('http://127.0.0.1:8000/api/auth/register/', this.registerData).subscribe(
      {next: (response) => console.log('Resistration success', response),
        error: (err) => console.error('Registration error:', err)
      }
    )
  }

}
