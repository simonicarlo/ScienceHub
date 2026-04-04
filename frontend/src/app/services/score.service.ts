import { Injectable, signal, Signal, WritableSignal } from '@angular/core';
import { ScoreEntry } from '../content.types';

@Injectable({
  providedIn: 'root'
})
export class ScoreService {
  private readonly KEY_PREFIX = 'sciencehub-score-';

  private readonly signals = new Map<string, WritableSignal<ScoreEntry | null>>();

  private storageKey(gameId: string): string {
    return `${this.KEY_PREFIX}${gameId}`;
  }

  getPersonalBest(gameId: string): ScoreEntry | null {
    const raw = localStorage.getItem(this.storageKey(gameId));
    if (!raw) {
      return null;
    }
    try {
      return JSON.parse(raw) as ScoreEntry;
    } catch {
      return null;
    }
  }

  saveScore(gameId: string, score: number, meta?: Record<string, unknown>): void {
    const existing = this.getPersonalBest(gameId);
    if (existing !== null && score <= existing.score) {
      return;
    }

    const entry: ScoreEntry = {
      score,
      achievedAt: new Date().toISOString(),
      ...(meta !== undefined ? { meta } : {})
    };

    localStorage.setItem(this.storageKey(gameId), JSON.stringify(entry));
    this.getSignalRef(gameId).set(entry);
  }

  getAllScores(): Record<string, ScoreEntry> {
    const result: Record<string, ScoreEntry> = {};
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key?.startsWith(this.KEY_PREFIX)) {
        const gameId = key.slice(this.KEY_PREFIX.length);
        const entry = this.getPersonalBest(gameId);
        if (entry !== null) {
          result[gameId] = entry;
        }
      }
    }
    return result;
  }

  clearScore(gameId: string): void {
    localStorage.removeItem(this.storageKey(gameId));
    this.getSignalRef(gameId).set(null);
  }

  clearAllScores(): void {
    const keysToRemove: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key?.startsWith(this.KEY_PREFIX)) {
        keysToRemove.push(key);
      }
    }
    for (const key of keysToRemove) {
      localStorage.removeItem(key);
      const gameId = key.slice(this.KEY_PREFIX.length);
      this.getSignalRef(gameId).set(null);
    }
  }

  getBestSignal(gameId: string): Signal<ScoreEntry | null> {
    return this.getSignalRef(gameId).asReadonly();
  }

  private getSignalRef(gameId: string): WritableSignal<ScoreEntry | null> {
    if (!this.signals.has(gameId)) {
      this.signals.set(gameId, signal<ScoreEntry | null>(this.getPersonalBest(gameId)));
    }
    return this.signals.get(gameId)!;
  }
}
