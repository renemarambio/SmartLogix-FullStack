import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Producto } from '../../shared/models/producto.model';

@Injectable({ providedIn: 'root' })
export class ProductoService {

  constructor(private http: HttpClient) {}

  listar(): Observable<Producto[]> {
    return this.http.get<any>(environment.api.productos)
      .pipe(
        map(res => res.data) // 🔥 CLAVE
      );
  }
}