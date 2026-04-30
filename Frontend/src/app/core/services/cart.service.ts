import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class CartService {

  private _items = signal<any[]>([]);

  items = this._items.asReadonly();

  add(producto: any) {
    const current = this._items();

    const existe = current.find(p => p.productoId === producto.id);

    if (existe) {
      existe.cantidad++;
    } else {
      current.push({
        productoId: producto.id,
        nombre: producto.nombre,
        cantidad: 1,
        precio: producto.precio
      });
    }

    this._items.set([...current]);
  }

  clear() {
    this._items.set([]);
  }

  getItems() {
    return this._items();
  }

  getTotalItems(): number {
    return this._items().reduce((sum, i) => sum + i.cantidad, 0);
  }
}