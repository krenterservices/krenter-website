import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { SupportComponent } from './components/support/support.component';
import { PrivacyPolicyComponent } from './components/privacy-policy/privacy-policy.component';
import { TermsOfUseComponent } from './components/terms-of-use/terms-of-use.component';
import { NotFoundComponent } from './components/not-found/not-found.component';
import { AdminGuard } from './guards/admin.guard';

// Pages that moved to app.krenter.org (login, dashboard, ...) are redirected in
// src/server.ts, see config/moved-pages.ts
export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'home', component: HomeComponent },
  { path: 'support', component: SupportComponent },
  { path: 'privacy-policy', component: PrivacyPolicyComponent },
  { path: 'privacypolicy', component: PrivacyPolicyComponent },
  { path: 'terms', component: TermsOfUseComponent },
  { path: 'terms-of-use', component: TermsOfUseComponent },
  { path: 'termsofuse', component: TermsOfUseComponent },
  {
    // "Download the App" in the app's emails
    path: 'download',
    loadComponent: () => import('./components/download/download.component').then(m => m.DownloadComponent)
  },
  {
    // Who carries out a background check; sent to renters, owners and the companies
    path: 'background-checks',
    loadComponent: () => import('./components/background-checks/background-checks.component').then(m => m.BackgroundChecksComponent)
  },
  { path: 'background-check', redirectTo: 'background-checks', pathMatch: 'full' },
  {
    path: 'delete-account',
    loadComponent: () =>
      import('./components/delete-account/delete-account.component').then(
        m => m.DeleteAccountComponent
      )
  },
  {
    // Links in the mobile app's account emails (Firebase Auth "action URL")
    path: 'auth/action',
    loadComponent: () => import('./components/auth-action/auth-action.component').then(m => m.AuthActionComponent)
  },
  { path: 'data-deletion-request', redirectTo: 'delete-account', pathMatch: 'full' },
  { path: 'data-deletion', redirectTo: 'delete-account', pathMatch: 'full' },
  { path: 'delete-user-data', redirectTo: 'delete-account', pathMatch: 'full' },
  {
    // Not linked anywhere: open /admin/deletion-requests directly
    path: 'admin/login',
    loadComponent: () => import('./components/admin-login/admin-login.component').then(m => m.AdminLoginComponent)
  },
  {
    path: 'admin/deletion-requests',
    loadComponent: () =>
      import('./components/admin-deletion-requests/admin-deletion-requests.component').then(
        m => m.AdminDeletionRequestsComponent
      ),
    canActivate: [AdminGuard]
  },
  { path: 'deletion-requests', redirectTo: 'admin/deletion-requests', pathMatch: 'full' },
  { path: '**', component: NotFoundComponent },
];

