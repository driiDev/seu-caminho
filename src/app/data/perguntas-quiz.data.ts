import { PerguntaQuiz } from '../models/vocational.model';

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
    titulo: 'Que tipo de vídeo você mais gosta de assistir no YouTube ou TikTok?',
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
