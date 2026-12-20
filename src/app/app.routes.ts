import { Routes } from '@angular/router';
import { Liste } from './pages/liste/liste';
import { authGuard } from './guards/auth-guard';
import { organisateurGuard } from './guards/organisateur-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'evenements', pathMatch: 'full' },
  { path: 'evenements', component: Liste },   // seule page chargée directement
  {
    path: 'evenements/:id',
    loadComponent: () => import('./pages/detail/detail').then(m => m.Detail),
  },
  {
    path: 'evenements/:id/reserver',
    loadComponent: () => import('./pages/reservation/reservation').then(m => m.Reservation),
    canActivate: [authGuard],
  },
  {
    path: 'mes-reservations',
    loadComponent: () => import('./pages/mes-reservations/mes-reservations').then(m => m.MesReservations),
    canActivate: [authGuard],
  },
  {
    path: 'organisateur/nouveau',
    loadComponent: () => import('./pages/nouvel-evenement/nouvel-evenement').then(m => m.NouvelEvenement),
    canActivate: [authGuard, organisateurGuard],
  },
  {
    path: 'connexion',
    loadComponent: () => import('./pages/connexion/connexion').then(m => m.Connexion),
  },
  {
    path: '**',
    loadComponent: () => import('./pages/introuvable/introuvable').then(m => m.Introuvable),
  },
];