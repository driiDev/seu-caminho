import { Component } from '@angular/core';
import { CURSOS_GRATUITOS } from '../../data/vocational.data';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-onde-estudar',
  imports: [RouterLink],
  templateUrl: './onde-estudar.component.html',
  styleUrl: './onde-estudar.component.css',
})
export class OndeEstudarComponent {
  readonly cursos = CURSOS_GRATUITOS;

}
