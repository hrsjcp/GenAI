import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login-page.html',
  styleUrl: './login-page.css'
})
export class LoginPage {
  email = signal('');
  password = signal('');
  isLoading = signal(false);
  errorMessage = signal('');

  constructor(private router: Router) {}

  async login() {
    this.isLoading.set(true);
    this.errorMessage.set('');

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Navigate to chat page on successful login
      this.router.navigate(['/chat']);
    } catch (error) {
      this.errorMessage.set('Invalid email or password');
    } finally {
      this.isLoading.set(false);
    }
  }

  goToSignup() {
    this.router.navigate(['/signup']);
  }
}