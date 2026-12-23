import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { dictionaries, type Locale } from "@/data/i18n";
import { expertise } from "@/data/technologies";

export function Expertise({ locale }: { locale: Locale }) {
  const copy = dictionaries[locale].expertise;

  return (
    <section id="expertise" className="border-t border-line">
      <div className="mx-auto w-full max-w-7xl px-5 py-24 sm:px-8 sm:py-32 lg:px-12">
        <SectionHeading eyebrow={copy.eyebrow} title={copy.title} />

        <Reveal delay={0.1}>
          <dl className="mt-16 border-t border-line">
            {expertise[locale].map((group) => (
              <div
                key={group.title}
                className="grid gap-3 border-b border-line py-6 lg:grid-cols-12 lg:gap-10"
              >
                <dt className="text-lg font-semibold tracking-tight lg:col-span-4">
                  {group.title}
                </dt>
                <dd className="leading-relaxed text-muted lg:col-span-8">
                  {group.items.join(" · ")}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
