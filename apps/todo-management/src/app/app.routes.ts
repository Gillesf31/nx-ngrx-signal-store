import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/todos',
    pathMatch: 'full'
  },
  {
    path: 'todos',
    loadComponent: () => import('@nx-ngrx-signal-store/todo-feature').then(m => m.TodoFeature)
  },
  {
    path: '**',
    redirectTo: '/todos'
  }
];