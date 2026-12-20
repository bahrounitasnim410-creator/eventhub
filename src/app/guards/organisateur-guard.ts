import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Session } from '../services/session';

export const organisateurGuard: CanActivateFn = () => {
  const session = inject(Session);
  const router = inject(Router);
  return session.role() === 'organisateur' ? true : router.createUrlTree(['/evenements']);
};