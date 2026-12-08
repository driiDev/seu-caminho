import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OndeEstudarComponent } from './onde-estudar.component';

describe('OndeEstudarComponent', () => {
  let component: OndeEstudarComponent;
  let fixture: ComponentFixture<OndeEstudarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OndeEstudarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OndeEstudarComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
