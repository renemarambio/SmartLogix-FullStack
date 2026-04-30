import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Pedido } from '../../shared/models/pedido.model';

@Injectable({ providedIn: 'root' })
export class PedidoService {

  private api = environment.api.pedidos;

  constructor(private http: HttpClient) {}

  listar(): Observable<Pedido[]> {
    return this.http.get<any>(this.api)
      .pipe(map(res => res.data));
  }

  obtenerPorUsuario(usuarioId: string): Observable<Pedido[]> {
    return this.http.get<any>(`${this.api}/usuario/${usuarioId}`)
      .pipe(map(res => res.data));
  }

  crear(pedido: Pedido): Observable<Pedido> {
    return this.http.post<any>(this.api, pedido)
      .pipe(map(res => res.data));
  }

  cerrar(id: number): Observable<Pedido> {
    return this.http.put<any>(`${this.api}/${id}/cerrar`, {})
      .pipe(map(res => res.data));
  }
}