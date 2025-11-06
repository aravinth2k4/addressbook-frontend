import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate {

  constructor(private router: Router) {}

  canActivate(): boolean {
    const token = localStorage.getItem('token');

    if (token) return true;  // ✅ Allow navigation if token exists

    // ❌ No token → Go to login
    this.router.navigate(['/login']);
    return false;
  }
}
