import { Component } from '@angular/core';
import { PageHeader } from '../../components/page-header/page-header';
import { CardGrid, CardItem } from '../../components/card-grid/card-grid';

@Component({
  selector: 'app-minigames',
  imports: [PageHeader, CardGrid],
  templateUrl: './minigames.html',
  styleUrl: './minigames.scss',
})
export class Minigames {
  minigames: CardItem[] = [
    {
      id: 'periodic-puzzle',
      title: 'Periodic Puzzle',
      description: 'Match elements to their symbols and properties in this fast-paced memory game.',
      icon: '🧩',
      category: 'Chemistry',
      comingSoon: true
    },
    {
      id: 'gravity-golf',
      title: 'Gravity Golf',
      description: 'Navigate a ball through space using planetary gravity to reach the goal.',
      icon: '⛳',
      category: 'Physics',
      comingSoon: true
    },
    {
      id: 'cell-defense',
      title: 'Cell Defense',
      description: 'Protect a cell from invading viruses using the immune system\'s defenses.',
      icon: '🦠',
      category: 'Biology',
      comingSoon: true
    },
    {
      id: 'circuit-rush',
      title: 'Circuit Rush',
      description: 'Complete electrical circuits before time runs out to power up devices.',
      icon: '⚡',
      category: 'Physics',
      comingSoon: true
    },
    {
      id: 'dna-decoder',
      title: 'DNA Decoder',
      description: 'Decode DNA sequences to discover traits and solve genetic mysteries.',
      icon: '🧬',
      category: 'Biology',
      comingSoon: true
    },
    {
      id: 'atom-builder',
      title: 'Atom Builder',
      description: 'Build atoms by adding protons, neutrons, and electrons to create elements.',
      icon: '⚛️',
      category: 'Chemistry',
      comingSoon: true
    }
  ];
}

