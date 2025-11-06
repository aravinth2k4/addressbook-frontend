import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor() { }

  // Method to get the JWT token from storage
  getJWTToken(): string | null {
    return localStorage.getItem('token');  // or sessionStorage.getItem('token');
  }

  // Optional: method to save token after login
  setJWTToken(token: string): void {
    localStorage.setItem('token', token);
  }

  // Optional: method to remove token on logout
  removeToken(): void {
    localStorage.removeItem('token');
  }
}
