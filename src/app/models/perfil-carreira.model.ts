import { PerfilId } from './perfil-id.model';

export interface CarreiraDetalhada {
  nome: string;
  descricao: string;
  emAlta: boolean;
  diaADia: string;
  ondeTrabalha: string[];
  habilidades: string[];
  comoComecar: string;
}

export interface CursoRecomendado {
  titulo: string;
  instituicao: string;
  localModalidade: string;
  requisito: string;
  motivo: string;
  link: string;
}

export interface PerfilCarreira {
  id: PerfilId;
  titulo: string;
  badge: string;
  corDestaque: string;
  textoBadge: string;
  descricao: string;
  pontosFortes: string[];
  carreiras: CarreiraDetalhada[];
  cursosRecomendados: CursoRecomendado[];
}
