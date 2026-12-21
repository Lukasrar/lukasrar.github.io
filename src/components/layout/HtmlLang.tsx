"use client";

import { useEffect } from "react";
import { htmlLang, type Locale } from "@/data/i18n";

/**
 * The shared root layout renders <html lang="en">; correct it per locale
 * on the client so assistive tech gets the right language on /pt.
 */
export function HtmlLang({ locale }: { locale: Locale }) {
  useEffect(() => {
    document.documentElement.lang = htmlLang[locale];
  }, [locale]);

  return null;
}
