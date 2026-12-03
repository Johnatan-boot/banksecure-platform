import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AccountService } from '../../core/services/account';

@Component({
  selector: 'app-dashboard',
  imports: [CurrencyPipe, DatePipe, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {
  private readonly account = inject(AccountService);

  readonly balance = toSignal(this.account.balance$, { initialValue: 0 });
  readonly visible = toSignal(this.account.balanceVisibility$, { initialValue: true });
  readonly transactions = toSignal(this.account.transactions$, { initialValue: [] });

  readonly accountInfo = `Ag. ${this.account.agency} · Conta ${this.account.accountNumber}`;

  readonly shortcuts = [
    { label: 'Transferir', icon: '⇄', link: '/transferencias' },
    { label: 'Pix', icon: '◆', link: '/transferencias' },
    { label: 'Pagar', icon: '▤', link: '/pagar-contas' },
    { label: 'Cartões', icon: '▭', link: null },
    { label: 'Depositar', icon: '＋', link: '/deposito' },

  ];

  readonly spending = [
    { month: 'Jul', value: 2100 },
    { month: 'Ago', value: 3200 },
    { month: 'Set', value: 2600 },
    { month: 'Out', value: 3800 },
    { month: 'Nov', value: 2900 },
    { month: 'Dez', value: 1900 },
  ];
  readonly maxSpending = Math.max(...this.spending.map((s) => s.value));

  toggle(): void {
    this.account.toggleBalanceVisibility();
  }
}
