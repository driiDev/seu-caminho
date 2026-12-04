import { PerfilId } from './perfil-id.model';

export interface Pergunta {
    id: number;
    titulo: string;
    subtitulo?: string;
    opcoes: {
        texto: string;
        perfil: PerfilId;
    }[];
}
