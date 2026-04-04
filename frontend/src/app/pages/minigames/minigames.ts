import { Component, inject } from '@angular/core';
import { PageHeader } from '../../components/page-header/page-header';
import { CardGrid } from '../../components/card-grid/card-grid';
import { ContentService } from '../../services/content.service';
import { MinigameMeta } from '../../models/content.types';

@Component({
  selector: 'app-minigames',
  imports: [PageHeader, CardGrid],
  templateUrl: './minigames.html',
  styleUrl: './minigames.scss',
})
export class Minigames {
  private readonly contentService = inject(ContentService);

  minigames: MinigameMeta[] = this.contentService.getMinigames();
}
