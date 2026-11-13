import { Component } from '@angular/core';
import { ModalServicio } from '../modal-servicio/modal-servicio';

@Component({
  selector: 'app-view-servicios',
  imports: [ModalServicio],
  templateUrl: './view-servicio.html',
  styleUrl: './view-servicio.css',
})
export class ViewServicio {

  servicios: any[] = [
    {
      id: 1,
      nombre: 'Mantenimiento de laptops',
      descripcion: 'Limpieza interna y externa de laptop',
      precio: 80,
      disponible: true
    },
    {
      id: 2,
      nombre: 'Instalación de Windows',
      descripcion: 'Instalación y configuración del sistema operativo',
      precio: 60,
      disponible: true
    },
    {
      id: 3,
      nombre: 'Reparación de computadoras',
      descripcion: 'Diagnóstico y reparación de hardware',
      precio: 120,
      disponible: true
    },
    {
      id: 4,
      nombre: 'Instalación de programas',
      descripcion: 'Instalación de software y controladores',
      precio: 40,
      disponible: false
    }
  ];

  mostrarModal = false;

  servicioSeleccionado: any = null;

  editarServicio(servicio: any) {
    this.servicioSeleccionado = { ...servicio };
    this.mostrarModal = true;
  }

  actualizarServicio(servicioActualizado: any) {
    this.servicios = this.servicios.map(servicio =>
      servicio.id === servicioActualizado.id
        ? servicioActualizado
        : servicio
    );
  }

  cerrarModal() {
    this.mostrarModal = false;
    this.servicioSeleccionado = null;
  }
}