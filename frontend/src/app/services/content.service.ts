import { Injectable } from '@angular/core';
import { ArticleMeta, MinigameMeta, SimulationMeta } from '../models/content.types';

@Injectable({
  providedIn: 'root'
})
export class ContentService {

  private readonly simulations: SimulationMeta[] = [
    {
      id: 'pendulum',
      slug: 'simple-pendulum',
      title: 'Simple Pendulum',
      description: 'Explore the physics of pendulum motion and see how length affects the period.',
      icon: '🎯',
      category: 'Physics',
      comingSoon: true,
      status: 'coming-soon'
    },
    {
      id: 'gravity',
      slug: 'gravity-simulator',
      title: 'Gravity Simulator',
      description: 'Observe how objects interact through gravitational forces in space.',
      icon: '🌍',
      category: 'Physics',
      comingSoon: true,
      status: 'coming-soon'
    },
    {
      id: 'waves',
      slug: 'wave-interference',
      title: 'Wave Interference',
      description: 'Visualize how waves combine and create interference patterns.',
      icon: '🌊',
      category: 'Physics',
      comingSoon: true,
      status: 'coming-soon'
    },
    {
      id: 'circuits',
      slug: 'circuit-builder',
      title: 'Circuit Builder',
      description: 'Build and test electrical circuits with resistors, capacitors, and more.',
      icon: '⚡',
      category: 'Physics',
      comingSoon: true,
      status: 'coming-soon'
    },
    {
      id: 'molecules',
      slug: 'molecule-viewer',
      title: 'Molecule Viewer',
      description: 'Explore the 3D structure of molecules and chemical compounds.',
      icon: '🧪',
      category: 'Chemistry',
      comingSoon: true,
      status: 'coming-soon'
    },
    {
      id: 'ecosystem',
      slug: 'ecosystem-balance',
      title: 'Ecosystem Balance',
      description: 'See how predator-prey relationships affect population dynamics.',
      icon: '🦁',
      category: 'Biology',
      comingSoon: true,
      status: 'coming-soon'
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
      comingSoon: true,
      status: 'coming-soon'
    },
    {
      id: 'gravity-golf',
      slug: 'gravity-golf',
      title: 'Gravity Golf',
      description: 'Navigate a ball through space using planetary gravity to reach the goal.',
      icon: '⛳',
      category: 'Physics',
      comingSoon: true,
      status: 'coming-soon'
    },
    {
      id: 'cell-defense',
      slug: 'cell-defense',
      title: 'Cell Defense',
      description: 'Protect a cell from invading viruses using the immune system\'s defenses.',
      icon: '🦠',
      category: 'Biology',
      comingSoon: true,
      status: 'coming-soon'
    },
    {
      id: 'circuit-rush',
      slug: 'circuit-rush',
      title: 'Circuit Rush',
      description: 'Complete electrical circuits before time runs out to power up devices.',
      icon: '⚡',
      category: 'Physics',
      comingSoon: true,
      status: 'coming-soon'
    },
    {
      id: 'dna-decoder',
      slug: 'dna-decoder',
      title: 'DNA Decoder',
      description: 'Decode DNA sequences to discover traits and solve genetic mysteries.',
      icon: '🧬',
      category: 'Biology',
      comingSoon: true,
      status: 'coming-soon'
    },
    {
      id: 'atom-builder',
      slug: 'atom-builder',
      title: 'Atom Builder',
      description: 'Build atoms by adding protons, neutrons, and electrons to create elements.',
      icon: '⚛️',
      category: 'Chemistry',
      comingSoon: true,
      status: 'coming-soon'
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
      comingSoon: true,
      status: 'coming-soon'
    },
    {
      id: 'quantum-world',
      slug: 'quantum-world',
      title: 'The Quantum World',
      description: 'Explore the strange rules that govern particles at the smallest scales of the universe.',
      icon: '🔮',
      category: 'Physics',
      comingSoon: true,
      status: 'coming-soon'
    },
    {
      id: 'vaccines',
      slug: 'vaccines',
      title: 'How Vaccines Work',
      description: 'Learn how vaccines train your immune system to fight diseases before they strike.',
      icon: '💉',
      category: 'Biology',
      comingSoon: true,
      status: 'coming-soon'
    },
    {
      id: 'climate-change',
      slug: 'climate-change',
      title: 'Understanding Climate Change',
      description: 'The science behind global warming and what it means for our planet\'s future.',
      icon: '🌍',
      category: 'Earth Science',
      comingSoon: true,
      status: 'coming-soon'
    },
    {
      id: 'evolution',
      slug: 'evolution',
      title: 'Evolution Explained',
      description: 'How species change over time through natural selection and adaptation.',
      icon: '🦎',
      category: 'Biology',
      comingSoon: true,
      status: 'coming-soon'
    },
    {
      id: 'chemical-reactions',
      slug: 'chemical-reactions',
      title: 'Amazing Chemical Reactions',
      description: 'From fireworks to digestion - the chemistry that happens all around us.',
      icon: '🧪',
      category: 'Chemistry',
      comingSoon: true,
      status: 'coming-soon'
    },
    {
      id: 'ai-learns',
      slug: 'ai-learns',
      title: 'How AI Learns',
      description: 'Understand the basics of artificial intelligence and machine learning.',
      icon: '🤖',
      category: 'Computer Science',
      comingSoon: true,
      status: 'coming-soon'
    },
    {
      id: 'relativity',
      slug: 'relativity',
      title: 'Einstein\'s Relativity',
      description: 'Time, space, and why nothing can travel faster than light.',
      icon: '⏱️',
      category: 'Physics',
      comingSoon: true,
      status: 'coming-soon'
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
    return this.simulations.find(item => item.slug === slug);
  }

  getMinigame(slug: string): MinigameMeta | undefined {
    return this.minigames.find(item => item.slug === slug);
  }

  getArticle(slug: string): ArticleMeta | undefined {
    return this.articles.find(item => item.slug === slug);
  }
}
