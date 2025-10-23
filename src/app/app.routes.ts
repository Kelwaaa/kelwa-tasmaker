// src/app/app.routes.ts
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'login', // The path for your login page
    // Use loadComponent for standalone components
    loadComponent: () => import('./login/login.component').then(m => m.LoginComponent)
  },
  // {
  //   path: 'dashboard', // A placeholder for a page after login
  //   //loadComponent: () => import('./dashboard/dashboard.component').then(m => m.DashboardComponent)
  // },
  // --- THIS IS KEY FOR APPEARING FIRST ---
  // This route matches the root URL (e.g., http://localhost:4200/)
  // and redirects it to the 'login' path.
  // 'pathMatch: full' ensures it only redirects for an exactly empty path.
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  // This wildcard route catches any other undefined paths and redirects them to login.
  { path: '**', redirectTo: 'login' }
];