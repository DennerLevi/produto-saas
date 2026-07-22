export interface Feature {
  title: string;
  description: string;
  icon: string;
}

export interface HowItWorksStep {
  step: number;
  title: string;
  description: string;
}

export interface Integration {
  name: string;
  status: 'disponivel' | 'planejada';
  logo?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface SiteConfig {
  mode: 'demo' | 'production';
  brand: {
    name: string;
    logo: string;
    favicon: string;
  };
  status: string;
  product: {
    name: string;
    tagline: string;
    description: string;
    problem: string;
    solution: string;
  };
  features: Feature[];
  howItWorks: HowItWorksStep[];
  integrations: Integration[];
  pricing: null;
  cta: {
    type: 'waitlist' | 'demo' | 'trial';
    url: string;
    text: string;
  };
  testimonials: never[];
  faq: FAQItem[];
  contact: {
    email: string;
  };
  seo: {
    title: string;
    description: string;
    ogImage: string;
  };
  sections: {
    showPricing: false;
    showTestimonials: false;
    showSecurity: true;
  };
}

const config: SiteConfig = {
  mode: 'demo',
  brand: {
    name: 'FlowBoard',
    logo: '/logo.svg',
    favicon: '/favicon.svg',
  },
  status: 'conceito',
  product: {
    name: 'FlowBoard',
    tagline: 'Transforme caos em fluxo de trabalho',
    description:
      'FlowBoard é a plataforma visual de gestão de projetos que transforma ideias em entregas. Quadros Kanban inteligentes, automações sem código e relatórios em tempo real para equipes que querem produtividade sem complexidade.',
    problem:
      'Equipes gastam até 40% do tempo gerenciando tarefas em ferramentas desconectadas. Reuniões infinitas, e-mails perdidos e planilhas desatualizadas matam a produtividade.',
    solution:
      'FlowBoard unifica tudo em um só lugar: quadros visuais, automações inteligentes e relatórios automáticos. Sua equipe foca no que importa — entregar resultados.',
  },
  features: [
    {
      title: 'Quadros Kanban Inteligentes',
      description:
        'Arraste e solte tarefas com inteligência. O FlowBoard sugere prioridades, prazos e responsáveis baseado no histórico da sua equipe.',
      icon: 'layout-dashboard',
    },
    {
      title: 'Automações Sem Código',
      description:
        'Crie fluxos de trabalho automatizados em segundos. Atribuições, notificações e movimentações de cards sem digitar uma linha de código.',
      icon: 'bot',
    },
    {
      title: 'Relatórios em Tempo Real',
      description:
        'Gráficos dinâmicos de burndown, velocity e lead time. Saiba exatamente onde sua equipe está e preveja entregas com precisão.',
      icon: 'chart-area',
    },
    {
      title: 'Colaboração Síncrona',
      description:
        'Comentários em contexto, menções inteligentes e edição ao vivo. Todas as discussões vinculadas ao trabalho real da equipe.',
      icon: 'users',
    },
    {
      title: 'Integrações Nativas',
      description:
        'Conecte com Slack, GitHub, Google Drive e mais. O FlowBoard se adapta ao seu ecossistema, não o contrário.',
      icon: 'puzzle',
    },
    {
      title: 'Visão Executiva',
      description:
        'Dashboard executivo com OKRs, portfólio de projetos e saúde do time. Uma tela para liderar com dados.',
      icon: 'eye',
    },
  ],
  howItWorks: [
    {
      step: 1,
      title: 'Conecte seu time',
      description:
        'Convide sua equipe em segundos. O FlowBoard já vem pré-configurado com templates para os principais fluxos de trabalho.',
    },
    {
      step: 2,
      title: 'Crie seu primeiro quadro',
      description:
        'Monte seu fluxo com drag-and-drop. Defina colunas, automatize tarefas repetitivas e personalize campos.',
    },
    {
      step: 3,
      title: 'Acompanhe resultados',
      description:
        'Receba relatórios automáticos, identifique gargalos e celebre entregas. Tudo em tempo real.',
    },
  ],
  integrations: [
    { name: 'Slack', status: 'disponivel' },
    { name: 'GitHub', status: 'disponivel' },
    { name: 'Google Drive', status: 'disponivel' },
    { name: 'Notion', status: 'planejada' },
    { name: 'Figma', status: 'planejada' },
    { name: 'Jira', status: 'planejada' },
  ],
  pricing: null,
  cta: {
    type: 'waitlist',
    url: '#',
    text: 'Entrar na lista de espera',
  },
  testimonials: [],
  faq: [
    {
      question: 'O FlowBoard já está disponível?',
      answer:
        'Ainda estamos em fase de desenvolvimento. Você pode se inscrever na lista de espera para ter acesso antecipado e receber novidades.',
    },
    {
      question: 'Quanto vai custar?',
      answer:
        'Ainda não definimos os preços finais. Teremos um plano gratuito para pequenas equipes e planos pagos com funcionalidades avançadas. Os primeiros usuários terão condições especiais.',
    },
    {
      question: 'Meus dados estão seguros?',
      answer:
        'Sim. Utilizamos criptografia de ponta a ponta, servidores na AWS com certificações ISO 27001 e SOC 2. Seus dados nunca serão compartilhados com terceiros.',
    },
    {
      question: 'Posso migrar de outra ferramenta?',
      answer:
        'Sim! Oferecemos importação automatizada dos principais concorrentes (Trello, Asana, Monday.com). Suporte dedicado para migração sem perda de dados.',
    },
  ],
  contact: {
    email: 'oi@flowboard.dev',
  },
  seo: {
    title: 'FlowBoard — Gestão de Projetos Visual e Inteligente',
    description:
      'FlowBoard é a plataforma de gestão de projetos que transforma caos em fluxo. Quadros Kanban, automações e relatórios em tempo real para equipes produtivas.',
    ogImage: '/og-image.png',
  },
  sections: {
    showPricing: false,
    showTestimonials: false,
    showSecurity: true,
  },
};

export default config;