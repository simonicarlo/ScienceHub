import { Component, inject } from '@angular/core';
import { PageHeader } from '../../components/page-header/page-header';
import { CardGrid, CardItem } from '../../components/card-grid/card-grid';
import { ContentService } from '../../services/content.service';

@Component({
  selector: 'app-minigames',
  imports: [PageHeader, CardGrid],
  templateUrl: './minigames.html',
  styleUrl: './minigames.scss',
})
export class Minigames {
  private contentService = inject(ContentService);

  minigames: CardItem[] = this.contentService.getMinigames().map((item) => ({
    id: item.id,
    title: item.title,
    description: item.description,
    icon: item.icon,
    category: item.category,
    comingSoon: item.status === 'coming-soon',
    routerLink: item.status === 'available' ? ['/minigames', item.slug] : undefined,
  }));
}
