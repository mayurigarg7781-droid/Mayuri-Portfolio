import { Routes } from '@angular/router';
import { Home } from './pages/home/home';

export const routes: Routes = [
  {
    path: '',
    component: Home
  },
  {
    path: 'project/shopease',
    loadComponent: () =>
      import('./pages/shopease-case-study/shopease-case-study')
        .then(m => m.ShopeaseCaseStudy)
  },
  {
    path: 'project/fintrack',
    loadComponent: () =>
      import('./pages/fintrack-case-study/fintrack-case-study')
        .then(m => m.FintrackCaseStudy)
  },
  {
    path: 'project/travelmate',
    loadComponent: () =>
      import('./pages/travelmate-case-study/travelmate-case-study')
        .then(m => m.TravelmateCaseStudy)
  },
  {
    path: 'project/medicare',
    loadComponent: () =>
      import('./pages/medicare-case-study/medicare-case-study')
        .then(m => m.MedicareCaseStudy)
  },
  {
    path: 'journal/:slug',
    loadComponent: () =>
      import('./pages/journal-article/journal-article')
        .then(m => m.JournalArticle)
  },
  {
    path: '**',
    redirectTo: ''
  }
];
