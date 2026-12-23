import { CountUp } from "@/components/ui/CountUp";
import { Marquee, Parallax } from "@/components/ui/motion";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { dictionaries, type Locale } from "@/data/i18n";
import { impactMetrics } from "@/data/site";

/** Column drift speeds — neighbouring cards travel at different rates. */
const drift = [26, -18, 34, -24, -20, 30, -14, 22];

export function Impact({ locale }: { locale: Locale }) {
  const copy = dictionaries[locale].impact;
  const metrics = impactMetrics[locale];

  return (
    <section id="impact" className="relative overflow-hidden bg-panel text-ink">
      {/* Ambient spectrum wash drifting behind the numbers */}
      <Parallax speed={-70} className="pointer-events-none absolute inset-0" >
        <div aria-hidden="true" className="absolute top-[-10%] left-[30%] size-[30rem] rounded-full bg-[#9b72cb]/12 blur-[120px]" />
        <div aria-hidden="true" className="absolute right-[-6%] bottom-[-16%] size-[26rem] rounded-full bg-[#4285f4]/12 blur-[120px]" />
      </Parallax>

      <div className="relative mx-auto w-full max-w-7xl px-5 py-24 sm:px-8 sm:py-32 lg:px-12">
        <SectionHeading index="01" eyebrow={copy.eyebrow} title={copy.title} />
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
              <Parallax speed={drift[i % drift.length]} className="h-full">
                <Reveal delay={i * 0.06} className="h-full">
                  <div className="glow-card group h-full rounded-[1.75rem] border border-line bg-canvas/70 p-6 backdrop-blur-md transition-transform duration-300 hover:-translate-y-1.5 sm:p-8">
                    <p className="text-5xl font-semibold tracking-tight sm:text-6xl">
                      <CountUp value={metric.value} suffix={metric.suffix} />
                    </p>
                    <p className="mt-4 text-sm font-medium">{metric.label}</p>
                    <p className="mt-1 text-sm text-muted">{metric.context}</p>
                  </div>
                </Reveal>
              </Parallax>
            </li>
          ))}
          <li aria-hidden="true" className="hidden lg:block">
            <Parallax speed={drift[7]} className="h-full">
              <div className="flex h-full flex-col justify-between rounded-[1.75rem] border border-dashed border-line p-8">
                <p className="font-mono text-xs leading-loose tracking-[0.18em] text-muted uppercase">
                  {copy.domains.map((domain) => (
                    <span key={domain} className="block">
                      {domain}
                    </span>
                  ))}
                </p>
                <span className="spectrum-bg mt-8 block h-1 w-14 rounded-full" />
              </div>
            </Parallax>
          </li>
        </ul>
      </div>

      <Marquee
        items={[...copy.domains, "React", "TypeScript", "NestJS", "AI Products", "Design Systems"]}
        duration={30}
        className="relative border-y border-line py-4"
        itemClassName="font-mono text-sm tracking-[0.22em] text-muted uppercase"
      />
    </section>
  );
}
