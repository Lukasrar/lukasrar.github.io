import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { dictionaries, type Dictionary, type Locale } from "@/data/i18n";
import { projects, type Project } from "@/data/projects";

/** Iconography scenes drawn as SVG — literal product flows, no invented screenshots. */
function ProjectVisual({
  visual,
  title,
  copy,
}: {
  visual: Project["visual"];
  title: string;
  copy: Dictionary["projects"];
}) {
  const src = visual === "knowledge-graph" ? "/projects/myndvault.svg" : "/projects/fyndmypet.svg";
  const alt =
    visual === "knowledge-graph" ? copy.visualAria.knowledgeGraph(title) : copy.visualAria.qrTag(title);
  // eslint-disable-next-line @next/next/no-img-element -- static SVG illustration, no optimization needed
  return <img src={src} alt={alt} className="h-full w-full object-cover" loading="lazy" />;
}

export function Projects({ locale }: { locale: Locale }) {
  const copy = dictionaries[locale].projects;

  return (
    <section id="projects" className="border-y border-line bg-panel">
      <div className="mx-auto w-full max-w-7xl px-5 py-24 sm:px-8 sm:py-32 lg:px-12">
        <SectionHeading index="04" eyebrow={copy.eyebrow} title={copy.title} />
        <Reveal delay={0.1}>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {copy.intro}
          </p>
        </Reveal>

        <div className="mt-16 space-y-20">
          {projects[locale].map((project, i) => (
            <article
              key={project.title}
              className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14"
            >
              <Reveal className={`lg:col-span-7 ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                <div className="group overflow-hidden rounded-3xl border border-line shadow-[0_24px_60px_-32px_rgba(0,0,0,0.8)]">
                  <div className="aspect-[4/3] transition-transform duration-700 ease-out group-hover:scale-[1.02]">
                    <ProjectVisual visual={project.visual} title={project.title} copy={copy} />
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.12} className={`lg:col-span-5 ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                <p className="font-mono text-xs tracking-[0.22em] text-muted uppercase">
                  {project.category}
                </p>
                <h3 className="mt-3 text-5xl font-semibold tracking-tight">{project.title}</h3>
                <p className="mt-5 text-lg leading-relaxed text-muted">{project.description}</p>
                <ul className="mt-6 space-y-3">
                  {project.details.map((detail) => (
                    <li key={detail} className="flex gap-4 leading-relaxed">
                      <span aria-hidden="true" className="mt-[0.65rem] h-px w-6 shrink-0 bg-ink/40" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-7 font-mono text-xs leading-loose text-muted">
                  {project.technologies.join("  ·  ")}
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-canvas transition-transform duration-200 hover:-translate-y-0.5"
                    >
                      {project.liveLabel ?? copy.visitProject}
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-ink/25 px-5 py-3 text-sm font-medium transition-colors hover:border-ink"
                    >
                      <GithubIcon className="size-4" />
                      {copy.viewOnGithub}
                    </a>
                  )}
                </div>
              </Reveal>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
