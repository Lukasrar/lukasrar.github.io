import { CountUp } from "@/components/ui/CountUp";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { dictionaries, type Locale } from "@/data/i18n";
import { impactMetrics } from "@/data/site";

export function Impact({ locale }: { locale: Locale }) {
  const copy = dictionaries[locale].impact;
  const metrics = impactMetrics[locale];

  return (
    <section id="impact" className="relative overflow-hidden bg-panel text-ink">
      <div className="relative mx-auto w-full max-w-7xl px-5 py-24 sm:px-8 sm:py-32 lg:px-12">
        <SectionHeading eyebrow={copy.eyebrow} title={copy.title} />
        <Reveal delay={0.15}>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {copy.intro}
          </p>
        </Reveal>

        <ul className="mt-16 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {metrics.map((metric, i) => (
            <li
              key={metric.label}
              className={i === metrics.length - 1 ? "col-span-2 lg:col-span-1" : ""}
            >
                <Reveal delay={i * 0.06} className="h-full">
                  <div className="h-full rounded-[1.75rem] border border-line bg-canvas/70 p-6 sm:p-8">
                    <p className="text-5xl font-semibold tracking-tight sm:text-6xl">
                      <CountUp value={metric.value} suffix={metric.suffix} />
                    </p>
                    <p className="mt-4 text-sm font-medium">{metric.label}</p>
                    <p className="mt-1 text-sm text-muted">{metric.context}</p>
                  </div>
                </Reveal>
            </li>
          ))}
          <li aria-hidden="true" className="hidden lg:block">
              <div className="flex h-full flex-col justify-between rounded-[1.75rem] border border-dashed border-line p-8">
                <p className="font-mono text-xs leading-loose tracking-[0.18em] text-muted uppercase">
                  {copy.domains.map((domain) => (
                    <span key={domain} className="block">
                      {domain}
                    </span>
                  ))}
                </p>
              </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
