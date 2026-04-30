import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PedidoService } from '../../core/services/pedido.service';
import { UsuarioService } from '../../core/services/usuario.service';
import { ProductoService } from '../../core/services/producto.service';
import { Pedido } from '../../shared/models/pedido.model';
import { Producto } from '../../shared/models/producto.model';

@Component({
  selector: 'app-pedidos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pedidos.html',
  styleUrl: './pedidos.css'
})
export class PedidosPage implements OnInit {

  pedidos = signal<Pedido[]>([]);
  productos = signal<Producto[]>([]);
  carrito: any[] = [];

  loading = signal(true);
  error = signal<string | null>(null);

  constructor(
    private pedidoService: PedidoService,
    private usuarioService: UsuarioService,
    private productoService: ProductoService
  ) {}

  ngOnInit(): void {
    this.cargarTodo();
  }

  cargarTodo() {
    this.productoService.listar().subscribe({
      next: (data) => this.productos.set(data)
    });

    this.cargarPedidos();
  }

  cargarPedidos() {
    const userId = this.usuarioService.getAuth0Id();

    if (!userId) {
      this.error.set('Usuario no autenticado');
      this.loading.set(false);
      return;
    }

    this.pedidoService.obtenerPorUsuario(userId).subscribe({
      next: (data) => {
        this.pedidos.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Error cargando pedidos');
        this.loading.set(false);
      }
    });
  }

  agregarAlCarrito(producto: Producto) {
    const existe = this.carrito.find(p => p.productoId === producto.id);

    if (existe) {
      existe.cantidad++;
    } else {
      this.carrito.push({
        productoId: producto.id,
        cantidad: 1,
        precio: producto.precio
      });
    }
  }

  crearPedido() {
    const userId = this.usuarioService.getAuth0Id();
    if (!userId) return;

    if (this.carrito.length === 0) {
      alert('Carrito vacío');
      return;
    }

    const pedido: Pedido = {
      usuarioId: userId,
      detalles: this.carrito.map(i => ({
        productoId: i.productoId,
        cantidad: i.cantidad,
        precio: i.precio
      }))
    };

    this.pedidoService.crear(pedido).subscribe({
      next: () => {
        this.carrito = [];
        this.cargarPedidos();
      },
      error: () => alert('Error creando pedido')
    });
  }

  cerrarPedido(id: number) {
    this.pedidoService.cerrar(id).subscribe({
      next: () => this.cargarPedidos()
    });
  }
}