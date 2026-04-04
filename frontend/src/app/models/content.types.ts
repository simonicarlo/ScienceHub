import { CardItem } from '../components/card-grid/card-grid';

export interface ContentMeta extends CardItem {
  slug: string;
  status: 'available' | 'coming-soon';
}

export interface SimulationMeta extends ContentMeta {
  difficulty?: 'Beginner' | 'Intermediate' | 'Advanced';
}

export interface MinigameMeta extends ContentMeta {
  difficulty?: 'Beginner' | 'Intermediate' | 'Advanced';
}

export interface ArticleMeta extends ContentMeta {
  readingTime?: string;
  difficulty?: 'Beginner' | 'Intermediate' | 'Advanced';
}
