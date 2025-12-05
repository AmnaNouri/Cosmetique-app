import { Injectable } from '@angular/core';
import { CanActivate, Router, ActivatedRouteSnapshot } from '@angular/router';
import { AuthService } from '../core/services/auth';

@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate {
  constructor(private authService: AuthService, private router: Router) {}

 canActivate(route: ActivatedRouteSnapshot): boolean {
  const currentUser = this.authService.getUser(); // <-- retourne l'objet actuel
  const expectedRole = route.data['role'];

  if (!currentUser) {
    this.router.navigate(['/login']);
    return false;
  }

  if (expectedRole && currentUser.role !== expectedRole) {
    this.router.navigate(['/home']);
    return false;
  }

  return true;
}

}
