import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = () => {

  const auth = inject(AuthService);
  const router = inject(Router);

  const isLogged = auth.isLogged();

  if (!isLogged) {
    // 🔥 opción PRO: mandar a login directamente
    auth.login();

    // fallback por si falla login
    router.navigate(['/inventario']);
    return false;
  }

  return true;
};