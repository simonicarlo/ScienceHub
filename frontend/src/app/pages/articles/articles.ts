import { Component, inject } from '@angular/core';
import { PageHeader } from '../../components/page-header/page-header';
import { CardGrid, CardItem } from '../../components/card-grid/card-grid';
import { ContentService } from '../../services/content.service';

@Component({
  selector: 'app-articles',
  imports: [PageHeader, CardGrid],
  templateUrl: './articles.html',
  styleUrl: './articles.scss',
})
export class Articles {
  private contentService = inject(ContentService);

  articles: CardItem[] = this.contentService.getArticles().map((item) => ({
    id: item.id,
    title: item.title,
    description: item.description,
    icon: item.icon,
    category: item.category,
    comingSoon: item.status === 'coming-soon',
    routerLink: item.status === 'available' ? ['/articles', item.slug] : undefined,
  }));
}
