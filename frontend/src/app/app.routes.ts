import { Routes } from '@angular/router';
import { Home } from './pages/home/home';

export const routes: Routes = [
  { path: '', component: Home },
  {
    path: 'simulations',
    loadComponent: () => import('./pages/simulations/simulations').then((m) => m.Simulations),
  },
  {
    path: 'simulations/:slug',
    loadComponent: () =>
      import('./pages/simulations/simulation-detail/simulation-detail').then(
        (m) => m.SimulationDetail,
      ),
  },
  {
    path: 'minigames',
    loadComponent: () => import('./pages/minigames/minigames').then((m) => m.Minigames),
  },
  {
    path: 'minigames/:slug',
    loadComponent: () =>
      import('./pages/minigames/minigame-detail/minigame-detail').then((m) => m.MinigameDetail),
  },
  {
    path: 'articles',
    loadComponent: () => import('./pages/articles/articles').then((m) => m.Articles),
  },
  {
    path: 'articles/:slug',
    loadComponent: () =>
      import('./pages/articles/article-detail/article-detail').then((m) => m.ArticleDetail),
  },
];
