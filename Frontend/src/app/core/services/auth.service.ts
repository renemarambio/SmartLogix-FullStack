import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {

  login() {
    // 🔥 FIX SSR
    if (typeof window === 'undefined') return;

    const url =
      `https://${environment.auth.domain}/authorize` +
      `?response_type=token` +
      `&client_id=${environment.auth.clientId}` +
      `&redirect_uri=${environment.auth.redirectUri}` +
      `&scope=openid profile email` +
      `&audience=${environment.auth.audience}`;

    window.location.href = url;
  }

  logout() {
    if (typeof window === 'undefined') return;

    localStorage.removeItem('token');
    window.location.href = '/';
  }

  handleAuthCallback() {
    // 🔥 FIX SSR
    if (typeof window === 'undefined') return;

    const hash = window.location.hash;

    if (hash.includes('access_token')) {
      const params = new URLSearchParams(hash.replace('#', ''));
      const token = params.get('access_token');

      if (token) {
        localStorage.setItem('token', token);
        window.location.hash = '';
      }
    }
  }

  getToken(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem('token');
  }

  isLogged(): boolean {
    return !!this.getToken();
  }

  // 🔥 decode seguro
  decode(token: string): any {
    try {
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      return JSON.parse(atob(base64));
    } catch {
      return null;
    }
  }
}