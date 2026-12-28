import { Routes } from '@angular/router';
import { HomePage } from './home/home';

export const routes: Routes = [
  {
    path: '',
    component: HomePage,
    title: 'Expense Tracker: know what you can spend today',
    data: {
      description: 'One clear number that updates with every payment. Budgets, bills, goals and widgets, with no ads and no loan offers.',
    },
  },
  {
    path: 'app',
    loadComponent: () => import('./pages/try-app').then((m) => m.TryAppPage),
    title: 'Try the Expense Tracker prototype',
    data: { description: 'Open the working prototype of the Expense Tracker app and try the main screens.', bare: true },
  },
  {
    path: '404',
    loadComponent: () => import('./pages/not-found').then((m) => m.NotFoundPage),
    title: 'Page not found, Expense Tracker',
    data: { description: 'This page does not exist.', hidden: true },
  },
  { path: '**', redirectTo: '404' },
];
