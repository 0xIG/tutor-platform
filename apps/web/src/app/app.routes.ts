import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: 'login', loadComponent: () => import('./auth/login.component') },
  { path: 'register', loadComponent: () => import('./auth/register.component') },
  { path: 'dashboard', loadComponent: () => import('./dashboard/dashboard.component') },
  { path: 'students', loadComponent: () => import('./students/student-list.component') },
  { path: 'students/:id', loadComponent: () => import('./students/student-detail.component') },
  { path: 'lessons', loadComponent: () => import('./lessons/lesson-list.component') },
  { path: 'lessons/:id', loadComponent: () => import('./lessons/lesson-detail.component') },
  { path: 'materials', loadComponent: () => import('./materials/material-list.component') },
  { path: 'homework', loadComponent: () => import('./homework/homework-list.component') },
  { path: 'homework/:id', loadComponent: () => import('./homework/homework-detail.component') },
  { path: 'analytics', loadComponent: () => import('./analytics/analytics.component') },
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
];
