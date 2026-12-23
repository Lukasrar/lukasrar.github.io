import type { Locale } from "./i18n";

export interface Project {
  title: string;
  category: string;
  description: string;
  details: string[];
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  liveLabel?: string;
  featured: boolean;
  screenshot: { src: string; width: number; height: number; alt: string };
}

export const projects: Record<Locale, Project[]> = {
  en: [
    {
      title: "MyndVault",
      category: "AI · Knowledge Management",
      description:
        "A local-first AI knowledge platform that helps professionals organize and retrieve their career knowledge using LLMs and Retrieval-Augmented Generation.",
      details: [
        "Local-first architecture — your knowledge stays on your machine.",
        "RAG pipelines, vector search with ChromaDB, and agent workflows with LangChain, LangGraph, and MCP.",
        "Built end to end: Vue.js and TypeScript frontend, Python and FastAPI backend, SQLite storage.",
      ],
      technologies: ["Vue.js", "TypeScript", "Python", "FastAPI", "SQLite", "LangChain", "LangGraph", "RAG", "ChromaDB", "MCP"],
      githubUrl: "https://github.com/Lukasrar/myndvault",
      featured: true,
      screenshot: {
        src: "/projects/myndvault.jpg",
        width: 1600,
        height: 665,
        alt: "myndvault profile import screen",
      },
    },
    {
      title: "fyndmypet",
      category: "Social Impact · Pet Recovery",
      description:
        "A free, non-profit platform that helps owners and animal shelters reunite lost pets with their families through QR-code tags — designed, built, and live in production.",
      details: [
        "Scanning a tag opens a public page with the pet's photo and connects the finder to the owner via WhatsApp.",
        "Each scan is registered with optional geolocation and shown to the owner on a map.",
        "JWT authentication and privacy-conscious public endpoints; a responsible adoption feature for shelters is the next phase.",
      ],
      technologies: ["React", "TypeScript", "Tailwind CSS", "NestJS", "MongoDB", "JWT"],
      liveUrl: "https://fyndmypet.onrender.com",
      liveLabel: "Live in production",
      featured: true,
      screenshot: {
        src: "/projects/fyndmypet.jpg",
        width: 1600,
        height: 876,
        alt: "fyndmypet landing page, with a phone preview of a pet profile",
      },
    },
  ],
  pt: [
    {
      title: "MyndVault",
      category: "IA · Gestão do conhecimento",
      description:
        "Plataforma local-first de conhecimento com IA que ajuda profissionais a organizar e recuperar o conhecimento da própria carreira usando LLMs e Retrieval-Augmented Generation.",
      details: [
        "Arquitetura local-first — seu conhecimento fica na sua máquina.",
        "Pipelines de RAG, busca vetorial com ChromaDB e workflows com agentes usando LangChain, LangGraph e MCP.",
        "Construído de ponta a ponta: frontend em Vue.js e TypeScript, backend em Python e FastAPI, armazenamento em SQLite.",
      ],
      technologies: ["Vue.js", "TypeScript", "Python", "FastAPI", "SQLite", "LangChain", "LangGraph", "RAG", "ChromaDB", "MCP"],
      githubUrl: "https://github.com/Lukasrar/myndvault",
      featured: true,
      screenshot: {
        src: "/projects/myndvault.jpg",
        width: 1600,
        height: 665,
        alt: "Tela de importação de perfil do myndvault",
      },
    },
    {
      title: "fyndmypet",
      category: "Impacto social · Recuperação de pets",
      description:
        "Plataforma gratuita e sem fins lucrativos que ajuda tutores e abrigos de animais a reunir pets perdidos com suas famílias por meio de tags com QR code — desenhada, construída e no ar em produção.",
      details: [
        "Ao escanear a tag, abre uma página pública com a foto do pet e conecta quem encontrou ao tutor pelo WhatsApp.",
        "Cada leitura é registrada com geolocalização opcional e mostrada ao tutor em um mapa.",
        "Autenticação JWT e endpoints públicos pensados para privacidade; a próxima fase é a adoção responsável para abrigos.",
      ],
      technologies: ["React", "TypeScript", "Tailwind CSS", "NestJS", "MongoDB", "JWT"],
      liveUrl: "https://fyndmypet.onrender.com",
      liveLabel: "No ar em produção",
      featured: true,
      screenshot: {
        src: "/projects/fyndmypet.jpg",
        width: 1600,
        height: 876,
        alt: "Página inicial do fyndmypet, com a prévia do perfil de um pet no celular",
      },
    },
  ],
};
