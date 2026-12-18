import { PerfilId } from '../models/perfil-id.model';
import { PerfilCarreira } from '../models/perfil-carreira.model';

export const PERFIS_CARREIRA: Record<PerfilId, PerfilCarreira> = {
  tech: {
    id: 'tech',
    titulo: 'Tecnologia e Dados',
    badge: 'Tech e Lógica',
    corDestaque: 'var(--accent-violet)',
    textoBadge: '#FFFFFF',
    descricao:
      'Você curte resolver problemas com lógica, entender como aplicativos funcionam e lidar com ferramentas digitais.',
    pontosFortes: ['Raciocínio lógico', 'Resolução de problemas', 'Curiosidade digital'],
    carreiras: [
      {
        nome: 'Desenvolvimento Web e Apps',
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
        nome: 'Ciência e Análise de Dados',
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
    titulo: 'Design e Audiovisual',
    badge: 'Criativo e Visual',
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
    titulo: 'Comunicação e Negócios',
    badge: 'Estratégia e Voz',
    corDestaque: 'var(--accent-sky)',
    textoBadge: '#18181B',
    descricao:
      'Você organiza tarefas rápido, se comunica com clareza e tem visão prática para liderar projetos e negociar ideias.',
    pontosFortes: ['Organização', 'Boa argumentação', 'Visão de liderança'],
    carreiras: [
      {
        nome: 'Administração e Gestão de Projetos',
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
        nome: 'Marketing Digital e Conteúdo',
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
        nome: 'Direito e Mediação',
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
    titulo: 'Indústria, Mecânica e Logística',
    badge: 'Mão na Massa',
    corDestaque: 'var(--accent-amber)',
    textoBadge: '#18181B',
    descricao:
      'Você gosta de ver coisas físicas funcionando, entender máquinas e construir soluções práticas de engenharia e produção.',
    pontosFortes: ['Visão prática', 'Interesse por máquinas', 'Precisão técnica'],
    carreiras: [
      {
        nome: 'Automação e Robótica Industrial',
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
        nome: 'Mecânica e Eletrotécnica',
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
    titulo: 'Saúde e Bem-Estar',
    badge: 'Cuidado e Vida',
    corDestaque: 'var(--accent-mint)',
    textoBadge: '#18181B',
    descricao:
      'Você tem empatia, sabe ouvir e se motiva quando ajuda na saúde e qualidade de vida das pessoas ou dos animais.',
    pontosFortes: ['Empatia', 'Calma sob pressão', 'Cuidado com vidas'],
    carreiras: [
      {
        nome: 'Enfermagem e Atendimento em Saúde',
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
        nome: 'Educação Física e Nutrição',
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
    titulo: 'Educação, Meio Ambiente e Social',
    badge: 'Impacto e Futuro',
    corDestaque: 'var(--accent-lavender)',
    textoBadge: '#18181B',
    descricao:
      'Você se importa com o planeta, com a comunidade e gosta de ensinar, pesquisar e transformar a realidade ao redor.',
    pontosFortes: ['Consciência social', 'Didática para ensinar', 'Curiosidade científica'],
    carreiras: [
      {
        nome: 'Engenharia Ambiental e Sustentabilidade',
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
        nome: 'Educação e Docência',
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
        nome: 'Serviço Social e Projetos Comunitários',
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
