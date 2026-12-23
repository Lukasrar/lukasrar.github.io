import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { dictionaries, type Locale } from "@/data/i18n";
import { getSkills, skillsRepoUrl } from "@/lib/skills";

export async function Skills({ locale }: { locale: Locale }) {
  const copy = dictionaries[locale].skills;
  const skills = await getSkills();

  return (
    <section id="skills" className="border-t border-line">
      <div className="mx-auto w-full max-w-7xl px-5 py-24 sm:px-8 sm:py-32 lg:px-12">
        <SectionHeading eyebrow={copy.eyebrow} title={copy.title} />
        <Reveal delay={0.15}>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {copy.intro}
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <ul className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((skill) => (
              <li key={skill.slug}>
                <a
                  href={skill.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex h-full flex-col rounded-[1.75rem] border border-line bg-panel/70 p-7 transition-colors hover:border-ink/40"
                >
                  <span className="flex items-center justify-between gap-4">
                    <h3 className="font-mono text-lg font-semibold">
                      <span className="text-accent">/</span>
                      {skill.slug}
                    </h3>
                    <ArrowUpRight
                      className="size-5 shrink-0 text-muted group-hover:text-ink"
                      aria-hidden="true"
                    />
                  </span>
                  <p className="mt-4 leading-relaxed text-muted">
                    {skill.summary[locale]}
                  </p>
                </a>
              </li>
            ))}
          </ul>
          <a
            href={skillsRepoUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-ink/25 px-5 py-3 text-sm font-medium transition-colors hover:border-ink"
          >
            <GithubIcon className="size-4" />
            {copy.viewRepo}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
