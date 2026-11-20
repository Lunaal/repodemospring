import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ServiceAdministrarMascotas {
  private http = inject(HttpClient);
  private urlMascotaNueva = `${environment.apiUrl}/mascota/nueva`;

  registrarMascota(m: any): Observable<any> {
    return this.http.post<any>(this.urlMascotaNueva, m);
  }
}
