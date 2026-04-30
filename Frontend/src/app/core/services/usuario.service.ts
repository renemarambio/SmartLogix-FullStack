import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AuthService } from './auth.service';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class UsuarioService {

  private api = environment.api.usuarios;

  constructor(
    private http: HttpClient,
    private auth: AuthService
  ) {}

  crearDesdeToken(): Observable<any> {
    const token = this.auth.getToken();
    if (!token) throw new Error('No token');

    const payload = this.auth.decode(token);
    if (!payload) throw new Error('Token inválido');

    const usuario = {
      auth0Id: payload.sub,
      email: payload.email,
      nombre: payload.name || payload.nickname
    };

    return this.http.post<any>(this.api, usuario)
      .pipe(map(res => res.data));
  }

  getAuth0Id(): string | null {
    const token = this.auth.getToken();
    if (!token) return null;

    const payload = this.auth.decode(token);
    return payload?.sub || null;
  }
}