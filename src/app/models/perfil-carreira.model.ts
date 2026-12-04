import { PerfilId } from "./perfil-id.model";

export interface PerfilCarreira {
    id: PerfilId;
    titulo: string;
    badge: string;
    corDestaque: string;
    descricao: string;
    pontosFortes: string[];
    carreiras: {
        nome: string;
        descricao: string;
        emAlta: boolean;
    }[];
    dicaInicial: string;

}
