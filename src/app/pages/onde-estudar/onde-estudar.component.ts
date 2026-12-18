import { TipoCusto } from './../../models/vocational.model';
import { OPCOES_ESTUDO } from '../../data/opcoes-estudo.data';
import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

type FiltroCurso = 'todos' | TipoCusto;

@Component({
  selector: 'app-onde-estudar',
  imports: [RouterLink],
  templateUrl: './onde-estudar.component.html',
  styleUrl: './onde-estudar.component.css'
})
export class OndeEstudarComponent {
  readonly todasOpcoes = OPCOES_ESTUDO;
  readonly filtroAtual = signal<FiltroCurso>('todos');

  readonly filtros: { id: FiltroCurso; label: string }[] = [
    { id: 'todos', label: `Todos (${this.todasOpcoes.length})` },
    {
      id: 'publico',
      label: `Público Gratuito (${this.contarPorTipo('publico')})`
    },
    {
      id: 'bolsas',
      label: `Pago • Bolsas / Aprendiz (${this.contarPorTipo('bolsas')})`
    },
    {
      id: 'online',
      label: `Online Gratuito (${this.contarPorTipo('online')})`
    }
  ];

  readonly opcoesFiltradas = computed(() => {
    const filtro = this.filtroAtual();
    if (filtro === 'todos') {
      return this.todasOpcoes;
    }
    return this.todasOpcoes.filter((item) => item.tipoCusto === filtro);
  });

  selecionarFiltro(filtro: FiltroCurso): void {
    this.filtroAtual.set(filtro);
  }

  private contarPorTipo(tipo: TipoCusto): number {
    return this.todasOpcoes.filter((item) => item.tipoCusto === tipo).length;
  }
}
