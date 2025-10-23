// src/app/login/login.component.ts
import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Import FormsModule for ngModel
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule], // Add CommonModule and FormsModule here
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})

export class LoginComponent {
  // Properties to bind to the form inputs using ngModel
  email = '';
  password = '';
  error: string | null = null; // For displaying validation errors
  showPassword = signal(false); // ²For toggling password visibility

  // Inject Router to navigate after login
  constructor(private router: Router) {}

  async submit(): Promise<void> {
    this.error = null; // Clear previous errors

    // --- Simple Client-Side Validation ---
    if (!this.email || !this.password) {
      this.error = 'Please enter both email and password.';
      return;
    }
    if (this.password.length < 6) {
      this.error = 'Password must be at least 6 characters long.';
      return;
    }

    // --- Simulate Login Process ---
    // In a real app, you'd send email/password to a backend API here.
    // For now, we simulate a delay and then grant "access".

    await new Promise(resolve => setTimeout(resolve, 700)); // Simulate network delay

    // Simulate successful login by storing a flag. In a real app,
    // you'd store a JWT token or session identifier here.
    localStorage.setItem('demo_user_logged_in', 'true');

    // Navigate the user to the dashboard page
    this.router.navigate(['/dashboard']);
  }
}