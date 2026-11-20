import { Routes } from '@angular/router';
import { ViewProductos } from './view-productos/view-productos';
import { ViewProductoNuevo } from './view-producto-nuevo/view-producto-nuevo';
import { ViewMascotaNueva } from './view-mascota-nueva/view-mascota-nueva';

export const routes: Routes = [
  { path: 'productos', component: ViewProductos, title: 'Listado de productos' },
  { path: 'producto/nuevo', component: ViewProductoNuevo, title: 'Producto nuevo' },
  { path: 'mascota/nueva', component: ViewMascotaNueva, title: 'Registrar mascota' }
];
