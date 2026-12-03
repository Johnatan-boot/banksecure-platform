import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'Início | BankSecure',
    loadComponent: () => import('./features/dashboard/dashboard').then((m) => m.Dashboard),
  },
  {
    path: 'transferencias',
    title: 'Transferir | BankSecure',
    loadComponent: () => import('./features/transfers/transfers').then((m) => m.Transfers),
  },

  {
    path: 'deposito',
    title: 'Depositar | BankSecure',
    loadComponent: () => import('./features/deposit/deposit').then((m) => m.Deposit),
  },

  {
    path: 'pagar-contas',
    title: 'Pagar contas | BankSecure',
    loadComponent: () => import('./features/bill-payment/bill-payment').then((m) => m.BillPayment),
  },

  { path: '**', redirectTo: '' },
];
