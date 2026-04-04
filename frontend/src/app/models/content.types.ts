import { CardItem } from '../components/card-grid/card-grid';

export type ContentStatus = 'available' | 'coming-soon';
export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export interface ContentMeta extends CardItem {
  slug: string;
  status: ContentStatus;
  readingTime?: string;
  difficulty?: Difficulty;
}

export interface SimulationMeta extends ContentMeta {}

export interface MinigameMeta extends ContentMeta {}

export interface ArticleMeta extends ContentMeta {}
