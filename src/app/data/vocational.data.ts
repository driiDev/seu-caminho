import { PerfilId } from '../models/perfil-id.model';
import { PerfilCarreira } from '../models/perfil-carreira.model';
import {
  OpcaoEstudo,
  PerguntaQuiz,
  PrimeiroPasso
} from './../models/vocational.model';

export const PERFIS_CARREIRA: Record<PerfilId, PerfilCarreira> = {
  tech: {
    id: 'tech',
    titulo: 'Tecnologia & Dados',
    badge: 'Tech & Lógica',
    corDestaque: 'var(--accent-violet)',
    textoBadge: '#FFFFFF',
    descricao:
      'Você curte resolver problemas com lógica, entender como aplicativos funcionam e lidar com ferramentas digitais.',
    pontosFortes: ['Raciocínio lógico', 'Resolução de problemas', 'Curiosidade digital'],
    carreiras: [
      {
        nome: 'Desenvolvimento Web & Apps',
        descricao: 'Criação de sites, jogos e aplicativos para celular.',
        emAlta: true,
        diaADia:
          'Escreve códigos, testa funcionalidades e corrige erros para que sites e aplicativos funcionem rápido no celular e no computador.',
        ondeTrabalha: ['Empresas de tecnologia', 'Bancos', 'Indústrias', 'Trabalho remoto (Home Office)'],
        habilidades: ['Lógica de programação', 'Trabalho em equipe', 'Inglês técnico básico'],
        comoComecar:
          'Pesquise sobre lógica de programação e crie páginas simples em HTML/CSS usando tutoriais gratuitos.'
      },
      {
        nome: 'Ciência & Análise de Dados',
        descricao: 'Uso de números, dados e IA para apoiar decisões.',
        emAlta: true,
        diaADia:
          'Organiza grandes volumes de informações, cria gráficos e treina modelos de Inteligência Artificial para prever tendências.',
        ondeTrabalha: ['Comércio eletrônico', 'Indústrias', 'Hospitais e startups', 'Empresas de tecnologia'],
        habilidades: ['Matemática e estatística', 'Planilhas', 'Olhar investigativo'],
        comoComecar:
          'Aprenda a montar tabelas e gráficos no Excel ou Google Planilhas para projetos da escola.'
      },
      {
        nome: 'Segurança da Informação',
        descricao: 'Proteção de sistemas e redes contra invasões.',
        emAlta: true,
        diaADia:
          'Testa falhas em sistemas, configura barreiras digitais e protege senhas e dados importantes contra ataques hackers.',
        ondeTrabalha: ['Empresas de cibersegurança', 'Órgãos públicos', 'Grandes empresas'],
        habilidades: ['Atenção aos detalhes', 'Ética digital', 'Redes de computadores'],
        comoComecar:
          'Participe de desafios gratuitos de lógica e aprenda como funcionam redes Wi-Fi e segurança digital.'
      }
    ],
    cursosRecomendados: [
      {
        titulo: 'Técnico em Desenvolvimento de Sistemas (Integrado)',
        instituicao: 'IFSul — Câmpus Sapucaia do Sul',
        localModalidade: 'Sapucaia do Sul • 100% Público',
        requisito: 'Conclusão do 9º ano (4 anos)',
        motivo:
          'Ensino Médio integrado à programação, banco de dados e redes de computadores.',
        link: 'https://intranet.ifsul.edu.br/catalogo/curso/328'
      },
      {
        titulo: 'Técnico em Desenvolvimento de Sistemas (Integrado)',
        instituicao: 'IFRS — Câmpus Canoas',
        localModalidade: 'Canoas (acesso Trensurb) • 100% Público',
        requisito: 'Conclusão do 9º ano (4 anos)',
        motivo:
          'Outra opção federal gratuita perto de Sapucaia para aprender programação desde o 1º ano do Ensino Médio.',
        link: 'https://estude.ifrs.edu.br/cursos/tecnico-em-desenvolvimento-de-sistemas/'
      },
      {
        titulo: 'Programação Web, Banco de Dados e Lógica (Curso Online)',
        instituicao: 'IFRS — Cursos Online Abertos',
        localModalidade: 'Online • 100% Gratuito',
        requisito: 'Livre (12+ anos)',
        motivo:
          'Trilhas online gratuitas com certificado federal para aprender a programar no seu ritmo.',
        link: 'https://moodle.ifrs.edu.br/course/index.php?categoryid=79'
      },
      {
        titulo: 'Cursos de Tecnologia, IA e Programação',
        instituicao: 'Escola Virtual — Fundação Bradesco',
        localModalidade: 'Online • 100% Gratuito',
        requisito: 'Livre (12+ anos)',
        motivo:
          'Cursos curtos com certificado para começar a programar pelo computador ou celular.',
        link: 'https://www.ev.org.br'
      }
    ]
  },

design: {
    id: 'design',
    titulo: 'Design & Audiovisual',
    badge: 'Criativo & Visual',
    corDestaque: 'var(--accent-coral)',
    textoBadge: '#18181B',
    descricao:
      'Você tem olho para estética, gosta de criar conteúdos originais e se expressa bem com imagens, fotos e vídeos.',
    pontosFortes: ['Olhar estético', 'Criatividade visual', 'Comunicação digital'],
    carreiras: [
      {
        nome: 'Design de Aplicativos e Sites',
        descricao: 'Desenho de telas bonitas e fáceis de usar no celular e no PC.',
        emAlta: true,
        diaADia:
          'Desenha os botões, cores e caminhos de navegação de aplicativos e sites para que qualquer pessoa consiga usar sem se perder.',
        ondeTrabalha: ['Agências digitais', 'Empresas de tecnologia', 'Startups'],
        habilidades: ['Pensar no usuário', 'Senso de organização visual', 'Criatividade para telas'],
        comoComecar:
          'Redesenhe a tela do seu app favorito no papel ou no Canva pensando em como deixá-lo mais bonito e fácil de mexer.'
      },
      {
        nome: 'Edição de Vídeo e Animações',
        descricao: 'Montagem de vídeos dinâmicos, legendas e efeitos visuais.',
        emAlta: true,
        diaADia:
          'Corta cenas, escolhe trilhas sonoras, cria legendas animadas e efeitos visuais para vídeos de redes sociais, canais e campanhas.',
        ondeTrabalha: ['Produtoras de vídeo', 'Canais de conteúdo', 'Agências de publicidade'],
        habilidades: ['Ritmo e criatividade', 'Edição no celular ou PC', 'Paciência e atenção nos detalhes'],
        comoComecar:
          'Edite vídeos curtos para trabalhos escolares ou hobbies usando o CapCut no celular ou programas gratuitos no PC.'
      },
      {
        nome: 'Fotografia e Gravação de Vídeos (Filmmaker)',
        descricao: 'Captação de fotos, cenas, luz e enquadramento.',
        emAlta: false,
        diaADia:
          'Planeja a iluminação, escolhe os melhores ângulos e grava vídeos ou tira fotos para eventos, marcas, produtos e redes sociais.',
        ondeTrabalha: ['Estúdios fotográficos', 'Eventos e shows', 'Como profissional independente'],
        habilidades: ['Olhar para luz e ângulos', 'Criatividade na hora de gravar', 'Tratamento de imagem'],
        comoComecar:
          'Treine enquadramento e iluminação natural tirando fotos ou gravando pequenos vídeos com a câmera do seu próprio celular.'
      },
      {
        nome: 'Design Gráfico e Identidade Visual',
        descricao: 'Criação de logotipos, cartazes, capas e embalagens.',
        emAlta: false,
        diaADia:
          'Escolhe letras, paletas de cores e ilustrações para dar cara e personalidade a marcas, eventos, livros e produtos.',
        ondeTrabalha: ['Estúdios de design', 'Gráficas e editoras', 'Como freelancer'],
        habilidades: ['Combinação de cores', 'Criatividade', 'Comunicação visual'],
        comoComecar:
          'Assuma a criação das capas, cartazes e slides nos projetos da sua turma e guarde tudo em uma pasta.'
      }
    ],
    cursosRecomendados: [
      {
        titulo: 'Técnico em Eventos (Integrado ao Ensino Médio)',
        instituicao: 'IFSul — Câmpus Sapucaia do Sul',
        localModalidade: 'Sapucaia do Sul • 100% Público',
        requisito: 'Conclusão do 9º ano (4 anos)',
        motivo:
          'Envolve planejamento visual, produção cultural, divulgação e organização de eventos na prática.',
        link: 'https://intranet.ifsul.edu.br/catalogo/curso/158'
      },
      {
        titulo: 'Design gráfico na prática: crie, comunique e conquiste',
        instituicao: 'SENAC',
        localModalidade: 'Online • 100% Gratuito',
        requisito: 'Livre para qualquer idade',
        motivo:
          'Você vai aprender a criar peças de design gráfico do zero.',
        link: 'https://orango.senac.br/inicio/cursos/design-grafico-na-pratica-crie-comunique-e-conquiste/'
      },
      {
        titulo: 'Produção Cultural e Design',
        instituicao: 'IFRS — Cursos Online Abertos',
        localModalidade: 'Online • 100% Gratuito',
        requisito: 'Livre (12+ anos)',
        motivo:
          'Ensina teoria das cores, escolha de letras e criação visual com certificado federal gratuito.',
        link: 'https://moodle.ifrs.edu.br/course/index.php?categoryid=677'
      },
      {
        titulo: 'História do design, Estética e Estilos de design',
        instituicao: 'PUCRS',
        localModalidade: 'EAD - Online e gratuito',
        requisito: 'Nenhum requisito necessário informado',
        motivo:
          'Curso para entender sobre o design, sua história.',
        link: 'https://online.pucrs.br/formacao-gratuita/historia-do-design-estetica-e-estilos-de-design'
      }
    ]
  },

  comunicacao: {
    id: 'comunicacao',
    titulo: 'Comunicação & Negócios',
    badge: 'Estratégia & Voz',
    corDestaque: 'var(--accent-sky)',
    textoBadge: '#18181B',
    descricao:
      'Você organiza tarefas rápido, se comunica com clareza e tem visão prática para liderar projetos e negociar ideias.',
    pontosFortes: ['Organização', 'Boa argumentação', 'Visão de liderança'],
    carreiras: [
      {
        nome: 'Administração & Gestão de Projetos',
        descricao: 'Coordenação de equipes, metas e empresas.',
        emAlta: true,
        diaADia:
          'Organiza cronogramas, acompanha entregas da equipe, controla gastos e ajuda a empresa a funcionar sem atrasos.',
        ondeTrabalha: ['Escritórios e indústrias', 'Comércio', 'Empresas públicas'],
        habilidades: ['Planejamento', 'Organização', 'Trabalho em equipe'],
        comoComecar:
          'Lidere a divisão de tarefas nos trabalhos em grupo ou participe do grêmio estudantil da escola.'
      },
      {
        nome: 'Marketing Digital & Conteúdo',
        descricao: 'Estratégia de marcas e comunicação online.',
        emAlta: true,
        diaADia:
          'Planeja campanhas para internet, escreve roteiros, analisa o que o público mais curte e ajuda marcas a se destacarem.',
        ondeTrabalha: ['Agências de marketing', 'Lojas online', 'Empresas de qualquer setor'],
        habilidades: ['Escrita criativa', 'Leitura de tendências', 'Comunicação clara'],
        comoComecar:
          'Crie apresentações envolventes na escola e estude como funcionam campanhas nas redes sociais.'
      },
      {
        nome: 'Direito & Mediação',
        descricao: 'Defesa de direitos, leis e acordos.',
        emAlta: false,
        diaADia:
          'Estuda leis, orienta pessoas e empresas sobre seus direitos e deveres, redige contratos e defende causas na Justiça.',
        ondeTrabalha: ['Escritórios de advocacia', 'Fóruns e tribunais', 'Defensoria Pública'],
        habilidades: ['Leitura e interpretação', 'Argumentação ética', 'Senso de justiça'],
        comoComecar:
          'Participe de debates em sala de aula, leia notícias sobre cidadania e treine falar em público.'
      }
    ],
    cursosRecomendados: [
      {
        titulo: 'Técnico em Administração (Integrado ao Ensino Médio)',
        instituicao: 'IFRS — Câmpus Canoas',
        localModalidade: 'Canoas (acesso Trensurb) • 100% Público',
        requisito: 'Conclusão do 9º ano',
        motivo:
          'Técnico em Administração integrado ao Ensino Médio regular.',
        link: 'https://estude.ifrs.edu.br/cursos/tecnico-em-administracao-2/'
      },
      {
        titulo: 'Técnico em Eventos (Integrado ao Ensino Médio)',
        instituicao: 'IFSul — Câmpus Sapucaia do Sul',
        localModalidade: 'Sapucaia do Sul • 100% Público',
        requisito: 'Conclusão do 9º ano (4 anos)',
        motivo:
          'Foca em comunicação, divulgação, gestão de projetos e organização prática de eventos.',
        link: 'https://intranet.ifsul.edu.br/catalogo/curso/158'
      },

      {
        titulo: 'Curso de Assistente Administrativo',
        instituicao: 'SENAC — São Leopoldo',
        localModalidade: 'São Leopoldo • Pago ou Gratuito (PSG)',
        requisito: 'A partir de 14 anos',
        motivo:
          'Formação prática em rotinas administrativas, com opção de bolsas gratuitas pelo Programa Senac de Gratuidade (PSG).',
        link: 'https://www.senacrs.com.br/escola/1e3e0d8f-0e20-48f4-8e6d-5d3b76928a9d'
      },
      {
        titulo: 'Oficinas Digitais de Comunicação e Carreira',
        instituicao: 'CIEE-RS',
        localModalidade: 'Online • 100% Gratuito',
        requisito: 'Aberto a todos (com certificado)',
        motivo:
          'Oficinas rápidas sobre comunicação, entrevistas e organização financeira sem precisar ser aprendiz.',
        link: 'https://cieers.org.br/portal/oficinas-digitais'
      }
    ]
  },

  industria: {
    id: 'industria',
    titulo: 'Indústria, Mecânica & Logística',
    badge: 'Mão na Massa',
    corDestaque: 'var(--accent-amber)',
    textoBadge: '#18181B',
    descricao:
      'Você gosta de ver coisas físicas funcionando, entender máquinas e construir soluções práticas de engenharia e produção.',
    pontosFortes: ['Visão prática', 'Interesse por máquinas', 'Precisão técnica'],
    carreiras: [
      {
        nome: 'Automação & Robótica Industrial',
        descricao: 'Programação de robôs e máquinas inteligentes.',
        emAlta: true,
        diaADia:
          'Configura sensores, braços robóticos e painéis eletrônicos que fazem as linhas de produção funcionarem sozinhas.',
        ondeTrabalha: ['Indústrias automotivas e metalúrgicas', 'Fábricas de alimentos', 'Empresas de tecnologia'],
        habilidades: ['Raciocínio lógico', 'Noções de elétrica', 'Curiosidade técnica'],
        comoComecar:
          'Participe de clubes de robótica ou projetos práticos de física em feiras de ciências da escola.'
      },
      {
        nome: 'Mecânica & Eletrotécnica',
        descricao: 'Projetos e manutenção de equipamentos.',
        emAlta: true,
        diaADia:
          'Lê desenhos técnicos, monta peças, faz manutenção preventiva em motores e garante que sistemas elétricos e mecânicos operem com segurança.',
        ondeTrabalha: ['Indústrias do Vale do Sinos e Polo Petroquímico', 'Oficinas técnicas', 'Usinas de energia'],
        habilidades: ['Atenção à segurança', 'Habilidade manual', 'Cálculo aplicado'],
        comoComecar:
          'Observe como funcionam ferramentas e mecanismos no dia a dia e capriche em matemática e física.'
      },
      {
        nome: 'Logística',
        descricao: 'Organização de estoques, transporte e entregas.',
        emAlta: true,
        diaADia:
          'Planeja o caminho dos produtos desde a fábrica até a casa do cliente, controlando estoques, rotas de caminhões e prazos de entrega.',
        ondeTrabalha: ['Centros de distribuição', 'Transportadoras', 'Lojas virtuais e indústrias'],
        habilidades: ['Agilidade', 'Organização', 'Uso de sistemas'],
        comoComecar:
          'Ajude a organizar os materiais de eventos escolares e treine tabelas básicas no computador.'
      }
    ],
    cursosRecomendados: [
      {
        titulo: 'Técnico em Mecânica (Integrado ao Ensino Médio)',
        instituicao: 'IFSul — Câmpus Sapucaia do Sul',
        localModalidade: 'Sapucaia do Sul • 100% Público e gratuito',
        requisito: 'Conclusão do 9º ano (4 anos • Tarde)',
        motivo:
          'Laboratórios industriais completos dentro da cidade, com alta procura pelas empresas da região.',
        link: 'https://intranet.ifsul.edu.br/catalogo/curso/263'
      },
      {
        titulo: 'Técnico em Plásticos (Integrado ao Ensino Médio)',
        instituicao: 'IFSul — Câmpus Sapucaia do Sul',
        localModalidade: 'Sapucaia do Sul • 100% Público',
        requisito: 'Conclusão do 9º ano (4 anos • Tarde)',
        motivo:
          'Formação em transformação de polímeros e processos industriais com laboratórios modernos dentro de Sapucaia do Sul.',
        link: 'https://intranet.ifsul.edu.br/catalogo/curso/160'
      },
      {
        titulo: 'Técnico em Logística (Integrado ao Ensino Médio)',
        instituicao: 'ETE Bernardo Vieira de Mello',
        localModalidade: 'Esteio (Centro) • 100% Público',
        requisito: 'Conclusão do 9º ano',
        motivo:
          'Escola técnica estadual vizinha a Sapucaia, ao lado da estação de trem, com foco em Logística.',
        link: 'https://educacao.rs.gov.br/escolas-com-educacao-profissional'
      },
      {
        titulo: 'Química, Mecânica, Eletrotécnica e Eletrônica',
        instituicao: 'Fundação Liberato',
        localModalidade: 'Novo Hamburgo • 100% Público',
        requisito: 'Conclusão do 9º ano (Prova de seleção)',
        motivo:
          'Uma das escolas técnicas públicas mais reconhecidas do Brasil, acessível via Trensurb.',
        link: 'https://www.liberato.com.br'
      },
      {
        titulo: 'Cursos Técnicos e Aprendizagem Industrial',
        instituicao: 'SENAI-RS — Esteio e São Leopoldo',
        localModalidade: 'Região • Pago ou Gratuito (Aprendiz)',
        requisito: 'A partir de 14 anos (Aprendiz)',
        motivo:
          'Cursos técnicos pagos (com descontos para indústria) e Aprendizagem gratuita quando contratado por empresa parceira.',
        link: 'https://www.senairs.org.br'
      }
    ]
  },

saude: {
    id: 'saude',
    titulo: 'Saúde & Bem-Estar',
    badge: 'Cuidado & Vida',
    corDestaque: 'var(--accent-mint)',
    textoBadge: '#18181B',
    descricao:
      'Você tem empatia, sabe ouvir e se motiva quando ajuda na saúde e qualidade de vida das pessoas ou dos animais.',
    pontosFortes: ['Empatia', 'Calma sob pressão', 'Cuidado com vidas'],
    carreiras: [
      {
        nome: 'Enfermagem & Atendimento em Saúde',
        descricao: 'Cuidado direto com pacientes em hospitais e clínicas.',
        emAlta: true,
        diaADia:
          'Acolhe pacientes, verifica sinais vitais, aplica medicações, auxilia em exames e acompanha toda a recuperação junto à equipe médica.',
        ondeTrabalha: ['Hospitais', 'Postos de saúde (UBS)', 'Clínicas e atendimento domiciliar'],
        habilidades: ['Empatia e paciência', 'Responsabilidade', 'Trabalho em equipe'],
        comoComecar:
          'Participe de campanhas de prevenção e saúde na escola e aprenda noções básicas de primeiros socorros.'
      },
      {
        nome: 'Psicologia',
        descricao: 'Apoio à saúde mental e comportamento humano.',
        emAlta: true,
        diaADia:
          'Escuta sem julgamentos, ajuda pessoas a lidarem com ansiedade, emoções e escolhas, e promove ambientes saudáveis em escolas e empresas.',
        ondeTrabalha: ['Consultórios clínicos', 'Escolas e projetos sociais', 'Hospitais e RH'],
        habilidades: ['Escuta ativa', 'Sensibilidade humana', 'Ética e sigilo'],
        comoComecar:
          'Pratique ouvir os colegas com atenção e leia conteúdos confiáveis sobre inteligência emocional.'
      },
      {
        nome: 'Educação Física & Nutrição',
        descricao: 'Esportes, movimento e alimentação saudável.',
        emAlta: false,
        diaADia:
          'Orienta treinos físicos, acompanha atividades esportivas e monta planos de alimentação equilibrada para melhorar a saúde e a disposição das pessoas.',
        ondeTrabalha: ['Academias e clubes', 'Hospitais e clínicas', 'Escolas e projetos esportivos'],
        habilidades: ['Gosto por biologia e movimento', 'Disciplina', 'Incentivo ao bem-estar'],
        comoComecar:
          'Participe dos jogos escolares, experimente diferentes esportes e observe como a alimentação afeta sua energia no dia a dia.'
      },
      {
        nome: 'Medicina Veterinária',
        descricao: 'Saúde, prevenção de doenças e bem-estar dos animais.',
        emAlta: false,
        diaADia:
          'Faz consultas, aplica vacinas, realiza exames e cirurgias em pets e animais de fazenda, além de orientar tutores sobre cuidados diários.',
        ondeTrabalha: ['Clínicas e hospitais veterinários', 'Fazendas e sítios', 'ONGs e proteção animal'],
        habilidades: ['Carinho e paciência com animais', 'Interesse por biologia', 'Calma para lidar com emergências'],
        comoComecar:
          'Cuide com responsabilidade dos pets da família, pesquise sobre comportamento animal e apoie feiras de adoção da sua cidade.'
      }
    ],
    cursosRecomendados: [
      {
        titulo: 'Primeiros Socorros e Saúde Coletiva (MOOC)',
        instituicao: 'IFRS — Cursos Online Abertos',
        localModalidade: 'Online • 100% Gratuito',
        requisito: 'Livre (12+ anos)',
        motivo:
          'Cursos online com certificado federal sobre prevenção, cuidados básicos e saúde.',
        link: 'https://moodle.ifrs.edu.br/course/index.php'
      },
      {
        titulo: 'Técnico em Enfermagem e Atendente de Farmácia',
        instituicao: 'SENAC — São Leopoldo',
        localModalidade: 'São Leopoldo • Pago ou Gratuito (PSG)',
        requisito: 'No mínimo 17 anos',
        motivo:
          'Formação prática na área da saúde; oferece vagas pagas e gratuitas pelo Programa Senac de Gratuidade (PSG).',
        link: 'https://www.senacrs.com.br/escola/1e3e0d8f-0e20-48f4-8e6d-5d3b76928a9d'
      }
    ]
  },

  educacao: {
    id: 'educacao',
    titulo: 'Educação, Meio Ambiente & Social',
    badge: 'Impacto & Futuro',
    corDestaque: 'var(--accent-lavender)',
    textoBadge: '#18181B',
    descricao:
      'Você se importa com o planeta, com a comunidade e gosta de ensinar, pesquisar e transformar a realidade ao redor.',
    pontosFortes: ['Consciência social', 'Didática para ensinar', 'Curiosidade científica'],
    carreiras: [
      {
        nome: 'Engenharia Ambiental & Sustentabilidade',
        descricao: 'Preservação da natureza e energias limpas.',
        emAlta: true,
        diaADia:
          'Analisa a qualidade da água e do solo, planeja reciclagem de resíduos e ajuda empresas a produzirem sem poluir o meio ambiente.',
        ondeTrabalha: ['Prefeituras e órgãos ambientais', 'Indústrias', 'Consultorias ambientais'],
        habilidades: ['Gosto por ciências e geografia', 'Visão de futuro', 'Análise de campo'],
        comoComecar:
          'Participe de projetos de reciclagem, horta escolar ou preservação do meio ambiente na cidade.'
      },
      {
        nome: 'Educação & Docência',
        descricao: 'Ensino em escolas, projetos e treinamentos.',
        emAlta: false,
        diaADia:
          'Prepara aulas criativas, explica assuntos difíceis de um jeito simples e ajuda estudantes a descobrirem seus próprios talentos.',
        ondeTrabalha: ['Escolas públicas e privadas', 'Projetos sociais', 'Educação digital'],
        habilidades: ['Paciência e clareza', 'Criatividade didática', 'Gosto por aprender sempre'],
        comoComecar:
          'Ajude colegas que têm dificuldade em alguma matéria onde você manda bem.'
      },
      {
        nome: 'Serviço Social & Projetos Comunitários',
        descricao: 'Apoio a famílias e garantia de direitos sociais.',
        emAlta: false,
        diaADia:
          'Atende famílias, conecta moradores a programas de educação, moradia e saúde, e organiza ações comunitárias nos bairros.',
        ondeTrabalha: ['CRAS e prefeituras', 'Projetos sociais e fundações', 'Hospitais e escolas'],
        habilidades: ['Empatia social', 'Organização comunitária', 'Escuta acolhedora'],
        comoComecar:
          'Envolva-se em ações solidárias, grêmio estudantil ou grupos jovens do seu bairro.'
      }
    ],
    cursosRecomendados: [
      {
        titulo: 'Magistério — Formação de Professores',
        instituicao: 'Instituto de Educação Estadual Rubén Darío',
        localModalidade: 'Sapucaia do Sul • 100% Público',
        requisito: 'Conclusão do 9º ano',
        motivo:
          'Formação pública estadual para quem sonha em atuar na educação infantil e anos iniciais.',
        link: 'https://educacao.rs.gov.br/escolas-com-educacao-profissional'
      },
      {
        titulo: 'Educação (Curso online)',
        instituicao: 'IFRS — Cursos Online Abertos',
        localModalidade: 'Online • 100% Gratuito',
        requisito: 'Livre (12+ anos)',
        motivo:
          'Cursos gratuitos com certificado federal sobre práticas pedagógicas, educação inclusiva e projetos sociais.',
        link: 'https://moodle.ifrs.edu.br/course/index.php?categoryid=80'
      },
      {
        titulo: 'Meio Ambiente e Sustentabilidade (Curso online)',
        instituicao: 'IFRS — Cursos Online Abertos',
        localModalidade: 'Online • 100% Gratuito',
        requisito: 'Livre (12+ anos)',
        motivo:
          'Cursos online com certificado federal sobre meio ambiente, ecologia e sustentabilidade.',
        link: 'https://moodle.ifrs.edu.br/course/index.php?categoryid=149'
      }
    ]
  }
};

export const PERGUNTAS_QUIZ: PerguntaQuiz[] = [
  {
    id: 1,
    titulo: 'Em um trabalho em grupo na escola, qual papel você prefere pegar?',
    opcoes: [
      { texto: 'Fazer a pesquisa na internet e resolver a parte digital', perfil: 'tech' },
      { texto: 'Deixar os slides, cartazes ou capa bem bonitos', perfil: 'design' },
      { texto: 'Liderar o grupo e organizar as tarefas', perfil: 'comunicacao' },
      { texto: 'Construir a maquete ou montar a parte prática', perfil: 'industria' },
      { texto: 'Ajudar quem está nervoso e manter a calma do grupo', perfil: 'saude' },
      { texto: 'Explicar a matéria para quem ficou com dúvida', perfil: 'educacao' }
    ]
  },
  {
    id: 2,
    titulo: 'Que tipo de vídeo você mais para pra assistir no YouTube ou TikTok?',
    opcoes: [
      { texto: 'Edição de vídeo, desenhos ou fotografia', perfil: 'design' },
      { texto: 'Pessoas consertando, construindo ou testando máquinas', perfil: 'industria' },
      { texto: 'Esportes, saúde, rotina de treinos ou cuidados com animais', perfil: 'saude' },
      { texto: 'Dicas de celulares, jogos e aplicativos legais', perfil: 'tech' },
      { texto: 'Curiosidades científicas, história ou natureza', perfil: 'educacao' },
      { texto: 'Curiosidades sobre empresas, vendas ou finanças', perfil: 'comunicacao' }
    ]
  },
  {
    id: 3,
    titulo: 'Se pudesse fazer um curso gratuito agora, qual escolheria?',
    opcoes: [
      { texto: 'Marketing, vendas e como montar um negócio', perfil: 'comunicacao' },
      { texto: 'Meio ambiente, ciências ou projetos sociais', perfil: 'educacao' },
      { texto: 'Criação de sites, jogos ou aplicativos', perfil: 'tech' },
      { texto: 'Primeiros socorros, saúde ou cuidados com pets', perfil: 'saude' },
      { texto: 'Desenho digital, fotografia ou edição de vídeo', perfil: 'design' },
      { texto: 'Mecânica, elétrica ou robótica', perfil: 'industria' }
    ]
  },
  {
    id: 4,
    titulo: 'Qual destas matérias ou temas chama mais sua atenção?',
    opcoes: [
      { texto: 'Física e experimentos práticos', perfil: 'industria' },
      { texto: 'Biologia, corpo humano e Educação Física', perfil: 'saude' },
      { texto: 'Geografia, história e atualidades', perfil: 'educacao' },
      { texto: 'Artes, música e produção criativa', perfil: 'design' },
      { texto: 'Português, redação e debates em turma', perfil: 'comunicacao' },
      { texto: 'Matemática, lógica e informática', perfil: 'tech' }
    ]
  },
  {
    id: 5,
    titulo: 'O que você mais gosta de fazer no seu tempo livre?',
    opcoes: [
      { texto: 'Praticar esportes ou cuidar de animais', perfil: 'saude' },
      { texto: 'Mexer no computador, celular ou jogar', perfil: 'tech' },
      { texto: 'Desenhar, fotografar ou editar vídeos', perfil: 'design' },
      { texto: 'Ler, pesquisar curiosidades ou estar na natureza', perfil: 'educacao' },
      { texto: 'Montar, desmontar ou consertar objetos', perfil: 'industria' },
      { texto: 'Conversar, debater ou organizar encontros', perfil: 'comunicacao' }
    ]
  },
  {
    id: 6,
    titulo: 'Qual ambiente de trabalho parece mais legal para o seu futuro?',
    opcoes: [
      { texto: 'Uma escola ou projeto ambiental', perfil: 'educacao' },
      { texto: 'Um escritório moderno de negócios', perfil: 'comunicacao' },
      { texto: 'Uma fábrica moderna ou laboratório técnico', perfil: 'industria' },
      { texto: 'Uma empresa de tecnologia', perfil: 'tech' },
      { texto: 'Um estúdio de criação ou vídeo', perfil: 'design' },
      { texto: 'Um hospital, clínica ou academia', perfil: 'saude' }
    ]
  },
  {
    id: 7,
    titulo: 'Quando um amigo pede sua ajuda, geralmente é para quê?',
    opcoes: [
      { texto: 'Consertar algo quebrado ou montar um objeto', perfil: 'industria' },
      { texto: 'Arrumar algo no celular, computador ou aplicativo', perfil: 'tech' },
      { texto: 'Desabafar e ouvir um conselho', perfil: 'saude' },
      { texto: 'Escolher cores, fotos ou editar um vídeo', perfil: 'design' },
      { texto: 'Entender uma matéria difícil da escola', perfil: 'educacao' },
      { texto: 'Convencer alguém ou organizar um plano', perfil: 'comunicacao' }
    ]
  },
  {
    id: 8,
    titulo: 'Em uma feira de ciências na escola, qual tema você escolheria?',
    opcoes: [
      { texto: 'Um projeto sobre reciclagem, natureza ou educação', perfil: 'educacao' },
      { texto: 'Uma campanha sobre saúde e bem-estar', perfil: 'saude' },
      { texto: 'Um jogo ou aplicativo simples', perfil: 'tech' },
      { texto: 'Uma ideia de negócio ou campanha escolar', perfil: 'comunicacao' },
      { texto: 'Montar, consertar ou construir coisas', perfil: 'industria' },
      { texto: 'Desenhos, fotos e edições de vídeo', perfil: 'design' }
    ]
  },
  {
    id: 9,
    titulo: 'Qual destas ferramentas você teria mais vontade de aprender a usar?',
    opcoes: [
      { texto: 'Câmeras, microfones de podcast e criação para redes sociais', perfil: 'comunicacao' },
      { texto: 'Editores de vídeo, efeitos visuais e montagem de fotos', perfil: 'design' },
      { texto: 'Impressora 3D, robôs e máquinas de oficina', perfil: 'industria' },
      { texto: 'Microscópios de laboratório, mapas digitais e jogos educativos', perfil: 'educacao' },
      { texto: 'Programas para criar aplicativos, sites ou jogos', perfil: 'tech' },
      { texto: 'Aparelhos de primeiros socorros, exames e avaliação física', perfil: 'saude' }
    ]
  },
  {
    id: 10,
    titulo: 'Como seus amigos costumam descrever você?',
    opcoes: [
      { texto: 'Criativo(a) e cheio(a) de estilo', perfil: 'design' },
      { texto: 'Comunicativo(a) e bom líder', perfil: 'comunicacao' },
      { texto: 'Paciente e bom para explicar as coisas', perfil: 'educacao' },
      { texto: 'Prático(a) e bom para resolver coisas', perfil: 'industria' },
      { texto: 'Atencioso(a) e sempre disposto(a) a ouvir', perfil: 'saude' },
      { texto: 'Curioso(a) e bom com tecnologia', perfil: 'tech' }
    ]
  },
  {
    id: 11,
    titulo: 'Se sua turma fosse criar um evento na escola, qual parte você pegaria?',
    opcoes: [
      { texto: 'Cuidar do som, telão e parte digital', perfil: 'tech' },
      { texto: 'Montar as mesas, estrutura e equipamentos', perfil: 'industria' },
      { texto: 'Pensar na ideia principal e coordenar tudo', perfil: 'comunicacao' },
      { texto: 'Organizar atividades educativas ou ecológicas', perfil: 'educacao' },
      { texto: 'Cuidar da parte dos lanches, sucos e alimentação da galera', perfil: 'saude' },
      { texto: 'Fazer os cartazes, convites e vídeos', perfil: 'design' }
    ]
  },
  {
    id: 12,
    titulo: 'O que mais faz você se sentir bem ao realizar uma tarefa?',
    opcoes: [
      { texto: 'Ajudar alguém a se sentir melhor', perfil: 'saude' },
      { texto: 'Ensinar algo novo', perfil: 'educacao' },
      { texto: 'Criar algo bonito e original do zero', perfil: 'design' },
      { texto: 'Liderar pessoas', perfil: 'comunicacao' },
      { texto: 'Usar a lógica para desvendar um desafio', perfil: 'tech' },
      { texto: 'Montar, consertar ou fazer algo funcionar de verdade', perfil: 'industria' }
    ]
  }
];

export const OPCOES_ESTUDO: OpcaoEstudo[] = [
  {
    id: 'ifsul-sapucaia',
    tipoCusto: 'publico',
    seloCusto: '100% Público',
    corSelo: 'var(--accent-mint)',
    instituicao: 'IFSul — Câmpus Sapucaia do Sul',
    cidade: 'Sapucaia do Sul',
    modalidade: 'Presencial',
    ingresso: 'Processo seletivo após o 9º ano',
    cursosOfertados: [
      'Desenvolvimento de Sistemas (Integrado • Manhã)',
      'Eventos (Integrado • Manhã/Tarde)',
      'Mecânica (Integrado • Tarde)',
      'Plásticos (Integrado • Tarde)'
    ],
    descricao:
      'Ensino Médio junto com formação técnica federal gratuita (4 anos).',
    observacaoCusto:
      'Ensino federal 100% gratuito. Fique atento ao edital de ingresso no 1º semestre e 2º semestre.',
    link: 'https://www.sapucaia.ifsul.edu.br/cursos-em-sapucaia',
    textoBotao: 'Ver cursos no site do IFSul ↗'
  },
  {
    id: 'ruben-dario',
    tipoCusto: 'publico',
    seloCusto: '100% Público',
    corSelo: 'var(--accent-mint)',
    instituicao: 'Instituto de Educação Estadual Rubén Darío',
    cidade: 'Sapucaia do Sul',
    modalidade: 'Presencial',
    ingresso: 'Matrícula da Rede Estadual (SEDUC-RS)',
    cursosOfertados: [
      'Ensino Médio Integrado ao Técnico em Administração',
      'Ensino médio (Magistério)',
      'Ensino médio regular',
      'Técnico em Contabilidade',
      'Técnico em Administração'
    ],
    descricao:
      'Escola pública estadual tradicional em Sapucaia do Sul que oferece formação no Ensino Médio voltada para quem deseja atuar em sala de aula (Magistério), na área contábil ou administrativa.',
    observacaoCusto:
      'Rede pública estadual gratuita. Inscrições pelo portal de matrículas da SEDUC-RS. (Conforme período do ano)',
    link: 'https://educacao.rs.gov.br/escolas-com-educacao-profissional',
    textoBotao: 'Consultar no portal da SEDUC-RS ↗'
  },
  {
    id: 'bernardo-esteio',
    tipoCusto: 'publico',
    seloCusto: '100% Público',
    corSelo: 'var(--accent-mint)',
    instituicao: 'ETE Bernardo Vieira de Mello',
    cidade: 'Esteio / RS (Centro — perto da Estação de Trem)',
    modalidade: 'Presencial',
    ingresso: 'Matrícula da Rede Estadual após o 9º ano',
    cursosOfertados: [
      'Técnico em Logística (Integrado ao Ensino Médio)'
    ],
    descricao:
      'Escola Técnica Estadual vizinha a Sapucaia, ideal para quem busca Ensino Médio regular integrado em Logística sem pagar mensalidade.',
    observacaoCusto:
      'Rede pública estadual gratuita. Acompanhe o calendário de inscrições em educacao.rs.gov.br.',
    link: 'https://educacao.rs.gov.br/escolas-com-educacao-profissional',
    textoBotao: 'Ver Escolas Técnicas Estaduais ↗'
  },
  {
    id: 'ifrs-canoas',
    tipoCusto: 'publico',
    seloCusto: '100% Público',
    corSelo: 'var(--accent-mint)',
    instituicao: 'IFRS — Câmpus Canoas',
    cidade: 'Canoas / RS (Fácil acesso de Trensurb)',
    modalidade: 'Presencial',
    ingresso: 'Processo seletivo após o 9º ano',
    cursosOfertados: [
      'Técnico em Administração (Integrado • 4 anos)',
      'Técnico em Desenvolvimento de Sistemas (Integrado • 4 anos)',
      'Técnico em Eletrônica (Integrado • 4 anos)'
    ],
    descricao:
      'Instituto Federal público muito procurado por estudantes de Sapucaia do Sul que buscam Técnico em Administração, Desenvolvimento de Sistemas ou Eletrônica junto ao Ensino Médio.',
    observacaoCusto:
      'Ensino federal 100% gratuito com possibilidade de auxílios estudantis.',
    link: 'https://estude.ifrs.edu.br/cursos/unidade/canoas/',
    textoBotao: 'Ver cursos do IFRS Canoas ↗'
  },
  {
    id: 'frederico-schmidt',
    tipoCusto: 'publico',
    seloCusto: '100% Público',
    corSelo: 'var(--accent-mint)',
    instituicao: 'ETE Frederico Guilherme Schmidt',
    cidade: 'São Leopoldo / RS (Centro)',
    modalidade: 'Presencial',
    ingresso: 'Processo seletivo da escola / SEDUC-RS',
    cursosOfertados: [
      'Técnico em Eletromecânica (Integrado ao ensino médio)',
      'Técnico em Eletrotécnica (Integrado ao ensino médio)'
    ],
    descricao:
      'Escola técnica estadual muito conhecida pela formação prática nas áreas elétrica e mecânica industrial.',
    observacaoCusto:
      'Rede pública estadual gratuita (ingresso mediante processo seletivo).',
    link: 'https://educacao.rs.gov.br/escolas-com-educacao-profissional',
    textoBotao: 'Ver informações na SEDUC-RS ↗'
  },
  {
    id: 'liberato-nh',
    tipoCusto: 'publico',
    seloCusto: '100% Público',
    corSelo: 'var(--accent-mint)',
    instituicao: 'Fundação Escola Técnica Liberato',
    cidade: 'Novo Hamburgo / RS (Acesso via Trensurb)',
    modalidade: 'Presencial',
    ingresso: 'Prova de seleção após o 9º ano',
    cursosOfertados: [
      'Técnico em Química (Integrado)',
      'Técnico em Mecânica (Integrado)',
      'Técnico em Eletrotécnica (Integrado)',
      'Técnico em Eletrônica (Integrado)'
    ],
    descricao:
      'Referência nacional em ensino técnico e pesquisa científica (MOSTRATEC), formando jovens preparados para grandes indústrias e universidades.',
    observacaoCusto:
      'Fundação pública estadual gratuita (cobra apenas taxa de inscrição na prova, com pedido de isenção).',
    link: 'https://www.liberato.com.br',
    textoBotao: 'Acessar site da Fundação Liberato ↗'
  },
  {
    id: 'senai-rs',
    tipoCusto: 'bolsas',
    seloCusto: 'Pago • Gratuito p/ Aprendiz',
    corSelo: 'var(--accent-amber)',
    instituicao: 'SENAI-RS — Unidades Esteio e São Leopoldo',
    cidade: 'Esteio (Nilo Bettanin) e São Leopoldo (Plínio Kroeff)',
    modalidade: 'Presencial e EAD',
    ingresso: 'Matrícula direta ou via empresa parceira (14+)',
    cursosOfertados: [
      'Aprendizagem Industrial (Mecânica, Elétrica, Logística e Adm)',
      'Cursos Técnicos em Automação, Mecânica e Eletrotécnica',
      'Cursos de Aperfeiçoamento (Soldagem, CNC, Impressão 3D)'
    ],
    descricao:
      'Formação prática conectada diretamente às indústrias da região. Os cursos técnicos e livres são pagos (com descontos para trabalhadores da indústria e dependentes).',
    observacaoCusto:
      'Como estudar de graça no SENAI: sendo contratado como Jovem Aprendiz (14 a 24 anos) por uma indústria parceira ou por editais pontuais de gratuidade (Qualifica Indústria).',
    link: 'https://www.senairs.org.br',
    textoBotao: 'Consultar unidades no SENAI-RS ↗'
  },
  {
    id: 'senac-sl',
    tipoCusto: 'bolsas',
    seloCusto: 'Pago • Gratuito via PSG',
    corSelo: 'var(--accent-coral)',
    instituicao: 'SENAC-RS — Unidade São Leopoldo',
    cidade: 'São Leopoldo / RS (Atende Sapucaia do Sul)',
    modalidade: 'Presencial e EAD',
    ingresso: 'Matrícula direta ou seleção PSG (14+ anos)',
    cursosOfertados: [
      'Técnico em Desenvolvimento de Sistemas',
      'Técnico em Enfermagem',
      'Programação Web para Adolescentes e Jogos Eletrônicos',
      'Editor de Vídeos', 
      'Assistente de RH',
      'Atendente de Farmácia',
      'Jovem Aprendiz em Comércio e Serviços Administrativos'
    ],
    descricao:
      'Oferece cursos livres, técnicos e Jovem Aprendiz focados em tecnologia, comércio, saúde, design e gestão.',
    observacaoCusto:
      'Os cursos são pagos, mas o Programa Senac de Gratuidade (PSG) libera vagas 100% gratuitas para famílias com renda de até 2 salários mínimos por pessoa.',
    link: 'https://www.senacrs.com.br/escola/1e3e0d8f-0e20-48f4-8e6d-5d3b76928a9d',
    textoBotao: 'Ver cursos no SENAC São Leopoldo ↗'
  },
  {
    id: 'ifrs-mooc',
    tipoCusto: 'online',
    seloCusto: 'Online 100% Gratuito',
    corSelo: 'var(--accent-sky)',
    instituicao: 'IFRS — Cursos Online Abertos (Moodle)',
    cidade: 'Online (Pelo celular ou computador)',
    modalidade: 'EAD • No seu ritmo',
    ingresso: 'Inscrição imediata (12+ anos)',
    cursosOfertados: [
      'Programação Web, Banco de Dados e Informática Básica',
      'Design Gráfico e Edição de Imagens',
      'Meio Ambiente, Primeiros Socorros e Idiomas',
      'Pré-IFRS (Preparatório para provas de ingresso)'
    ],
    descricao:
      'Plataforma pública do Instituto Federal do RS com dezenas de cursos rápidos, autoexplicativos e com emissão de certificado oficial gratuito.',
    observacaoCusto:
      '100% gratuito e aberto a qualquer estudante, sem precisar de processo seletivo.',
    link: 'https://moodle.ifrs.edu.br/course/index.php',
    textoBotao: 'Explorar cursos online do IFRS ↗'
  },
  {
    id: 'ciee-oficinas',
    tipoCusto: 'online',
    seloCusto: 'Online 100% Gratuito',
    corSelo: 'var(--accent-sky)',
    instituicao: 'CIEE-RS — Oficinas Digitais e Aprendizagem',
    cidade: 'Online (Atendimento em todo o RS)',
    modalidade: 'EAD • Com certificado',
    ingresso: 'Cadastro gratuito (Aberto a todos)',
    cursosOfertados: [
      'Entrevista de Emprego e Postura Profissional',
      'Desenvolvimento da Comunicação e Feedback',
      'Mente e Dinheiro (Educação Financeira)',
      'Cadastro para vagas de Jovem Aprendiz (14+) e Estágio'
    ],
    descricao:
      'Oficinas curtas e gratuitas sobre carreira e primeiro emprego abertas para qualquer jovem — não precisa já ser aprendiz para fazer e emitir certificado.',
    observacaoCusto:
      '100% gratuito. Ótimo para dar os primeiros passos no currículo.',
    link: 'https://cieers.org.br/portal/oficinas-digitais',
    textoBotao: 'Acessar Oficinas do CIEE-RS ↗'
  },
  {
    id: 'fundacao-bradesco',
    tipoCusto: 'online',
    seloCusto: 'Online 100% Gratuito',
    corSelo: 'var(--accent-sky)',
    instituicao: 'Escola Virtual — Fundação Bradesco',
    cidade: 'Online (Todo o Brasil)',
    modalidade: 'EAD • Com certificado',
    ingresso: 'Cadastro gratuito (12+ anos)',
    cursosOfertados: [
      'Pacote Office (Word, Excel e PowerPoint)',
      'Lógica de Programação e Python',
      'Comunicação Empresarial e Postura Profissional',
      'Educação Financeira e Atendimento ao Público'
    ],
    descricao:
      'Uma das plataformas mais conhecidas para conseguir os primeiros certificados de informática e escritório antes mesmo dos 14 anos.',
    observacaoCusto: '100% gratuito do início ao certificado digital.',
    link: 'https://www.ev.org.br',
    textoBotao: 'Acessar Escola Virtual ↗'
  }
];

export const PRIMEIROS_PASSOS: PrimeiroPasso[] = [
  {
    ordem: 1,
    titulo: 'Tire a Carteira de Identidade',
    resumo:
      'O antigo RG foi substituído pela Carteira de Identidade, que usa o CPF como número único em todo o Brasil.',
    detalhe:
      'A 1ª via da CIN (Carteira de Identidade Nacional) é 100% gratuita. No Rio Grande do Sul, você agenda o atendimento pelo portal rs.gov.br (IGP-RS / Tudo Fácil) levando a Certidão de Nascimento original e o número do CPF. Menores de 16 anos precisam ir com o responsável.',
    link: 'https://www.rs.gov.br/carta-de-servicos/servicos?servico=2558',
    textoLink: 'Como agendar a CIN no RS ↗'
  },
  {
    ordem: 2,
    titulo: 'Ative sua Conta Gov.br e a Carteira de Trabalho Digital',
    resumo:
      'Hoje não existe mais carteira de papel — tudo acontece pelo aplicativo oficial.',
    detalhe:
      'Com seu CPF, crie sua conta gratuita no gov.br e baixe o app "Carteira de Trabalho Digital".',
    link: 'https://www.gov.br/pt-br/servicos/obter-a-carteira-de-trabalho',
    textoLink: 'Acessar guia da CTPS Digital ↗'
  },
  {
    ordem: 3,
    titulo: 'Monte um currículo mesmo sem experiência',
    resumo:
      'Empresas não esperam experiência de quem está começando — elas olham interesse e iniciativa.',
    detalhe:
      'Coloque seus dados de contato (com um e-mail profissional, tipo nome.sobrenome@gmail.com), sua escola e ano atual, projetos escolares que você participou e certificados de cursos gratuitos online (IFRS, Fundação Bradesco ou CIEE-RS).',
    link: 'https://cieers.org.br/portal/oficinas-digitais',
    textoLink: 'Fazer oficinas gratuitas do CIEE-RS ↗'
  },
  {
    ordem: 4,
    titulo: 'Jovem Aprendiz e Estágio',
    resumo:
      'Os dois caminhos legais e protegidos para começar a trabalhar sem prejudicar a escola.',
    detalhe:
      'A partir dos 14 anos, você pode se inscrever em vagas de Jovem Aprendiz (jornada reduzida, salário e curso teórico pagos pela empresa). A partir dos 16 anos no Ensino Médio ou Técnico, também pode fazer Estágio. Cadastre-se gratuitamente no CIEE-RS, IEL-RS, SENAC e SENAI.',
    link: 'https://cieers.org.br',
    textoLink: 'Cadastrar currículo no CIEE-RS ↗'
  }
];