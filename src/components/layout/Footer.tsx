"use client";

import { ArrowUp } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { dictionaries, type Locale } from "@/data/i18n";
import { site } from "@/data/site";

export function Footer({ locale }: { locale: Locale }) {
  const copy = dictionaries[locale].footer;
  const reduceMotion = useReducedMotion();
  const footerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });
  const wordmarkX = useTransform(scrollYProgress, [0, 1], ["4%", "-4%"]);
  const wordmarkY = useTransform(scrollYProgress, [0, 1], [46, 0]);

  return (
    <footer ref={footerRef} className="overflow-hidden bg-canvas text-ink">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-5 pt-14 pb-10 sm:px-8 md:flex-row md:items-end md:justify-between lg:px-12">
        <div>
          <p className="text-xl font-semibold tracking-tight">
            Lukas Ribeiro<span className="spectrum-text">.</span>
          </p>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
            {copy.tagline}
            <br />
            {copy.locationLine}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={site.links.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label={copy.linkedinAria}
            className="inline-flex size-11 items-center justify-center rounded-full border border-line transition-all duration-300 hover:-translate-y-1 hover:border-muted hover:bg-panel-soft"
          >
            <LinkedinIcon className="size-5" />
          </a>
          <a
            href={site.links.github}
            target="_blank"
            rel="noreferrer"
            aria-label={copy.githubAria}
            className="inline-flex size-11 items-center justify-center rounded-full border border-line transition-all duration-300 hover:-translate-y-1 hover:border-muted hover:bg-panel-soft"
          >
            <GithubIcon className="size-5" />
          </a>
          <a
            href="#top"
            aria-label={copy.backToTop}
            className="inline-flex size-11 items-center justify-center rounded-full border border-line transition-all duration-300 hover:-translate-y-1 hover:border-muted hover:bg-panel-soft"
          >
            <ArrowUp className="size-5" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="border-t border-line">
        <p className="mx-auto w-full max-w-7xl px-5 py-5 font-mono text-xs text-muted sm:px-8 lg:px-12">
          © {new Date().getFullYear()} {site.fullName}. {copy.builtWith}
        </p>
      </div>

      {/* Giant clipped wordmark sliding in with the scroll (Antigravity ending) */}
      <div aria-hidden="true" className="relative h-[9.5vw] overflow-hidden">
        <motion.p
          style={reduceMotion ? undefined : { x: wordmarkX, y: wordmarkY }}
          className="wordmark-outline text-center text-[13.5vw] leading-[0.85] font-bold tracking-tighter whitespace-nowrap select-none"
        >
          LUKAS RIBEIRO
        </motion.p>
        <div className="spectrum-line absolute right-0 bottom-0 left-0 h-px opacity-60" />
      </div>
    </footer>
  );
}
