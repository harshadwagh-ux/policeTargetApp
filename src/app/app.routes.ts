import { Routes } from '@angular/router';
import { authCanActivateGuard, authCanMatchGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'login' },
  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/login/login.component').then((module) => module.LoginComponent),
  },
  {
    path: 'dashboard',
    canMatch: [authCanMatchGuard],
    canActivate: [authCanActivateGuard],
    loadComponent: () =>
      import('./features/dashboard/dashboard.component').then(
        (module) => module.DashboardComponent,
      ),
  },
  { path: '**', redirectTo: 'login' },
];
