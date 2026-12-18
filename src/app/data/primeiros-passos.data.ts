import { PrimeiroPasso } from '../models/vocational.model';

export const PRIMEIROS_PASSOS: PrimeiroPasso[] = [
  {
    ordem: 1,
    titulo: 'Tire a Carteira de Identidade',
    resumo:
      'O antigo RG foi substituído pela Carteira de Identidade, que usa o CPF como número único em todo o Brasil.',
    detalhe:
      'A 1ª via da CIN (Carteira de Identidade Nacional) é 100% gratuita. No Rio Grande do Sul, você agenda o atendimento pelo portal rs.gov.br (IGP-RS / Tudo Fácil) levando a Certidão de Nascimento original e o número do CPF. Menores de 16 anos precisam ir com o responsável.',
    link: 'https://www.rs.gov.br/carta-de-servicos/servicos?servico=498',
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
    link: 'https://cieers.org.br/conjuntos',
    textoLink: 'Cadastrar currículo no CIEE-RS ↗'
  }
];
