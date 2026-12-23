import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { dictionaries, type Locale } from "@/data/i18n";

export function About({ locale }: { locale: Locale }) {
  const copy = dictionaries[locale].about;

  return (
    <section
      id="about"
      className="relative mx-auto w-full max-w-7xl px-5 py-24 sm:px-8 sm:py-32 lg:px-12"
    >
      <div className="relative">
        <SectionHeading eyebrow={copy.eyebrow} title={copy.title} />

        <div className="mt-14 grid gap-12 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            {copy.paragraphs.map((paragraph, i) => (
              <p
                key={paragraph.slice(0, 32)}
                className={
                  i === 0
                    ? "text-2xl leading-snug font-medium tracking-tight text-ink sm:text-[1.75rem]"
                    : "text-lg leading-relaxed text-ink/90"
                }
              >
                {paragraph}
              </p>
            ))}
          </div>

          <Reveal delay={0.12} className="lg:col-span-5">
            <dl className="overflow-hidden rounded-[1.75rem] border border-line bg-panel/70">
              {copy.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="flex items-baseline justify-between gap-6 border-b border-line px-6 py-4 last:border-b-0"
                >
                  <dt className="shrink-0 font-mono text-[0.68rem] tracking-[0.22em] text-muted uppercase">
                    {fact.label}
                  </dt>
                  <dd className="text-right text-sm font-medium sm:text-base">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
