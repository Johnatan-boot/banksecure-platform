import { Component, OnInit } from '@angular/core';
import { AccountService } from '../../../core/services/account';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [DecimalPipe],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class HeaderComponent implements OnInit {
  /**
   * balanceVisibility$: acompanha a visibilidade no serviço.



subscribe(): recebe as mudanças.



visible: recebe true ou false.



this.showBalance = visible: atualiza a variável que seu HTML já utiliza.
  */

  constructor(private accountService: AccountService) {}
  /**
 * ngOnInit() é executado quando o componente é inicializado.



balance$ disponibiliza as atualizações do serviço.



subscribe() começa a acompanhar essas atualizações.



balance recebe automaticamente o novo valor.
*/

  ngOnInit(): void {
    this.accountService.balance$.subscribe((balance) => {
      this.balance = balance;
    });

    this.accountService.balanceVisibility$.subscribe((visible) => {
      this.showBalance = visible;
    });
  }

  /**
 * - constructor: é executado quando o componente é criado.
- private: permite utilizar o serviço dentro da classe.
- accountService: é o nome que escolhemos para acessar o serviço.
- AccountService: é a classe que criamos anteriormente.
Isso se chama Injeção de Dependência (Dependency Injection).

O Angular entrega o serviço ao componente, sem precisarmos criar uma nova instância manualmente.
*/
  isLoggedIn: boolean = true;

  systemName: string = 'BankSecure';

  welcomeMessage: string = 'Bem-vindo ao BankSecure!'; //interpolação de dados.

  description: string = 'Sua segurança é nossa prioridade.';

  userName: string = 'Johnatan';

  accountType: string = 'Conta Corrente';

  balance: number = 5000.0;

  showBalance: boolean = true;

  //LMETODO DE MOSTRAR  OU NÃO MOSTRAR BALANÇO
  toggleBalance(): void {
    this.accountService.toggleBalanceVisibility();
  }

  //LMETODO DE LOGAR OU NÃO LOGAR
  toggleLogin(): void {
    this.isLoggedIn = !this.isLoggedIn;
  }
}

/**
 * ============================================================================

 * showBalance: guarda se o saldo está visível.



boolean: aceita apenas true ou false.



toggleBalance(): função responsável por inverter o estado.



this: significa que estamos acessando algo que pertence à própria classe.



!: significa negação. Inverte true para false e vice-versa.



void: significa que a função não retorna um valor.
============================================================================
*/

/**
 * import: importa algo que queremos utilizar.



Component: ferramenta do Angular para criar componentes.



@Component: identifica a classe como componente Angular.



selector: nome usado para chamar esse componente no HTML.



templateUrl: aponta para o arquivo HTML.



styleUrl: aponta para o arquivo SCSS.



export class: cria e disponibiliza nossa classe.



systemName: guarda o nome do sistema.
*/
