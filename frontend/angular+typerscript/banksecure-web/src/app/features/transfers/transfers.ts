import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AccountService } from '../../core/services/account';
@Component({
  selector: 'app-transfers',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './transfers.html',
  styleUrl: './transfers.scss',
})
export class Transfers implements OnInit {
  /**
 * implements OnInit: informa que o componente utilizará o ciclo de inicialização do Angular.



constructor: recebe o serviço.



private accountService: permite acessar o serviço dentro da classe.
*/

  account: string = '';
  amount: number | null = null;
  message: string = '';
  messageType: string = '';
  confirmTransfer: boolean = false;
  availableBalance: number = 5000;
  showBalance: boolean = true;

  constructor(private accountService: AccountService) {}

  ngOnInit(): void {
    this.accountService.balance$.subscribe((balance) => {
      this.availableBalance = balance;
    });

    this.accountService.balanceVisibility$.subscribe((visible) => {
      this.showBalance = visible;
    });
  }

  /**
 * - ngOnInit(): executa quando o componente é inicializado.
- balance$: acompanha o saldo do AccountService.
- subscribe(): recebe as atualizações.
- availableBalance = balance: atualiza o saldo exibido no Transfers.
Exemplo: se o serviço informar R$ 4.000,00, o componente Transfers receberá automaticamente R$ 4.000,00.
*/

  transfer(): void {
    if (!this.account || !this.amount || this.amount <= 0) {
      this.message = 'Preencha os dados corretamente.';
      this.messageType = 'error';
      return;
    }

    /**
     * this.amount: valor que o usuário deseja transferir.



this.availableBalance: saldo disponível na conta.



>: verifica se o valor da transferência é maior que o saldo.



return: interrompe a operação quando não existe saldo suficiente.
    */
    if (this.amount > this.availableBalance) {
      this.message = 'Saldo insuficiente para realizar a transferência.';
      this.messageType = 'error';
      return;
    }

    this.message = '';
    this.messageType = '';
    this.confirmTransfer = true;
  }

  cancelTransfer(): void {
    this.confirmTransfer = false;
  }

  confirmTransferAction(): void {
    this.accountService.updateBalance(this.availableBalance - this.amount!);

    this.message = 'Transferência realizada com sucesso!';
    this.messageType = 'success';
    this.confirmTransfer = false;

    this.account = '';
    this.amount = null;

    /**
 * availableBalance é o nome da variável.



number informa que ela armazena um número.



5000 representa o saldo inicial fictício da conta.
*/

    /**
     * this.account = ''; limpa o campo da conta.



this.amount = null; limpa o campo do valor.
    */
  }

  /**
 * confirmTransferAction() é o método chamado pelo botão.



this.message guarda a mensagem que aparecerá na tela.



this.messageType = 'success' informa que a mensagem é de sucesso.



this.confirmTransfer = false fecha o cartão de confirmação.
*/
}

/**
 * if: verifica uma condição.



||: significa OU.



!this.account: verifica se a conta está vazia.



!this.amount: verifica se o valor está vazio ou é zero.



this.amount <= 0: verifica se o valor é menor ou igual a zero.



return: interrompe a execução do método.
*/

/**
 * =================================================
 * - @if (message): verifica se existe uma mensagem.
- [class.feedback-error]: aplica a classe de erro quando necessário.
- [class.feedback-success]: aplica a classe de sucesso.
- {{ message }}: apresenta o texto armazenado no TypeScript.
Perceba que estamos combinando três conceitos:
1. Renderização condicional (@if).
2. Property Binding ([class...]).
3. Interpolação ({{ }}).
 *
 * ================================================
*/
