import { ArrowUpRight, Download, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { dictionaries, resumeHref, type Locale } from "@/data/i18n";
import { site } from "@/data/site";

export function Contact({ locale }: { locale: Locale }) {
  const copy = dictionaries[locale].contact;

  return (
    <section id="contact" className="px-3 pb-6 sm:px-5">
      <div className="relative mx-auto w-full max-w-7xl overflow-hidden rounded-[2.5rem] border border-line bg-panel text-ink">
        <div className="relative px-6 py-24 sm:px-12 sm:py-32 lg:px-16">
          <Reveal>
            <p className="flex items-center gap-3 font-mono text-xs tracking-[0.25em] text-muted uppercase">
              {copy.eyebrow}
            </p>
          </Reveal>

          <h2 className="mt-6 max-w-4xl text-5xl leading-[1.02] font-semibold tracking-tight text-balance sm:text-7xl">
            {copy.title}
          </h2>

          <Reveal delay={0.2}>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted">
              {copy.intro}
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <a
              href={`mailto:${site.email}`}
              className="group mt-14 inline-flex max-w-full flex-wrap items-center gap-3 text-2xl font-medium tracking-tight break-all underline decoration-line decoration-2 underline-offset-8 transition-colors hover:decoration-accent sm:text-4xl"
            >
              <Mail className="size-7 shrink-0 sm:size-9" aria-hidden="true" />
              {site.email}
              <ArrowUpRight
                className="size-6 shrink-0 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1 sm:size-8"
                aria-hidden="true"
              />
            </a>
          </Reveal>

          <Reveal delay={0.4}>
            <div className="mt-14 flex flex-wrap gap-3">
                <a
                  href={site.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full border border-ink/25 px-6 py-3.5 text-sm font-medium transition-colors hover:border-ink"
                >
                  <LinkedinIcon className="size-4" />
                  LinkedIn
                </a>
                <a
                  href={site.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full border border-ink/25 px-6 py-3.5 text-sm font-medium transition-colors hover:border-ink"
                >
                  <GithubIcon className="size-4" />
                  GitHub
                </a>
                <a
                  href={resumeHref[locale]}
                  download
                  className="inline-flex items-center gap-2.5 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-canvas transition-opacity hover:opacity-85"
                >
                  <Download className="size-4" aria-hidden="true" />
                  {copy.downloadResume}
                </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
