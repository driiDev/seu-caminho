import { PRIMEIROS_PASSOS } from '../../data/primeiros-passos.data';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-primeiro-emprego',
  imports: [RouterLink],
  templateUrl: './primeiro-emprego.component.html',
  styleUrl: './primeiro-emprego.component.css'
})
export class PrimeiroEmpregoComponent {
  readonly passos = PRIMEIROS_PASSOS;
}