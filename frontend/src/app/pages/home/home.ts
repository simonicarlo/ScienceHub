import { Component } from '@angular/core';
import { Hero, HeroAction, FloatingCard } from '../../components/hero/hero';
import { CardGrid, CardItem } from '../../components/card-grid/card-grid';

@Component({
  selector: 'app-home',
  imports: [Hero, CardGrid],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  heroTitle = 'Explore. Play.';
  heroHighlight = 'Learn.';
  heroSubtitle = 'ScienceHub makes science fun and accessible for everyone. Dive into interactive simulations, play educational minigames, and discover fascinating articles that spark curiosity about the world around us.';

  heroActions: HeroAction[] = [
    { label: 'Try Simulations', route: '/simulations', primary: true },
    { label: 'Read Articles', route: '/articles', primary: false }
  ];

  floatingCards: FloatingCard[] = [
    { icon: '🎮', label: 'Minigames' },
    { icon: '🔬', label: 'Simulations' },
    { icon: '📚', label: 'Articles' },
    { icon: '⚛️', label: 'Physics' }
  ];

  featureCards: CardItem[] = [
    {
      id: 'simulations',
      icon: '🔬',
      title: 'Interactive Simulations',
      description: 'Explore physics, chemistry, biology and more through hands-on simulations that bring scientific concepts to life.',
      route: '/simulations'
    },
    {
      id: 'minigames',
      icon: '🎮',
      title: 'Educational Minigames',
      description: 'Learn while having fun with games designed to make complex scientific ideas engaging and memorable.',
      route: '/minigames'
    },
    {
      id: 'articles',
      icon: '📖',
      title: 'Science Articles',
      description: 'Read bite-sized articles that explain fascinating scientific phenomena in simple, accessible language.',
      route: '/articles'
    }
  ];
}
