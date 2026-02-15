import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

export interface HeroAction {
  label: string;
  route: string;
  primary?: boolean;
}

export interface FloatingCard {
  icon: string;
  label: string;
}

@Component({
  selector: 'app-hero',
  imports: [RouterLink],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {
  @Input() titleStart: string = '';
  @Input() titleHighlight: string = '';
  @Input() subtitle: string = '';
  @Input() actions: HeroAction[] = [];
  @Input() floatingCards: FloatingCard[] = [];
}

