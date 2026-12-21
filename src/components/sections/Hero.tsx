import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { dictionaries, resumeHref, type Locale } from "@/data/i18n";
import { site } from "@/data/site";

export function Hero({ locale }: { locale: Locale }) {
  const copy = dictionaries[locale].hero;

  return (
    <section id="top" className="relative overflow-hidden">
      {/* Subtle editorial grid backdrop, adapted to the dark theme */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full text-ink/[0.05]"
      >
        <defs>
          <pattern id="hero-grid" width="72" height="72" patternUnits="userSpaceOnUse">
            <path d="M72 0H0v72" fill="none" stroke="currentColor" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hero-grid)" />
      </svg>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] size-[34rem] rounded-full bg-ink/[0.06] blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-7xl px-5 pt-36 pb-20 sm:px-8 sm:pt-44 lg:px-12 lg:pb-28">
        <Reveal>
          <p className="flex items-center gap-3 font-mono text-xs tracking-[0.25em] text-muted uppercase">
            <span className="inline-block size-2 shrink-0 rounded-full bg-emerald-400" aria-hidden="true" />
            {copy.eyebrow}
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <h1 className="mt-8 max-w-5xl text-[2.9rem] leading-[0.98] font-semibold tracking-[-0.03em] text-balance sm:text-7xl lg:text-[6.5rem]">
            {copy.title}
          </h1>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal delay={0.16} className="lg:col-span-7">
            <p className="max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
              {copy.intro}
            </p>
          </Reveal>

          <Reveal delay={0.24} className="lg:col-span-5">
            <div className="flex flex-wrap items-center gap-3 lg:justify-end">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-canvas transition-transform duration-200 hover:-translate-y-0.5"
              >
                {copy.getInTouch}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
              <a
                href={resumeHref[locale]}
                download
                className="inline-flex items-center gap-2 rounded-full border border-ink/25 px-6 py-3.5 text-sm font-medium transition-colors hover:border-ink"
              >
                <Download className="size-4" aria-hidden="true" />
                {copy.resume}
              </a>
              <a
                href={site.links.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label={copy.linkedinAria}
                className="inline-flex size-12 items-center justify-center rounded-full border border-ink/25 transition-colors hover:border-ink"
              >
                <LinkedinIcon className="size-5" />
              </a>
              <a
                href={site.links.github}
                target="_blank"
                rel="noreferrer"
                aria-label={copy.githubAria}
                className="inline-flex size-12 items-center justify-center rounded-full border border-ink/25 transition-colors hover:border-ink"
              >
                <GithubIcon className="size-5" />
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.3}>
          <dl className="mt-20 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-8 lg:grid-cols-4">
            {copy.metadata.map((item) => (
              <div key={item.label}>
                <dt className="font-mono text-[0.68rem] tracking-[0.22em] text-muted uppercase">
                  {item.label}
                </dt>
                <dd className="mt-2 text-sm font-medium sm:text-base">{item.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={0.38}>
          <a
            href="#impact"
            className="mt-16 inline-flex items-center gap-2 font-mono text-xs tracking-[0.22em] text-muted uppercase transition-colors hover:text-ink"
          >
            {copy.scroll}
            <ArrowDown className="size-4 animate-bounce" aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
