import type { Locale } from "./i18n";

export const site = {
  name: "Lukas Ribeiro",
  fullName: "Lukas Rodrigo Araújo Ribeiro",
  url: "https://lukasrar.github.io",
  email: "lukasrar@hotmail.com",
  links: {
    linkedin: "https://www.linkedin.com/in/lukasrodrigo/",
    github: "https://github.com/Lukasrar",
  },
} as const;

export interface ImpactMetric {
  /** Numeric value used by the count-up animation. */
  value: number;
  /** Suffix rendered after the number, e.g. "M+" or " mi+". */
  suffix: string;
  label: string;
  context: string;
}

/**
 * Scale of the platforms Lukas contributed to — not individual claims.
 */
export const impactMetrics: Record<Locale, ImpactMetric[]> = {
  en: [
    { value: 24, suffix: "M+", label: "Patients served", context: "Mevo healthcare platforms" },
    { value: 900, suffix: "+", label: "Hospitals & clinics", context: "Connected to Mevo" },
    { value: 6, suffix: "M+", label: "Digital prescriptions", context: "Mevo ecosystem, first five years" },
    { value: 25, suffix: "K+", label: "Pharmacies", context: "In the Mevo dispensing network" },
    { value: 300, suffix: "+", label: "Companies", context: "Running on Yalo" },
    { value: 40, suffix: "+", label: "Countries", context: "Served by the Yalo platform" },
    { value: 1, suffix: "B+", label: "Messages processed", context: "Through Yalo conversational commerce" },
  ],
  pt: [
    { value: 24, suffix: " mi+", label: "Pacientes atendidos", context: "Plataformas de saúde da Mevo" },
    { value: 900, suffix: "+", label: "Hospitais e clínicas", context: "Conectados à Mevo" },
    { value: 6, suffix: " mi+", label: "Receitas digitais", context: "Ecossistema Mevo, primeiros cinco anos" },
    { value: 25, suffix: " mil+", label: "Farmácias", context: "Na rede de dispensação da Mevo" },
    { value: 300, suffix: "+", label: "Empresas", context: "Rodando na Yalo" },
    { value: 40, suffix: "+", label: "Países", context: "Atendidos pela plataforma Yalo" },
    { value: 1, suffix: " bi+", label: "Mensagens processadas", context: "Pelo comércio conversacional da Yalo" },
  ],
};
