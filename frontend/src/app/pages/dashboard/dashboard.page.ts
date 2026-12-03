
import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../core/api.service';
import { AccountSummary } from '../../models/models';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="page">
      <div class="page-header">
        <h1>Dashboard</h1>
        <a routerLink="/" class="back-button">
          ← Back to Home
        </a>
      </div>

      <p class="muted" *ngIf="!summary()">Loading account summary…</p>

      @if (summary()) {
        <div class="balance-card">
          <p class="label">Available balance</p>
          <p class="balance">
            {{ summary()!.currency }} {{ summary()!.balance | number:'1.2-2' }}
          </p>
          <p class="account">
            Account: {{ summary()!.accountNumber }}
          </p>
        </div>
      }
    </div>
  `,
  styles: [`
    .page {
      padding: 2rem;
      font-family: system-ui, sans-serif;
    }

    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 1rem;
      margin-bottom: 1.5rem;
      flex-wrap: wrap;
    }

    h1 {
      color: #0f172a;
      margin: 0;
    }

    .back-button {
      display: inline-block;
      padding: 0.65rem 1rem;
      background: #f1f5f9;
      color: #1e40af;
      text-decoration: none;
      border-radius: 8px;
      font-weight: 600;
      transition: background 0.2s;
    }

    .back-button:hover {
      background: #dbeafe;
    }

    .muted {
      color: #64748b;
    }

    .balance-card {
      background: linear-gradient(135deg, #3b82f6, #1e40af);
      color: #fff;
      padding: 2rem;
      border-radius: 12px;
      max-width: 400px;
    }

    .label {
      margin: 0 0 0.5rem;
      font-size: 0.85rem;
      opacity: 0.9;
    }

    .balance {
      margin: 0 0 0.5rem;
      font-size: 2.2rem;
      font-weight: 700;
    }

    .account {
      margin: 0;
      font-size: 0.85rem;
      opacity: 0.85;
    }
  `]
})
export class DashboardPage implements OnInit {
  summary = signal<AccountSummary | null>(null);

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.api.getAccountSummary().subscribe({
      next: (s) => this.summary.set(s),
      error: (e) => console.error(e)
    });
  }
}
