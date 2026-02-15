import { Component } from '@angular/core';
import { PageHeader } from '../../components/page-header/page-header';
import { CardGrid, CardItem } from '../../components/card-grid/card-grid';

@Component({
  selector: 'app-simulations',
  imports: [PageHeader, CardGrid],
  templateUrl: './simulations.html',
  styleUrl: './simulations.scss',
})
export class Simulations {
  simulations: CardItem[] = [
    {
      id: 'pendulum',
      title: 'Simple Pendulum',
      description: 'Explore the physics of pendulum motion and see how length affects the period.',
      icon: '🎯',
      category: 'Physics',
      comingSoon: true
    },
    {
      id: 'gravity',
      title: 'Gravity Simulator',
      description: 'Observe how objects interact through gravitational forces in space.',
      icon: '🌍',
      category: 'Physics',
      comingSoon: true
    },
    {
      id: 'waves',
      title: 'Wave Interference',
      description: 'Visualize how waves combine and create interference patterns.',
      icon: '🌊',
      category: 'Physics',
      comingSoon: true
    },
    {
      id: 'circuits',
      title: 'Circuit Builder',
      description: 'Build and test electrical circuits with resistors, capacitors, and more.',
      icon: '⚡',
      category: 'Physics',
      comingSoon: true
    },
    {
      id: 'molecules',
      title: 'Molecule Viewer',
      description: 'Explore the 3D structure of molecules and chemical compounds.',
      icon: '🧪',
      category: 'Chemistry',
      comingSoon: true
    },
    {
      id: 'ecosystem',
      title: 'Ecosystem Balance',
      description: 'See how predator-prey relationships affect population dynamics.',
      icon: '🦁',
      category: 'Biology',
      comingSoon: true
    }
  ];
}
