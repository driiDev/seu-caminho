import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';

import { QuizService } from './quiz.service';

function createMemoryStorage(): Storage {
  const store = new Map<string, string>();
  return {
    get length() {
      return store.size;
    },
    clear: () => store.clear(),
    getItem: (key: string) => store.get(key) ?? null,
    key: (index: number) => Array.from(store.keys())[index] ?? null,
    removeItem: (key: string) => {
      store.delete(key);
    },
    setItem: (key: string, value: string) => {
      store.set(key, value);
    }
  };
}

describe('QuizService', () => {
  let service: QuizService;

  beforeEach(() => {
    vi.stubGlobal('localStorage', createMemoryStorage());
    TestBed.configureTestingModule({});
    service = TestBed.inject(QuizService);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should calculate winner profile and percentages when completed', () => {
    for (let i = 0; i < service.totalPerguntas(); i++) {
      service.responder(i < 8 ? 'design' : 'tech');
    }

    expect(service.quizFinalizado()).toBe(true);
    expect(service.perfilVencedor().id).toBe('design');
    expect(service.perfilSecundario().id).toBe('tech');
    expect(service.empatePrincipal()).toBe(false);
    expect(service.rankingComPontuacao()[0].percentual).toBe(67);
  });

  it('should detect a tie between top two areas', () => {
    for (let i = 0; i < service.totalPerguntas(); i++) {
      service.responder(i < 6 ? 'saude' : 'educacao');
    }

    expect(service.empatePrincipal()).toBe(true);
  });

  it('should persist and restore answers from localStorage', () => {
    service.responder('industria');
    TestBed.flushEffects();

    TestBed.resetTestingModule();
    TestBed.configureTestingModule({});
    const restored = TestBed.inject(QuizService);

    expect(restored.respostas()).toEqual(['industria']);
    expect(restored.indiceAtual()).toBe(1);
  });
});
