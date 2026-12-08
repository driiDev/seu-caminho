import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrimeiroEmpregoComponent } from './primeiro-emprego.component';

describe('PrimeiroEmpregoComponent', () => {
  let component: PrimeiroEmpregoComponent;
  let fixture: ComponentFixture<PrimeiroEmpregoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrimeiroEmpregoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrimeiroEmpregoComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
