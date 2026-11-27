import type { ActivityGroup, Course } from './portfolio'

export const courses: readonly Course[] = [
  { id: 'fiap-cybersecurity', name: 'Cybersecurity', institution: 'FIAP', workloadHours: 120, completionDate: '8 de agosto de 2023', category: 'Segurança, redes e infraestrutura' },
  { id: 'fiap-linux', name: 'Linux Fundamentos', institution: 'FIAP', workloadHours: 40, completionDate: '28 de abril de 2022', category: 'Segurança, redes e infraestrutura' },
  { id: 'bradesco-redes', name: 'Introdução a Redes de Computadores', institution: 'Escola Virtual da Fundação Bradesco', workloadHours: 15, completionDate: '22 de maio de 2018', category: 'Segurança, redes e infraestrutura' },

  { id: 'fiap-ux', name: 'User Experience', institution: 'FIAP', workloadHours: 60, completionDate: '8 de novembro de 2023', category: 'Desenvolvimento, design e tecnologia' },
  { id: 'fiap-solucoes-emergentes', name: 'Soluções Tecnológicas Emergentes', institution: 'FIAP', workloadHours: 40, completionDate: '25 de agosto de 2023', category: 'Desenvolvimento, design e tecnologia' },
  { id: 'ufpa-scratch', name: 'Introdução ao Scratch para Jogos Educacionais', institution: 'UFPA · Castanhal', workloadHours: 60, completionDate: '11 de setembro de 2020', category: 'Desenvolvimento, design e tecnologia' },
  { id: 'senai-logica-programacao', name: 'Lógica de Programação', institution: 'SENAI · Espírito Santo', workloadHours: 14, completionDate: '30 de setembro de 2017', category: 'Desenvolvimento, design e tecnologia' },
  { id: 'senai-tic', name: 'Tecnologia da Informação e Comunicação', institution: 'SENAI · Espírito Santo', workloadHours: 14, completionDate: '30 de setembro de 2017', category: 'Desenvolvimento, design e tecnologia' },

  { id: 'coddy-excel-fundamentos', name: 'Excel Fundamentos', institution: 'Coddy', completionDate: '17 de novembro de 2026', category: 'Ferramentas digitais' },

  { id: 'senat-educacao-ambiental', name: 'Educação Ambiental', institution: 'SENAT', workloadHours: 20, completionDate: '27 de março de 2018', category: 'Agronomia e meio ambiente' },
  { id: 'ucam-retificacao-area', name: 'Retificação de Área e Parcelamento do Solo', institution: 'Universidade Candido Mendes', workloadHours: 30, completionDate: '8 de novembro de 2017', category: 'Agronomia e meio ambiente' },
  { id: 'ufra-plantas-forrageiras', name: 'Diversificação de Plantas Forrageiras na Pecuária da Amazônia', institution: 'UFRA · Paragominas', workloadHours: 8, completionDate: '13 de maio de 2017', category: 'Agronomia e meio ambiente' },
  { id: 'ufra-plantas-horticolas', name: 'Propagação de Plantas Hortícolas', institution: 'UFRA · Paragominas', workloadHours: 8, completionDate: '7 de abril de 2017', category: 'Agronomia e meio ambiente' },
  { id: 'ufra-plantas-medicinais', name: 'Cultivo e Utilização de Plantas Medicinais', institution: 'UFRA · Paragominas', workloadHours: 8, completionDate: 'Dezembro de 2015', category: 'Agronomia e meio ambiente' },

  { id: 'senat-cargas-frigorificadas', name: 'Manuseio de Cargas Frigorificadas', institution: 'SENAT', workloadHours: 40, completionDate: '25 de abril de 2018', category: 'Logística' },

  { id: 'ifpa-oficina-teatro', name: 'Oficina de Teatro', institution: 'IFPA · Tucuruí', workloadHours: 4, completionDate: '19 de outubro de 2024', category: 'Cultura e comunicação' },
  { id: 'ifpa-literatura-amazonica', name: 'Desvendando as Belezas da Literatura Amazônica', institution: 'IFPA · Paragominas', workloadHours: 4, completionDate: 'Outubro de 2023', category: 'Cultura e comunicação' },
]

export const activities: readonly ActivityGroup[] = [
  {
    id: 'coorientacao',
    title: 'Coorientação de TCC',
    entries: [
      {
        id: 'ifpa-tcc-website-adocao',
        title: 'Implementação de um website acessível como plataforma para interação entre a sociedade e animais para adoção',
        organization: 'IFPA · Tucuruí',
        type: 'Coorientação · Tecnologia em Redes de Computadores',
        period: '2026',
        description: 'Uma versão do trabalho, da qual fui coautora, foi apresentada na I Semana Integrada de Ensino, Pesquisa, Extensão e Inovação (SIEPEX), em dezembro de 2025.',
      },
    ],
  },
  {
    id: 'projetos-institucionais',
    title: 'Projetos institucionais',
    entries: [
      {
        id: 'ifpa-letramento-digital-ia',
        title: 'Letramento Digital em Inteligência Artificial',
        organization: 'IFPA · Tucuruí',
        type: 'Indicação para bolsa',
        period: 'Outubro de 2026 a maio de 2027',
        description: 'Iniciativa de formação em inteligência artificial para estudantes do Ensino Médio da rede pública.',
        links: [
          { label: 'Sobre o curso no IFPA', url: 'https://www.atendimento.ifpa.edu.br/ultimas-noticias/1024-curso-de-letramento-digital-em-inteligencia-artificial-esta-com-inscricoes-abertas-para-estudantes-do-ensino-medio' },
        ],
      },
      {
        id: 'ufra-mudas-pre-brotadas',
        title: 'Implantação de pasto utilizando mudas pré-brotadas',
        organization: 'UFRA · Paragominas',
        type: 'Integrante de equipe de pesquisa',
        period: 'Março de 2017 a janeiro de 2018',
      },
    ],
  },
  {
    id: 'apresentacoes',
    title: 'Trabalhos apresentados',
    entries: [
      {
        id: 'ifpa-plataforma-emprego-acessivel',
        title: 'Plataforma web acessível para divulgação de emprego para pessoas com deficiência visual e auditiva',
        organization: 'IFPA · Paragominas',
        type: 'Coautoria · Pôster',
        period: 'Outubro de 2023',
        description: 'Trabalho apresentado no XV SICTI e VIII SIMIT.',
      },
      {
        id: 'ufra-campo-agrostologico',
        title: 'Projeto Campo Agrostológico UFRA Paragominas',
        organization: 'UFRA · Paragominas',
        type: 'Coautoria · Trabalho apresentado',
        period: 'Dezembro de 2017',
        description: 'Trabalho apresentado no XV Seminário Anual de Iniciação Científica da UFRA. A participação no seminário também foi certificada, com 32 horas.',
      },
    ],
  },
  {
    id: 'organizacao-de-eventos',
    title: 'Organização de eventos',
    entries: [
      {
        id: 'ifpa-sicti-simit-2026',
        title: 'XVIII SICTI e XI SIMIT',
        organization: 'IFPA · Tucuruí',
        type: 'Comissão organizadora · 40 h',
        period: 'Outubro de 2026',
        description: 'Atuação na organização do Seminário de Iniciação Científica, Tecnológica e Inovação e do Simpósio de Inovação Tecnológica. Há também certificado de participação no SICTI, com 30 horas.',
      },
      {
        id: 'ifpa-simtec-2024',
        title: 'II Simpósio de Tecnologia da Informação (SIMTEC)',
        organization: 'IFPA · Tucuruí',
        type: 'Comissão organizadora · 40 h',
        period: '10 a 13 de setembro de 2024',
        description: 'A participação no evento também foi certificada.',
      },
      {
        id: 'ufra-encontro-pecuaria-de-corte',
        title: 'I Encontro de Pecuária de Corte: Brasil × EUA',
        organization: 'UFRA · Paragominas',
        type: 'Comissão organizadora · 20 h',
        period: '13 a 15 de novembro de 2017',
      },
    ],
  },
  {
    id: 'participacao-em-eventos',
    title: 'Participação em eventos',
    entries: [
      {
        id: 'ifpa-siepex-2025',
        title: 'I Semana Integrada de Ensino, Pesquisa, Extensão e Inovação (SIEPEX)',
        organization: 'IFPA · Tucuruí',
        type: 'Participação · 30 h',
        period: '3 a 5 de dezembro de 2025',
      },
      {
        id: 'ifpa-semana-saude-servidor',
        title: 'Semana de Saúde, Segurança e Qualidade de Vida do Servidor',
        organization: 'IFPA · Reitoria',
        type: 'Participação · 40 h',
        period: '7 a 11 de abril de 2025',
      },
      {
        id: 'ufra-enbiocomp',
        title: 'I Encontro de Biologia Computacional Aplicada ao Agronegócio',
        organization: 'UFRA · Paragominas',
        type: 'Participação · 20 h',
        period: '14 e 15 de dezembro de 2017',
      },
      {
        id: 'ufra-encontro-zootecnistas',
        title: 'II Encontro de Zootecnistas de Paragominas',
        organization: 'UFRA · Paragominas',
        type: 'Participação · 9 h',
        period: '12 de maio de 2017',
      },
    ],
  },
]
