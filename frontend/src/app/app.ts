import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from './core/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    @if (auth.isLoggedIn()) {
      <div class="shell">
        <aside class="sidebar">
          <div class="brand">
            <span class="logo">MB</span>
            <span class="brand-name">MiniBank</span>
          </div>
          <nav>
            <a routerLink="/dashboard" routerLinkActive="active">Dashboard</a>
            <a routerLink="/transfer" routerLinkActive="active">Transfer</a>
            <a routerLink="/history" routerLinkActive="active">History</a>
          </nav>
          <div class="user-block">
            <p class="user-name">{{ userName() }}</p>
            <p class="user-email">{{ userEmail() }}</p>
            <button class="logout" (click)="logout()">Sign out</button>
          </div>
        </aside>
        <main class="content">
          <router-outlet />
        </main>
      </div>
    } @else {
      <router-outlet />
    }
  `,
  styles: [`
    :host { display: block; font-family: system-ui, -apple-system, sans-serif; }
    .shell {
      display: grid;
      grid-template-columns: 240px 1fr;
      min-height: 100vh;
      background: #f1f5f9;
    }
    .sidebar {
      background: #0f172a;
      color: #cbd5e1;
      padding: 1.5rem 1rem;
      display: flex;
      flex-direction: column;
      gap: 2rem;
    }
    .brand { display: flex; align-items: center; gap: 0.75rem; }
    .logo {
      background: #3b82f6;
      color: #fff;
      width: 36px; height: 36px;
      border-radius: 8px;
      display: flex; align-items: center; justify-content: center;
      font-weight: 800; font-size: 0.9rem;
    }
    .brand-name { color: #fff; font-weight: 700; font-size: 1.1rem; }
    nav { display: flex; flex-direction: column; gap: 0.25rem; }
    nav a {
      color: #94a3b8;
      text-decoration: none;
      padding: 0.65rem 0.85rem;
      border-radius: 6px;
      font-size: 0.9rem;
      transition: all 0.15s;
    }
    nav a:hover { background: #1e293b; color: #e2e8f0; }
    nav a.active { background: #3b82f6; color: #fff; font-weight: 600; }
    .user-block {
      margin-top: auto;
      padding-top: 1rem;
      border-top: 1px solid #1e293b;
    }
    .user-name { color: #fff; font-weight: 600; font-size: 0.85rem; margin: 0 0 0.2rem; }
    .user-email { color: #64748b; font-size: 0.75rem; margin: 0 0 0.85rem; }
    .logout {
      width: 100%;
      padding: 0.5rem;
      background: transparent;
      color: #94a3b8;
      border: 1px solid #334155;
      border-radius: 6px;
      font-size: 0.8rem;
      cursor: pointer;
      transition: all 0.15s;
    }
    .logout:hover { background: #1e293b; color: #e2e8f0; }
    .content { padding: 1rem; }
  `]
})
export class App {
  constructor(public auth: AuthService) {}

  userName(): string {
    return this.auth.getUser()?.fullName ?? 'User';
  }

  userEmail(): string {
    return this.auth.getUser()?.email ?? '';
  }

  logout(): void {
    this.auth.logout();
  }
}
