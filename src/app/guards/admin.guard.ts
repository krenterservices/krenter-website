import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { filter, map, switchMap, take } from 'rxjs/operators';
import { AuthService } from '../services/auth.service';

/** Only administrators; everyone else goes to the administrator sign-in. */
export const AdminGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  return authService.authReady.pipe(
    filter(ready => ready),
    switchMap(() => authService.currentUser),
    take(1),
    map(user => authService.isAdmin(user) || router.createUrlTree(['/admin/login']))
  );
};
