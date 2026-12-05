
import { Routes } from '@angular/router';

import { SiteList } from './components/site-list/site-list';
import { SiteDetail } from './components/site-detail/site-detail';
import { SiteForm } from './components/site-form/site-form';
import { Login } from './components/login/login';
import { NotFound } from './components/not-found/not-found';
import { AuthGuard } from './guards/auth.guard';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'sites',
    pathMatch: 'full'
  },

  {
    path: 'sites',
    component: SiteList
  },

  {
    path: 'sites/new',
    component: SiteForm,
    canActivate: [AuthGuard]
  },

  {
    path: 'sites/:id/edit',
    component: SiteForm,
    canActivate: [AuthGuard]
  },

  {
    path: 'sites/:id',
    component: SiteDetail
  },

  {
    path: 'login',
    component: Login
  },

  {
    path: '**',
    component: NotFound
  }

];
