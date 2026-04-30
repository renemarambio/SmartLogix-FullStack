import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/services/auth.service';
import { UsuarioService } from '../../core/services/usuario.service';

@Component({
  selector: 'app-usuarios',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './usuarios.html',
  styleUrl: './usuarios.css'
})
export class UsuariosPage implements OnInit {

  usuario = signal<any>(null);

  constructor(
    private auth: AuthService,
    private usuarioService: UsuarioService
  ) {}

  ngOnInit(): void {
    this.cargarUsuario();
  }

  cargarUsuario() {
    const token = this.auth.getToken();

    if (!token) return;

    const payload = JSON.parse(atob(token.split('.')[1]));

    this.usuario.set({
      auth0Id: payload.sub,
      email: payload.email,
      nombre: payload.name || payload.nickname
    });
  }

  sincronizar() {
    this.usuarioService.crearDesdeToken().subscribe({
      next: () => alert('Usuario sincronizado'),
      error: () => alert('Ya existe o error')
    });
  }
}