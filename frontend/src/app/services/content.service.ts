import { Injectable } from '@angular/core';
import { ArticleMeta, MinigameMeta, SimulationMeta } from '../models/content.types';

@Injectable({
  providedIn: 'root'
})
export class ContentService {

  private readonly simulations: SimulationMeta[] = [
    {
      id: 'simple-pendulum',
      slug: 'simple-pendulum',
      title: 'Simple Pendulum',
      description: 'Explore the physics of pendulum motion and see how length affects the period.',
      icon: '🎯',
      category: 'Physics',
      status: 'coming-soon',
      comingSoon: true
    },
    {
      id: 'gravity-simulator',
      slug: 'gravity-simulator',
      title: 'Gravity Simulator',
      description: 'Observe how objects interact through gravitational forces in space.',
      icon: '🌍',
      category: 'Physics',
      status: 'coming-soon',
      comingSoon: true
    },
    {
      id: 'wave-interference',
      slug: 'wave-interference',
      title: 'Wave Interference',
      description: 'Visualize how waves combine and create interference patterns.',
      icon: '🌊',
      category: 'Physics',
      status: 'coming-soon',
      comingSoon: true
    },
    {
      id: 'circuit-builder',
      slug: 'circuit-builder',
      title: 'Circuit Builder',
      description: 'Build and test electrical circuits with resistors, capacitors, and more.',
      icon: '⚡',
      category: 'Physics',
      status: 'coming-soon',
      comingSoon: true
    },
    {
      id: 'molecule-viewer',
      slug: 'molecule-viewer',
      title: 'Molecule Viewer',
      description: 'Explore the 3D structure of molecules and chemical compounds.',
      icon: '🧪',
      category: 'Chemistry',
      status: 'coming-soon',
      comingSoon: true
    },
    {
      id: 'ecosystem-balance',
      slug: 'ecosystem-balance',
      title: 'Ecosystem Balance',
      description: 'See how predator-prey relationships affect population dynamics.',
      icon: '🦁',
      category: 'Biology',
      status: 'coming-soon',
      comingSoon: true
    }
  ];

  private readonly minigames: MinigameMeta[] = [
    {
      id: 'periodic-puzzle',
      slug: 'periodic-puzzle',
      title: 'Periodic Puzzle',
      description: 'Match elements to their symbols and properties in this fast-paced memory game.',
      icon: '🧩',
      category: 'Chemistry',
      status: 'coming-soon',
      comingSoon: true
    },
    {
      id: 'gravity-golf',
      slug: 'gravity-golf',
      title: 'Gravity Golf',
      description: 'Navigate a ball through space using planetary gravity to reach the goal.',
      icon: '⛳',
      category: 'Physics',
      status: 'coming-soon',
      comingSoon: true
    },
    {
      id: 'cell-defense',
      slug: 'cell-defense',
      title: 'Cell Defense',
      description: 'Protect a cell from invading viruses using the immune system\'s defenses.',
      icon: '🦠',
      category: 'Biology',
      status: 'coming-soon',
      comingSoon: true
    },
    {
      id: 'circuit-rush',
      slug: 'circuit-rush',
      title: 'Circuit Rush',
      description: 'Complete electrical circuits before time runs out to power up devices.',
      icon: '⚡',
      category: 'Physics',
      status: 'coming-soon',
      comingSoon: true
    },
    {
      id: 'dna-decoder',
      slug: 'dna-decoder',
      title: 'DNA Decoder',
      description: 'Decode DNA sequences to discover traits and solve genetic mysteries.',
      icon: '🧬',
      category: 'Biology',
      status: 'coming-soon',
      comingSoon: true
    },
    {
      id: 'atom-builder',
      slug: 'atom-builder',
      title: 'Atom Builder',
      description: 'Build atoms by adding protons, neutrons, and electrons to create elements.',
      icon: '⚛️',
      category: 'Chemistry',
      status: 'coming-soon',
      comingSoon: true
    }
  ];

  private readonly articles: ArticleMeta[] = [
    {
      id: 'black-holes',
      slug: 'black-holes',
      title: 'What Are Black Holes?',
      description: 'Discover the mysterious cosmic objects where gravity is so strong that nothing can escape.',
      icon: '🕳️',
      category: 'Astronomy',
      status: 'coming-soon',
      comingSoon: true
    },
    {
      id: 'quantum-world',
      slug: 'quantum-world',
      title: 'The Quantum World',
      description: 'Explore the strange rules that govern particles at the smallest scales of the universe.',
      icon: '🔮',
      category: 'Physics',
      status: 'coming-soon',
      comingSoon: true
    },
    {
      id: 'vaccines',
      slug: 'vaccines',
      title: 'How Vaccines Work',
      description: 'Learn how vaccines train your immune system to fight diseases before they strike.',
      icon: '💉',
      category: 'Biology',
      status: 'coming-soon',
      comingSoon: true
    },
    {
      id: 'climate-change',
      slug: 'climate-change',
      title: 'Understanding Climate Change',
      description: 'The science behind global warming and what it means for our planet\'s future.',
      icon: '🌍',
      category: 'Earth Science',
      status: 'coming-soon',
      comingSoon: true
    },
    {
      id: 'evolution',
      slug: 'evolution',
      title: 'Evolution Explained',
      description: 'How species change over time through natural selection and adaptation.',
      icon: '🦎',
      category: 'Biology',
      status: 'coming-soon',
      comingSoon: true
    },
    {
      id: 'chemical-reactions',
      slug: 'chemical-reactions',
      title: 'Amazing Chemical Reactions',
      description: 'From fireworks to digestion - the chemistry that happens all around us.',
      icon: '🧪',
      category: 'Chemistry',
      status: 'coming-soon',
      comingSoon: true
    },
    {
      id: 'ai-learns',
      slug: 'ai-learns',
      title: 'How AI Learns',
      description: 'Understand the basics of artificial intelligence and machine learning.',
      icon: '🤖',
      category: 'Computer Science',
      status: 'coming-soon',
      comingSoon: true
    },
    {
      id: 'relativity',
      slug: 'relativity',
      title: 'Einstein\'s Relativity',
      description: 'Time, space, and why nothing can travel faster than light.',
      icon: '⏱️',
      category: 'Physics',
      status: 'coming-soon',
      comingSoon: true
    }
  ];

  getSimulations(): SimulationMeta[] {
    return this.simulations;
  }

  getMinigames(): MinigameMeta[] {
    return this.minigames;
  }

  getArticles(): ArticleMeta[] {
    return this.articles;
  }

  getSimulation(slug: string): SimulationMeta | undefined {
    return this.simulations.find(s => s.slug === slug);
  }

  getMinigame(slug: string): MinigameMeta | undefined {
    return this.minigames.find(m => m.slug === slug);
  }

  getArticle(slug: string): ArticleMeta | undefined {
    return this.articles.find(a => a.slug === slug);
  }
}
