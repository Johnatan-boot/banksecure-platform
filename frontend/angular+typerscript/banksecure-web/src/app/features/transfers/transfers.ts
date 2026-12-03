import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AccountService } from '../../core/services/account';

@Component({
  selector: 'app-transfers',
  imports: [FormsModule, CurrencyPipe],
  templateUrl: './transfers.html',
  styleUrl: './transfers.scss',
})
export class Transfers {
  private readonly accountService = inject(AccountService);

  readonly availableBalance = toSignal(this.accountService.balance$, { initialValue: 0 });
  readonly showBalance = toSignal(this.accountService.balanceVisibility$, { initialValue: true });

  account = '';
  amount: number | null = null;
  message = '';
  messageType: 'error' | 'success' | '' = '';
  confirmTransfer = false;

  transfer(): void {
    this.message = '';
    if (!this.account.trim() || !this.amount || this.amount <= 0) {
      this.setMessage('error', 'Informe a conta de destino e um valor maior que zero.');
      return;
    }
    if (this.amount > this.availableBalance()) {
      this.setMessage('error', 'Saldo insuficiente para esta transferência.');
      return;
    }
    this.messageType = '';
    this.confirmTransfer = true;
  }

  cancelTransfer(): void {
    this.confirmTransfer = false;
  }

  confirmTransferAction(): void {
    this.accountService.transfer(this.account.trim(), this.amount!);
    this.setMessage('success', 'Transferência realizada com sucesso.');
    this.confirmTransfer = false;
    this.account = '';
    this.amount = null;
  }

  private setMessage(type: 'error' | 'success', text: string): void {
    this.messageType = type;
    this.message = text;
  }
}
