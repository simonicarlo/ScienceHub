import { Component, inject } from '@angular/core';
import { PageHeader } from '../../components/page-header/page-header';
import { CardGrid } from '../../components/card-grid/card-grid';
import { ContentService } from '../../services/content.service';
import { SimulationMeta } from '../../models/content.types';

@Component({
  selector: 'app-simulations',
  imports: [PageHeader, CardGrid],
  templateUrl: './simulations.html',
  styleUrl: './simulations.scss',
})
export class Simulations {
  private readonly contentService = inject(ContentService);

  simulations: SimulationMeta[] = this.contentService.getSimulations();
}
