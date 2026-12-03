import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class HeaderComponent {
  readonly systemName = 'BankSecure';
  readonly userName = 'Johnatan';
  readonly initials = 'J';


readonly links = [
  { path: '/', label: 'Início', icon: '⌂' },
  { path: '/deposito', label: 'Depositar', icon: '＋' },
  { path: '/transferencias', label: 'Transferir', icon: '⇄' },
  { path: '/pagar-contas', label: 'Pagar contas', icon: '▤' },
];

}
