"use client";

import { useEffect, useState } from "react";
import { dictionaries, locales, type Locale } from "@/data/i18n";

/**
 * EN / PT switcher. Links to the same page in the other locale,
 * preserving the current section anchor when there is one.
 */
export function LanguageToggle({ locale }: { locale: Locale }) {
  const [hash, setHash] = useState("");

  useEffect(() => {
    const update = () => setHash(window.location.hash);
    update();
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);

  return (
    <div
      role="group"
      aria-label={dictionaries[locale].nav.language}
      className="inline-flex items-center rounded-full border border-line p-1 font-mono text-xs font-medium"
    >
      {locales.map((target) => {
        const active = target === locale;
        return (
          <a
            key={target}
            href={`/${target}/${hash}`}
            hrefLang={target === "pt" ? "pt-BR" : "en"}
            aria-current={active ? "true" : undefined}
            className={`rounded-full px-2.5 py-1 tracking-wider uppercase transition-colors ${
              active ? "bg-ink text-canvas" : "text-muted hover:text-ink"
            }`}
          >
            {target}
          </a>
        );
      })}
    </div>
  );
}
