import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
@Component({
  selector: 'app-signup-page',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './signup-page.html',
  styleUrl: './signup-page.css'
})
export class SignupPage {
  name = signal('');
  email = signal('');
  password = signal('');
  confirmPassword = signal('');
  isLoading = signal(false);
  errorMessage = signal('');

  constructor(private router: Router) {}

  async signup() {
    this.isLoading.set(true);
    this.errorMessage.set('');

    try {
      // Validate passwords match
      if (this.password() !== this.confirmPassword()) {
        throw new Error('Passwords do not match');
      }

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Navigate to login page after successful signup
      this.router.navigate(['/login']);
    } catch (error) {
      this.errorMessage.set(error instanceof Error ? error.message : 'Registration failed');
    } finally {
      this.isLoading.set(false);
    }
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }
}