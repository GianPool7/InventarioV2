import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Almacen, CrearAlmacen } from '@almacen/domain';
import { API_URL } from '../api';

@Injectable({ providedIn: 'root' })
export class AlmacenesService {
  private readonly http = inject(HttpClient);
  private readonly url = `${API_URL}/almacenes`;

  listar(): Observable<Almacen[]> {
    return this.http.get<Almacen[]>(this.url);
  }

  obtener(id: string): Observable<Almacen> {
    return this.http.get<Almacen>(`${this.url}/${id}`);
  }

  crear(datos: CrearAlmacen): Observable<Almacen> {
    return this.http.post<Almacen>(this.url, datos);
  }

  actualizar(id: string, datos: Partial<CrearAlmacen>): Observable<Almacen> {
    return this.http.patch<Almacen>(`${this.url}/${id}`, datos);
  }

  eliminar(id: string): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
