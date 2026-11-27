import { activities, courses } from './formacao-complementar'

export interface PortfolioLink {
  label: string
  url: string
}

export interface ProjectImage {
  src: string
  alt: string
  width: number
  height: number
}

export interface CaseMedia extends ProjectImage {
  caption?: string
  size?: 'wide' | 'half'
}

export interface CaseSection {
  id: string
  title: string
  paragraphs?: readonly string[]
  items?: readonly string[]
  media?: readonly CaseMedia[]
}

export interface CaseStudy {
  lead: string
  context?: string
  stage?: string
  cover?: { label: string; topics: readonly string[] }
  // Inclua somente os blocos com conteúdo confirmado. A ordem é a do estudo.
  sections: readonly CaseSection[]
  gallery?: readonly CaseMedia[]
}

export interface Project {
  id: string
  title: string
  description: string
  area?: string
  year?: string
  status?: 'Concluído' | 'Em desenvolvimento' | 'Pesquisa' | 'Planejado'
  image?: ProjectImage
  tags?: readonly string[]
  links?: readonly PortfolioLink[]
  caseStudy?: CaseStudy
}

export interface RecordEntry {
  id: string
  title: string
  organization?: string
  period?: string
  type?: string
  byline?: string
  description?: string
  tags?: readonly string[]
  links?: readonly PortfolioLink[]
}

export interface ActivityGroup {
  id: string
  title: string
  entries: readonly RecordEntry[]
}

export interface Publication {
  id: string
  title: string
  type?: string
  authors?: readonly string[]
  event?: string
  year?: number
  abstract?: string
  doi?: string
  url?: string
}

export interface Course {
  id: string
  name: string
  institution: string
  workloadHours?: number
  completionDate?: string
  certificate?: string
  category?: string
  skills?: readonly string[]
}

interface Contacts {
  email?: string
  github?: string
  linkedin?: string
  other?: readonly PortfolioLink[]
}

interface FocusArea {
  title: string
  topics: readonly string[]
}

interface Portfolio {
  name: { first: string; last: string }
  initials: string
  hero: { label: string; description: string; themes: readonly string[] }
  about: { statement: string; paragraphs: readonly string[] }
  projects: readonly Project[]
  laboratory: { description: string; experiments: readonly Project[] }
  infrastructure: { description: string; cases: readonly Project[] }
  experience: readonly RecordEntry[]
  education: readonly RecordEntry[]
  research: { description: string; publications: readonly Publication[] }
  academicActivities: readonly ActivityGroup[]
  certifications: readonly Course[]
  skills: readonly FocusArea[]
  contact: Contacts
}

export const portfolio: Portfolio = {
  name: { first: 'Tânia Lobo', last: 'Viana' },
  initials: 'TL',
  hero: {
    label: 'Software, pesquisa e acessibilidade',
    description: 'Atuo com desenvolvimento de software, suporte e infraestrutura de TI. Minha pesquisa em Computação Aplicada é voltada à acessibilidade digital.',
    themes: ['Desenvolvimento de software', 'Computação Aplicada', 'Acessibilidade digital'],
  },
  about: {
    statement: 'Software, infraestrutura e pesquisa aplicada.',
    paragraphs: [
      'Desde abril de 2018, atuo como técnica de laboratório na área de Informática no IFPA, em Tucuruí. Minha trajetória reúne experiência em suporte de TI, infraestrutura e desenvolvimento de software.',
      'Sou mestranda em Computação Aplicada na UFPA. Na pesquisa, estudo acessibilidade digital e tecnologia assistiva, com atenção a como estudantes com deficiência visual interagem com recursos didáticos digitais.',
    ],
  },
  projects: [
    {
      id: 'genetica-na-veia',
      title: 'Genética na Veia',
      area: 'Acessibilidade e educação',
      status: 'Pesquisa',
      description: 'Aplicativo de mestrado para o ensino dos sistemas sanguíneos ABO e Rh a estudantes com deficiência visual. O protótipo é funcional e a avaliação está em desenvolvimento.',
      tags: ['Flutter', 'Dart', 'SQLite'],
      links: [
        { label: 'Revisão sistemática no SBIE 2025', url: 'https://sol.sbc.org.br/index.php/sbie/article/view/38456' },
      ],
      caseStudy: {
        lead: 'Um aplicativo educacional para estudar compatibilidade sanguínea e herança genética com recursos acessíveis a estudantes com deficiência visual.',
        context: 'Mestrado profissional em Computação Aplicada · UFPA',
        stage: 'Protótipo funcional',
        cover: { label: 'Sistemas sanguíneos', topics: ['ABO', 'Rh'] },
        sections: [
          {
            id: 'problema',
            title: 'Problema educacional e de acessibilidade',
            paragraphs: ['O estudo dos sistemas ABO e Rh costuma recorrer a tabelas de compatibilidade e heredogramas. Quando a informação está somente no desenho ou na cor, acompanhar o raciocínio pode ser difícil para estudantes com deficiência visual.'],
          },
          {
            id: 'proposta',
            title: 'Proposta do aplicativo',
            paragraphs: ['A proposta é reunir explicações e atividades sobre os sistemas sanguíneos em um aplicativo que considere diferentes formas de acesso à informação.'],
            items: [
              'Apresentar os conceitos do sistema ABO e do fator Rh em um percurso didático.',
              'Permitir a prática de compatibilidade sanguínea e herança genética com atividades interativas.',
            ],
          },
          {
            id: 'interface',
            title: 'Interface e experiência acessível',
            paragraphs: ['O desenho da interface considera como cada estudante navega, lê instruções e recebe retorno durante as atividades. As soluções discutidas incluem compatibilidade com leitores de tela, síntese de voz (TTS), contraste ajustável e feedback háptico.'],
            // Adicione capturas reais em media com src, alt, width, height e caption.
          },
          {
            id: 'arquitetura',
            title: 'Tecnologias e arquitetura',
            paragraphs: ['O protótipo foi desenvolvido em Flutter e Dart, com SQLite para armazenamento local. A proposta reúne conteúdo didático, atividades interativas e recursos de acessibilidade no mesmo aplicativo.'],
            // Diagramas de arquitetura podem entrar em media. Inclua uma explicação textual.
          },
          {
            id: 'recursos-didaticos',
            title: 'Recursos didáticos',
            paragraphs: ['O conjunto didático previsto combina explicações de apoio sobre ABO e Rh e um quiz para revisão dos conceitos. Os recursos servem a momentos diferentes do estudo, da leitura inicial à prática.'],
          },
          {
            id: 'simulacoes',
            title: 'Simulações e atividades',
            paragraphs: ['O escopo discutido inclui simuladores para explorar cenários de compatibilidade sanguínea e atividades com heredogramas para estudar padrões de herança.'],
            // Adicione fluxos ou capturas reais em media.
          },
          {
            id: 'desenvolvimento',
            title: 'Processo de desenvolvimento',
            paragraphs: ['No mestrado, desenvolvi um protótipo funcional do aplicativo. O trabalho reúne o recorte didático, as formas de interação com o conteúdo e a implementação em Flutter.'],
          },
          {
            id: 'pesquisa-associada',
            title: 'Pesquisa associada',
            paragraphs: [
              'O Genética na Veia é meu projeto principal no mestrado profissional em Computação Aplicada na UFPA. A pesquisa investiga o uso de recursos digitais acessíveis no ensino dos sistemas sanguíneos a estudantes com deficiência visual.',
              'A revisão sistemática que publiquei com coautores no SBIE 2025 mapeia métodos e tecnologias assistivas para o ensino de Biologia e discute a escassez de recursos voltados ao estudo de tipos sanguíneos.',
            ],
          },
          {
            id: 'avaliacao',
            title: 'Avaliação e próximos passos',
            paragraphs: ['A avaliação está em desenvolvimento. A próxima etapa da pesquisa é avaliar o uso do protótipo e documentar as observações que possam orientar ajustes na interface e nas atividades.'],
          },
        ],
        // Adicione somente capturas, diagramas, fluxos e imagens acadêmicas reais e autorizados.
        gallery: [],
      },
    },
    {
      id: 'gerenciamento-de-turmas',
      title: 'Sistema de gerenciamento de turmas',
      area: 'Desenvolvimento web',
      description: 'Sistema web para organizar turmas de uma escola de música. O trabalho abrangeu cadastro, consulta, edição, exclusão e filtragem de turmas, além da exibição de horários, professores, salas e estudantes.',
      tags: ['HTML', 'CSS', 'JavaScript', 'Google Apps Script', 'Google Sheets'],
      caseStudy: {
        lead: 'Uma interface web para consultar e organizar as turmas de uma escola de música.',
        context: 'Gestão de turmas · Escola de música',
        sections: [
          {
            id: 'contexto',
            title: 'Contexto e necessidade',
            paragraphs: ['A organização das turmas envolve reunir horários, professores, salas e estudantes. O sistema foi desenvolvido para consultar esses dados e manter os registros das turmas em um mesmo ambiente.'],
          },
          {
            id: 'solucao',
            title: 'Como o sistema organiza as turmas',
            paragraphs: ['A interface reúne a consulta aos registros e as operações de cadastro e edição. A filtragem permite restringir a lista de turmas antes de abrir suas informações.'],
            items: [
              'Cadastrar, consultar, editar e excluir turmas.',
              'Filtrar a listagem e visualizar horários, professores, salas e estudantes.',
            ],
          },
          {
            id: 'implementacao',
            title: 'Tecnologias e implementação',
            paragraphs: ['A interface web usa HTML, CSS e JavaScript. O projeto também utiliza Google Apps Script e Google Sheets para trabalhar com os registros das turmas.'],
          },
        ],
      },
    },
  ],
  laboratory: {
    description: 'Experimentos e propostas em desenvolvimento de software.',
    experiments: [
      {
        id: 'mundo-de-wumpus',
        title: 'Mundo de Wumpus',
        area: 'Desenvolvimento de jogos',
        description: 'Jogo desenvolvido em Python com Pygame. O trabalho incluiu interface gráfica, movimentação, lógica de jogo e pontuação, além da expansão de recursos visuais e sonoros.',
        tags: ['Python', 'Pygame'],
      },
      {
        id: 'deteccao-de-placas',
        title: 'Detecção de placas veiculares',
        area: 'Visão computacional',
        status: 'Planejado',
        description: 'Proposta de um sistema para identificar placas veiculares de interesse por meio de visão computacional.',
        tags: ['Java', 'YOLO'],
      },
    ],
  },
  infrastructure: {
    description: 'Estudos de caso em instalação e configuração de servidores Linux, redes, diagnóstico de hardware, manutenção de equipamentos, recuperação de sistemas e soluções de TI.',
    // Inclua apenas casos autorizados e anonimizados, sem informações internas ou credenciais.
    cases: [],
  },
  experience: [
    {
      id: 'ifpa-tecnica-de-laboratorio',
      title: 'Técnica de laboratório na área de Informática',
      organization: 'IFPA — Tucuruí',
      period: 'Desde abril de 2018',
    },
    {
      id: 'ufra-estagio-administrativo',
      title: 'Estagiária no setor administrativo',
      organization: 'UFRA — Paragominas',
      period: 'Março de 2013 a fevereiro de 2014',
      description: 'Setor administrativo da Coordenação do curso de Engenharia Agronômica.',
    },
  ],
  education: [
    {
      id: 'ufpa-computacao-aplicada',
      title: 'Computação Aplicada',
      organization: 'UFPA — Tucuruí',
      type: 'Mestrado profissional',
      period: 'Desde 2025 · em andamento',
    },
    {
      id: 'iguacu-seguranca-de-redes',
      title: 'Segurança de Redes de Computadores',
      organization: 'Faculdade IGUAÇU',
      type: 'Especialização',
      period: 'Agosto de 2025 a julho de 2026',
      description: 'Carga horária de 700 horas-aula.',
    },
    {
      id: 'iguacu-tecnologias-digitais',
      title: 'Tecnologias Digitais para Salas de Aula',
      organization: 'Faculdade IGUAÇU',
      type: 'Especialização',
    },
    {
      id: 'ifpa-redes',
      title: 'Redes de Computadores',
      organization: 'IFPA — Tucuruí',
      type: 'Curso superior de tecnologia',
      period: '2019 a 2024',
    },
    {
      id: 'ufra-engenharia-agronomica',
      title: 'Engenharia Agronômica',
      organization: 'UFRA — Paragominas',
      type: 'Bacharelado',
      period: '2014 a 2019',
    },
    {
      id: 'ifpa-informatica',
      title: 'Informática',
      organization: 'IFPA — Paragominas',
      type: 'Formação técnica',
      period: '2015 a 2017',
    },
  ],
  research: {
    description: 'Minha pesquisa em Computação Aplicada envolve o desenvolvimento de recursos didáticos acessíveis. No Genética na Veia, o foco é o ensino dos grupos sanguíneos ABO e do fator Rh a estudantes com deficiência visual.',
    publications: [
      {
        id: 'revisao-sistematica-ensino-biologia-2025',
        title: 'Metodologias e tecnologias assistivas no ensino de biologia para deficientes visuais: uma revisão sistemática de literatura',
        authors: ['Tânia Lobo Viana', 'Heleno Fülber', 'Bruno Merlin', 'Uilisses Viana da Silva', 'Viviane Almeida dos Santos'],
        event: 'Anais do XXXVI Simpósio Brasileiro de Informática na Educação (SBIE 2025)',
        type: 'Artigo em anais',
        year: 2025,
        abstract: 'A revisão mapeia estratégias e tecnologias assistivas para o ensino de Biologia a estudantes com deficiência visual. O trabalho analisa materiais táteis e recursos digitais e identifica uma lacuna no ensino de tipos sanguíneos.',
        doi: '10.5753/sbie.2025.12565',
        url: 'https://sol.sbc.org.br/index.php/sbie/article/view/38456',
      },
      {
        id: 'estudo-comparativo-softwares-assistivos-2021',
        title: 'Estudo comparativo de softwares assistivos para deficientes visuais: Um estudo de caso em uma escola de ensino técnico',
        authors: ['Lilian Coelho de Freitas', 'Betânia Lobo Viana', 'Geise Pantoja Moraes', 'Tânia Lobo Viana'],
        event: 'Brazilian Journal of Development',
        type: 'Artigo em periódico',
        year: 2021,
        abstract: 'Estudo de caso com estudantes do IFPA, campus Tucuruí, sobre o uso de softwares assistivos para inclusão digital. A pesquisa compara a experiência de uso em tarefas como navegar na internet e manipular textos.',
        doi: '10.34117/bjdv7n12-231',
      },
    ],
  },
  academicActivities: activities,
  certifications: courses,
  skills: [
    { title: 'Desenvolvimento', topics: ['Flutter, Dart e SQLite', 'HTML, CSS e JavaScript', 'Google Apps Script e Google Sheets', 'Python e Pygame'] },
    { title: 'Pesquisa', topics: ['Computação Aplicada', 'Desenvolvimento de recursos didáticos acessíveis'] },
    { title: 'Acessibilidade', topics: ['Acessibilidade digital', 'Tecnologia assistiva'] },
    { title: 'Infraestrutura', topics: ['Suporte de TI', 'Manutenção de computadores', 'Redes e segurança de redes'] },
  ],
  contact: {
    linkedin: 'https://br.linkedin.com/in/t%C3%A2nia-lobo-viana-4a0b8597',
    other: [
      { label: 'ORCID', url: 'https://orcid.org/0000-0002-7571-9568' },
      { label: 'Perfil institucional no IFPA', url: 'https://integra.ifpa.edu.br/p/tania-lobo-viana' },
    ],
  },
}

// Rascunhos editoriais. Complete os dados e mova cada registro para a coleção de exibição.
export const drafts: {
  experience: readonly (Pick<RecordEntry, 'id'> & Partial<Omit<RecordEntry, 'id'>>)[]
  publications: readonly (Pick<Publication, 'id'> & Partial<Omit<Publication, 'id'>>)[]
  certifications: readonly (Pick<Course, 'id'> & Partial<Omit<Course, 'id'>>)[]
} = {
  experience: [],
  publications: [],
  certifications: [],
}

export const fullName = portfolio.name.first + ' ' + portfolio.name.last

const { email, github, linkedin, other } = portfolio.contact
export const contactLinks: readonly PortfolioLink[] = [
  ...(email ? [{ label: email, url: 'mailto:' + email }] : []),
  ...(github ? [{ label: 'GitHub', url: github }] : []),
  ...(linkedin ? [{ label: 'LinkedIn', url: linkedin }] : []),
  ...(other ?? []),
]
