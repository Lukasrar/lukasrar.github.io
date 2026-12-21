import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { dictionaries, type Locale } from "@/data/i18n";

export function About({ locale }: { locale: Locale }) {
  const copy = dictionaries[locale].about;

  return (
    <section id="about" className="mx-auto w-full max-w-7xl px-5 py-24 sm:px-8 sm:py-32 lg:px-12">
      <SectionHeading index="02" eyebrow={copy.eyebrow} title={copy.title} />

      <div className="mt-14 grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <div className="space-y-6 text-lg leading-relaxed text-muted">
            {copy.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.12} className="lg:col-span-5">
          <dl className="divide-y divide-line border-y border-line">
            {copy.facts.map((fact) => (
              <div key={fact.label} className="flex items-baseline justify-between gap-6 py-4">
                <dt className="shrink-0 font-mono text-[0.68rem] tracking-[0.22em] text-muted uppercase">
                  {fact.label}
                </dt>
                <dd className="text-right text-sm font-medium sm:text-base">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
