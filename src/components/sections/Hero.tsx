import { ArrowUpRight, Download } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { dictionaries, resumeHref, type Locale } from "@/data/i18n";
import { site } from "@/data/site";

export function Hero({ locale }: { locale: Locale }) {
  const copy = dictionaries[locale].hero;
  const words = copy.title.split(" ");

  return (
    <section id="top" className="relative overflow-hidden border-b border-line">
      {/* Single soft accent glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-48 right-[-8%] size-[38rem] rounded-full bg-accent/15 blur-[120px]"
      />

      <div className="relative mx-auto w-full max-w-7xl px-5 pt-36 pb-20 sm:px-8 sm:pt-44 lg:grid lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-12 lg:pb-28">
        <div className="lg:col-span-8">
          <Reveal>
            <h1 className="max-w-5xl text-[2.9rem] leading-[0.98] font-semibold tracking-[-0.03em] text-balance sm:text-7xl lg:text-7xl xl:text-[5.25rem]">
              {words.slice(0, -2).join(" ")}{" "}
              <span className="text-accent">{words.slice(-2).join(" ")}</span>
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-10 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
              {copy.intro}
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-3">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-canvas transition-opacity hover:opacity-85"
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

        <Reveal delay={0.15} className="mt-14 lg:col-span-4 lg:mt-0">
          {/* eslint-disable-next-line @next/next/no-img-element -- static export, pre-sized asset */}
          <img
            src="/lukas-ribeiro.jpg"
            alt={copy.photoAlt}
            width={400}
            height={400}
            className="aspect-square w-full max-w-sm rounded-[2rem] border border-line object-cover lg:ml-auto"
          />
        </Reveal>
      </div>
    </section>
  );
}
