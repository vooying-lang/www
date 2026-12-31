import { inject } from '@angular/core';
import { Routes } from '@angular/router';
import { ContentService } from './content.service';
import { LandingPage } from './landing';

export const routes: Routes = [
  { path: '', component: LandingPage, data: { page: 'home' } },
  { path: 'features', loadComponent: () => import('./features').then((module) => module.FeaturesPage) },
  { path: 'lab', component: LandingPage, data: { page: 'lab' } },
  { path: 'memory', component: LandingPage, data: { page: 'memory' } },
  { path: 'concurrency', component: LandingPage, data: { page: 'concurrency' } },
  { path: 'compiler', component: LandingPage, data: { page: 'compiler' } },
  { path: 'tooling', loadComponent: () => import('./tooling').then((module) => module.ToolingPage) },
  { path: 'roadmap', component: LandingPage, data: { page: 'roadmap' } },
  { path: 'examples', loadComponent: () => import('./examples-center').then((module) => module.ExamplesCenter) },
  { path: 'examples/:id', loadComponent: () => import('./example-detail').then((module) => module.ExampleDetail) },
  { path: 'donate', loadComponent: () => import('./donation').then((module) => module.DonationPage) },
  { path: 'docs', loadComponent: () => import('./docs-center').then((module) => module.DocsCenter) },
  { path: 'docs/:level', pathMatch: 'full', redirectTo: (params) => inject(ContentService).firstDocUrl(String(params.params['level'])) },
  { path: 'docs/:level/:id', loadComponent: () => import('./doc-detail').then((module) => module.DocDetail) },
  { path: 'pages/:slug', loadComponent: () => import('./doc-detail').then((module) => module.DocDetail), data: { custom: true } },
  { path: '**', redirectTo: '' },
];
