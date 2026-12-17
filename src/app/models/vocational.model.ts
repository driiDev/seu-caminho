import { PerfilId } from './perfil-id.model';

export interface OpcaoQuiz {
  texto: string;
  perfil: PerfilId;
}

export interface PerguntaQuiz {
  id: number;
  titulo: string;
  opcoes: OpcaoQuiz[];
}

export type TipoCusto = 'publico' | 'bolsas' | 'online';

export interface OpcaoEstudo {
  id: string;
  tipoCusto: TipoCusto;
  seloCusto: string;
  corSelo: string;
  instituicao: string;
  cidade: string;
  modalidade: string;
  ingresso: string;
  cursosOfertados: string[];
  descricao: string;
  observacaoCusto: string;
  link: string;
  textoBotao: string;
}

export interface PrimeiroPasso {
  ordem: number;
  titulo: string;
  resumo: string;
  detalhe: string;
  link: string;
  textoLink: string;
}