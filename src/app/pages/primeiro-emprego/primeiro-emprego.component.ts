import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PRIMEIROS_PASSOS } from '../../data/vocational.data';

@Component({
  selector: 'app-primeiro-emprego',
  imports: [RouterLink],
  templateUrl: './primeiro-emprego.component.html',
  styleUrl: './primeiro-emprego.component.css',
})
export class PrimeiroEmpregoComponent {
  readonly passos =   PRIMEIROS_PASSOS;

}
