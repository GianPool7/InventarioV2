import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Almacen } from '@almacen/domain';
import { mensajeDeError } from '../errores';
import { AlmacenesService } from './almacenes.service';

@Component({
  selector: 'app-almacenes-lista',
  imports: [RouterLink],
  template: `
    <div class="encabezado">
      <h1>Almacenes</h1>
      <a class="boton" routerLink="/almacenes/nuevo">Nuevo almacén</a>
    </div>

    @if (mensaje()) {
      <p class="error">{{ mensaje() }}</p>
    }

    @if (cargando()) {
      <p>Cargando...</p>
    } @else if (error()) {
      <p class="error">{{ error() }}</p>
      <button type="button" (click)="cargar()">Reintentar</button>
    } @else if (almacenes().length === 0) {
      <p>No hay almacenes todavía.</p>
    } @else {
      <table>
        <thead>
          <tr>
            <th>Código</th>
            <th>Nombre</th>
            <th>Dirección</th>
            <th>Activo</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          @for (a of almacenes(); track a.id) {
            <tr>
              <td>{{ a.codigo }}</td>
              <td>{{ a.nombre }}</td>
              <td>{{ a.direccion ?? '—' }}</td>
              <td>{{ a.activo ? 'Sí' : 'No' }}</td>
              <td class="acciones">
                <a [routerLink]="['/almacenes', a.id, 'editar']">Editar</a>
                <button type="button" class="peligro" (click)="eliminar(a)">
                  Eliminar
                </button>
              </td>
            </tr>
          }
        </tbody>
      </table>
    }
  `,
})
export class AlmacenesLista {
  private readonly almacenesService = inject(AlmacenesService);

  protected readonly almacenes = signal<Almacen[]>([]);
  protected readonly cargando = signal(true);
  protected readonly error = signal<string | null>(null);
  protected readonly mensaje = signal<string | null>(null);

  constructor() {
    this.cargar();
  }

  protected cargar(): void {
    this.cargando.set(true);
    this.error.set(null);

    this.almacenesService.listar().subscribe({
      next: (datos) => {
        this.almacenes.set(datos);
        this.cargando.set(false);
      },
      error: (err: HttpErrorResponse) => {
        this.error.set(mensajeDeError(err));
        this.cargando.set(false);
      },
    });
  }

  protected eliminar(almacen: Almacen): void {
    if (!confirm(`¿Eliminar el almacén ${almacen.codigo} - ${almacen.nombre}?`)) {
      return;
    }

    this.mensaje.set(null);
    this.almacenesService.eliminar(almacen.id).subscribe({
      next: () => this.cargar(),
      error: (err: HttpErrorResponse) => this.mensaje.set(mensajeDeError(err)),
    });
  }
}
