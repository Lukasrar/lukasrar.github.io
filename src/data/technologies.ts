import type { Locale } from "./i18n";

export interface ExpertiseGroup {
  title: string;
  items: string[];
}

export const expertise: Record<Locale, ExpertiseGroup[]> = {
  en: [
    {
      title: "Frontend Engineering",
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
      items: ["Node.js", "NestJS", "Go", "Python", "FastAPI", "REST APIs", "MongoDB", "PostgreSQL", "MySQL", "SQLite"],
    },
    {
      title: "AI Engineering",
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
      items: ["Node.js", "NestJS", "Go", "Python", "FastAPI", "APIs REST", "MongoDB", "PostgreSQL", "MySQL", "SQLite"],
    },
    {
      title: "Engenharia de IA",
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
