
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet
} from '@angular/router';
import { AuthService } from './core/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink,
    RouterLinkActive
  ],
  template: `
    <div class="app-frame">

      @if (auth.isLoggedIn() && router.url !== '/' && router.url !== '/login') {
        <div class="shell">
          <aside class="sidebar">
            <div class="brand">
              <span class="logo">MB</span>
              <span class="brand-name">MiniBank</span>
            </div>

            <nav>
              <a routerLink="/dashboard" routerLinkActive="active">
                Dashboard
              </a>
              <a routerLink="/transfer" routerLinkActive="active">
                Transfer
              </a>
              <a routerLink="/history" routerLinkActive="active">
                History
              </a>
            </nav>

            <div class="user-block">
              <p class="user-name">{{ userName() }}</p>
              <p class="user-email">{{ userEmail() }}</p>
              <button class="logout" (click)="logout()">
                Sign out
              </button>
            </div>
          </aside>

          <main class="content">
            <router-outlet />
          </main>
        </div>
      } @else {
        <main class="public-content">
          <router-outlet />
        </main>
      }

      <!-- Shared footer across the application -->
      <footer class="app-footer">
        <div class="footer-content">

          <div class="footer-brand">
            <div class="footer-logo">🏦</div>
            <div>
              <h2>MiniBank</h2>
              <p>HCL Hackathon 2026</p>
            </div>
          </div>

          <p class="footer-description">
            A Smart Digital Banking Experience
          </p>

          <div class="footer-features">
            <span>🔒 Secure Banking</span>
            <span>💳 Smart Transactions</span>
            <span>📊 Easy Account Management</span>
          </div>

          <div class="footer-bottom">
            <p>
              © 2026 MiniBank. All rights reserved.
            </p>
            <p>
              Built with ❤️ for HCL Hackathon 2026
            </p>
          </div>

        </div>
      </footer>

    </div>
  `,
  styles: [`
    :host {
      display: block;
      min-height: 100vh;
      font-family: system-ui, -apple-system, sans-serif;
    }

    .app-frame {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
    }

    .shell {
      display: grid;
      grid-template-columns: 240px 1fr;
      flex: 1;
      min-height: 70vh;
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

    .brand {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }

    .logo {
      background: #3b82f6;
      color: #fff;
      width: 36px;
      height: 36px;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 800;
      font-size: 0.9rem;
    }

    .brand-name {
      color: #fff;
      font-weight: 700;
      font-size: 1.1rem;
    }

    nav {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
    }

    nav a {
      color: #94a3b8;
      text-decoration: none;
      padding: 0.65rem 0.85rem;
      border-radius: 6px;
      font-size: 0.9rem;
      transition: all 0.15s;
    }

    nav a:hover {
      background: #1e293b;
      color: #e2e8f0;
    }

    nav a.active {
      background: #3b82f6;
      color: #fff;
      font-weight: 600;
    }

    .user-block {
      margin-top: auto;
      padding-top: 1rem;
      border-top: 1px solid #1e293b;
    }

    .user-name {
      color: #fff;
      font-weight: 600;
      font-size: 0.85rem;
      margin: 0 0 0.2rem;
    }

    .user-email {
      color: #64748b;
      font-size: 0.75rem;
      margin: 0 0 0.85rem;
    }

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

    .logout:hover {
      background: #1e293b;
      color: #e2e8f0;
    }

    .content {
      padding: 1rem;
      min-width: 0;
    }

    .public-content {
      flex: 1;
    }

    /* Application footer */

    .app-footer {
      background: #0f172a;
      color: #cbd5e1;
      padding: 2rem 1.5rem 1rem;
      border-top: 3px solid #3b82f6;
    }

    .footer-content {
      max-width: 1200px;
      margin: 0 auto;
      text-align: center;
    }

    .footer-brand {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.75rem;
    }

    .footer-logo {
      font-size: 2rem;
      background: #1e293b;
      padding: 0.5rem;
      border-radius: 12px;
    }

    .footer-brand h2 {
      color: #fff;
      margin: 0;
      font-size: 1.2rem;
    }

    .footer-brand p {
      color: #60a5fa;
      margin: 0.25rem 0 0;
      font-size: 0.85rem;
      font-weight: 600;
    }

    .footer-description {
      color: #94a3b8;
      margin: 1rem 0;
      font-size: 0.9rem;
    }

    .footer-features {
      display: flex;
      justify-content: center;
      flex-wrap: wrap;
      gap: 1.5rem;
      margin: 1.5rem 0;
      font-size: 0.85rem;
    }

    .footer-bottom {
      border-top: 1px solid #334155;
      margin-top: 1.5rem;
      padding-top: 1rem;
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 0.5rem;
      font-size: 0.75rem;
      color: #64748b;
    }

    .footer-bottom p {
      margin: 0;
    }

    @media (max-width: 768px) {
      .shell {
        grid-template-columns: 1fr;
      }

      .sidebar {
        gap: 1rem;
      }

      nav {
        flex-direction: row;
        flex-wrap: wrap;
      }

      .footer-features {
        flex-direction: column;
        gap: 0.75rem;
      }

      .footer-bottom {
        flex-direction: column;
        text-align: center;
      }
    }
  `]
})
export class App {
  constructor(
    public auth: AuthService,
    public router: Router
  ) {}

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
