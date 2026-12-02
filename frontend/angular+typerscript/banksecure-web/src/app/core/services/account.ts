import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AccountService {
  private balanceSubject = new BehaviorSubject<number>(5000);

  balance$ = this.balanceSubject.asObservable(); // Disponibiliza saldo
  //Essa linha permite que outros componentes acompanhem as mudanças do saldo, sem modificar diretamente o BehaviorSubject.

  /**
   * BehaviorSubject<boolean>(true): começa com o saldo visível.



balanceVisibility$: permite que os componentes acompanhem a visibilidade.



toggleBalanceVisibility(): inverte o estado atual.



.value: consulta o estado atual.



!: inverte true para false e vice-versa.
  */
  private balanceVisibilitySubject = new BehaviorSubject<boolean>(true);

  balanceVisibility$ = this.balanceVisibilitySubject.asObservable();

  //metodos
  //atualizar saldo
  updateBalance(newBalance: number): void {
    this.balanceSubject.next(newBalance);
  }

  toggleBalanceVisibility(): void {
    this.balanceVisibilitySubject.next(!this.balanceVisibilitySubject.value);
  }
}
/**
 *  Estamos criando um serviço chamado AccountService, que será responsável por armazenar e distribuir o saldo da conta.
 *
 * O BehaviorSubject funciona como um quadro de avisos: quando o saldo muda, os componentes inscritos recebem o novo valor.
 *
 * private: protege o acesso direto à variável.



balanceSubject: guarda o saldo compartilhado.



number: informa que o valor é numérico.



5000: nosso saldo inicial fictício.
*/
