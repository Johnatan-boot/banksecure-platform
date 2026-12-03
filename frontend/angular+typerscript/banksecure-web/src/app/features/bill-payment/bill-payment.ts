import { Component, inject } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { AccountService } from '../../core/services/account';

interface Bill {
  beneficiary: string;
  description: string;
  amount: number;
  dueDate: Date;
}

interface PaymentReceipt {
  beneficiary: string;
  amount: number;
  date: Date;
}

@Component({
  selector: 'app-bill-payment',
  imports: [CurrencyPipe, DatePipe],
  templateUrl: './bill-payment.html',
  styleUrl: './bill-payment.scss',
})
export class BillPayment {
  private readonly account = inject(AccountService);

  readonly pageTitle = 'Pagar contas';
  readonly pageDescription = 'Pague seus boletos de forma simples e segura.';

  digitableLine = '';
  bill: Bill | null = null;
  receipt: PaymentReceipt | null = null;
  paymentError = '';
  billAmount = 189.9;
  editingBillAmount = false;
  editableBillAmount = '';

  onLineChanged(event: Event): void {
    const input = event.target as HTMLInputElement;

    this.digitableLine = input.value.replace(/\D/g, '');
    input.value = this.digitableLine;

    this.bill = null;
    this.receipt = null;
    this.paymentError = '';
  }

  get canConsult(): boolean {
    return (
      (this.digitableLine.length === 47 || this.digitableLine.length === 48) &&
      Number.isFinite(this.billAmount) &&
      this.billAmount > 0
    );
  }

  consultBill(): void {
    if (!this.canConsult) {
      return;
    }

    this.receipt = null;
    this.paymentError = '';

    this.bill = {
      beneficiary: 'Companhia de Energia Exemplo Ltda.',
      description: 'Conta de energia elétrica',
      amount: this.billAmount,
      dueDate: new Date(2026, 11, 10),
    };
  }

  confirmPayment(): void {
    if (!this.bill) {
      return;
    }

    try {
      this.account.payBill(this.bill.beneficiary, this.bill.amount);

      this.receipt = {
        beneficiary: this.bill.beneficiary,
        amount: this.bill.amount,
        date: new Date(),
      };

      this.bill = null;
      this.paymentError = '';
    } catch (error) {
      this.paymentError =
        error instanceof Error ? error.message : 'Não foi possível realizar o pagamento.';
    }
  }

  cancelConsultation(): void {
    this.bill = null;
    this.paymentError = '';
  }

  editBillAmount(): void {
    if (!this.bill) return;

    this.editableBillAmount = this.bill.amount.toFixed(2);
    this.editingBillAmount = true;
  }

  onEditableAmountChanged(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.editableBillAmount = input.value;
  }

  saveBillAmount(): void {
    if (!this.bill) return;

    const amount = Number(this.editableBillAmount);

    if (!Number.isFinite(amount) || amount <= 0) {
      this.paymentError = 'Informe um valor válido.';
      return;
    }

    this.bill = {
      ...this.bill,
      amount: Math.round(amount * 100) / 100,
    };

    this.billAmount = this.bill.amount;
    this.editingBillAmount = false;
    this.paymentError = '';
  }

  cancelBillAmountEdit(): void {
    this.editingBillAmount = false;
  }
}
