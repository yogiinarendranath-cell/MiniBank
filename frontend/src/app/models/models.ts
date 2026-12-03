export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  email: string;
  fullName: string;
  expiresAt: string;
}

export interface AccountSummary {
  accountId: number;
  accountNumber: string;
  balance: number;
  currency: string;
  customerName: string;
  customerEmail: string;
}

export interface Payee {
  id: number;
  name: string;
  accountNumber: string;
  bankName: string;
}

export interface CreatePayeeRequest {
  name: string;
  accountNumber: string;
  bankName: string;
}

export interface TransferRequest {
  payeeId: number;
  amount: number;
  reference?: string;
}

export interface TransferResult {
  transactionId: number;
  amount: number;
  status: string;
  reference: string;
  newBalance: number;
  createdAt: string;
}

export interface Transaction {
  id: number;
  amount: number;
  status: string;
  type: string;
  reference: string | null;
  payeeName: string | null;
  createdAt: string;
}
