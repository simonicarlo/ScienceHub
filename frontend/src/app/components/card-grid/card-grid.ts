import { Component, Input, TemplateRef, ContentChild } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink } from '@angular/router';

export interface CardItem {
  id: string;
  icon: string;
  title: string;
  description: string;
  category?: string;
  route?: string;
  routerLink?: string | string[];
  comingSoon?: boolean;
}

@Component({
  selector: 'app-card-grid',
  imports: [NgTemplateOutlet, RouterLink],
  templateUrl: './card-grid.html',
  styleUrl: './card-grid.scss',
})
export class CardGrid {
  @Input() items: CardItem[] = [];
  @Input() sectionTitle: string = '';
  @Input() showCategory: boolean = true;
  @Input() variant: 'default' | 'feature' = 'default';

  @ContentChild('cardTemplate') cardTemplate?: TemplateRef<any>;
}

