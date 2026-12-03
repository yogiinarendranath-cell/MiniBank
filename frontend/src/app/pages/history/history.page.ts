import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../core/api.service';
import { Transaction } from '../../models/models';

@Component({
  selector: 'app-history',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page">
      <h1>Transaction History</h1>
      <p class="muted">All transfers from your account, most recent first.</p>

      @if (loading()) {
        <p class="muted">Loading…</p>
      }

      @if (error()) {
        <div class="error-box">{{ error() }}</div>
      }

      @if (!loading() && !error() && transactions().length === 0) {
        <div class="empty">
          <p>No transactions yet.</p>
          <p class="muted">Go to Transfer to send your first payment.</p>
        </div>
      }

      @if (transactions().length > 0) {
        <div class="summary-bar">
          <span>{{ transactions().length }} transaction(s)</span>
        </div>

        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Payee</th>
              <th>Reference</th>
              <th>Type</th>
              <th>Status</th>
              <th class="right">Amount</th>
            </tr>
          </thead>
          <tbody>
            @for (tx of transactions(); track tx.id) {
              <tr>
                <td>{{ tx.createdAt | date:'dd MMM yyyy, HH:mm' }}</td>
                <td>{{ tx.payeeName ?? '—' }}</td>
                <td class="ref">{{ tx.reference ?? '—' }}</td>
                <td>{{ tx.type }}</td>
                <td>
                  <span class="badge" [class.success]="tx.status === 'Success'" [class.failed]="tx.status !== 'Success'">
                    {{ tx.status }}
                  </span>
                </td>
                <td class="right amount">- {{ tx.amount | number:'1.2-2' }}</td>
              </tr>
            }
          </tbody>
        </table>
      }
    </div>
  `,
  styles: [`
    .page { padding: 2rem; font-family: system-ui, -apple-system, sans-serif; max-width: 1000px; }
    h1 { color: #0f172a; margin: 0 0 0.25rem; }
    .muted { color: #64748b; font-size: 0.9rem; margin: 0 0 1.5rem; }
    .summary-bar {
      background: #f1f5f9;
      padding: 0.65rem 1rem;
      border-radius: 8px;
      margin-bottom: 1rem;
      font-size: 0.85rem;
      color: #475569;
      font-weight: 500;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      background: #fff;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 1px 4px rgba(15, 23, 42, 0.08);
    }
    thead {
      background: #f8fafc;
      border-bottom: 1px solid #e2e8f0;
    }
    th {
      text-align: left;
      padding: 0.85rem 1rem;
      font-size: 0.75rem;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: #64748b;
      font-weight: 600;
    }
    th.right { text-align: right; }
    td {
      padding: 0.85rem 1rem;
      border-top: 1px solid #f1f5f9;
      font-size: 0.9rem;
      color: #1e293b;
    }
    td.ref { color: #64748b; font-size: 0.85rem; }
    td.right { text-align: right; }
    td.amount { font-weight: 600; color: #dc2626; }
    .badge {
      display: inline-block;
      padding: 0.2rem 0.55rem;
      border-radius: 999px;
      font-size: 0.72rem;
      font-weight: 600;
    }
    .badge.success { background: #dcfce7; color: #166534; }
    .badge.failed { background: #fee2e2; color: #991b1b; }
    .empty {
      background: #fff;
      padding: 3rem 2rem;
      border-radius: 12px;
      text-align: center;
      box-shadow: 0 1px 4px rgba(15, 23, 42, 0.08);
    }
    .empty p { margin: 0.25rem 0; color: #334155; }
    .error-box {
      background: #fee2e2;
      border: 1px solid #fca5a5;
      color: #991b1b;
      padding: 1rem;
      border-radius: 8px;
      margin-bottom: 1rem;
    }
  `]
})
export class HistoryPage implements OnInit {
  transactions = signal<Transaction[]>([]);
  loading = signal(true);
  error = signal<string | null>(null);

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.api.getHistory().subscribe({
      next: (data) => {
        this.transactions.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set(err?.error?.message ?? 'Could not load transaction history.');
        this.loading.set(false);
      }
    });
  }
}
