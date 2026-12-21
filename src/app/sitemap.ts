import type { MetadataRoute } from "next";
import { locales } from "@/data/i18n";
import { site } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.map((locale) => ({
    url: `${site.url}/${locale}/`,
    changeFrequency: "monthly" as const,
    priority: locale === "en" ? 1 : 0.9,
    alternates: {
      languages: {
        en: `${site.url}/en/`,
        "pt-BR": `${site.url}/pt/`,
      },
    },
  }));
}
