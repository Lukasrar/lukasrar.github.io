export const locales = ["en", "pt"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export const htmlLang: Record<Locale, string> = {
  en: "en",
  pt: "pt-BR",
};

export const ogLocale: Record<Locale, string> = {
  en: "en_US",
  pt: "pt_BR",
};

/** Resume file per locale (both are binaries — see README deploy notes). */
export const resumeHref: Record<Locale, string> = {
  en: "/resume.pdf",
  pt: "/curriculo.pdf",
};

const en = {
  meta: {
    title: "Lukas Ribeiro — Senior Software Engineer",
    description:
      "Senior Software Engineer, frontend-heavy fullstack. React, TypeScript, and Next.js at the center, Node.js and NestJS on the backend, AI-powered products. Based in Brazil, open to international remote roles.",
  },
  skipToContent: "Skip to content",
  nav: {
    primary: "Primary",
    about: "About",
    experience: "Experience",
    projects: "Projects",
    contact: "Contact",
    resume: "Resume",
    downloadResume: "Download resume",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    language: "Language",
  },
  hero: {
    eyebrow: "Lukas Ribeiro — Senior Software Engineer",
    title: "Building digital experiences that scale.",
    intro:
      "Frontend-heavy fullstack engineer with 7 years building scalable web applications — React, TypeScript, and Next.js at the center, Node.js and NestJS on the backend, and a growing practice in AI-powered products. Healthcare, martech, and SaaS, with teams across the Americas.",
    getInTouch: "Get in touch",
    resume: "Resume",
    linkedinAria: "Lukas Ribeiro on LinkedIn",
    githubAria: "Lukas Ribeiro on GitHub",
    scroll: "Scroll",
    metadata: [
      { label: "Role", value: "Senior Software Engineer" },
      { label: "Focus", value: "Frontend-heavy fullstack · AI" },
      { label: "Based in", value: "Brazil — BRT (UTC-3)" },
      { label: "Availability", value: "Open to international remote" },
    ],
  },
  impact: {
    eyebrow: "Impact",
    title: "Platforms that operate at serious scale.",
    intro:
      "The numbers below describe the scale of the platforms I have contributed to at Mevo and Yalo — products where a broken release is not an inconvenience, it is a patient without a prescription or a campaign that never lands. That is the standard I build to.",
    domains: ["Healthcare", "Martech", "SaaS"],
  },
  about: {
    eyebrow: "About",
    title: "Frontend depth, end-to-end ownership.",
    paragraphs: [
      "I am a Senior Software Engineer who has spent seven years building products where the interface is only the visible part of the work: a prescription ecosystem used by hospitals and pharmacies across Brazil, and a conversational commerce platform running campaigns for hundreds of companies in more than forty countries.",
      "My strength is frontend architecture — React, TypeScript, Next.js, micro-frontends, and design systems that keep large codebases coherent. Over the last years I have deliberately expanded into backend ownership with Node.js and NestJS, Go, and Python, so a feature can be delivered whole: from the UI, through the API, to production.",
      "Lately that includes AI engineering in earnest: RAG pipelines, agent workflows, and AI-assisted development tooling adopted by whole engineering organizations. I care about production care — thinking through end-to-end risk so no client, patient, or user suffers something broken.",
    ],
    facts: [
      { label: "Experience", value: "7 years, senior level" },
      { label: "Domains", value: "Healthcare · Martech · SaaS" },
      { label: "Teams", value: "US, Mexico, Argentina, Brazil" },
      { label: "Languages", value: "Portuguese (native) · English (C1)" },
      { label: "Education", value: "Internet Systems — IFTM, 2018–2020" },
      { label: "Certification", value: "GitHub Copilot — Microsoft, 2026" },
    ],
  },
  experience: {
    eyebrow: "Experience",
    title: "Where the work happened.",
  },
  projects: {
    eyebrow: "Selected Projects",
    title: "Built end to end, on my own time.",
    intro:
      "Independent products where I own everything — product, architecture, backend, frontend, and deployment.",
    viewOnGithub: "View on GitHub",
    visitProject: "Visit project",
    visualAria: {
      knowledgeGraph: (title: string) =>
        `Abstract knowledge graph illustration for ${title}`,
      qrTag: (title: string) => `Abstract QR tag illustration for ${title}`,
    },
    visualText: {
      knowledge: "LOCAL-FIRST · RAG · AGENTS",
      qrTag: "QR TAGS · WHATSAPP · LIVE",
      scan: "SCAN TO HELP",
    },
  },
  expertise: {
    eyebrow: "Expertise",
    title: "Depth where it counts.",
  },
  contact: {
    eyebrow: "Contact",
    title: "Have an interesting problem to solve?",
    intro:
      "I am always interested in connecting with people building meaningful products and solving challenging engineering problems — especially international remote teams in healthcare, martech, and SaaS.",
    downloadResume: "Download resume",
  },
  footer: {
    tagline: "Senior Software Engineer — frontend-heavy fullstack.",
    locationLine: "Uberlândia, Brazil · BRT (UTC-3) · Open to international remote roles.",
    linkedinAria: "Lukas Ribeiro on LinkedIn",
    githubAria: "Lukas Ribeiro on GitHub",
    backToTop: "Back to top",
    builtWith: "Built with Next.js, TypeScript, and Tailwind CSS.",
  },
};

export type Dictionary = typeof en;

const pt: Dictionary = {
  meta: {
    title: "Lukas Ribeiro — Engenheiro de Software Sênior",
    description:
      "Engenheiro de Software Sênior, fullstack com foco em frontend. React, TypeScript e Next.js no centro, Node.js e NestJS no backend e produtos com IA. No Brasil, aberto a vagas remotas internacionais.",
  },
  skipToContent: "Pular para o conteúdo",
  nav: {
    primary: "Navegação principal",
    about: "Sobre",
    experience: "Experiência",
    projects: "Projetos",
    contact: "Contato",
    resume: "Currículo",
    downloadResume: "Baixar currículo",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    language: "Idioma",
  },
  hero: {
    eyebrow: "Lukas Ribeiro — Engenheiro de Software Sênior",
    title: "Construindo experiências digitais que escalam.",
    intro:
      "Engenheiro fullstack com foco em frontend e 7 anos construindo aplicações web escaláveis — React, TypeScript e Next.js no centro, Node.js e NestJS no backend e uma atuação crescente em produtos com IA. Saúde, martech e SaaS, com times em toda a América.",
    getInTouch: "Fale comigo",
    resume: "Currículo",
    linkedinAria: "Lukas Ribeiro no LinkedIn",
    githubAria: "Lukas Ribeiro no GitHub",
    scroll: "Desça",
    metadata: [
      { label: "Cargo", value: "Engenheiro de Software Sênior" },
      { label: "Foco", value: "Fullstack com foco em frontend · IA" },
      { label: "Base", value: "Brasil — BRT (UTC-3)" },
      { label: "Disponibilidade", value: "Aberto a vagas remotas internacionais" },
    ],
  },
  impact: {
    eyebrow: "Impacto",
    title: "Plataformas que operam em escala séria.",
    intro:
      "Os números abaixo mostram a escala das plataformas das quais participei na Mevo e na Yalo — produtos em que um deploy quebrado não é um inconveniente: é um paciente sem receita ou uma campanha que nunca chega. É esse o padrão que eu busco no que construo.",
    domains: ["Saúde", "Martech", "SaaS"],
  },
  about: {
    eyebrow: "Sobre",
    title: "Profundidade em frontend, responsabilidade de ponta a ponta.",
    paragraphs: [
      "Sou Engenheiro de Software Sênior e passei sete anos construindo produtos em que a interface é só a parte visível do trabalho: um ecossistema de prescrição digital usado por hospitais e farmácias em todo o Brasil e uma plataforma de comércio conversacional que roda campanhas para centenas de empresas em mais de quarenta países.",
      "Meu forte é arquitetura frontend — React, TypeScript, Next.js, micro-frontends e design systems que mantêm codebases grandes coerentes. Nos últimos anos, expandi de forma deliberada para o backend com Node.js e NestJS, Go e Python, para entregar a funcionalidade inteira: da interface, passando pela API, até produção.",
      "Ultimamente isso inclui engenharia de IA pra valer: pipelines de RAG, workflows com agentes e ferramentas de desenvolvimento assistido por IA adotadas por organizações de engenharia inteiras. Eu me importo com cuidado em produção — pensar no risco de ponta a ponta para que nenhum cliente, paciente ou usuário sofra com algo quebrado.",
    ],
    facts: [
      { label: "Experiência", value: "7 anos, nível sênior" },
      { label: "Domínios", value: "Saúde · Martech · SaaS" },
      { label: "Times", value: "EUA, México, Argentina, Brasil" },
      { label: "Idiomas", value: "Português (nativo) · Inglês (C1)" },
      { label: "Formação", value: "Sistemas para Internet — IFTM, 2018–2020" },
      { label: "Certificação", value: "GitHub Copilot — Microsoft, 2026" },
    ],
  },
  experience: {
    eyebrow: "Experiência",
    title: "Onde o trabalho aconteceu.",
  },
  projects: {
    eyebrow: "Projetos selecionados",
    title: "Construídos de ponta a ponta, no meu tempo.",
    intro:
      "Produtos independentes em que eu cuido de tudo — produto, arquitetura, backend, frontend e deploy.",
    viewOnGithub: "Ver no GitHub",
    visitProject: "Visitar projeto",
    visualAria: {
      knowledgeGraph: (title: string) =>
        `Ilustração abstrata de grafo de conhecimento do ${title}`,
      qrTag: (title: string) => `Ilustração abstrata de tag QR do ${title}`,
    },
    visualText: {
      knowledge: "LOCAL-FIRST · RAG · AGENTES",
      qrTag: "QR TAGS · WHATSAPP · NO AR",
      scan: "ESCANEIE PARA AJUDAR",
    },
  },
  expertise: {
    eyebrow: "Expertise",
    title: "Profundidade onde importa.",
  },
  contact: {
    eyebrow: "Contato",
    title: "Tem um problema interessante para resolver?",
    intro:
      "Estou sempre interessado em conhecer pessoas construindo produtos relevantes e resolvendo problemas de engenharia desafiadores — especialmente times remotos internacionais de saúde, martech e SaaS.",
    downloadResume: "Baixar currículo",
  },
  footer: {
    tagline: "Engenheiro de Software Sênior — fullstack com foco em frontend.",
    locationLine: "Uberlândia, Brasil · BRT (UTC-3) · Aberto a vagas remotas internacionais.",
    linkedinAria: "Lukas Ribeiro no LinkedIn",
    githubAria: "Lukas Ribeiro no GitHub",
    backToTop: "Voltar ao topo",
    builtWith: "Feito com Next.js, TypeScript e Tailwind CSS.",
  },
};

export const dictionaries: Record<Locale, Dictionary> = { en, pt };
