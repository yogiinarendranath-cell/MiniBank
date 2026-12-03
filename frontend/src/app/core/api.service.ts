import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  AccountSummary, CreatePayeeRequest, Payee,
  Transaction, TransferRequest, TransferResult
} from '../models/models';

const API = 'http://localhost:5001/api';

@Injectable({ providedIn: 'root' })
export class ApiService {
  constructor(private http: HttpClient) {}

  getAccountSummary(): Observable<AccountSummary> {
    return this.http.get<AccountSummary>(`${API}/account/summary`);
  }

  getPayees(): Observable<Payee[]> {
    return this.http.get<Payee[]>(`${API}/payee`);
  }

  createPayee(req: CreatePayeeRequest): Observable<Payee> {
    return this.http.post<Payee>(`${API}/payee`, req);
  }

  transfer(req: TransferRequest): Observable<TransferResult> {
    return this.http.post<TransferResult>(`${API}/transfer`, req);
  }

  getHistory(): Observable<Transaction[]> {
    return this.http.get<Transaction[]>(`${API}/transaction`);
  }
}
