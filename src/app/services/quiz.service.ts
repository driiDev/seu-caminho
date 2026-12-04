import { computed, Injectable, signal } from '@angular/core';
import { PERFIS_CARREIRA, PERGUNTAS_QUIZ } from '../data/vocational.data';
import { PerfilId } from '../models/perfil-id.model';
import { PerfilCarreira } from '../models/perfil-carreira.model';

@Injectable({
  providedIn: 'root',
})
export class QuizService {
  readonly perguntas = PERGUNTAS_QUIZ;
  readonly indiceAtual = signal<number>(0);
  readonly respostas = signal<PerfilId[]>([]);
  readonly totalPerguntas = computed(() => this.perguntas.length);
  readonly perguntaAtual = computed(() => this.perguntas[this.indiceAtual()]);

  readonly progressoPercentual = computed(() => {
    const respondidas = this.respostas().length;
    return Math.round((respondidas / this.totalPerguntas()) * 100);
  });

  readonly quizFinalizado = computed(
    () => this.respostas().length === this.totalPerguntas()
  );

  readonly perfilVencedor = computed<PerfilCarreira>(() => {
    const contagem: Record<PerfilId, number> = {
      tech: 0,
      criativo: 0,
      cuidado: 0,
      pratico: 0
    };

    for(const perfil of this.respostas()){
      contagem[perfil]++;
    }

    const ordemPerfis: PerfilId[] = ['tech', 'criativo', 'cuidado', 'pratico'];
    let vencedor: PerfilId = 'tech';
    let maiorPontuacao = -1;

    for (const id of ordemPerfis) {
      if (contagem[id] > maiorPontuacao){
        maiorPontuacao = contagem[id];
        vencedor = id;
      }
    }
    return PERFIS_CARREIRA[vencedor]
  });

  responder(perfilEscolhido: PerfilId): void {
    const indice = this.indiceAtual();

    this.respostas.update((listaAtual) => {
      const novaLista = [...listaAtual];
      novaLista[indice] = perfilEscolhido;
      return novaLista;
    });

    if (indice < this.totalPerguntas() - 1) {
      this.indiceAtual.update((i) => i + 1);
    }
  }

  voltarPergunta(): void {
    if(this.indiceAtual() > 0) {
      this.indiceAtual.update((i) => i - 1);
    }
  }

  reiniciar(): void {
    this.indiceAtual.set(0);
    this.respostas.set([]);
  }
}
