import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewMascotaNueva } from './view-mascota-nueva';

describe('ViewMascotaNueva', () => {
  let component: ViewMascotaNueva;
  let fixture: ComponentFixture<ViewMascotaNueva>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewMascotaNueva]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewMascotaNueva);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
