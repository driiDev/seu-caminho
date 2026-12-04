import { Pergunta } from '../models/pergunta.model';
import { PerfilCarreira } from '../models/perfil-carreira.model';
import { PerfilId } from '../models/perfil-id.model';
import { CursoGratuito } from '../models/curso-gratuito.model';
import { PassoPrimeiroEmprego } from '../models/passo-primeiro-emprego.model';

export const PERGUNTAS_QUIZ: Pergunta[] = [
  {
    id: 1,
    titulo: 'Em um trabalho em grupo na escola, qual parte você prefere assumir?',
    subtitulo: 'Pense no que flui mais natural para você.',
    opcoes: [
      { texto: 'Montar os slides, fazer a capa ou editar o vídeo de apresentação', perfil: 'criativo' },
      { texto: 'Pesquisar os dados, organizar a lógica ou mexer nas ferramentas digitais', perfil: 'tech' },
      { texto: 'Apresentar para a turma e ajudar os colegas que travaram', perfil: 'cuidado' },
      { texto: 'Dividir as tarefas, controlar o prazo e garantir que tudo seja entregue', perfil: 'pratico' }
    ]
  },
  {
    id: 2,
    titulo: 'Quando você tem um tempo livre no celular ou PC, o que mais prende sua atenção?',
    opcoes: [
      { texto: 'Entender como jogos, aplicativos ou sistemas funcionam por trás das telas', perfil: 'tech' },
      { texto: 'Criar conteúdos, desenhar, editar fotos/vídeos ou descobrir tendências', perfil: 'criativo' },
      { texto: 'Ver vídeos sobre curiosidades humanas, saúde, esportes ou animais', perfil: 'cuidado' },
      { texto: 'Aprender como ganhar dinheiro, organizar coisas ou resolver desafios práticos', perfil: 'pratico' }
    ]
  },
  {
    id: 3,
    titulo: 'Se acontecesse um problema técnico ou imprevisto em um evento da escola, você:',
    opcoes: [
      { texto: 'Iria direto testar os cabos, configurações ou descobrir a causa do erro', perfil: 'tech' },
      { texto: 'Improvisaria uma solução visual ou avisaria a galera de um jeito leve', perfil: 'criativo' },
      { texto: 'Acalmaria o pessoal e veria quem está precisando de ajuda no momento', perfil: 'cuidado' },
      { texto: 'Assumiria o comando para reorganizar o cronograma e resolver rápido', perfil: 'pratico' }
    ]
  },
  {
    id: 4,
    titulo: 'Qual dessas atividades práticas você toparia fazer em uma oficina gratuita?',
    opcoes: [
      { texto: 'Programar um aplicativo ou montar um robô do zero', perfil: 'tech' },
      { texto: 'Criar a identidade visual e o Instagram de uma marca fictícia', perfil: 'criativo' },
      { texto: 'Aprender primeiros socorros, bem-estar ou dinâmicas de grupo', perfil: 'cuidado' },
      { texto: 'Simular a abertura de um negócio e planejar custos e vendas', perfil: 'pratico' }
    ]
  },
  {
    id: 5,
    titulo: 'O que mais te dá sensação de dever cumprido no final do dia?',
    opcoes: [
      { texto: 'Ter resolvido um problema difícil usando raciocínio lógico', perfil: 'tech' },
      { texto: 'Ter criado algo original com a minha cara', perfil: 'criativo' },
      { texto: 'Ter feito diferença na vida de alguém ou ouvido um amigo', perfil: 'cuidado' },
      { texto: 'Ter batido uma meta ou colocado ordem em algo bagunçado', perfil: 'pratico' }
    ]
  },
  {
    id: 6,
    titulo: 'Qual ambiente de trabalho combina mais com o seu jeito?',
    opcoes: [
      { texto: 'Um espaço com computadores, tecnologia e desafios novos toda semana', perfil: 'tech' },
      { texto: 'Um estúdio ou agência dinâmica com liberdade para criar ideias', perfil: 'criativo' },
      { texto: 'Hospitais, escolas, clínicas ou projetos sociais perto de pessoas', perfil: 'cuidado' },
      { texto: 'Empresas, escritórios modernos, indústrias ou o meu próprio negócio', perfil: 'pratico' }
    ]
  },
  {
    id: 7,
    titulo: 'Quando um amigo pede um conselho, ele geralmente procura você porque:',
    opcoes: [
      { texto: 'Você analisa a situação friamente e aponta a saída mais lógica', perfil: 'tech' },
      { texto: 'Você sempre tem uma ideia diferente e fora da caixa', perfil: 'criativo' },
      { texto: 'Você sabe ouvir sem julgar e acolhe o que ele está sentindo', perfil: 'cuidado' },
      { texto: 'Você ajuda a montar um plano prático do que fazer passo a passo', perfil: 'pratico' }
    ]
  },
  {
    id: 8,
    titulo: 'Pensando no seu futuro profissional, o que pesa mais para você?',
    opcoes: [
      { texto: 'Trabalhar com inovação, tecnologia e áreas que crescem rápido', perfil: 'tech' },
      { texto: 'Ter liberdade de expressão, comunicação e projetos variados', perfil: 'criativo' },
      { texto: 'Sentir que o meu trabalho ajuda pessoas, animais ou a comunidade', perfil: 'cuidado' },
      { texto: 'Ter estabilidade, boa organização financeira e crescer na carreira', perfil: 'pratico' }
    ]
  }
];

export const PERFIS_CARREIRA: Record<PerfilId, PerfilCarreira> = {
  tech: {
    id: 'tech',
    titulo: 'Mente Tech & Lógica',
    badge: 'Perfil Analítico',
    corDestaque: 'var(--accent-violet)',
    descricao:
      'Você gosta de entender como as coisas funcionam por dentro, curte desafios de raciocínio e tem facilidade para lidar com ferramentas digitais e resolução de problemas.',
    pontosFortes: ['Raciocínio lógico', 'Curiosidade investigativa', 'Foco na solução de problemas'],
    carreiras: [
      {
        nome: 'Desenvolvimento de Software (Web e Mobile)',
        descricao: 'Criação de sites, aplicativos e sistemas usados no dia a dia.',
        emAlta: true
      },
      {
        nome: 'Ciência e Análise de Dados',
        descricao: 'Transformar números e informações em decisões inteligentes para empresas.',
        emAlta: true
      },
      {
        nome: 'Segurança da Informação e Automação',
        descricao: 'Proteção de sistemas digitais e criação de processos inteligentes.',
        emAlta: true
      }
    ],
    dicaInicial:
      'Comece treinando lógica de programação gratuita online e fique de olho nos cursos técnicos integrados da região.'
  },
  criativo: {
    id: 'criativo',
    titulo: 'Criativo & Comunicador',
    badge: 'Perfil Expressivo',
    corDestaque: 'var(--accent-coral)',
    descricao:
      'Você enxerga detalhes visuais que passam despercebidos, gosta de expressar ideias e tem talento para conectar pessoas através de imagens, textos ou vídeos.',
    pontosFortes: ['Criatividade', 'Comunicação clara', 'Olhar estético e inovador'],
    carreiras: [
      {
        nome: 'Design Digital e UX/UI',
        descricao: 'Desenho de interfaces bonitas e fáceis de usar para aplicativos e sites.',
        emAlta: true
      },
      {
        nome: 'Marketing Digital e Social Media',
        descricao: 'Estratégias de conteúdo, campanhas e posicionamento de marcas na internet.',
        emAlta: true
      },
      {
        nome: 'Produção Audiovisual e Edição',
        descricao: 'Criação de vídeos, roteiros, animações e conteúdos multimídia.',
        emAlta: false
      }
    ],
    dicaInicial:
      'Monte uma pasta (portfólio) com seus melhores trabalhos escolares, edições ou designs — isso vale ouro desde cedo.'
  },
  cuidado: {
    id: 'cuidado',
    titulo: 'Cuidado & Pessoas',
    badge: 'Perfil Humano',
    corDestaque: 'var(--accent-mint)',
    descricao:
      'Você tem empatia natural, sabe ouvir e se sente motivado quando percebe que suas ações ajudam o bem-estar, o aprendizado ou a saúde de outras pessoas.',
    pontosFortes: ['Empatia', 'Trabalho em equipe', 'Escuta ativa e paciência'],
    carreiras: [
      {
        nome: 'Enfermagem e Área da Saúde',
        descricao: 'Cuidado direto com pacientes em hospitais, clínicas e atenção básica.',
        emAlta: true
      },
      {
        nome: 'Psicologia e Recursos Humanos',
        descricao: 'Apoio à saúde mental e desenvolvimento de pessoas nas organizações.',
        emAlta: true
      },
      {
        nome: 'Educação, Esportes e Medicina Veterinária',
        descricao: 'Ensino, promoção de saúde física ou cuidado animal e ambiental.',
        emAlta: false
      }
    ],
    dicaInicial:
      'Participe de projetos voluntários, grêmio estudantil ou monitorias na escola para desenvolver sua liderança humana.'
  },
  pratico: {
    id: 'pratico',
    titulo: 'Prático & Gestor',
    badge: 'Perfil Estratégico',
    corDestaque: '#FBBF24',
    descricao:
      'Você gosta de ver resultado concreto, organiza tarefas com facilidade e tem perfil para liderar projetos, cuidar de finanças ou empreender.',
    pontosFortes: ['Organização', 'Iniciativa', 'Visão prática e liderança'],
    carreiras: [
      {
        nome: 'Administração e Gestão Financeira',
        descricao: 'Planejamento de empresas, controle de orçamento e tomada de decisão.',
        emAlta: false
      },
      {
        nome: 'Logística e Comércio Exterior',
        descricao: 'Organização de entregas, estoques e operações de grandes empresas.',
        emAlta: true
      },
      {
        nome: 'Engenharia e Mecatrônica Industrial',
        descricao: 'Projetos físicos, manutenção e processos produtivos na indústria.',
        emAlta: true
      }
    ],
    dicaInicial:
      'Programas de Jovem Aprendiz na área administrativa são uma das portas mais rápidas para ganhar experiência real.'
  }
};

export const CURSOS_GRATUITOS: CursoGratuito[] = [
  {
    id: 'ifsul-sapucaia',
    titulo: 'Ensino Médio Integrado ao Técnico (Informática, Mecânica, Adm e mais)',
    instituicao: 'IFSul — Câmpus Sapucaia do Sul',
    cidade: 'Sapucaia do Sul / RS',
    modalidade: 'Presencial',
    faixaEtaria: 'Conclusão do 9º ano',
    descricao:
      'Você faz o Ensino Médio junto com uma formação técnica pública, gratuita e de alta qualidade aqui na cidade.',
    link: 'https://www.sapucaia.ifsul.edu.br',
    tag: '100% Público e Gratuito'
  },
  {
    id: 'senai-rs',
    titulo: 'Aprendizagem Industrial e Iniciação Profissional',
    instituicao: 'SENAI — Sapucaia do Sul e Região',
    cidade: 'Sapucaia do Sul / São Leopoldo',
    modalidade: 'Presencial',
    faixaEtaria: 'A partir de 14 anos',
    descricao:
      'Cursos práticos nas áreas de Tecnologia, Automação, Mecânica e Logística com forte ligação com as indústrias locais.',
    link: 'https://www.senairs.org.br',
    tag: 'Foco na Indústria'
  },
  {
    id: 'senac-psg',
    titulo: 'Programa Senac de Gratuidade (PSG) e Jovem Aprendiz',
    instituicao: 'SENAC — Vale do Sinos',
    cidade: 'São Leopoldo / Canoas',
    modalidade: 'Híbrido',
    faixaEtaria: 'A partir de 14 anos',
    descricao:
      'Vagas gratuitas em Administração, Vendas, Tecnologia da Informação, Design e Comunicação para estudantes de baixa renda.',
    link: 'https://www.senacrs.com.br',
    tag: 'Comércio & Serviços'
  },
  {
    id: 'fundacao-bradesco',
    titulo: 'Cursos Livres com Certificado (Office, Lógica, Comunicação e Finanças)',
    instituicao: 'Escola Virtual — Fundação Bradesco',
    cidade: 'Online (Todo o Brasil)',
    modalidade: 'EAD',
    faixaEtaria: 'Livre (12+ anos)',
    descricao:
      'Cursos rápidos pelo celular ou computador para você já colocar certificados reais no seu primeiro currículo.',
    link: 'https://www.ev.org.br',
    tag: 'Certificado Rápido'
  }
];

export const PRIMEIROS_PASSOS: PassoPrimeiroEmprego[] = [
  {
    ordem: 1,
    titulo: 'Garanta seus documentos básicos',
    resumo: 'RG atualizado e CPF regularizado são obrigatórios para qualquer vaga.',
    detalhe:
      'Peça ajuda aos seus responsáveis para conferir se o seu RG está em bom estado e tenha o número do seu CPF anotado.'
  },
  {
    ordem: 2,
    titulo: 'Ative a Carteira de Trabalho Digital',
    resumo: 'Hoje não precisa mais de carteira de papel: tudo fica no celular.',
    detalhe:
      'Baixe o aplicativo "Carteira de Trabalho Digital" na loja do celular e entre usando a sua conta Gov.br.'
  },
  {
    ordem: 3,
    titulo: 'Fique por dentro do Jovem Aprendiz (14+ anos)',
    resumo: 'A lei permite trabalhar registrado a partir dos 14 anos sem atrapalhar a escola.',
    detalhe:
      'Você trabalha em horário reduzido (4h a 6h por dia), recebe salário, vale-transporte e faz um curso de capacitação junto.'
  },
  {
    ordem: 4,
    titulo: 'Monte seu primeiro currículo sem experiência',
    resumo: 'Ninguém espera que você já tenha trabalhado antes — destaque seu potencial.',
    detalhe:
      'Coloque sua escola atual, cursos gratuitos online que você concluiu, projetos escolares e habilidades como organização ou informática.'
  }
];