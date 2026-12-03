import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/api.service';
import { AccountSummary, Payee, TransferResult } from '../../models/models';

@Component({
  selector: 'app-transfer',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page">
      <h1>Transfer Money</h1>

      @if (summary()) {
        <div class="balance-banner">
          <span class="lbl">Available balance</span>
          <span class="amt">{{ summary()!.currency }} {{ summary()!.balance | number:'1.2-2' }}</span>
        </div>
      }

      <!-- Payee selector -->
      <section class="card">
        <h2>1. Select payee</h2>
        @if (payees().length === 0) {
          <p class="muted">No payees yet. Add one below.</p>
        } @else {
          <select [(ngModel)]="selectedPayeeId">
            <option [ngValue]="null">-- Choose a payee --</option>
            @for (p of payees(); track p.id) {
              <option [ngValue]="p.id">{{ p.name }} — {{ p.bankName }}</option>
            }
          </select>
        }

        <button type="button" class="toggle-add" (click)="toggleAdd()">
          {{ showAddPayee() ? '− Hide add payee' : '+ Add new payee' }}
        </button>

        @if (showAddPayee()) {
          <div class="add-payee">
            <h3>New payee</h3>
            <input [(ngModel)]="newPayee.name" placeholder="Payee name" />
            <input [(ngModel)]="newPayee.accountNumber" placeholder="Account number" />
            <input [(ngModel)]="newPayee.bankName" placeholder="Bank name" />
            <button type="button" (click)="onAddPayee()" [disabled]="addLoading()">
              {{ addLoading() ? 'Adding…' : 'Save payee' }}
            </button>
            @if (addError()) {
              <p class="error">{{ addError() }}</p>
            }
          </div>
        }
      </section>

      <!-- Transfer form -->
      <section class="card">
        <h2>2. Transfer details</h2>
        <label>
          Amount
          <input type="number" min="1" step="0.01" [(ngModel)]="amount" placeholder="0.00" />
        </label>
        <label>
          Reference (optional)
          <input [(ngModel)]="reference" placeholder="e.g. Rent November" />
        </label>

        <button type="button" class="primary" (click)="onTransfer()" [disabled]="transferLoading()">
          {{ transferLoading() ? 'Processing…' : 'Confirm & Transfer' }}
        </button>

        @if (error()) {
          <p class="error">{{ error() }}</p>
        }
      </section>

      <!-- Success result -->
      @if (result()) {
        <section class="card success">
          <h2>✓ Transfer successful</h2>
          <p><strong>{{ result()!.amount | number:'1.2-2' }}</strong> sent</p>
          <p>New balance: <strong>{{ summary()?.currency }} {{ result()!.newBalance | number:'1.2-2' }}</strong></p>
          <p class="muted">Reference: {{ result()!.reference }}</p>
          <button type="button" class="primary" (click)="onAnother()">Send another</button>
        </section>
      }
    </div>
  `,
  styles: [`
    .page { padding: 2rem; max-width: 640px; font-family: system-ui, -apple-system, sans-serif; }
    h1 { color: #0f172a; margin: 0 0 1.25rem; }
    .balance-banner {
      background: linear-gradient(135deg, #3b82f6, #1e40af);
      color: #fff;
      padding: 1.25rem 1.5rem;
      border-radius: 12px;
      margin-bottom: 1.5rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .balance-banner .lbl { font-size: 0.85rem; opacity: 0.85; }
    .balance-banner .amt { font-size: 1.6rem; font-weight: 700; }
    .card {
      background: #fff;
      padding: 1.25rem 1.5rem;
      border-radius: 12px;
      margin-bottom: 1rem;
      box-shadow: 0 1px 4px rgba(15, 23, 42, 0.08);
    }
    .card h2 { color: #0f172a; margin: 0 0 0.85rem; font-size: 1rem; }
    label { display: block; margin-bottom: 0.85rem; font-size: 0.85rem; color: #334155; font-weight: 500; }
    input, select {
      width: 100%;
      padding: 0.6rem 0.75rem;
      border: 1px solid #cbd5e1;
      border-radius: 8px;
      font-size: 0.95rem;
      margin-top: 0.3rem;
      box-sizing: border-box;
    }
    input:focus, select:focus { outline: none; border-color: #3b82f6; }
    button {
      padding: 0.7rem 1rem;
      border-radius: 8px;
      border: none;
      font-weight: 600;
      font-size: 0.9rem;
      cursor: pointer;
      transition: all 0.15s;
    }
    button:disabled { opacity: 0.6; cursor: not-allowed; }
    .toggle-add {
      background: transparent;
      color: #3b82f6;
      padding: 0.5rem 0;
      font-weight: 600;
      margin-top: 0.5rem;
    }
    .toggle-add:hover { color: #2563eb; }
    .add-payee {
      margin-top: 0.75rem;
      padding: 1rem;
      background: #f8fafc;
      border-radius: 8px;
      display: flex;
      flex-direction: column;
      gap: 0.6rem;
    }
    .add-payee h3 { margin: 0; font-size: 0.85rem; color: #475569; }
    .add-payee button { background: #10b981; color: #fff; }
    .primary { background: #3b82f6; color: #fff; width: 100%; padding: 0.85rem; font-size: 0.95rem; }
    .primary:hover:not(:disabled) { background: #2563eb; }
    .success { background: #ecfdf5; border: 1px solid #10b981; }
    .success h2 { color: #047857; }
    .success button { background: #10b981; color: #fff; }
    .error { color: #dc2626; margin: 0.5rem 0 0; font-size: 0.85rem; }
    .muted { color: #64748b; font-size: 0.85rem; }
  `]
})
export class TransferPage implements OnInit {
  summary = signal<AccountSummary | null>(null);
  payees = signal<Payee[]>([]);
  result = signal<TransferResult | null>(null);
  error = signal<string | null>(null);
  transferLoading = signal(false);
  addLoading = signal(false);
  addError = signal<string | null>(null);
  showAddPayee = signal(false);

  selectedPayeeId: number | null = null;
  amount: number | null = null;
  reference = '';

  newPayee = { name: '', accountNumber: '', bankName: '' };

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.loadSummary();
    this.loadPayees();
  }

  loadSummary(): void {
    this.api.getAccountSummary().subscribe({
      next: s => this.summary.set(s)
    });
  }

  loadPayees(): void {
    this.api.getPayees().subscribe({
      next: p => {
        this.payees.set(p);
        if (p.length === 1) this.selectedPayeeId = p[0].id;
      }
    });
  }

  toggleAdd(): void {
    this.showAddPayee.set(!this.showAddPayee());
    this.addError.set(null);
  }

  onAddPayee(): void {
    this.addError.set(null);
    if (!this.newPayee.name.trim() || !this.newPayee.accountNumber.trim() || !this.newPayee.bankName.trim()) {
      this.addError.set('All fields are required.');
      return;
    }
    this.addLoading.set(true);
    this.api.createPayee(this.newPayee).subscribe({
      next: (created) => {
        this.addLoading.set(false);
        this.newPayee = { name: '', accountNumber: '', bankName: '' };
        this.showAddPayee.set(false);
        this.selectedPayeeId = created.id;
        this.loadPayees();
      },
      error: (err) => {
        this.addLoading.set(false);
        this.addError.set(err?.error?.message ?? 'Could not add payee.');
      }
    });
  }

  onTransfer(): void {
    this.error.set(null);
    this.result.set(null);

    if (!this.selectedPayeeId) { this.error.set('Choose a payee.'); return; }
    if (!this.amount || this.amount <= 0) { this.error.set('Enter an amount greater than zero.'); return; }

    this.transferLoading.set(true);
    this.api.transfer({
      payeeId: this.selectedPayeeId,
      amount: this.amount,
      reference: this.reference || undefined
    }).subscribe({
      next: (res) => {
        this.transferLoading.set(false);
        this.result.set(res);
        this.amount = null;
        this.reference = '';
        this.loadSummary();
      },
      error: (err) => {
        this.transferLoading.set(false);
        this.error.set(err?.error?.message ?? 'Transfer failed.');
      }
    });
  }

  onAnother(): void {
    this.result.set(null);
    this.error.set(null);
  }
}
