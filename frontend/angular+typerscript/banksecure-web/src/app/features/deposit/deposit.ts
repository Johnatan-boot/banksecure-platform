import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { CurrencyPipe } from '@angular/common';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AccountService, DepositMethod } from '../../core/services/account';

const MIN_DEPOSIT = 1;
const MAX_DEPOSIT = 10000;

/** Validador customizado: aceita no máximo 2 casas decimais. */
function twoDecimals(control: AbstractControl): ValidationErrors | null {
  const value = control.value;
  if (value === null || value === '') return null;
  const cents = value * 100;
  return Math.abs(Math.round(cents) - cents) < 1e-6 ? null : { decimals: true };
}

type Step = 'form' | 'confirm' | 'done';

@Component({
  selector: 'app-deposit',
  imports: [ReactiveFormsModule, CurrencyPipe, RouterLink],
  templateUrl: './deposit.html',
  styleUrl: './deposit.scss',
})
export class Deposit {
  private readonly accountService = inject(AccountService);
  private readonly fb = inject(FormBuilder).nonNullable;

  readonly min = MIN_DEPOSIT;
  readonly max = MAX_DEPOSIT;
  readonly quickAmounts = [50, 100, 200, 500];

  readonly methods: { id: DepositMethod; label: string; hint: string }[] = [
    { id: 'pix', label: 'Pix', hint: 'Cai na hora, 24h por dia' },
    { id: 'boleto', label: 'Boleto', hint: 'Compensa em até 3 dias úteis' },
    { id: 'debito', label: 'Cartão de débito', hint: 'Cai na hora' },
  ];

  readonly form = this.fb.group({
    amount: this.fb.control<number | null>(null, [
      Validators.required,
      Validators.min(MIN_DEPOSIT),
      Validators.max(MAX_DEPOSIT),
      twoDecimals,
    ]),
    method: this.fb.control<DepositMethod>('pix'),
  });

  // Estado da tela
  readonly step = signal<Step>('form');
  readonly lastDeposit = signal<{ amount: number; method: DepositMethod } | null>(null);

  // Estado vindo do serviço (Observable -> Signal)
  readonly balance = toSignal(this.accountService.balance$, { initialValue: 0 });
  private readonly typedAmount = toSignal(this.form.controls.amount.valueChanges, {
    initialValue: null,
  });

  // Estado derivado: só prevê o saldo se o valor digitado for válido
  readonly balanceAfter = computed(() => {
    const amount = this.typedAmount();
    const valid = amount !== null && amount >= MIN_DEPOSIT && amount <= MAX_DEPOSIT;
    return valid ? this.balance() + amount : null;
  });

  readonly methodLabel = computed(
    () => this.methods.find((m) => m.id === this.form.controls.method.value)?.label ?? '',
  );

  get amount() {
    return this.form.controls.amount;
  }

  get errorMessage(): string {
    const errors = this.amount.errors;
    if (!errors || !this.amount.touched) return '';
    if (errors['required']) return 'Informe o valor do depósito.';
    if (errors['min']) return `O valor mínimo é R$ ${MIN_DEPOSIT},00.`;
    if (errors['max']) return `O limite por depósito é R$ ${MAX_DEPOSIT.toLocaleString('pt-BR')},00.`;
    if (errors['decimals']) return 'Use no máximo 2 casas decimais.';
    return '';
  }

  setQuickAmount(value: number): void {
    this.amount.setValue(value);
    this.amount.markAsTouched();
  }

  review(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.step.set('confirm');
  }

  back(): void {
    this.step.set('form');
  }

  confirm(): void {
    const { amount, method } = this.form.getRawValue();
    if (this.form.invalid || amount === null) return;

    this.accountService.deposit(amount, method);
    this.lastDeposit.set({ amount, method });
    this.step.set('done');
  }

  newDeposit(): void {
    this.form.reset({ amount: null, method: 'pix' });
    this.step.set('form');
  }
}
