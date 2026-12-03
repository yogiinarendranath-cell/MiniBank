
import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="login-wrap">
      <div class="login-card">

        <a routerLink="/" class="back-button">
          ← Back to Home
        </a>

        <h1>MiniBank</h1>
        <p class="subtitle">Sign in to your account</p>

        <form (ngSubmit)="onSubmit()">
          <label>
            Email
            <input type="email" [(ngModel)]="email" name="email" required autocomplete="email" />
          </label>

          <label>
            Password
            <input type="password" [(ngModel)]="password" name="password" required autocomplete="current-password" />
          </label>

          <button type="submit" [disabled]="loading()">
            {{ loading() ? 'Signing in…' : 'Sign in' }}
          </button>

          @if (error()) {
            <p class="error">{{ error() }}</p>
          }
        </form>

        <p class="hint">
          Demo: <strong>narendra@test.com</strong> / <strong>password123</strong>
        </p>
      </div>
    </div>
  `,
  styles: [`
    .login-wrap {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
      font-family: system-ui, -apple-system, sans-serif;
    }

    .login-card {
      background: #fff;
      padding: 2.5rem;
      border-radius: 12px;
      width: 380px;
      box-shadow: 0 20px 60px rgba(0,0,0,0.4);
    }

    .back-button {
      display: inline-block;
      margin-bottom: 1.5rem;
      padding: 0.6rem 0.9rem;
      background: #f1f5f9;
      color: #1e40af;
      text-decoration: none;
      border-radius: 8px;
      font-size: 0.85rem;
      font-weight: 600;
      transition: background 0.2s;
    }

    .back-button:hover {
      background: #dbeafe;
    }

    h1 { margin: 0 0 0.25rem; color: #0f172a; font-size: 1.8rem; }
    .subtitle { margin: 0 0 1.5rem; color: #64748b; font-size: 0.9rem; }
    form { display: flex; flex-direction: column; gap: 1rem; }

    label {
      display: flex;
      flex-direction: column;
      gap: 0.35rem;
      font-size: 0.85rem;
      color: #334155;
      font-weight: 500;
    }

    input {
      padding: 0.65rem 0.75rem;
      border: 1px solid #cbd5e1;
      border-radius: 8px;
      font-size: 0.95rem;
      outline: none;
      transition: border-color 0.15s;
    }

    input:focus { border-color: #3b82f6; }

    button {
      padding: 0.75rem;
      background: #3b82f6;
      color: #fff;
      border: none;
      border-radius: 8px;
      font-weight: 600;
      font-size: 0.95rem;
      cursor: pointer;
      transition: background 0.15s;
    }

    button:hover:not(:disabled) { background: #2563eb; }
    button:disabled { opacity: 0.6; cursor: not-allowed; }
    .error { color: #dc2626; font-size: 0.85rem; margin: 0; }
    .hint { margin-top: 1.5rem; font-size: 0.78rem; color: #94a3b8; text-align: center; }
  `]
})
export class LoginPage {
  email = 'narendra@test.com';
  password = 'password123';
  loading = signal(false);
  error = signal<string | null>(null);

  constructor(private auth: AuthService, private router: Router) {}

  onSubmit() {
    this.error.set(null);
    this.loading.set(true);
    this.auth.login({ email: this.email, password: this.password }).subscribe({
      next: () => {
        this.loading.set(false);
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.loading.set(false);
        this.error.set(err?.error?.message ?? 'Login failed. Check your credentials.');
      }
    });
  }
}
