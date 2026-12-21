import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { dictionaries, type Locale } from "@/data/i18n";
import { expertise } from "@/data/technologies";

export function Expertise({ locale }: { locale: Locale }) {
  const copy = dictionaries[locale].expertise;

  return (
    <section id="expertise" className="border-t border-line">
      <div className="mx-auto w-full max-w-7xl px-5 py-24 sm:px-8 sm:py-32 lg:px-12">
        <SectionHeading index="05" eyebrow={copy.eyebrow} title={copy.title} />

        <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-2">
          {expertise[locale].map((group, i) => (
            <article key={group.title} className="bg-panel p-8 sm:p-10">
              <Reveal delay={i * 0.07}>
                <p className="font-mono text-xs tracking-[0.22em] text-muted uppercase">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 text-3xl font-semibold tracking-tight">{group.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{group.description}</p>
                <ul className="mt-8">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-baseline justify-between border-t border-line py-2.5 text-[0.95rem] font-medium last:border-b"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
