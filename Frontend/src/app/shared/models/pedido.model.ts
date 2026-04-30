export interface DetallePedido {
  productoId: number;
  cantidad: number;
  precio: number;
}

export interface Pedido {
  id?: number;
  usuarioId: string;
  fecha?: string;
  total?: number;
  estado?: 'ABIERTO' | 'CERRADO';
  detalles: DetallePedido[];
}