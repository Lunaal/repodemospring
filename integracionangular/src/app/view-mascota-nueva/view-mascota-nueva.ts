import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ServiceAdministrarMascotas } from '../services/service-administrar-mascotas';

@Component({
  selector: 'app-view-mascota-nueva',
  imports: [FormsModule],
  templateUrl: './view-mascota-nueva.html',
  styleUrl: './view-mascota-nueva.css',
})
export class ViewMascotaNueva {
  private serviceAdministrarMascotas = inject(ServiceAdministrarMascotas);

  mascota = {
    nombre: '',
    especie: '',
    raza: '',
    edad: 0,
    observaciones: ''
  };

  guardar(): void {
    console.log('Mascota a guardar:', this.mascota);
    this.serviceAdministrarMascotas.registrarMascota(this.mascota).subscribe({
      next: (data) => {
        console.log('Datos recibidos del servicio:', data);
        this.limpiar();
      },
      error: (err) => console.error('Error al llamar al servicio:', err),
    });
  }

  limpiar(): void {
    this.mascota = {
      nombre: '',
      especie: '',
      raza: '',
      edad: 0,
      observaciones: ''
    };
  }
}
