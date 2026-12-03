import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../core/api.service';
import { AccountSummary } from '../../models/models';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page">
      <h1>Dashboard</h1>
      <p class="muted">Loading account summary…</p>
      @if (summary()) {
        <div class="balance-card">
          <p class="label">Available balance</p>
          <p class="balance">{{ summary()!.currency }} {{ summary()!.balance | number:'1.2-2' }}</p>
          <p class="account">Account: {{ summary()!.accountNumber }}</p>
        </div>
      }
    </div>
  `,
  styles: [`
    .page { padding: 2rem; font-family: system-ui, sans-serif; }
    h1 { color: #0f172a; margin: 0 0 1rem; }
    .muted { color: #64748b; }
    .balance-card {
      background: linear-gradient(135deg, #3b82f6, #1e40af);
      color: #fff;
      padding: 2rem;
      border-radius: 12px;
      max-width: 400px;
    }
    .label { margin: 0 0 0.5rem; font-size: 0.85rem; opacity: 0.9; }
    .balance { margin: 0 0 0.5rem; font-size: 2.2rem; font-weight: 700; }
    .account { margin: 0; font-size: 0.85rem; opacity: 0.85; }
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
