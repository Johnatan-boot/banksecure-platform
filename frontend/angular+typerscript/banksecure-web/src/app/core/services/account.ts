
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type DepositMethod = 'pix' | 'boleto' | 'debito';

export interface Transaction {
  id: number;
  title: string;
  date: Date;
  amount: number;
}

const DEPOSIT_LABELS: Record<DepositMethod, string> = {
  pix: 'Pix',
  boleto: 'Boleto',
  debito: 'Cartão de débito',
};

@Injectable({ providedIn: 'root' })
export class AccountService {
  private balanceSubject = new BehaviorSubject<number>(5000);

  private visibilitySubject = new BehaviorSubject<boolean>(true);

  private transactionsSubject = new BehaviorSubject<Transaction[]>([
    { id: 4, title: 'Salário - Empresa XPTO', date: new Date(2026, 11, 1), amount: 4200 },
    { id: 3, title: 'Supermercado Pão de Açúcar', date: new Date(2026, 11, 2), amount: -286.9 },
    { id: 2, title: 'Pix recebido - Maria Souza', date: new Date(2026, 11, 2), amount: 150 },
    { id: 1, title: 'Netflix', date: new Date(2026, 11, 3), amount: -55.9 },
  ]);

  private nextId = 5;

  readonly accountNumber = '12345-6';
  readonly agency = '0001';

  readonly balance$ = this.balanceSubject.asObservable();
  readonly balanceVisibility$ = this.visibilitySubject.asObservable();
  readonly transactions$ = this.transactionsSubject.asObservable();

  /** Retorna o saldo atual da conta. */
  get currentBalance(): number {
    return this.balanceSubject.value;
  }

  /** Controla a visualização do saldo. */
  toggleBalanceVisibility(): void {
    this.visibilitySubject.next(!this.visibilitySubject.value);
  }

  /** Registra uma entrada e soma o valor ao saldo. */
  deposit(amount: number, method: DepositMethod): void {
    const roundedAmount = this.roundMoney(amount);

    if (!Number.isFinite(amount) || roundedAmount <= 0) {
      throw new Error('O valor do depósito deve ser maior que zero.');
    }

    const newBalance = this.roundMoney(
      this.currentBalance + roundedAmount
    );

    this.balanceSubject.next(newBalance);

    this.addTransaction(
      `Depósito via ${DEPOSIT_LABELS[method]}`,
      roundedAmount
    );
  }

  /** Centraliza todas as saídas financeiras da conta. */
  debit(description: string, amount: number): void {
    const roundedAmount = this.roundMoney(amount);

    if (!Number.isFinite(amount) || roundedAmount <= 0) {
      throw new Error('O valor deve ser maior que zero.');
    }

    if (roundedAmount > this.currentBalance) {
      throw new Error('Saldo insuficiente para realizar a operação.');
    }

    const newBalance = this.roundMoney(
      this.currentBalance - roundedAmount
    );

    this.balanceSubject.next(newBalance);

    this.addTransaction(description, -roundedAmount);
  }

  /** Registra uma transferência bancária. */
  transfer(destination: string, amount: number): void {
    this.debit(
      `Transferência para conta ${destination}`,
      amount
    );
  }

  /** Registra o pagamento de um boleto. */
  payBill(beneficiary: string, amount: number): void {
    this.debit(
      `Pagamento de boleto - ${beneficiary}`,
      amount
    );
  }

  /** Padroniza valores monetários com duas casas decimais. */
  private roundMoney(value: number): number {
    return Math.round((value + Number.EPSILON) * 100) / 100;
  }

  /** Registra uma movimentação no histórico. */
  private addTransaction(title: string, amount: number): void {
    const list = this.transactionsSubject.value;

    this.transactionsSubject.next([
      {
        id: this.nextId++,
        title,
        date: new Date(),
        amount,
      },
      ...list,
    ]);
  }
}
