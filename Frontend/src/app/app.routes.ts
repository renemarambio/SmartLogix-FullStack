import { Routes } from '@angular/router';
import { InventarioPage } from './pages/inventario/inventario';
import { PedidosPage } from './pages/pedidos/pedidos';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [

  // 🔥 HOME → redirige a inventario
  {
    path: '',
    redirectTo: 'inventario',
    pathMatch: 'full'
  },

  // 📦 INVENTARIO (público)
  {
    path: 'inventario',
    component: InventarioPage
  },

  // 🛒 PEDIDOS (PROTEGIDO)
  {
    path: 'pedidos',
    component: PedidosPage,
    canActivate: [authGuard]
  },

  // ❌ 404
  {
    path: '**',
    redirectTo: 'inventario'
  }
];