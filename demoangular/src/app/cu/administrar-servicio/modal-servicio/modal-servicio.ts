import { Component, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-modal-servicio',
  imports: [FormsModule],
  templateUrl: './modal-servicio.html',
  styleUrl: './modal-servicio.css',
})
export class ModalServicio {

  servicio = input<any>();

  cerrar = output<void>();

  guardarServicio = output<any>();

  nombre = '';
  descripcion = '';
  precio = 0;
  disponible = true;

  ngOnInit() {
    this.nombre = this.servicio()?.nombre;
    this.descripcion = this.servicio()?.descripcion;
    this.precio = this.servicio()?.precio;
    this.disponible = this.servicio()?.disponible;
  }

  guardar() {
    const servicioActualizado = {
      id: this.servicio()?.id,
      nombre: this.nombre,
      descripcion: this.descripcion,
      precio: this.precio,
      disponible: this.disponible
    };

    this.guardarServicio.emit(servicioActualizado);
    this.cerrar.emit();
  }
}