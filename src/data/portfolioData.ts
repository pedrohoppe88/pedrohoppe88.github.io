export type Language = 'pt' | 'en';

export interface NavItem {
  id: string;
  label: string;
}

export interface PillarItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  accent: 'sky' | 'emerald' | 'indigo';
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  domain: string;
  summary: string;
  bullets: string[];
  stack: string[];
}

export interface FeaturedProject {
  id: string;
  title: string;
  subtitle: string;
  badge?: string;
  badgeTone?: 'emerald' | 'sky' | 'indigo';
  problem: string;
  description: string;
  highlights: string[];
  tags: string[];
  repoUrl: string;
  repoSlug?: string;
  featured: boolean;
}

export interface StackCategory {
  id: string;
  title: string;
  description: string;
  items: string[];
  accent: 'sky' | 'emerald' | 'indigo';
}

export interface EducationItem {
  id: string;
  title: string;
  institution: string;
  kind: 'degree' | 'technical' | 'certification';
  detail: string;
}

export interface PortfolioContent {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    items: NavItem[];
    githubCta: string;
    openMenuLabel: string;
    closeMenuLabel: string;
  };
  hero: {
    statusBadge: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    locationLabel: string;
    terminal: {
      tabBenchmark: string;
      tabPipeline: string;
      commandBenchmark: string;
      commandPipeline: string;
      metricBefore: string;
      metricAfter: string;
      improvement: string;
      vusLabel: string;
      errorRateLabel: string;
      checksLabel: string;
      throughputLabel: string;
    };
  };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    jetHighlightTitle: string;
    jetHighlightText: string;
    pillars: PillarItem[];
  };
  experience: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: ExperienceItem[];
  };
  projects: {
    eyebrow: string;
    title: string;
    subtitle: string;
    problemLabel: string;
    viewRepoLabel: string;
    featured: FeaturedProject[];
  };
  skills: {
    eyebrow: string;
    title: string;
    subtitle: string;
    categories: StackCategory[];
    educationTitle: string;
    educationSubtitle: string;
    education: EducationItem[];
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    availabilityNote: string;
    location: string;
    copyAction: string;
    copiedAction: string;
    openAction: string;
    directEmailCta: string;
    cards: {
      id: 'email' | 'github' | 'linkedin';
      label: string;
      value: string;
      displayValue: string;
      href: string;
      helper: string;
    }[];
  };
  footer: {
    roleLine: string;
    builtWith: string;
  };
}

export const PROFILE_LINKS = {
  fullName: 'Pedro Henrique Hoppe da Rosa Tavares',
  shortName: 'Pedro Hoppe',
  githubUsername: 'pedrohoppe88',
  githubUrl: 'https://github.com/pedrohoppe88',
  githubReposApi: 'https://api.github.com/users/pedrohoppe88/repos?sort=updated&per_page=30',
  email: 'pedrohenriquehoppe6@gmail.com',
  // Update linkedinUrl with direct /in/<slug> if desired
  linkedinUrl: 'https://www.linkedin.com/search/results/people/?keywords=Pedro%20Henrique%20Hoppe%20da%20Rosa%20Tavares',
  linkedinDisplay: 'Pedro Henrique Hoppe da Rosa Tavares',
  location: 'Santa Maria, RS — Brasil',
};

export const PORTFOLIO_CONTENT: Record<Language, PortfolioContent> = {
  pt: {
    meta: {
      title: 'Pedro Hoppe — QA, Engenharia de Performance & Desenvolvimento',
      description:
        'Portfólio de Pedro Henrique Hoppe da Rosa Tavares — Quality Assurance (QA), Engenharia de Performance, Desenvolvimento Backend/Full-Stack e Infraestrutura de TI.',
    },
    nav: {
      items: [
        { id: 'sobre', label: 'Sobre' },
        { id: 'experiencia', label: 'Experiência' },
        { id: 'projetos', label: 'Projetos' },
        { id: 'stack', label: 'Stack & Certificações' },
        { id: 'contato', label: 'Contato' },
      ],
      githubCta: 'GitHub',
      openMenuLabel: 'Abrir menu de navegação',
      closeMenuLabel: 'Fechar menu de navegação',
    },
    hero: {
      statusBadge: 'Disponível para oportunidades em QA, Performance & Desenvolvimento',
      headline:
        'Construindo sistemas resilientes com mentalidade de qualidade e engenharia de performance.',
      subheadline:
        'Combino desenvolvimento de software (Python, PHP, Node.js, React), garantia de qualidade (automação E2E, testes de API e carga) e visão prática de infraestrutura para entregar aplicações estáveis em produção.',
      primaryCta: 'Ver Projetos em Destaque',
      secondaryCta: 'Entrar em Contato',
      locationLabel: 'Santa Maria, RS • Remoto ou Presencial',
      terminal: {
        tabBenchmark: 'k6 Benchmark',
        tabPipeline: 'CI/CD Pipeline',
        commandBenchmark: 'k6 run --vus 200 --duration 60s scripts/checkout-stress.js',
        commandPipeline: 'gh workflow run quality-gate.yml --ref main',
        metricBefore: '27.800 ms',
        metricAfter: '64.77 ms',
        improvement: '-99.7% latência p(95)',
        vusLabel: 'Usuários Virtuais',
        errorRateLabel: 'Taxa de Erro',
        checksLabel: 'Assertions',
        throughputLabel: 'Ambiente',
      },
    },
    about: {
      eyebrow: '01 // Visão Sistêmica & Diferencial',
      title: 'Engenharia de ponta a ponta: do código à infraestrutura em produção.',
      paragraphs: [
        'Atuo com visão completa do ciclo de vida do software — unindo desenvolvimento backend e full-stack, automação de testes, diagnóstico de gargalos em banco de dados e sustentação de infraestrutura.',
        'Em vez de enxergar QA, código e operação como silos isolados, utilizo testes de contrato, suítes E2E e benchmarks de carga para prevenir falhas de concorrência e degradação de latência antes que cheguem ao usuário final.',
      ],
      jetHighlightTitle: 'Instrutor de Tecnologia — Projeto JET',
      jetHighlightText:
        'Além da atuação técnica em sistemas e infraestrutura, atuo formando novos talentos com ensino prático de lógica de programação, desenvolvimento web, arquitetura de hardware e robótica/IoT.',
      pillars: [
        {
          id: 'qa',
          title: 'Qualidade & Testes Automatizados',
          subtitle: 'Shift-Left & Prevenção de Falhas',
          description:
            'Mapeamento de cenários críticos, validação de contratos RESTful e automação End-to-End orientada a estabilidade e confiança contínua no deploy.',
          highlights: ['Cypress E2E', 'Postman & Contratos REST', 'Preparatório CTFL', 'Testes Funcionais'],
          accent: 'emerald',
        },
        {
          id: 'performance',
          title: 'Engenharia de Performance',
          subtitle: 'Latência, Concorrência & Telemetria',
          description:
            'Simulação de carga, estresse e picos com observabilidade em tempo real para isolar gargalos de I/O, queries lentas e bloqueios transacionais.',
          highlights: ['k6 Load & Stress', 'Grafana Dashboards', 'InfluxDB Time-Series', 'Análise p(95) / p(99)'],
          accent: 'sky',
        },
        {
          id: 'dev-infra',
          title: 'Desenvolvimento & Infraestrutura',
          subtitle: 'Backend Resiliente & Sustentação',
          description:
            'Construção de APIs seguras, otimização de queries SQL, containerização e administração prática de servidores, redes e suporte N1/N2.',
          highlights: ['Python / PHP / Node.js', 'PostgreSQL & SQL', 'Docker & Linux', 'Suporte N1/N2 & Redes'],
          accent: 'indigo',
        },
      ],
    },
    experience: {
      eyebrow: '02 // Trajetória Profissional',
      title: 'Experiência prática em produção, qualidade e infraestrutura.',
      subtitle:
        'Atuação sólida entre suporte crítico, desenvolvimento de sistemas institucionais, garantia de qualidade automatizada e docência técnica.',
      items: [
        {
          id: 'prof-temp',
          role: 'Professor Temporário de Programação e Robótica',
          company: 'Atuação Docente Temporária',
          period: 'Experiência Docente Temporária',
          location: 'Santa Maria, RS',
          domain: 'Educação, Programação & Robótica',
          summary:
            'Docência temporária voltada ao ensino prático de lógica de programação, pensamento computacional e robótica educacional.',
          bullets: [
            'Planejamento e condução de aulas práticas de lógica de programação e algoritmos.',
            'Atividades de robótica educacional, montagem de protótipos e integração com sensores.',
            'Acompanhamento de turmas no desenvolvimento de projetos práticos e resolução de problemas.',
          ],
          stack: [
            'Lógica de Programação',
            'Algoritmos',
            'Robótica Educacional',
            'Prototipagem',
            'Pensamento Computacional',
          ],
        },
        {
          id: 'jet',
          role: 'Instrutor de Programação, Web e Robótica',
          company: 'Projeto JET',
          period: 'Atuação educacional técnica',
          location: 'Santa Maria, RS',
          domain: 'Educação & Tecnologia',
          summary:
            'Formação tecnológica prática para alunos do ensino fundamental e médio, conectando fundamentos de computação à construção de projetos reais.',
          bullets: [
            'Ensino prático de lógica de programação, algoritmos e resolução estruturada de problemas.',
            'Desenvolvimento web com HTML, CSS e JavaScript voltado a interfaces funcionais.',
            'Oficinas de arquitetura de hardware, eletrônica básica e prototipagem em robótica e IoT.',
          ],
          stack: ['Lógica de Programação', 'HTML5', 'CSS3', 'JavaScript', 'Hardware', 'Robótica & IoT'],
        },
        {
          id: 'amf',
          role: 'Analista de Suporte de TI',
          company: 'Antonio Meneghetti Faculdade (AMF)',
          period: 'Mar/2026 – Jul/2026',
          location: 'Restinga Sêca, RS',
          domain: 'Infraestrutura & Sistemas',
          summary:
            'Sustentação de ambiente acadêmico e corporativo com foco em disponibilidade, integridade de dados e modernização de repositório institucional.',
          bullets: [
            'Suporte técnico presencial N1, manutenção de hardware, estações de trabalho e ambientes corporativos.',
            'Monitoramento contínuo da infraestrutura de rede local e gestão de rotinas de backups preventivos.',
            'Migração do repositório institucional DSpace (v5.x para 7.x/9.2) preservando integralmente bancos PostgreSQL e assetstores.',
          ],
          stack: ['DSpace 5.x → 9.2', 'PostgreSQL', 'Redes Locais', 'Backups', 'Suporte N1', 'Linux'],
        },
        {
          id: 'exercito',
          role: 'Desenvolvedor de Sistemas & Suporte de TI',
          company: 'Exército Brasileiro',
          period: 'Mar/2025 – Fev/2026',
          location: 'Santa Maria, RS',
          domain: 'Backend, QA & Infraestrutura',
          summary:
            'Desenvolvimento de sistemas internos, evolução de aplicações legadas, validação rigorosa pré-produção e administração de servidores.',
          bullets: [
            'Desenvolvimento do Sistema de Sargenteação para gestão de pessoal e materiais em Python/Django com autenticação JWT e Docker.',
            'Manutenção evolutiva e correção de bugs em sistemas legados PHP 8 com otimização de queries SQL.',
            'Aplicação rigorosa de testes funcionais e validação antes da entrega em produção, além de administração de servidores e suporte N1/N2.',
          ],
          stack: ['Python', 'Django', 'JWT', 'Docker', 'PHP 8', 'SQL', 'Testes Funcionais', 'Suporte N1/N2'],
        },
        {
          id: 'voalle',
          role: 'Analista de Quality Assurance (QA)',
          company: 'Grupo Voalle',
          period: 'Fev/2024 – Ago/2024',
          location: 'Santa Maria, RS',
          domain: 'Quality Assurance & Automação',
          summary:
            'Garantia de qualidade em software corporativo com foco em cobertura funcional, confiabilidade de APIs e automação End-to-End.',
          bullets: [
            'Mapeamento detalhado de cenários e critérios de aceite para fluxos críticos de negócio.',
            'Validação de contratos, payloads e status codes em APIs RESTful utilizando Postman.',
            'Desenvolvimento e manutenção de suítes de testes automatizados End-to-End (E2E) com Cypress.',
          ],
          stack: ['Cypress', 'Postman', 'REST APIs', 'Testes E2E', 'Mapeamento de Cenários', 'Jira'],
        },
      ],
    },
    projects: {
      eyebrow: '03 // Projetos & Engenharia Aplicada',
      title: 'Sistemas projetados para escala, concorrência e confiabilidade.',
      subtitle:
        'Repositórios em destaque no GitHub (pedrohoppe88) com métricas reais de benchmark, arquitetura multi-tenant e resiliência transacional.',
      problemLabel: 'Desafio & Solução',
      viewRepoLabel: 'Ver Repositório',
      featured: [
        {
          id: 'perf-lab',
          title: 'Performance Engineering Lab (k6 + Grafana + InfluxDB)',
          subtitle: 'Benchmark de Carga, Estresse & Observabilidade CI/CD',
          badge: 'Latência p(95): 27.800ms → 64.77ms (-99.7%)',
          badgeTone: 'emerald',
          problem: 'Diagnosticar e eliminar gargalos severos de latência e concorrência sob tráfego intenso.',
          description:
            'Laboratório containerizado de testes de carga e estresse benchmarkando uma API de checkout em FastAPI sob 200 usuários virtuais simultâneos (VUs), com observabilidade em tempo real via InfluxDB, Grafana e esteira CI/CD no GitHub Actions.',
          highlights: [
            '200 VUs simultâneos em cenários de Load & Stress Testing',
            'Telemetria em tempo real com InfluxDB + dashboards Grafana',
            'Quality Gate automatizado via GitHub Actions',
          ],
          tags: ['k6', 'Grafana', 'InfluxDB', 'FastAPI', 'Docker', 'GitHub Actions'],
          repoUrl: 'https://github.com/pedrohoppe88/performance-engineering-k6-grafana',
          repoSlug: 'performance-engineering-k6-grafana',
          featured: true,
        },
        {
          id: 'nexa',
          title: 'Nexa Solutions (CRM & Rastreabilidade Digital Multi-tenant)',
          subtitle: 'Plataforma B2B Full-Stack & Mensageria Desacoplada',
          badge: 'Premiado: Melhor Usabilidade (Code Race AMF)',
          badgeTone: 'sky',
          problem: 'Centralizar gestão comercial B2B, despacho e rastreabilidade com isolamento multi-tenant.',
          description:
            'Plataforma full-stack multi-tenant para gestão comercial, portal de pedidos B2B, fluxos de despacho e rastreabilidade digital com integração via microsserviço WhatsApp (Baileys) e arquitetura baseada em princípios SOLID.',
          highlights: [
            'Arquitetura multi-tenant baseada em princípios SOLID',
            'Microsserviço de notificações WhatsApp com Baileys (Node.js)',
            'Fluxo completo de pedidos B2B e rastreabilidade de despacho',
          ],
          tags: ['Django REST', 'React', 'PostgreSQL', 'Node.js', 'Docker'],
          repoUrl: 'https://github.com/pedrohoppe88/Nexa',
          repoSlug: 'Nexa',
          featured: true,
        },
        {
          id: 'payment-idempotency',
          title: 'PayMentApi-Idempotencia (Simulador de API de Pagamentos)',
          subtitle: 'Controle de Concorrência & Resiliência Transacional',
          badge: 'Idempotency Keys & Lock Transacional',
          badgeTone: 'indigo',
          problem: 'Prevenir cobranças duplicadas e race conditions em retentativas concorrentes de pagamento.',
          description:
            'Simulação de API financeira projetada para demonstrar controle de concorrência, prevenção de cobranças duplicadas e resiliência transacional utilizando chaves de idempotência (Idempotency Keys).',
          highlights: [
            'Tratamento seguro de requisições duplicadas sob alta concorrência',
            'Persistência determinística por Idempotency-Key',
            'Contrato REST focado em integridade financeira',
          ],
          tags: ['Python', 'FastAPI', 'Concorrência', 'Idempotência', 'REST API'],
          repoUrl: 'https://github.com/pedrohoppe88/PayMentApi-Idempotencia',
          repoSlug: 'PayMentApi-Idempotencia',
          featured: true,
        },
        {
          id: 'qa-juice-shop',
          title: 'QA Juice Shop Suite (API + E2E + k6)',
          subtitle: 'Suíte Completa de QA, Segurança & Performance',
          badge: '8/8 E2E no CI • 2 Bugs Reais (IDOR) • k6 + Grafana',
          badgeTone: 'emerald',
          problem:
            'Validar API, fluxos E2E, segurança e resiliência sob carga/concorrência no OWASP Juice Shop.',
          description:
            'Suíte automatizada de testes para o OWASP Juice Shop reunindo validação de contratos REST com Postman/Newman, testes End-to-End em Cypress, testes de performance e concorrência com k6 + Prometheus/Grafana e pipelines independentes no GitHub Actions.',
          highlights: [
            '8/8 cenários E2E em Cypress aprovados localmente e no GitHub Actions',
            'Testes de API (Newman) documentando vulnerabilidades reais (BUG-001 IDOR e BUG-002)',
            'Perfis k6 (Smoke, Load, Stress até 150 VUs e Concorrência) com dashboards Grafana',
          ],
          tags: ['Cypress', 'Postman', 'Newman', 'k6', 'Grafana', 'Prometheus', 'Docker', 'GitHub Actions'],
          repoUrl: 'https://github.com/pedrohoppe88/api-e2e-k6-juice-shop',
          repoSlug: 'api-e2e-k6-juice-shop',
          featured: true,
        },
      ],
    },
    skills: {
      eyebrow: '04 // Stack Técnica & Formação',
      title: 'Ferramentas dominadas e base acadêmica sólida.',
      subtitle:
        'Conjunto técnico alinhado a entregas confiáveis, observabilidade e sustentação de ambientes modernos.',
      categories: [
        {
          id: 'qa-perf',
          title: 'QA & Performance',
          description: 'Automação funcional, testes de contrato, carga e análise de gargalos.',
          items: [
            'Cypress',
            'k6',
            'Postman',
            'Grafana',
            'InfluxDB',
            'Testes de API / E2E',
            'Preparatório CTFL (ISTQB/BSTQB)',
          ],
          accent: 'emerald',
        },
        {
          id: 'backend-data',
          title: 'Backend & Dados',
          description: 'APIs RESTful, autenticação segura, modelagem relacional e tuning SQL.',
          items: [
            'Python (Django / FastAPI)',
            'PHP 8',
            'Node.js',
            'PostgreSQL',
            'MySQL',
            'SQLite',
            'JWT',
          ],
          accent: 'sky',
        },
        {
          id: 'frontend-devops',
          title: 'Frontend & DevOps',
          description: 'Interfaces tipadas, containerização, automação de pipelines e servidores.',
          items: [
            'React',
            'TypeScript',
            'JavaScript',
            'HTML5 / CSS3',
            'Docker',
            'Linux',
            'Windows Server',
            'Git / GitHub Actions',
            'Jira',
          ],
          accent: 'indigo',
        },
      ],
      educationTitle: 'Formação Acadêmica & Certificações',
      educationSubtitle: 'Base formal em engenharia de sistemas, redes e qualidade de software.',
      education: [
        {
          id: 'amf-bsi',
          title: 'Bacharelado em Sistemas de Informação (Em andamento)',
          institution: 'Antonio Meneghetti Faculdade (AMF)',
          kind: 'degree',
          detail: 'Formação superior em engenharia de software, banco de dados, arquitetura e gestão de TI.',
        },
        {
          id: 'ads',
          title: 'Análise e Desenvolvimento de Sistemas (Em andamento)',
          institution: 'Graduação Tecnológica',
          kind: 'degree',
          detail: 'Formação voltada a engenharia de software, arquitetura de sistemas, bancos de dados e desenvolvimento full-stack.',
        },
        {
          id: 'ctism',
          title: 'Técnico em Informática para Internet',
          institution: 'Colégio Técnico Industrial de Santa Maria (CTISM / UFSM)',
          kind: 'technical',
          detail: 'Base prática em desenvolvimento web, lógica de programação, redes e sistemas.',
        },
        {
          id: 'cisco',
          title: 'Redes & Cibersegurança',
          institution: 'Cisco Networking Academy',
          kind: 'certification',
          detail: 'Fundamentos de redes corporativas, protocolos, segmentação e segurança de infraestrutura.',
        },
        {
          id: 'fiap',
          title: 'Gestão de Infraestrutura de TI',
          institution: 'FIAP',
          kind: 'certification',
          detail: 'Governança, disponibilidade de ambientes, continuidade de serviços e operações de TI.',
        },
        {
          id: 'ctfl',
          title: 'Preparatório CTFL (ISTQB / BSTQB)',
          institution: 'Qualidade & Engenharia de Testes',
          kind: 'certification',
          detail: 'Técnicas de projeto de testes, pirâmide de testes, gestão de defeitos e ciclo de vida QA.',
        },
        {
          id: 'ifrs-scrum',
          title: 'SCRUM: Gerenciando Projetos de Software com Agilidade',
          institution: 'Instituto Federal de Educação, Ciência e Tecnologia do Rio Grande do Sul (IFRS)',
          kind: 'certification',
          detail: 'Gestão ágil de projetos de software, papéis do Scrum, sprints, backlog e cerimônias de entrega contínua.',
        },
      ],
    },
    contact: {
      eyebrow: '05 // Contato Direto',
      title: 'Vamos construir software mais rápido e confiável.',
      subtitle:
        'Aberto a desafios em Quality Assurance (QA/SDET), Engenharia de Performance, Desenvolvimento Backend/Full-Stack e Infraestrutura.',
      availabilityNote: 'Disponível para atuação remota ou presencial',
      location: 'Santa Maria, RS — Brasil',
      copyAction: 'Copiar',
      copiedAction: 'Copiado!',
      openAction: 'Abrir',
      directEmailCta: 'Enviar E-mail Agora',
      cards: [
        {
          id: 'email',
          label: 'E-mail',
          value: PROFILE_LINKS.email,
          displayValue: PROFILE_LINKS.email,
          href: `mailto:${PROFILE_LINKS.email}`,
          helper: 'Resposta rápida para vagas, projetos e parcerias técnicas.',
        },
        {
          id: 'github',
          label: 'GitHub',
          value: PROFILE_LINKS.githubUrl,
          displayValue: 'github.com/pedrohoppe88',
          href: PROFILE_LINKS.githubUrl,
          helper: 'Código-fonte, laboratórios de performance e APIs.',
        },
        {
          id: 'linkedin',
          label: 'LinkedIn',
          value: PROFILE_LINKS.linkedinUrl,
          displayValue: 'Pedro Henrique Hoppe da Rosa Tavares',
          href: PROFILE_LINKS.linkedinUrl,
          helper: 'Trajetória profissional, recomendações e networking.',
        },
      ],
    },
    footer: {
      roleLine: 'QA • Engenharia de Performance • Desenvolvimento Full-Stack & Infraestrutura',
      builtWith: 'Desenvolvido com React, TypeScript, Tailwind CSS & Framer Motion.',
    },
  },
  en: {
    meta: {
      title: 'Pedro Hoppe — QA, Performance Engineering & Software Development',
      description:
        'Portfolio of Pedro Henrique Hoppe da Rosa Tavares — IT professional focused on Quality Assurance (QA), Performance Engineering (k6, Grafana), Backend/Full-Stack Development and IT Infrastructure.',
    },
    nav: {
      items: [
        { id: 'sobre', label: 'About' },
        { id: 'experiencia', label: 'Experience' },
        { id: 'projetos', label: 'Projects' },
        { id: 'stack', label: 'Stack & Education' },
        { id: 'contato', label: 'Contact' },
      ],
      githubCta: 'GitHub',
      openMenuLabel: 'Open navigation menu',
      closeMenuLabel: 'Close navigation menu',
    },
    hero: {
      statusBadge: 'Open to QA, Performance Engineering & Development roles',
      headline:
        'Building resilient systems with a quality-first and performance engineering mindset.',
      subheadline:
        'Combining software engineering (Python, PHP, Node.js, React), quality assurance (E2E automation, API & load testing), and hands-on infrastructure expertise to ship reliable production software.',
      primaryCta: 'View Featured Projects',
      secondaryCta: 'Get in Touch',
      locationLabel: 'Santa Maria, RS • Remote or On-site',
      terminal: {
        tabBenchmark: 'k6 Benchmark',
        tabPipeline: 'CI/CD Pipeline',
        commandBenchmark: 'k6 run --vus 200 --duration 60s scripts/checkout-stress.js',
        commandPipeline: 'gh workflow run quality-gate.yml --ref main',
        metricBefore: '27,800 ms',
        metricAfter: '64.77 ms',
        improvement: '-99.7% p(95) latency',
        vusLabel: 'Virtual Users',
        errorRateLabel: 'Error Rate',
        checksLabel: 'Assertions',
        throughputLabel: 'Environment',
      },
    },
    about: {
      eyebrow: '01 // Systems Thinking & Edge',
      title: 'End-to-end engineering: from application code to production infrastructure.',
      paragraphs: [
        'I operate across the entire software lifecycle — bridging backend and full-stack development, test automation, database bottleneck diagnostics, and production infrastructure support.',
        'Rather than treating QA, engineering, and operations as separate silos, I leverage contract tests, E2E suites, and load benchmarks to prevent concurrency bugs and latency degradation before deployment.',
      ],
      jetHighlightTitle: 'Technology Instructor — Projeto JET',
      jetHighlightText:
        'Alongside industry systems and infrastructure work, I mentor students through hands-on classes in programming logic, web development, hardware architecture, and robotics/IoT.',
      pillars: [
        {
          id: 'qa',
          title: 'Quality & Test Automation',
          subtitle: 'Shift-Left & Defect Prevention',
          description:
            'Critical test scenario mapping, RESTful contract validation, and End-to-End automation designed for deployment confidence.',
          highlights: ['Cypress E2E', 'Postman & REST Contracts', 'CTFL Prep', 'Functional Validation'],
          accent: 'emerald',
        },
        {
          id: 'performance',
          title: 'Performance Engineering',
          subtitle: 'Latency, Concurrency & Telemetry',
          description:
            'Load, stress, and spike simulations paired with real-time observability to isolate I/O bottlenecks, slow queries, and lock contention.',
          highlights: ['k6 Load & Stress', 'Grafana Dashboards', 'InfluxDB Time-Series', 'p(95) / p(99) Analysis'],
          accent: 'sky',
        },
        {
          id: 'dev-infra',
          title: 'Development & Infrastructure',
          subtitle: 'Resilient Backend & Operations',
          description:
            'Secure API architecture, SQL query optimization, containerization, and hands-on server, network, and L1/L2 support administration.',
          highlights: ['Python / PHP / Node.js', 'PostgreSQL & SQL', 'Docker & Linux', 'L1/L2 Support & Networks'],
          accent: 'indigo',
        },
      ],
    },
    experience: {
      eyebrow: '02 // Professional Timeline',
      title: 'Hands-on experience across production, QA, and infrastructure.',
      subtitle:
        'Consistent track record spanning critical IT operations, institutional software engineering, automated QA, and technical instruction.',
      items: [
        {
          id: 'prof-temp',
          role: 'Temporary Programming & Robotics Teacher',
          company: 'Temporary Teaching Role',
          period: 'Temporary Teaching Experience',
          location: 'Santa Maria, RS',
          domain: 'Education, Programming & Robotics',
          summary:
            'Temporary teaching role focused on hands-on programming logic, computational thinking, and educational robotics.',
          bullets: [
            'Planning and delivering practical classes on programming logic and algorithms.',
            'Educational robotics activities, prototype assembly, and sensor integration.',
            'Guiding student teams through hands-on project development and problem solving.',
          ],
          stack: [
            'Programming Logic',
            'Algorithms',
            'Educational Robotics',
            'Prototyping',
            'Computational Thinking',
          ],
        },
        {
          id: 'jet',
          role: 'Programming, Web & Robotics Instructor',
          company: 'Projeto JET',
          period: 'Technical teaching role',
          location: 'Santa Maria, RS',
          domain: 'Education & Technology',
          summary:
            'Hands-on technology instruction for elementary and high school students, connecting computer science fundamentals with real projects.',
          bullets: [
            'Practical teaching of programming logic, algorithms, and structured problem solving.',
            'Web development fundamentals with HTML, CSS, and JavaScript.',
            'Hardware architecture workshops, basic electronics, and robotics/IoT prototyping.',
          ],
          stack: ['Programming Logic', 'HTML5', 'CSS3', 'JavaScript', 'Hardware', 'Robotics & IoT'],
        },
        {
          id: 'amf',
          role: 'IT Support Analyst',
          company: 'Antonio Meneghetti Faculdade (AMF)',
          period: 'Mar/2026 – Jul/2026',
          location: 'Restinga Sêca, RS',
          domain: 'Infrastructure & Systems',
          summary:
            'On-site academic and corporate infrastructure operations focused on service availability, backups, and institutional repository migration.',
          bullets: [
            'On-site L1 technical support, hardware maintenance, and corporate workstation administration.',
            'Local network infrastructure monitoring and preventive backup management.',
            'Institutional DSpace repository migration (v5.x to 7.x/9.2) preserving PostgreSQL databases and assetstores.',
          ],
          stack: ['DSpace 5.x → 9.2', 'PostgreSQL', 'Local Networks', 'Backups', 'L1 Support', 'Linux'],
        },
        {
          id: 'exercito',
          role: 'Systems Developer & IT Support',
          company: 'Exército Brasileiro (Brazilian Army)',
          period: 'Mar/2025 – Feb/2026',
          location: 'Santa Maria, RS',
          domain: 'Backend, QA & Infrastructure',
          summary:
            'Internal systems engineering, legacy modernization, strict pre-production validation, and server administration.',
          bullets: [
            'Built the personnel and equipment management system (Sistema de Sargenteação) in Python/Django with JWT authentication and Docker.',
            'Evolutionary maintenance and bug fixing across legacy PHP 8 applications with SQL query optimization.',
            'Rigorous functional testing and pre-production validation alongside server administration and L1/L2 support.',
          ],
          stack: ['Python', 'Django', 'JWT', 'Docker', 'PHP 8', 'SQL', 'Functional Testing', 'L1/L2 Support'],
        },
        {
          id: 'voalle',
          role: 'Quality Assurance (QA) Analyst',
          company: 'Grupo Voalle',
          period: 'Feb/2024 – Aug/2024',
          location: 'Santa Maria, RS',
          domain: 'Quality Assurance & Automation',
          summary:
            'Software quality assurance for enterprise applications focusing on API validation and automated End-to-End coverage.',
          bullets: [
            'Test scenario mapping and acceptance criteria verification across critical business workflows.',
            'RESTful API contract, payload, and status validation using Postman.',
            'Development and maintenance of automated End-to-End (E2E) test suites with Cypress.',
          ],
          stack: ['Cypress', 'Postman', 'REST APIs', 'E2E Testing', 'Test Design', 'Jira'],
        },
      ],
    },
    projects: {
      eyebrow: '03 // Featured Projects',
      title: 'Systems engineered for scale, concurrency, and reliability.',
      subtitle:
        'Pinned GitHub repositories (pedrohoppe88) showcasing real benchmark metrics, multi-tenant architecture, and transactional resilience.',
      problemLabel: 'Challenge & Architecture',
      viewRepoLabel: 'View Repository',
      featured: [
        {
          id: 'perf-lab',
          title: 'Performance Engineering Lab (k6 + Grafana + InfluxDB)',
          subtitle: 'Load, Stress Benchmarking & CI/CD Observability',
          badge: 'p(95) Latency: 27,800ms → 64.77ms (-99.7%)',
          badgeTone: 'emerald',
          problem: 'Diagnosing and eliminating severe latency and concurrency bottlenecks under heavy traffic.',
          description:
            'Containerized load and stress testing lab benchmarking a FastAPI checkout API under 200 concurrent virtual users (VUs), featuring real-time observability with InfluxDB, Grafana, and a GitHub Actions CI/CD pipeline.',
          highlights: [
            '200 concurrent VUs across Load & Stress test profiles',
            'Real-time telemetry with InfluxDB + Grafana dashboards',
            'Automated quality gate via GitHub Actions',
          ],
          tags: ['k6', 'Grafana', 'InfluxDB', 'FastAPI', 'Docker', 'GitHub Actions'],
          repoUrl: 'https://github.com/pedrohoppe88/performance-engineering-k6-grafana',
          repoSlug: 'performance-engineering-k6-grafana',
          featured: true,
        },
        {
          id: 'nexa',
          title: 'Nexa Solutions (Multi-tenant CRM & Digital Traceability)',
          subtitle: 'Full-Stack B2B Platform & Decoupled Messaging',
          badge: 'Awarded: Best Usability (Code Race AMF)',
          badgeTone: 'sky',
          problem: 'Centralizing B2B sales, dispatch workflows, and traceability with strict multi-tenant isolation.',
          description:
            'Full-stack multi-tenant platform for commercial management, B2B order portal, dispatch flows, and digital traceability integrated with a WhatsApp microservice (Baileys) and SOLID architecture.',
          highlights: [
            'Multi-tenant backend engineered around SOLID principles',
            'Decoupled WhatsApp notification microservice (Baileys / Node.js)',
            'End-to-end B2B ordering and dispatch traceability',
          ],
          tags: ['Django REST', 'React', 'PostgreSQL', 'Node.js', 'Docker'],
          repoUrl: 'https://github.com/pedrohoppe88/Nexa',
          repoSlug: 'Nexa',
          featured: true,
        },
        {
          id: 'payment-idempotency',
          title: 'PayMentApi-Idempotencia (Payment API Simulator)',
          subtitle: 'Concurrency Control & Transactional Resilience',
          badge: 'Idempotency Keys & Concurrency Safety',
          badgeTone: 'indigo',
          problem: 'Preventing duplicate charges and race conditions under concurrent retry traffic.',
          description:
            'Financial API simulation built to demonstrate concurrency control, duplicate charge prevention, and transactional resilience using Idempotency Keys.',
          highlights: [
            'Safe handling of concurrent duplicate requests',
            'Deterministic state replay keyed by Idempotency-Key',
            'REST contract designed for financial integrity',
          ],
          tags: ['Python', 'FastAPI', 'Concurrency', 'Idempotency', 'REST API'],
          repoUrl: 'https://github.com/pedrohoppe88/PayMentApi-Idempotencia',
          repoSlug: 'PayMentApi-Idempotencia',
          featured: true,
        },
        {
          id: 'qa-juice-shop',
          title: 'QA Juice Shop Suite (API + E2E + k6)',
          subtitle: 'Full-Stack QA, Security & Performance Suite',
          badge: '8/8 E2E in CI • 2 Real Bugs (IDOR) • k6 + Grafana',
          badgeTone: 'emerald',
          problem:
            'Validating REST APIs, E2E user journeys, security flaws, and concurrency resilience on OWASP Juice Shop.',
          description:
            'Automated QA suite for OWASP Juice Shop combining REST contract testing with Postman/Newman, Cypress E2E automation, k6 load/stress/concurrency testing with Prometheus/Grafana, and independent GitHub Actions workflows.',
          highlights: [
            '8/8 Cypress E2E scenarios passing locally and on GitHub Actions CI',
            'API tests (Newman) documenting real vulnerabilities (BUG-001 IDOR & BUG-002)',
            'k6 profiles (Smoke, Load, Stress up to 150 VUs & Concurrency) with Grafana dashboards',
          ],
          tags: ['Cypress', 'Postman', 'Newman', 'k6', 'Grafana', 'Prometheus', 'Docker', 'GitHub Actions'],
          repoUrl: 'https://github.com/pedrohoppe88/api-e2e-k6-juice-shop',
          repoSlug: 'api-e2e-k6-juice-shop',
          featured: true,
        },
      ],
    },
    skills: {
      eyebrow: '04 // Tech Stack & Education',
      title: 'Core technical stack and academic foundation.',
      subtitle:
        'Tools and foundations aligned with reliable delivery, observability, and resilient infrastructure.',
      categories: [
        {
          id: 'qa-perf',
          title: 'QA & Performance',
          description: 'Functional automation, contract testing, load engineering, and bottleneck analysis.',
          items: [
            'Cypress',
            'k6',
            'Postman',
            'Grafana',
            'InfluxDB',
            'API / E2E Testing',
            'CTFL Prep (ISTQB/BSTQB)',
          ],
          accent: 'emerald',
        },
        {
          id: 'backend-data',
          title: 'Backend & Data',
          description: 'RESTful APIs, secure auth, relational modeling, and SQL tuning.',
          items: [
            'Python (Django / FastAPI)',
            'PHP 8',
            'Node.js',
            'PostgreSQL',
            'MySQL',
            'SQLite',
            'JWT',
          ],
          accent: 'sky',
        },
        {
          id: 'frontend-devops',
          title: 'Frontend & DevOps',
          description: 'Typed UI engineering, containers, CI/CD pipelines, and server operations.',
          items: [
            'React',
            'TypeScript',
            'JavaScript',
            'HTML5 / CSS3',
            'Docker',
            'Linux',
            'Windows Server',
            'Git / GitHub Actions',
            'Jira',
          ],
          accent: 'indigo',
        },
      ],
      educationTitle: 'Education & Certifications',
      educationSubtitle: 'Formal background in information systems, networking, and software quality.',
      education: [
        {
          id: 'amf-bsi',
          title: 'B.S. in Information Systems',
          institution: 'Antonio Meneghetti Faculdade (AMF)',
          kind: 'degree',
          detail: 'Undergraduate degree covering software engineering, databases, architecture, and IT management.',
        },
        {
          id: 'ads',
          title: 'Systems Analysis and Development (In progress)',
          institution: 'Undergraduate Degree',
          kind: 'degree',
          detail: 'Degree focused on software engineering, systems architecture, databases, and full-stack development.',
        },
        {
          id: 'ctism',
          title: 'Technical Degree in Internet Computing',
          institution: 'Colégio Técnico Industrial de Santa Maria (CTISM / UFSM)',
          kind: 'technical',
          detail: 'Practical foundation in web development, programming logic, networking, and systems.',
        },
        {
          id: 'cisco',
          title: 'Networking & Cybersecurity',
          institution: 'Cisco Networking Academy',
          kind: 'certification',
          detail: 'Enterprise networking fundamentals, protocols, segmentation, and infrastructure security.',
        },
        {
          id: 'fiap',
          title: 'IT Infrastructure Management',
          institution: 'FIAP',
          kind: 'certification',
          detail: 'IT governance, environment availability, service continuity, and operations.',
        },
        {
          id: 'ctfl',
          title: 'CTFL Preparation (ISTQB / BSTQB)',
          institution: 'Quality & Test Engineering',
          kind: 'certification',
          detail: 'Test design techniques, test pyramid strategy, defect management, and QA lifecycle.',
        },
        {
          id: 'ifrs-scrum',
          title: 'SCRUM: Managing Software Projects with Agility',
          institution: 'Federal Institute of Rio Grande do Sul (IFRS)',
          kind: 'certification',
          detail: 'Agile software project management, Scrum roles, sprints, backlog prioritization, and continuous delivery ceremonies.',
        },
      ],
    },
    contact: {
      eyebrow: '05 // Contact',
      title: "Let's build faster, more reliable software.",
      subtitle:
        'Open to opportunities in Quality Assurance (QA/SDET), Performance Engineering, Backend/Full-Stack Development, and IT Infrastructure.',
      availabilityNote: 'Available for remote or on-site roles',
      location: 'Santa Maria, RS — Brazil',
      copyAction: 'Copy',
      copiedAction: 'Copied!',
      openAction: 'Open',
      directEmailCta: 'Send Email Now',
      cards: [
        {
          id: 'email',
          label: 'Email',
          value: PROFILE_LINKS.email,
          displayValue: PROFILE_LINKS.email,
          href: `mailto:${PROFILE_LINKS.email}`,
          helper: 'Quick response for roles, projects, and technical collaboration.',
        },
        {
          id: 'github',
          label: 'GitHub',
          value: PROFILE_LINKS.githubUrl,
          displayValue: 'github.com/pedrohoppe88',
          href: PROFILE_LINKS.githubUrl,
          helper: 'Source code, performance labs, and backend APIs.',
        },
        {
          id: 'linkedin',
          label: 'LinkedIn',
          value: PROFILE_LINKS.linkedinUrl,
          displayValue: 'Pedro Henrique Hoppe da Rosa Tavares',
          href: PROFILE_LINKS.linkedinUrl,
          helper: 'Career history and professional networking.',
        },
      ],
    },
    footer: {
      roleLine: 'QA • Performance Engineering • Full-Stack Development & Infrastructure',
      builtWith: 'Built with React, TypeScript, Tailwind CSS & Framer Motion.',
    },
  },
};
