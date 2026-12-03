import { Routes } from '@angular/router';
import { authGuard } from './core/auth.guard';
import { LoginPage } from './pages/login/login.page';
import { DashboardPage } from './pages/dashboard/dashboard.page';
import { TransferPage } from './pages/transfer/transfer.page';
import { HistoryPage } from './pages/history/history.page';
import { LandingPage } from './pages/landing/landing.page';

export const routes: Routes = [
  { path: '', component: LandingPage },
  { path: 'login', component: LoginPage },
  { path: 'dashboard', component: DashboardPage, canActivate: [authGuard] },
  { path: 'transfer', component: TransferPage, canActivate: [authGuard] },
  { path: 'history', component: HistoryPage, canActivate: [authGuard] },
  { path: '**', redirectTo: 'dashboard' }
];
