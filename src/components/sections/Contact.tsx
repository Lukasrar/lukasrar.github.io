import { ArrowUpRight, Download, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { BlurWords, Magnetic, Parallax } from "@/components/ui/motion";
import { Reveal } from "@/components/ui/Reveal";
import { dictionaries, resumeHref, type Locale } from "@/data/i18n";
import { site } from "@/data/site";

export function Contact({ locale }: { locale: Locale }) {
  const copy = dictionaries[locale].contact;

  return (
    <section id="contact" className="px-3 pb-6 sm:px-5">
      <div className="starfield relative mx-auto w-full max-w-7xl overflow-hidden rounded-[2.5rem] border border-line bg-[#0a0a12] text-ink">
        {/* Spectrum aurora drifting inside the card */}
        <Parallax speed={-55} className="pointer-events-none absolute inset-0">
          <div aria-hidden="true" className="absolute -top-32 left-[12%] size-[26rem] rounded-full bg-[#4285f4]/22 blur-[100px]" />
          <div aria-hidden="true" className="absolute top-[30%] right-[6%] size-[24rem] rounded-full bg-[#9b72cb]/22 blur-[100px]" />
          <div aria-hidden="true" className="absolute right-[28%] bottom-[-40%] size-[22rem] rounded-full bg-[#d96570]/18 blur-[100px]" />
        </Parallax>

        <div className="relative px-6 py-24 sm:px-12 sm:py-32 lg:px-16">
          <Reveal>
            <p className="flex items-center gap-3 font-mono text-xs tracking-[0.25em] text-muted uppercase">
              <span className="spectrum-text font-semibold">06</span>
              <span aria-hidden="true" className="h-px w-10 bg-line" />
              {copy.eyebrow}
            </p>
          </Reveal>

          <h2 className="mt-6 max-w-4xl text-5xl leading-[1.02] font-semibold tracking-tight text-balance sm:text-7xl">
            <BlurWords text={copy.title} accentWords={2} />
          </h2>

          <Reveal delay={0.2}>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted">
              {copy.intro}
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <a
              href={`mailto:${site.email}`}
              className="group mt-14 inline-flex max-w-full flex-wrap items-center gap-3 text-2xl font-medium tracking-tight break-all underline decoration-line decoration-2 underline-offset-8 transition-colors hover:decoration-[#9b72cb] sm:text-4xl"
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
              <Magnetic>
                <a
                  href={site.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full border border-ink/25 bg-canvas/40 px-6 py-3.5 text-sm font-medium backdrop-blur-md transition-colors hover:border-ink"
                >
                  <LinkedinIcon className="size-4" />
                  LinkedIn
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href={site.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full border border-ink/25 bg-canvas/40 px-6 py-3.5 text-sm font-medium backdrop-blur-md transition-colors hover:border-ink"
                >
                  <GithubIcon className="size-4" />
                  GitHub
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href={resumeHref[locale]}
                  download
                  className="glow-card inline-flex items-center gap-2.5 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-canvas"
                >
                  <Download className="size-4" aria-hidden="true" />
                  {copy.downloadResume}
                </a>
              </Magnetic>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
