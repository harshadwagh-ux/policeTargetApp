import { inject } from '@angular/core';
import { CanActivateFn, CanMatchFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

function checkAuthentication() {
  const auth = inject(AuthService);
  return auth.isAuthenticated ? true : inject(Router).createUrlTree(['/login']);
}

export const authCanActivateGuard: CanActivateFn = () => checkAuthentication();
export const authCanMatchGuard: CanMatchFn = () => checkAuthentication();
