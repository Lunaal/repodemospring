import { TestBed } from '@angular/core/testing';

import { ServiceAdministrarMascotas } from './service-administrar-mascotas';

describe('ServiceAdministrarMascotas', () => {
  let service: ServiceAdministrarMascotas;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ServiceAdministrarMascotas);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
