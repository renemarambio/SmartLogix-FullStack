import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductoService } from '../../core/services/producto.service';
import { Producto } from '../../shared/models/producto.model';
import { CartService } from '../../core/services/cart.service';

@Component({
  selector: 'app-inventario',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './inventario.html',
  styleUrl: './inventario.css'
})
export class InventarioPage implements OnInit {

  productos = signal<Producto[]>([]);
  loading = signal(true);
  error = signal<string | null>(null);

  constructor(
    private productoService: ProductoService,
    private cart: CartService
  ) {}

  ngOnInit(): void {
    this.cargarProductos();
  }

  cargarProductos() {
    this.loading.set(true);

    this.productoService.listar().subscribe({
      next: (data) => {
        this.productos.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Error cargando productos');
        this.loading.set(false);
      }
    });
  }

  agregar(producto: Producto) {
    this.cart.add(producto);
  }
}