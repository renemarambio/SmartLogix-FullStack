import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AuthService } from './core/services/auth.service';
import { UsuarioService } from './core/services/usuario.service';
import { NavbarComponent } from './shared/components/navbar/navbar';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  isLogged = signal(false);
  userEmail = signal<string | null>(null);

  constructor(
    private auth: AuthService,
    private usuarioService: UsuarioService
  ) {}

  ngOnInit(): void {

    // 🔥 1. capturar token
    this.auth.handleAuthCallback();

    // 🔥 2. estado login
    const logged = this.auth.isLogged();
    this.isLogged.set(logged);

    // 🔥 3. datos usuario
    if (logged) {
      const payload = this.getPayload();

      this.userEmail.set(
        payload?.email || payload?.nickname || 'usuario'
      );

      // 🔥 4. crear usuario en backend
      this.usuarioService.crearDesdeToken().subscribe({
        next: () => console.log('Usuario OK'),
        error: () => console.warn('Ya existe')
      });
    }
  }

  login() {
    this.auth.login();
  }

  logout() {
    this.auth.logout();
  }

  private getPayload(): any {
    const token = this.auth.getToken();
    if (!token) return null;

    return this.auth.decode(token);
  }
}