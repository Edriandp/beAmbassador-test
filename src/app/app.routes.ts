import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'test' },
  {
    path: 'test',
    loadComponent: () => import('./test/test.component').then(m => m.TestComponent)
  },
  { path: '**', redirectTo: 'test' }
];
