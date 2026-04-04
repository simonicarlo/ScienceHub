import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ContentItem, ContentService } from '../../../services/content.service';

@Component({
  selector: 'app-simulation-detail',
  imports: [RouterLink],
  templateUrl: './simulation-detail.html',
  styleUrl: './simulation-detail.scss',
})
export class SimulationDetail implements OnInit {
  private route = inject(ActivatedRoute);
  private contentService = inject(ContentService);

  simulation = signal<ContentItem | undefined>(undefined);
  slug = signal<string>('');

  ngOnInit(): void {
    const slug = this.route.snapshot.paramMap.get('slug') ?? '';
    this.slug.set(slug);
    this.simulation.set(this.contentService.getSimulationBySlug(slug));
  }
}
