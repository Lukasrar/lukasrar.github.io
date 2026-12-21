import { CountUp } from "@/components/ui/CountUp";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { dictionaries, type Locale } from "@/data/i18n";
import { impactMetrics } from "@/data/site";

export function Impact({ locale }: { locale: Locale }) {
  const copy = dictionaries[locale].impact;
  const metrics = impactMetrics[locale];

  return (
    <section id="impact" className="border-y border-line bg-panel text-ink">
      <div className="mx-auto w-full max-w-7xl px-5 py-24 sm:px-8 sm:py-32 lg:px-12">
        <SectionHeading index="01" eyebrow={copy.eyebrow} title={copy.title} />
        <Reveal delay={0.1}>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {copy.intro}
          </p>
        </Reveal>

        <ul className="mt-16 grid grid-cols-2 border-t border-l border-line lg:grid-cols-4">
          {metrics.map((metric, i) => (
            <li
              key={metric.label}
              className={`border-r border-b border-line p-6 sm:p-8 ${
                i === metrics.length - 1 ? "col-span-2 lg:col-span-1" : ""
              }`}
            >
              <Reveal delay={i * 0.06}>
                <p className="text-5xl font-semibold tracking-tight sm:text-6xl">
                  <CountUp value={metric.value} suffix={metric.suffix} />
                </p>
                <p className="mt-4 text-sm font-medium">{metric.label}</p>
                <p className="mt-1 text-sm text-muted">{metric.context}</p>
              </Reveal>
            </li>
          ))}
          <li className="hidden border-r border-b border-line p-8 lg:block" aria-hidden="true">
            <p className="font-mono text-xs leading-relaxed tracking-[0.18em] text-muted uppercase">
              {copy.domains.map((domain) => (
                <span key={domain} className="block">
                  {domain}
                </span>
              ))}
            </p>
          </li>
        </ul>
      </div>
    </section>
  );
}
