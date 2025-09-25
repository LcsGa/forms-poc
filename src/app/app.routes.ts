import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./home-page') },
  {
    outlet: 'dialog',
    path: 'invoice',
    loadChildren: () => import('./invoice/routes'),
  },
];
