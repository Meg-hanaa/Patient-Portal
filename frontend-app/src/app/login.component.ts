import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ApiService } from './api.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  imports: [FormsModule, CommonModule],
  standalone: true,
  styles: [`
    .login-container {
      min-height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    }
    
    .login-card {
      background: white;
      border-radius: 12px;
      padding: 40px;
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
      width: 100%;
      max-width: 400px;
      text-align: center;
    }
    
    .user-icon {
      width: 60px;
      height: 60px;
      background: #4285f4;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto 24px;
    }
    
    .portal-title {
      font-size: 28px;
      font-weight: 600;
      color: #333;
      margin: 0 0 8px;
    }
    
    .portal-subtitle {
      color: #666;
      font-size: 14px;
      margin: 0 0 32px;
    }
    
    .error-message {
      background: #fef2f2;
      border: 1px solid #fecaca;
      color: #dc2626;
      padding: 12px;
      border-radius: 8px;
      margin-bottom: 24px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
    }
    
    .error-icon {
      font-size: 16px;
    }
    
    .login-form {
      margin-bottom: 32px;
    }
    
    .form-group {
      margin-bottom: 20px;
      text-align: left;
    }
    
    .form-group label {
      display: block;
      font-weight: 500;
      color: #333;
      margin-bottom: 8px;
      font-size: 14px;
    }
    
    .form-input {
      width: 100%;
      padding: 12px 16px;
      border: 1px solid #ddd;
      border-radius: 8px;
      font-size: 16px;
      transition: border-color 0.2s, box-shadow 0.2s;
      box-sizing: border-box;
    }
    
    .form-input:focus {
      outline: none;
      border-color: #4285f4;
      box-shadow: 0 0 0 3px rgba(66, 133, 244, 0.1);
    }
    
    .sign-in-btn {
      width: 100%;
      background: #333;
      color: white;
      border: none;
      padding: 14px;
      border-radius: 8px;
      font-size: 16px;
      font-weight: 500;
      cursor: pointer;
      transition: background-color 0.2s;
    }
    
    .sign-in-btn:hover {
      background: #222;
    }
    
    .demo-credentials {
      background: #f8f9ff;
      border: 1px solid #e3e8ff;
      border-radius: 8px;
      padding: 16px;
      text-align: left;
    }
    
    .demo-title {
      font-weight: 600;
      color: #4285f4;
      margin: 0 0 8px;
      font-size: 14px;
    }
    
    .demo-info {
      color: #4285f4;
      margin: 4px 0;
      font-size: 13px;
    }
  `]
})
export class LoginComponent {
  errorMessage: string = '';
  username = '';
  password = '';
  error = '';

  constructor(private api: ApiService) {}

  login() {
    // Clear any previous errors
    this.error = '';
    
    // Validate credentials before making API call
    if (this.username !== 'test' || this.password !== '1234') {
      this.error = 'Invalid credentials. Please use username: test and password: 1234';
      return;
    }
    
    this.api.login({ username: this.username, password: this.password }).subscribe({
      next: (res: any) => {
        localStorage.setItem('token', res.token);
        window.location.href = '/dashboard'; // Simple navigation
      },
      error: (err) => {
        console.error('Login error:', err);
        if (err.status === 401) {
          this.error = 'Invalid credentials. Please use username: test and password: 1234';
        } else if (err.status === 0) {
          this.error = 'Cannot connect to server. Please check if the backend is running.';
        } else {
          this.error = 'Login failed. Please try again.';
        }
      }
    });
  }
} 
