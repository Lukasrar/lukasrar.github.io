import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { dictionaries, type Dictionary, type Locale } from "@/data/i18n";
import { projects, type Project } from "@/data/projects";

/** Abstract compositions — deliberately no invented product screenshots. */
function ProjectVisual({
  visual,
  title,
  copy,
}: {
  visual: Project["visual"];
  title: string;
  copy: Dictionary["projects"];
}) {
  if (visual === "knowledge-graph") {
    return (
      <svg
        viewBox="0 0 640 400"
        role="img"
        aria-label={copy.visualAria.knowledgeGraph(title)}
        className="h-full w-full"
      >
        <rect width="640" height="400" fill="#161616" />
        <g stroke="#404040" strokeWidth="1">
          <line x1="320" y1="200" x2="140" y2="90" />
          <line x1="320" y1="200" x2="500" y2="80" />
          <line x1="320" y1="200" x2="110" y2="300" />
          <line x1="320" y1="200" x2="520" y2="310" />
          <line x1="140" y1="90" x2="500" y2="80" />
          <line x1="110" y1="300" x2="520" y2="310" />
          <line x1="140" y1="90" x2="110" y2="300" />
          <line x1="500" y1="80" x2="520" y2="310" />
          <line x1="320" y1="200" x2="320" y2="60" />
          <line x1="320" y1="200" x2="320" y2="345" />
        </g>
        <g fill="#f5f5f2">
          <circle cx="320" cy="200" r="26" />
          <circle cx="140" cy="90" r="10" />
          <circle cx="500" cy="80" r="13" />
          <circle cx="110" cy="300" r="12" />
          <circle cx="520" cy="310" r="9" />
          <circle cx="320" cy="60" r="7" />
          <circle cx="320" cy="345" r="8" />
        </g>
        <circle cx="320" cy="200" r="52" fill="none" stroke="#f5f5f2" strokeOpacity="0.35" />
        <circle cx="320" cy="200" r="86" fill="none" stroke="#f5f5f2" strokeOpacity="0.16" />
        <text x="36" y="364" fill="#a8a8a3" fontFamily="monospace" fontSize="13" letterSpacing="3">
          {copy.visualText.knowledge}
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 640 400"
      role="img"
      aria-label={copy.visualAria.qrTag(title)}
      className="h-full w-full"
    >
      <rect width="640" height="400" fill="#161616" />
      <g transform="translate(200 55)">
        <rect width="240" height="290" rx="22" fill="#ffffff" stroke="#d9d6cc" />
        <circle cx="120" cy="34" r="10" fill="none" stroke="#171717" strokeWidth="3" />
        <g fill="#171717">
          <rect x="42" y="66" width="52" height="52" />
          <rect x="146" y="66" width="52" height="52" />
          <rect x="42" y="170" width="52" height="52" />
          <rect x="54" y="78" width="28" height="28" fill="#ffffff" />
          <rect x="158" y="78" width="28" height="28" fill="#ffffff" />
          <rect x="54" y="182" width="28" height="28" fill="#ffffff" />
          <rect x="63" y="87" width="10" height="10" />
          <rect x="167" y="87" width="10" height="10" />
          <rect x="63" y="191" width="10" height="10" />
          <rect x="110" y="66" width="14" height="14" />
          <rect x="110" y="96" width="14" height="22" />
          <rect x="42" y="134" width="30" height="14" />
          <rect x="88" y="134" width="14" height="30" />
          <rect x="118" y="140" width="28" height="14" />
          <rect x="162" y="134" width="36" height="14" />
          <rect x="118" y="170" width="14" height="14" />
          <rect x="148" y="184" width="22" height="14" />
          <rect x="184" y="170" width="14" height="38" />
          <rect x="110" y="200" width="30" height="22" />
          <rect x="156" y="214" width="42" height="14" />
        </g>
        <text x="120" y="266" textAnchor="middle" fill="#737373" fontFamily="monospace" fontSize="12" letterSpacing="3">
          {copy.visualText.scan}
        </text>
      </g>
      <text x="36" y="364" fill="#a8a8a3" fontFamily="monospace" fontSize="13" letterSpacing="3">
        {copy.visualText.qrTag}
      </text>
    </svg>
  );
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
                  <div className="aspect-[8/5] transition-transform duration-700 ease-out group-hover:scale-[1.02]">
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
