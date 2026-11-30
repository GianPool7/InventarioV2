import { Route } from '@angular/router';
import { AlmacenForm } from './almacenes/almacen-form';
import { AlmacenesLista } from './almacenes/almacenes-lista';

export const appRoutes: Route[] = [
  { path: 'almacenes', component: AlmacenesLista },
  { path: 'almacenes/nuevo', component: AlmacenForm },
  { path: 'almacenes/:id/editar', component: AlmacenForm },
  { path: '', redirectTo: 'almacenes', pathMatch: 'full' },
];
