import type { Locale } from "./i18n";

export interface ExperienceEntry {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  technologies: string[];
  featured?: boolean;
}

export const experience: Record<Locale, ExperienceEntry[]> = {
  en: [
    {
      company: "Independent",
      role: "Full-Stack Software Engineer",
      period: "Jul 2026 — Present",
      location: "Remote",
      summary:
        "Building independent software products end to end — from product design and architecture to deployment — and writing about frontend architecture, full-stack development, and AI-assisted engineering.",
      highlights: [
        "MyndVault, a local-first AI knowledge platform built end to end with Vue.js and TypeScript on the frontend and Python, FastAPI, and SQLite on the backend, with RAG pipelines, vector search with ChromaDB, and agent workflows via LangChain, LangGraph, and MCP.",
        "fyndmypet, a free, non-profit QR pet-recovery platform designed, built, and deployed in production — React and Tailwind on the frontend, NestJS and MongoDB on the backend.",
        "Technical writing on LinkedIn, Medium, and DEV.to.",
      ],
      technologies: ["Vue.js", "React", "TypeScript", "NestJS", "FastAPI", "LangChain", "RAG", "ChromaDB", "MongoDB"],
      featured: true,
    },
    {
      company: "Yalo",
      role: "Senior Software Engineer",
      period: "Mar 2025 — Jul 2026",
      location: "San Francisco, CA (Remote)",
      summary:
        "Conversational commerce platform serving 300+ companies across 40+ countries and processing over a billion messages. Frontend architecture across a large-scale monorepo of micro-frontends, working with international teams.",
      highlights: [
        "Led the end-to-end frontend development of Campaigns X-Ray, an analytics and observability platform that lets customers and internal teams monitor campaign lifecycle, delivery status, and message failures without manual backend log investigations.",
        "Built Split Campaign, letting users configure multiple audiences and assign different messages within a single campaign workflow.",
        "Developed frontend features for AI-powered Smart Campaigns — model selection, authorization validation, configuration checks, and dynamic templates driven by AI recommendations.",
        "Initiated an internal AI-powered SDLC Kit, from a GitHub Copilot MVP to Claude-based skills and specialized agents adopted company-wide, including by non-technical teams.",
        "Contributed to Go REST APIs and production operations, while maintaining 80%+ frontend unit test coverage.",
      ],
      technologies: ["React", "TypeScript", "Micro-frontends", "Design Systems", "Storybook", "Go", "Jest"],
      featured: true,
    },
    {
      company: "Mevo",
      role: "Senior Frontend Software Engineer",
      period: "Feb 2021 — Mar 2025",
      location: "São Paulo (Remote)",
      summary:
        "Digital healthcare at national scale: a prescription ecosystem spanning B2B, B2C, and mobile, reaching 24M+ patients across 900+ hospitals and clinics, with 6M+ digital prescriptions processed in its first five years.",
      highlights: [
        "Designed and developed a digital exam scheduling platform in Next.js — remote scheduling, status tracking, and automated results notifications via WhatsApp and email.",
        "Built a white-label prescription platform and led the migration from Material UI to Chakra UI, establishing a reusable Design System across web and mobile.",
        "Developed patient-facing prescription interfaces and a dispensing platform for pharmacists, connected to an ecosystem of 25K+ pharmacies.",
        "Built a portable prescription issuing app with React Native and Expo, including device hardware validation and OTA updates.",
        "Contributed to NestJS backend services supporting the prescription ecosystem — working across the stack, from the user interface to the API.",
      ],
      technologies: ["React", "Next.js", "React Native", "Expo", "TypeScript", "NestJS", "Chakra UI", "AWS"],
      featured: true,
    },
  ],
  pt: [
    {
      company: "Independente",
      role: "Engenheiro de Software Full-Stack",
      period: "jul. 2026 — atual",
      location: "Remoto",
      summary:
        "Construindo produtos de software independentes de ponta a ponta — do desenho do produto e da arquitetura até o deploy — e escrevendo sobre arquitetura frontend, desenvolvimento full-stack e engenharia assistida por IA.",
      highlights: [
        "MyndVault, plataforma local-first de conhecimento com IA construída de ponta a ponta com Vue.js e TypeScript no frontend e Python, FastAPI e SQLite no backend, com pipelines de RAG, busca vetorial com ChromaDB e workflows com agentes via LangChain, LangGraph e MCP.",
        "fyndmypet, plataforma gratuita e sem fins lucrativos de recuperação de pets por QR, desenhada, construída e em produção — React e Tailwind no frontend, NestJS e MongoDB no backend.",
        "Escrita técnica no LinkedIn, Medium e DEV.to.",
      ],
      technologies: ["Vue.js", "React", "TypeScript", "NestJS", "FastAPI", "LangChain", "RAG", "ChromaDB", "MongoDB"],
      featured: true,
    },
    {
      company: "Yalo",
      role: "Engenheiro de Software Sênior",
      period: "mar. 2025 — jul. 2026",
      location: "San Francisco, CA (remoto)",
      summary:
        "Plataforma de comércio conversacional que atende mais de 300 empresas em mais de 40 países e processa mais de um bilhão de mensagens. Arquitetura frontend em um monorepo de micro-frontends em larga escala, trabalhando com times internacionais.",
      highlights: [
        "Liderei o desenvolvimento frontend de ponta a ponta do Campaigns X-Ray, plataforma de analytics e observabilidade que permite a clientes e times internos acompanhar o ciclo de vida das campanhas, o status de entrega e as falhas de mensagem sem investigar logs do backend manualmente.",
        "Construí o Split Campaign, que permite configurar vários públicos e atribuir mensagens diferentes dentro de um mesmo fluxo de campanha.",
        "Desenvolvi funcionalidades frontend das Smart Campaigns com IA — seleção de modelo, validação de autorização, checagens de configuração e templates dinâmicos guiados por recomendações de IA.",
        "Iniciei um AI SDLC Kit interno, de um MVP com GitHub Copilot até skills e agentes especializados baseados em Claude, adotados pela empresa inteira, inclusive por times não técnicos.",
        "Contribuí com APIs REST em Go e com a operação em produção, mantendo mais de 80% de cobertura de testes unitários no frontend.",
      ],
      technologies: ["React", "TypeScript", "Micro-frontends", "Design Systems", "Storybook", "Go", "Jest"],
      featured: true,
    },
    {
      company: "Mevo",
      role: "Engenheiro de Software Frontend Sênior",
      period: "fev. 2021 — mar. 2025",
      location: "São Paulo (remoto)",
      summary:
        "Saúde digital em escala nacional: um ecossistema de prescrição que abrange B2B, B2C e mobile, alcançando mais de 24 milhões de pacientes em mais de 900 hospitais e clínicas, com mais de 6 milhões de receitas digitais processadas nos primeiros cinco anos.",
      highlights: [
        "Desenhei e desenvolvi uma plataforma digital de agendamento de exames em Next.js — agendamento remoto, acompanhamento de status e notificações automáticas de resultados por WhatsApp e email.",
        "Construí uma plataforma white-label de prescrição e liderei a migração de Material UI para Chakra UI, estabelecendo um Design System reutilizável entre web e mobile.",
        "Desenvolvi interfaces de prescrição voltadas ao paciente e uma plataforma de dispensação para farmacêuticos, conectada a um ecossistema de mais de 25 mil farmácias.",
        "Construí um aplicativo portátil de emissão de receitas com React Native e Expo, incluindo validação de hardware do dispositivo e atualizações OTA.",
        "Contribuí com serviços de backend em NestJS que sustentam o ecossistema de prescrição — trabalhando em toda a stack, da interface à API.",
      ],
      technologies: ["React", "Next.js", "React Native", "Expo", "TypeScript", "NestJS", "Chakra UI", "AWS"],
      featured: true,
    },
  ],
};

export interface EarlierRole {
  company: string;
  role: string;
  period: string;
  note: string;
}

export const earlierExperience: Record<Locale, EarlierRole[]> = {
  en: [
    {
      company: "Woli",
      role: "Frontend Software Engineer",
      period: "2019 — 2021",
      note: "Corporate education platform used by 700K+ professionals. Led Woliflix, a streaming-style learning platform for web and mobile, plus cross-platform apps for iOS and Android.",
    },
    {
      company: "Neppo",
      role: "Frontend Software Engineer",
      period: "2019",
      note: "AI-powered customer service and chatbot experiences with React.js and Vue.js across multiple support channels.",
    },
  ],
  pt: [
    {
      company: "Woli",
      role: "Engenheiro de Software Frontend",
      period: "2019 — 2021",
      note: "Plataforma de educação corporativa usada por mais de 700 mil profissionais. Liderei o Woliflix, plataforma de aprendizagem em estilo streaming para web e mobile, além de apps multiplataforma para iOS e Android.",
    },
    {
      company: "Neppo",
      role: "Engenheiro de Software Frontend",
      period: "2019",
      note: "Experiências de atendimento e chatbots com IA usando React.js e Vue.js em vários canais de suporte.",
    },
  ],
};
