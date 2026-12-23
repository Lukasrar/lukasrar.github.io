import { ArrowUpRight } from "lucide-react";
import { Marquee } from "@/components/ui/motion";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { dictionaries, type Locale } from "@/data/i18n";
import { expertise } from "@/data/technologies";

const slugs = ["/frontend", "/backend", "/ai", "/practices"];

export function Expertise({ locale }: { locale: Locale }) {
  const copy = dictionaries[locale].expertise;
  const groups = expertise[locale];
  const marqueeTop = [...groups[0].items.slice(0, 8), ...groups[2].items.slice(0, 5)];
  const marqueeBottom = [...groups[1].items, ...groups[3].items.slice(0, 6)];

  return (
    <section id="expertise" className="overflow-hidden border-t border-line">
      <div className="mx-auto w-full max-w-7xl px-5 pt-24 sm:px-8 sm:pt-32 lg:px-12">
        <SectionHeading index="05" eyebrow={copy.eyebrow} title={copy.title} />

        {/* ganeko-style slash index: mono label, description, arrow */}
        <div className="mt-16 border-t border-line">
          {groups.map((group, i) => (
            <Reveal key={group.title} delay={i * 0.05}>
              <article className="group relative grid gap-6 border-b border-line py-10 transition-colors hover:bg-ink/[0.02] lg:grid-cols-12 lg:gap-10 lg:px-4">
                <div className="lg:col-span-4">
                  <p className="flex items-center gap-2 font-mono text-sm">
                    <span className="spectrum-text font-semibold">{slugs[i]}</span>
                    <ArrowUpRight
                      className="size-4 text-muted transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-ink"
                      aria-hidden="true"
                    />
                  </p>
                  <h3 className="mt-3 text-3xl font-semibold tracking-tight transition-transform duration-300 group-hover:translate-x-1.5">
                    {group.title}
                  </h3>
                  <p className="mt-3 max-w-sm leading-relaxed text-muted">
                    {group.description}
                  </p>
                </div>
                <ul className="flex flex-wrap content-start gap-2 lg:col-span-8 lg:pt-1">
                  {group.items.map((item, j) => (
                    <li
                      key={item}
                      className="rounded-full border border-line bg-panel px-3.5 py-1.5 text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 hover:border-ink/40"
                      style={{ transitionDelay: `${j * 12}ms` }}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
                <span
                  aria-hidden="true"
                  className="spectrum-line absolute bottom-[-1px] left-0 h-px w-full origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
                />
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Dual-direction technology marquees */}
      <div className="mt-20 space-y-3 pb-24 sm:pb-32">
        <Marquee
          items={marqueeTop}
          duration={42}
          itemClassName="text-2xl font-semibold tracking-tight text-ink/35 sm:text-3xl"
        />
        <Marquee
          items={marqueeBottom}
          reverse
          duration={48}
          itemClassName="font-mono text-base tracking-wide text-muted/70"
        />
      </div>
    </section>
  );
}
