import { Routes } from '@angular/router';
import { Home } from './pages/home/home';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'simulations', loadComponent: () => import('./pages/simulations/simulations').then(m => m.Simulations) },
  { path: 'minigames', loadComponent: () => import('./pages/minigames/minigames').then(m => m.Minigames) },
  { path: 'articles', loadComponent: () => import('./pages/articles/articles').then(m => m.Articles) },
];
