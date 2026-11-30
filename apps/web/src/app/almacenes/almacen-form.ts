import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import {
  NonNullableFormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import {
  CrearAlmacen,
  LONGITUD_CODIGO,
  LONGITUD_NOMBRE_ALMACEN,
  LONGITUD_TEXTO,
} from '@almacen/domain';
import { mensajeDeError } from '../errores';
import { AlmacenesService } from './almacenes.service';

@Component({
  selector: 'app-almacen-form',
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <h1>{{ esEdicion ? 'Editar almacén' : 'Nuevo almacén' }}</h1>

    @if (cargando()) {
      <p>Cargando...</p>
    } @else {
      <form [formGroup]="form" (ngSubmit)="guardar()">
        <label>
          Código *
          <input formControlName="codigo" [maxlength]="longitudCodigo" />
          @if (invalido('codigo')) {
            <small class="error">El código es obligatorio.</small>
          }
        </label>

        <label>
          Nombre *
          <input formControlName="nombre" [maxlength]="longitudNombre" />
          @if (invalido('nombre')) {
            <small class="error">El nombre es obligatorio.</small>
          }
        </label>

        <label>
          Descripción
          <input formControlName="descripcion" [maxlength]="longitudTexto" />
        </label>

        <label>
          Dirección
          <input formControlName="direccion" [maxlength]="longitudTexto" />
        </label>

        <label class="check">
          <input type="checkbox" formControlName="activo" />
          Activo
        </label>

        @if (error()) {
          <p class="error">{{ error() }}</p>
        }

        <div class="acciones">
          <button type="submit" [disabled]="guardando()">
            {{ guardando() ? 'Guardando...' : 'Guardar' }}
          </button>
          <a routerLink="/almacenes">Cancelar</a>
        </div>
      </form>
    }
  `,
})
export class AlmacenForm {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly almacenesService = inject(AlmacenesService);
  private readonly router = inject(Router);
  private readonly id = inject(ActivatedRoute).snapshot.paramMap.get('id');

  protected readonly esEdicion = this.id !== null;
  protected readonly longitudCodigo = LONGITUD_CODIGO;
  protected readonly longitudNombre = LONGITUD_NOMBRE_ALMACEN;
  protected readonly longitudTexto = LONGITUD_TEXTO;

  protected readonly cargando = signal(this.esEdicion);
  protected readonly guardando = signal(false);
  protected readonly error = signal<string | null>(null);

  protected readonly form = this.fb.group({
    codigo: ['', [Validators.required, Validators.maxLength(LONGITUD_CODIGO)]],
    nombre: [
      '',
      [Validators.required, Validators.maxLength(LONGITUD_NOMBRE_ALMACEN)],
    ],
    descripcion: ['', Validators.maxLength(LONGITUD_TEXTO)],
    direccion: ['', Validators.maxLength(LONGITUD_TEXTO)],
    activo: [true],
  });

  constructor() {
    if (this.id) {
      this.almacenesService.obtener(this.id).subscribe({
        next: (almacen) => {
          this.form.patchValue({
            ...almacen,
            descripcion: almacen.descripcion ?? '',
            direccion: almacen.direccion ?? '',
          });
          this.cargando.set(false);
        },
        error: (err: HttpErrorResponse) => {
          this.error.set(mensajeDeError(err));
          this.cargando.set(false);
        },
      });
    }
  }

  protected invalido(campo: 'codigo' | 'nombre'): boolean {
    const control = this.form.controls[campo];
    return control.invalid && control.touched;
  }

  protected guardar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const valores = this.form.getRawValue();
    const datos: CrearAlmacen = {
      codigo: valores.codigo.trim(),
      nombre: valores.nombre.trim(),
      descripcion: valores.descripcion.trim() || null,
      direccion: valores.direccion.trim() || null,
      activo: valores.activo,
    };

    this.guardando.set(true);
    this.error.set(null);

    const peticion = this.id
      ? this.almacenesService.actualizar(this.id, datos)
      : this.almacenesService.crear(datos);

    peticion.subscribe({
      next: () => this.router.navigate(['/almacenes']),
      error: (err: HttpErrorResponse) => {
        this.error.set(mensajeDeError(err));
        this.guardando.set(false);
      },
    });
  }
}
