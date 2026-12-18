import { OpcaoEstudo } from '../models/vocational.model';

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
