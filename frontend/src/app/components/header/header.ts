import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ThemeToggle } from '../theme-toggle/theme-toggle';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive, ThemeToggle],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  navItems = [
    { label: 'Home', path: '/' },
    { label: 'Simulations', path: '/simulations' },
    { label: 'Minigames', path: '/minigames' },
    { label: 'Articles', path: '/articles' },
  ];
}
