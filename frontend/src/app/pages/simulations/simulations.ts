import { Component, inject } from '@angular/core';
import { PageHeader } from '../../components/page-header/page-header';
import { CardGrid, CardItem } from '../../components/card-grid/card-grid';
import { ContentService } from '../../services/content.service';

@Component({
  selector: 'app-simulations',
  imports: [PageHeader, CardGrid],
  templateUrl: './simulations.html',
  styleUrl: './simulations.scss',
})
export class Simulations {
  private contentService = inject(ContentService);

  simulations: CardItem[] = this.contentService.getSimulations().map((item) => ({
    id: item.id,
    title: item.title,
    description: item.description,
    icon: item.icon,
    category: item.category,
    comingSoon: item.status === 'coming-soon',
    routerLink: item.status === 'available' ? ['/simulations', item.slug] : undefined,
  }));
}
