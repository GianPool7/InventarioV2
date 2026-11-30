// Forma de un almacén tal como viaja por la API (JSON).
// Las fechas llegan como texto ISO, no como Date.
export interface Almacen {
  id: string;
  codigo: string;
  nombre: string;
  descripcion: string | null;
  direccion: string | null;
  activo: boolean;
  createdAt: string;
  updatedAt: string;
}

// Datos que se envían para crear o editar un almacén.
// `null` en descripción/dirección sirve para vaciar el campo.
export interface CrearAlmacen {
  codigo: string;
  nombre: string;
  descripcion?: string | null;
  direccion?: string | null;
  activo?: boolean;
}
