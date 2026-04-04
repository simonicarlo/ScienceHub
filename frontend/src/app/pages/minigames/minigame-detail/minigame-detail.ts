import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ContentItem, ContentService } from '../../../services/content.service';

@Component({
  selector: 'app-minigame-detail',
  imports: [RouterLink],
  templateUrl: './minigame-detail.html',
  styleUrl: './minigame-detail.scss',
})
export class MinigameDetail implements OnInit {
  private route = inject(ActivatedRoute);
  private contentService = inject(ContentService);

  minigame = signal<ContentItem | undefined>(undefined);
  slug = signal<string>('');

  ngOnInit(): void {
    const slug = this.route.snapshot.paramMap.get('slug') ?? '';
    this.slug.set(slug);
    this.minigame.set(this.contentService.getMinigameBySlug(slug));
  }
}
