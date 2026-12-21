import type { Locale } from "./i18n";

export interface ExpertiseGroup {
  title: string;
  description: string;
  items: string[];
}

export const expertise: Record<Locale, ExpertiseGroup[]> = {
  en: [
    {
      title: "Frontend Engineering",
      description: "The core of seven years of product work — architecture, design systems, and interfaces at scale.",
      items: [
        "React",
        "TypeScript",
        "Next.js",
        "Vue.js",
        "JavaScript",
        "Tailwind CSS",
        "Material UI",
        "Chakra UI",
        "React Native / Expo",
        "Storybook",
        "Redux",
      ],
    },
    {
      title: "Backend Engineering",
      description: "Frontend-heavy fullstack: APIs and services that let features ship end to end, from UI to database.",
      items: ["Node.js", "NestJS", "Go", "Python", "FastAPI", "REST APIs", "MongoDB", "PostgreSQL", "MySQL", "SQLite"],
    },
    {
      title: "AI Engineering",
      description: "Expanding practice, applied in production tooling and independent products — not slideware.",
      items: [
        "LangChain",
        "LangGraph",
        "RAG",
        "ChromaDB",
        "Vector Search",
        "MCP",
        "Claude Code",
        "LLM Integrations",
        "Agentic Workflows",
        "AI-assisted SDLC",
      ],
    },
    {
      title: "Engineering Practices",
      description: "How the work ships: tested, observable, and maintainable by the next engineer.",
      items: [
        "Micro-frontends",
        "Design Systems",
        "Monorepos",
        "Testing — Jest / Pytest",
        "CI/CD",
        "Docker",
        "AWS",
        "Google Cloud",
        "Datadog",
        "Argo CD",
        "Accessibility",
        "Performance",
      ],
    },
  ],
  pt: [
    {
      title: "Engenharia Frontend",
      description: "O centro de sete anos de trabalho em produto — arquitetura, design systems e interfaces em escala.",
      items: [
        "React",
        "TypeScript",
        "Next.js",
        "Vue.js",
        "JavaScript",
        "Tailwind CSS",
        "Material UI",
        "Chakra UI",
        "React Native / Expo",
        "Storybook",
        "Redux",
      ],
    },
    {
      title: "Engenharia Backend",
      description: "Fullstack com foco em frontend: APIs e serviços que permitem entregar a funcionalidade inteira, da interface ao banco de dados.",
      items: ["Node.js", "NestJS", "Go", "Python", "FastAPI", "APIs REST", "MongoDB", "PostgreSQL", "MySQL", "SQLite"],
    },
    {
      title: "Engenharia de IA",
      description: "Prática em expansão, aplicada em ferramentas de produção e produtos independentes — não é só discurso.",
      items: [
        "LangChain",
        "LangGraph",
        "RAG",
        "ChromaDB",
        "Busca vetorial",
        "MCP",
        "Claude Code",
        "Integrações com LLMs",
        "Workflows com agentes",
        "SDLC assistido por IA",
      ],
    },
    {
      title: "Práticas de Engenharia",
      description: "Como o trabalho vai para produção: testado, observável e fácil de manter para o próximo engenheiro.",
      items: [
        "Micro-frontends",
        "Design Systems",
        "Monorepos",
        "Testes — Jest / Pytest",
        "CI/CD",
        "Docker",
        "AWS",
        "Google Cloud",
        "Datadog",
        "Argo CD",
        "Acessibilidade",
        "Performance",
      ],
    },
  ],
};
