import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { earlierExperience, experience } from "@/data/experience";
import { dictionaries, type Locale } from "@/data/i18n";

export function Experience({ locale }: { locale: Locale }) {
  const copy = dictionaries[locale].experience;

  return (
    <section id="experience" className="border-t border-line">
      <div className="mx-auto w-full max-w-7xl px-5 py-24 sm:px-8 sm:py-32 lg:px-12">
        <SectionHeading index="03" eyebrow={copy.eyebrow} title={copy.title} />

        <div className="mt-16">
          {experience[locale].map((entry) => (
            <article
              key={entry.company}
              className="grid gap-8 border-t border-line py-14 first:border-t-0 first:pt-2 lg:grid-cols-12 lg:gap-12"
            >
              <Reveal className="lg:col-span-4">
                <p className="font-mono text-xs tracking-[0.22em] text-muted uppercase">
                  {entry.period}
                </p>
                <h3 className="mt-3 text-5xl font-semibold tracking-tight sm:text-6xl">
                  {entry.company}
                </h3>
                <p className="mt-3 text-base font-medium">{entry.role}</p>
                <p className="mt-1 text-sm text-muted">{entry.location}</p>
                <p className="mt-6 font-mono text-xs leading-loose text-muted">
                  {entry.technologies.join("  ·  ")}
                </p>
              </Reveal>

              <Reveal delay={0.1} className="lg:col-span-8">
                <p className="text-lg leading-relaxed text-muted">{entry.summary}</p>
                <ul className="mt-8 space-y-4">
                  {entry.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-4 leading-relaxed">
                      <span aria-hidden="true" className="mt-[0.65rem] h-px w-6 shrink-0 bg-ink/40" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </article>
          ))}
        </div>

        <Reveal>
          <div className="grid gap-8 border-t border-line pt-12 md:grid-cols-2">
            {earlierExperience[locale].map((role) => (
              <article key={role.company}>
                <p className="font-mono text-xs tracking-[0.22em] text-muted uppercase">
                  {role.period}
                </p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight">
                  {role.company}
                  <span className="ml-3 text-base font-normal text-muted">{role.role}</span>
                </h3>
                <p className="mt-3 leading-relaxed text-muted">{role.note}</p>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
