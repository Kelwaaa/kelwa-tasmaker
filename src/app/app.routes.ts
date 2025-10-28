// src/app/app.routes.ts
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    // Default route (the home page)
    path: '',
    loadComponent: () =>
      import('./welcome/welcome.component').then(m => m.WelcomeComponent)
  },
  {
    // Wildcard route – handles all undefined routes
    path: '**',
    redirectTo: ''
  }
];