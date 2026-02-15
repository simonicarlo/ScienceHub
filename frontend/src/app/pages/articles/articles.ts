import { Component } from '@angular/core';
import { PageHeader } from '../../components/page-header/page-header';
import { CardGrid, CardItem } from '../../components/card-grid/card-grid';

@Component({
  selector: 'app-articles',
  imports: [PageHeader, CardGrid],
  templateUrl: './articles.html',
  styleUrl: './articles.scss',
})
export class Articles {
  articles: CardItem[] = [
    {
      id: 'black-holes',
      title: 'What Are Black Holes?',
      description: 'Discover the mysterious cosmic objects where gravity is so strong that nothing can escape.',
      icon: '🕳️',
      category: 'Astronomy',
      comingSoon: true
    },
    {
      id: 'quantum-world',
      title: 'The Quantum World',
      description: 'Explore the strange rules that govern particles at the smallest scales of the universe.',
      icon: '🔮',
      category: 'Physics',
      comingSoon: true
    },
    {
      id: 'how-vaccines-work',
      title: 'How Vaccines Work',
      description: 'Learn how vaccines train your immune system to fight diseases before they strike.',
      icon: '💉',
      category: 'Biology',
      comingSoon: true
    },
    {
      id: 'climate-change',
      title: 'Understanding Climate Change',
      description: 'The science behind global warming and what it means for our planet\'s future.',
      icon: '🌍',
      category: 'Earth Science',
      comingSoon: true
    },
    {
      id: 'evolution-explained',
      title: 'Evolution Explained',
      description: 'How species change over time through natural selection and adaptation.',
      icon: '🦎',
      category: 'Biology',
      comingSoon: true
    },
    {
      id: 'chemical-reactions',
      title: 'Amazing Chemical Reactions',
      description: 'From fireworks to digestion - the chemistry that happens all around us.',
      icon: '🧪',
      category: 'Chemistry',
      comingSoon: true
    },
    {
      id: 'ai-basics',
      title: 'How AI Learns',
      description: 'Understand the basics of artificial intelligence and machine learning.',
      icon: '🤖',
      category: 'Computer Science',
      comingSoon: true
    },
    {
      id: 'relativity',
      title: 'Einstein\'s Relativity',
      description: 'Time, space, and why nothing can travel faster than light.',
      icon: '⏱️',
      category: 'Physics',
      comingSoon: true
    }
  ];
}

