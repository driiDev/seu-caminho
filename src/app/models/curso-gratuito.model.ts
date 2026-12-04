export interface CursoGratuito {
    id: string;
    titulo: string;
    instituicao: string;
    cidade: string;
    modalidade: 'Presencial' | 'EAD' | 'Híbrido';
    faixaEtaria: string;
    descricao: string;
    link: string;
    tag: string;
}
