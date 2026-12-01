/**
 * Fonte central de conteúdo institucional.
 *
 * Os dados sensíveis abaixo reproduzem as fontes atuais aprovadas para a prévia.
 * Eles permanecem provisórios até a validação final da Bétula RH.
 */
export const contentValidation = {
  status: 'provisional',
  pending: [
    'equipe, cargos e correspondência das fotografias',
    'telefones e endereços de email',
    'endereço',
    'autorização e atualidade dos clientes',
    'fidelidade e autorização dos depoimentos',
  ],
} as const;

export const organization = {
  name: 'Bétula RH Recrutamento e Seleção',
  shortName: 'Bétula RH',
  url: 'https://betularh.com.br/',
  title: 'Recrutamento e Seleção em Campinas | Bétula RH',
  description:
    'Consultoria de recrutamento e seleção em Campinas, com atuação em todo o Brasil. Atendimento personalizado e processos alinhados ao perfil da vaga e à cultura da empresa.',
  email: 'luciana@betularh.com.br',
  curriculumEmail: 'curriculo@betularh.com.br',
  instagram: 'https://www.instagram.com/betularh/',
  linkedin: 'https://www.linkedin.com/company/betularecrutamentoeselecao',
} as const;

const whatsappMessage =
  'Olá! Quero conversar sobre uma necessidade de contratação da minha empresa.';

export const contacts = {
  primary: {
    name: 'Luciana Alvim',
    display: '(19) 98138-9865',
    phone: '5519981389865',
  },
  secondary: {
    name: 'Vanessa Luiz',
    display: '(19) 98129-8401',
    phone: '5519981298401',
  },
} as const;

export function whatsappHref(phone: string = contacts.primary.phone, message = whatsappMessage) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export const navigation = [
  { href: '#experiencia', label: 'Apresentação' },
  { href: '#como-fazemos', label: 'Diferenciais' },
  { href: '#processo', label: 'Etapas' },
  { href: '#equipe', label: 'Equipe' },
  { href: '#clientes', label: 'Clientes' },
  { href: '#contato', label: 'Contato' },
] as const;

export const processMoments = [
  {
    title: 'Compreensão',
    summary:
      'Compreendemos o segmento, a cultura e o momento da empresa para alinhar o perfil da vaga.',
    steps: [
      'Compreensão do segmento, momento e cultura do cliente, além da estratégia por trás da contratação.',
      'Identificação e alinhamento do perfil da vaga.',
    ],
  },
  {
    title: 'Busca',
    summary:
      'Realizamos o recrutamento, o hunting e a triagem de currículos conforme o perfil definido.',
    steps: [
      'Recrutamento e hunting de candidatos.',
      'Análise e triagem de currículos.',
    ],
  },
  {
    title: 'Avaliação',
    summary:
      'Avaliamos trajetória, repertório, aspectos técnicos e aderência ao ambiente da empresa.',
    steps: [
      'Entrevistas sobre formação, trajetória, experiência, expectativas, motivações e aspectos comportamentais.',
      'Aplicação de provas técnicas e testes, quando necessários.',
      'Seleção dos candidatos a serem avaliados pelo cliente.',
      'Elaboração e envio de relatórios com informações e pareceres.',
      'Agendamento de entrevistas dos candidatos com o cliente.',
    ],
  },
  {
    title: 'Acompanhamento',
    summary:
      'O processo termina com retorno responsável e continua na adaptação de quem foi contratado.',
    steps: [
      'Fechamento e conclusão do processo com retorno aos candidatos participantes.',
      'Acompanhamento do candidato admitido.',
    ],
  },
] as const;

export const clients = [
  ['cli-isorecort-color.png', 'Isorecort'],
  ['cli-ie-pescados.svg', 'IE Pescados'],
  ['cli-sitio-recanto.png', 'Sítio Recanto do Queijo'],
  ['cli-clinica-cidade-color.jpg', 'Clínica da Cidade'],
  ['', 'Columbia Brasil'], // Logo depende da confirmação da empresa.
  ['cli-sao-vicente.png', 'Supermercados São Vicente'],
  ['cli-fyp.png', 'FYP Engenharia'],
  ['cli-aguajato.webp', 'Aguajato'],
  ['cli-casa-da-alma.svg', 'Casa da Alma Cosméticos'],
  ['cli-grancoffee.png', 'Gran Coffee'],
  ['cli-livre-sofia.png', 'Escola Livre Sofia'],
  ['cli-osteopatia-madrid.png', 'Escola de Osteopatia de Madrid'],
  ['cli-tecnopav.png', 'Tecnopav'],
  ['cli-telashop.png', 'Telashop'],
  ['cli-tso.png', 'TSO'],
  ['cli-waldorf-acalanto.png', 'Escola Waldorf Acalanto'],
  ['cli-wgk.png', 'WGK'],
  ['', 'Quintal das Borboletas'], // Inclusão autorizada; logo oficial pendente do arquivo, sem substituto inventado.
] as const;

export const testimonials = [
  {
    quote:
      'Luciana tem verdadeiro comprometimento e muita empatia no trabalho que desenvolve. Sua escuta ativa, assertividade no diálogo e experiência resultam em orientações extremamente pertinentes para a tomada de decisão.',
    name: 'Camila Horiye Rodrigues',
    role: 'Diretora Adjunta do ICV',
  },
  {
    quote:
      'Parabenizo a forma com que foi conduzido o processo seletivo, estruturado, com foco no candidato e na empresa cliente.',
    name: 'Maria Ieda Tyska Danoski',
    role: 'Gerente de Recursos Humanos',
  },
  {
    quote:
      'Assertiva, inteligente e muito transparente, Luciana teve a capacidade de me atrair para um processo de seleção em um momento em que eu não buscava recolocação.',
    name: 'Fernanda Francabandiera',
    role: 'Gerente Sênior de RH',
  },
] as const;

export const team = [
  {
    image: 'team-luciana-alvim.jpg',
    name: 'Luciana Alvim',
    role: 'Fundadora e especialista em seleção',
    bio: 'Psicóloga e fundadora da Bétula RH, responsável pela gestão e liderança técnica da consultoria. Atua na definição de metodologias, processos e critérios de trabalho, na estratégia do negócio, no desenvolvimento de novos negócios e no relacionamento com clientes.',
  },
  {
    image: 'team-vanessa-luiz.jpg',
    name: 'Vanessa Luiz',
    role: 'Operação e processos seletivos',
    bio: 'Administradora com experiência em Recursos Humanos em empresas multinacionais e de serviços. Atua na condução dos processos de Recrutamento e Seleção e na gestão operacional da consultoria, incluindo o acompanhamento de indicadores.',
  },
  {
    image: 'team-elaine-souza.jpg',
    name: 'Elaine Souza',
    role: 'Recursos Humanos e seleção',
    bio: 'Administradora com sólida experiência na gestão de Recursos Humanos em empresa multinacional e na implantação de estruturas e processos de RH e Departamento Pessoal. Especialista em Recrutamento e Seleção.',
  },
  {
    image: 'team-georgia-frattini.jpg',
    name: 'Georgia Frattini',
    role: 'Desenvolvimento de pessoas e seleção',
    bio: 'Administradora com experiência nas áreas de Treinamento e Desenvolvimento, Recrutamento e Seleção e Assessment. Especialista em processos seletivos, avaliação de competências e identificação de potencial.',
  },
  {
    image: 'team-bianca-mendes.jpg',
    name: 'Bianca Mendes',
    role: '',
    bio: 'Psicóloga com experiência em Recursos Humanos, em empresas e consultorias, com atuação em Recrutamento e Seleção para diferentes níveis e áreas. Especialista na condução de processos seletivos, Hunting, entrevistas por competências e avaliações técnicas e comportamentais.',
  },
  {
    image: 'team-keila-oficial.jpg',
    name: 'Keila Assis',
    role: 'Avaliação psicológica',
    bio: 'Psicóloga e terapeuta, responsável pela condução de avaliações psicológicas e aplicação de testes voltados à avaliação da atenção, cognição e personalidade.',
  },
  {
    image: 'team-jullyana.jpg',
    name: 'Jullyana Oliveira',
    role: '',
    bio: 'Administradora com experiência nas rotinas de Departamento Pessoal e Recursos Humanos, com atuação no atendimento a clientes. Responsável pela experiência dos candidatos ao longo dos processos seletivos e pela interação próxima e eficaz com eles.',
  },
] as const;

export const media = {
  hero: '/assets/img/equipe-grupo-2.jpg',
  humanGroup: '/assets/img/socias-2.jpg',
  humanPortrait: '/assets/img/retrato-a.jpg',
  process: '/assets/img/office-candid.jpg',
  teamGroup: '/assets/img/equipe-grupo.jpg',
} as const;

export const pageCopy = {
  heroTitle: 'Antes do currículo, vem o contexto.',
  heroLead: 'Recrutamento e seleção em Campinas para empresas que precisam contratar com mais clareza e confiança.',
  heroPrimary: 'Conversar sobre uma contratação',
  heroSecondary: 'Conhecer nosso processo',
} as const;
