import { Component, inject } from '@angular/core';
import { PageHeader } from '../../components/page-header/page-header';
import { CardGrid } from '../../components/card-grid/card-grid';
import { ContentService } from '../../services/content.service';
import { ArticleMeta } from '../../models/content.types';

@Component({
  selector: 'app-articles',
  imports: [PageHeader, CardGrid],
  templateUrl: './articles.html',
  styleUrl: './articles.scss',
})
export class Articles {
  private readonly contentService = inject(ContentService);

  articles: ArticleMeta[] = this.contentService.getArticles();
}
