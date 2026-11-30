import { HttpErrorResponse } from '@angular/common/http';

// Convierte un error de HTTP en un texto legible para mostrar en pantalla.
export function mensajeDeError(err: HttpErrorResponse): string {
  if (err.status === 0) {
    return 'No se pudo conectar con la API. ¿Está corriendo?';
  }
  const mensaje = err.error?.message;
  if (Array.isArray(mensaje)) {
    return mensaje.join('. ');
  }
  return mensaje ?? 'Ocurrió un error inesperado.';
}
