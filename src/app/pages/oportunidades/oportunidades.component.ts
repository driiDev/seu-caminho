import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CURSOS_GRATUITOS, PRIMEIROS_PASSOS } from '../../data/vocational.data';

@Component({
  selector: 'app-oportunidades',
  imports: [RouterLink],
  templateUrl: './oportunidades.component.html',
  styleUrl: './oportunidades.component.css'
})
export class OportunidadesComponent {
  readonly cursos = CURSOS_GRATUITOS;
  readonly passos = PRIMEIROS_PASSOS;
}