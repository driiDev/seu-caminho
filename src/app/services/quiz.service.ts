import { PERFIS_CARREIRA } from '../data/perfis-carreira.data';
import { PERGUNTAS_QUIZ } from '../data/perguntas-quiz.data';
import { Injectable, signal, computed, effect } from '@angular/core';
import { PerfilId } from '../models/perfil-id.model';
import { PerfilCarreira } from '../models/perfil-carreira.model';

export interface PontuacaoPerfil {
  perfil: PerfilCarreira;
  pontos: number;
  percentual: number;
}

interface QuizStorageState {
  indiceAtual: number;
  respostas: PerfilId[];
}

const QUIZ_STORAGE_KEY = 'escolha-seu-caminho-quiz';
const PERFIS_VALIDOS: PerfilId[] = [
  'tech',
  'design',
  'comunicacao',
  'industria',
  'saude',
  'educacao'
];

@Injectable({
  providedIn: 'root'
})
export class QuizService {
  readonly perguntas = PERGUNTAS_QUIZ;
  readonly todasAreas: PerfilCarreira[] = Object.values(PERFIS_CARREIRA);

  readonly totalPerguntas = computed(() => this.perguntas.length);
  readonly indiceAtual = signal<number>(0);
  readonly respostas = signal<PerfilId[]>([]);

  readonly perguntaAtual = computed(() => this.perguntas[this.indiceAtual()]);

  readonly progressoPercentual = computed(() => {
    const respondidas = this.respostas().filter(Boolean).length;
    return Math.round((respondidas / this.totalPerguntas()) * 100);
  });

  readonly quizFinalizado = computed(
    () => this.respostas().filter(Boolean).length === this.totalPerguntas()
  );

  // Ordena todas as 6 áreas da maior para a menor pontuação com percentual de afinidade
  readonly rankingComPontuacao = computed<PontuacaoPerfil[]>(() => {
    const contagem: Record<PerfilId, number> = {
      tech: 0,
      design: 0,
      comunicacao: 0,
      industria: 0,
      saude: 0,
      educacao: 0
    };

    let totalRespondidas = 0;
    for (const perfil of this.respostas()) {
      if (perfil) {
        contagem[perfil]++;
        totalRespondidas++;
      }
    }

    const ordenados = [...PERFIS_VALIDOS].sort(
      (a, b) => contagem[b] - contagem[a]
    );

    return ordenados.map((id) => ({
      perfil: PERFIS_CARREIRA[id],
      pontos: contagem[id],
      percentual:
        totalRespondidas > 0
          ? Math.round((contagem[id] / totalRespondidas) * 100)
          : 0
    }));
  });

  // Ordena todas as 6 áreas da maior para a menor pontuação
  readonly rankingPerfis = computed<PerfilCarreira[]>(() =>
    this.rankingComPontuacao().map((item) => item.perfil)
  );

  readonly perfilVencedor = computed<PerfilCarreira>(
    () => this.rankingPerfis()[0]
  );

  readonly perfilSecundario = computed<PerfilCarreira>(
    () => this.rankingPerfis()[1]
  );

  readonly empatePrincipal = computed<boolean>(() => {
    const ranking = this.rankingComPontuacao();
    return ranking.length >= 2 && ranking[0].pontos > 0 && ranking[0].pontos === ranking[1].pontos;
  });

  constructor() {
    this.carregarEstadoSalvo();

    effect(() => {
      this.salvarEstado({
        indiceAtual: this.indiceAtual(),
        respostas: this.respostas()
      });
    });
  }

  buscarPerfilPorId(id: PerfilId): PerfilCarreira {
    return PERFIS_CARREIRA[id];
  }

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
    if (this.indiceAtual() > 0) {
      this.indiceAtual.update((i) => i - 1);
    }
  }

  reiniciar(): void {
    this.indiceAtual.set(0);
    this.respostas.set([]);
  }

  private carregarEstadoSalvo(): void {
    try {
      const raw = localStorage.getItem(QUIZ_STORAGE_KEY);
      if (!raw) {
        return;
      }

      const parsed = JSON.parse(raw) as Partial<QuizStorageState>;
      const respostasValidas = Array.isArray(parsed.respostas)
        ? parsed.respostas.slice(0, this.perguntas.length).filter((r): r is PerfilId =>
            PERFIS_VALIDOS.includes(r as PerfilId)
          )
        : [];

      const indiceSeguro =
        typeof parsed.indiceAtual === 'number' &&
        parsed.indiceAtual >= 0 &&
        parsed.indiceAtual < this.perguntas.length
          ? parsed.indiceAtual
          : 0;

      if (respostasValidas.length > 0) {
        this.respostas.set(respostasValidas);
        this.indiceAtual.set(indiceSeguro);
      }
    } catch {
      // Ignora estado corrompido ou indisponibilidade de storage
    }
  }

  private salvarEstado(estado: QuizStorageState): void {
    try {
      if (estado.respostas.length === 0) {
        localStorage.removeItem(QUIZ_STORAGE_KEY);
        return;
      }
      localStorage.setItem(QUIZ_STORAGE_KEY, JSON.stringify(estado));
    } catch {
      // Ignora indisponibilidade de storage
    }
  }
}