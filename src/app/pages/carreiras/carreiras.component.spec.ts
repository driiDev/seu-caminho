import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { CarreirasComponent } from './carreiras.component';

describe('CarreirasComponent', () => {
  let component: CarreirasComponent;
  let fixture: ComponentFixture<CarreirasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CarreirasComponent],
      providers: [provideRouter([])]
    }).compileComponents();

    fixture = TestBed.createComponent(CarreirasComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show only trending careers by default and allow viewing all', () => {
    expect(component.apenasEmAlta()).toBe(true);
    expect(component.carreirasFiltradas().every((c) => c.emAlta)).toBe(true);

    component.alternarFiltroEmAlta(false);
    expect(component.carreirasFiltradas().length).toBe(component.todasCarreiras.length);
  });

  it('should filter careers by area', () => {
    component.alternarFiltroEmAlta(false);
    component.selecionarArea('tech');
    expect(component.carreirasFiltradas().length).toBeGreaterThan(0);
    expect(component.carreirasFiltradas().every((c) => c.areaId === 'tech')).toBe(true);
  });
});
