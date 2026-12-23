"use client";

import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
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
  progress,
}: {
  visual: Project["visual"];
  title: string;
  copy: Dictionary["projects"];
  progress?: MotionValue<number>;
}) {
  const src = visual === "knowledge-graph" ? "/projects/myndvault.svg" : "/projects/fyndmypet.svg";
  const alt =
    visual === "knowledge-graph" ? copy.visualAria.knowledgeGraph(title) : copy.visualAria.qrTag(title);
  const fallback = useTransform(() => 0);
  const innerX = useTransform(progress ?? fallback, [0, 1], [36, -36]);

  return (
    <div className="group relative h-full min-h-56 overflow-hidden rounded-[1.5rem] border border-line">
      <motion.div style={{ x: innerX }} className="absolute inset-0 scale-[1.12]">
        {/* eslint-disable-next-line @next/next/no-img-element -- static SVG illustration */}
        <img src={src} alt={alt} className="h-full w-full object-cover" loading="lazy" />
      </motion.div>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-canvas/55 via-transparent to-transparent"
      />
      <p className="absolute bottom-4 left-4 rounded-full border border-ink/20 bg-canvas/60 px-3 py-1.5 font-mono text-[0.65rem] tracking-[0.18em] text-ink/90 uppercase backdrop-blur-md">
        {visual === "knowledge-graph" ? copy.visualText.knowledge : copy.visualText.qrTag}
      </p>
    </div>
  );
}

function ProjectBody({
  project,
  copy,
  compact = false,
}: {
  project: Project;
  copy: Dictionary["projects"];
  compact?: boolean;
}) {
  return (
    <div>
      <p className="font-mono text-xs tracking-[0.22em] text-muted uppercase">
        {project.category}
      </p>
      <h3 className={`mt-3 font-semibold tracking-tight ${compact ? "text-4xl xl:text-5xl" : "text-5xl"}`}>
        {project.title}
      </h3>
      <p className={`mt-4 leading-relaxed text-muted ${compact ? "text-base" : "text-lg"}`}>
        {project.description}
      </p>
      <ul className={`mt-5 space-y-2.5 ${compact ? "text-[0.92rem]" : ""}`}>
        {project.details.map((detail) => (
          <li key={detail} className="flex gap-3 leading-relaxed">
            <span aria-hidden="true" className="mt-[0.6rem] h-px w-5 shrink-0 bg-[#9b72cb]" />
            <span>{detail}</span>
          </li>
        ))}
      </ul>
      <p className="mt-5 font-mono text-xs leading-loose text-muted">
        {project.technologies.join("  ·  ")}
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="glow-card inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-canvas transition-transform duration-200 hover:-translate-y-0.5"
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
    </div>
  );
}

/**
 * Showcase mode: on wide screens with motion allowed, the section pins and
 * projects travel horizontally as you scroll. Everywhere else (mobile,
 * reduced motion, no JS) it is a plain vertical stack — same content.
 */
export function Projects({ locale }: { locale: Locale }) {
  const copy = dictionaries[locale].projects;
  const reduceMotion = useReducedMotion();
  const [showcase, setShowcase] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const update = () => setShowcase(query.matches && !reduceMotion);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, [reduceMotion]);

  useEffect(() => {
    if (!showcase) return;
    const measure = () => {
      if (trackRef.current) {
        setDistance(
          Math.max(
            trackRef.current.getBoundingClientRect().width - window.innerWidth + 96,
            0,
          ),
        );
      }
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [showcase]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 28, mass: 0.4 });
  const x = useTransform(smooth, [0, 1], [0, -distance]);

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    setCurrent(value < 0.62 ? 0 : 1);
  });

  if (!showcase) {
    return (
      <section id="projects" ref={sectionRef} className="border-y border-line bg-panel">
        <div className="mx-auto w-full max-w-7xl px-5 py-24 sm:px-8 sm:py-32 lg:px-12">
          <SectionHeading index="04" eyebrow={copy.eyebrow} title={copy.title} />
          <Reveal delay={0.15}>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {copy.intro}
            </p>
          </Reveal>
          <div className="mt-16 space-y-16">
            {projects[locale].map((project) => (
              <article
                key={project.title}
                className="glow-card overflow-hidden rounded-[2rem] border border-line bg-canvas/70 p-5 sm:p-8"
              >
                <Reveal>
                  <div className="aspect-[4/3] sm:aspect-[16/9]">
                    <ProjectVisual visual={project.visual} title={project.title} copy={copy} />
                  </div>
                </Reveal>
                <Reveal delay={0.1} className="pt-8">
                  <ProjectBody project={project} copy={copy} />
                </Reveal>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative border-y border-line bg-panel"
      style={{ height: "330vh" }}
    >
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden pt-20 pb-10">
        {/* Ambient glow travelling opposite the track */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[-20%] left-[35%] size-[34rem] rounded-full bg-[#d96570]/10 blur-[130px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[-8%] bottom-[-30%] size-[30rem] rounded-full bg-[#4285f4]/12 blur-[130px]"
        />

        <motion.div
          ref={trackRef}
          style={{ x }}
          className="relative flex w-max items-stretch gap-8 pr-24 pl-12 xl:pl-[max(3rem,calc((100vw-80rem)/2+3rem))]"
        >
          {/* Intro panel */}
          <div className="flex w-[32vw] max-w-md shrink-0 flex-col justify-center">
            <SectionHeading index="04" eyebrow={copy.eyebrow} title={copy.title} />
            <p className="mt-6 text-lg leading-relaxed text-muted">{copy.intro}</p>
            <p className="mt-10 flex items-center gap-3 font-mono text-xs tracking-[0.22em] text-muted uppercase">
              Scroll
              <ArrowRight className="size-4 animate-pulse" aria-hidden="true" />
            </p>
          </div>

          {projects[locale].map((project, i) => (
            <article
              key={project.title}
              className="glow-card grid w-[72vw] max-w-6xl shrink-0 grid-cols-2 items-center gap-10 rounded-[2.25rem] border border-line bg-canvas/80 p-8 backdrop-blur-md xl:p-10"
            >
              <div className="h-[62vh] max-h-[34rem]">
                <ProjectVisual
                  visual={project.visual}
                  title={project.title}
                  copy={copy}
                  progress={smooth}
                />
              </div>
              <div>
                <p className="spectrum-text mb-4 font-mono text-sm font-semibold">
                  {String(i + 1).padStart(2, "0")} / {String(projects[locale].length).padStart(2, "0")}
                </p>
                <ProjectBody project={project} copy={copy} compact />
              </div>
            </article>
          ))}
        </motion.div>

        {/* Progress rail */}
        <div className="relative mx-12 mt-10 flex items-center gap-5 xl:mx-[max(3rem,calc((100vw-80rem)/2+3rem))]">
          <span className="font-mono text-xs text-muted">
            {String(current + 1).padStart(2, "0")}
          </span>
          <div className="relative h-px flex-1 bg-line">
            <motion.div
              aria-hidden="true"
              className="spectrum-bg absolute inset-y-0 left-0 h-[2px] w-full origin-left -translate-y-px"
              style={{ scaleX: smooth }}
            />
          </div>
          <span className="font-mono text-xs text-muted">
            {String(projects[locale].length).padStart(2, "0")}
          </span>
        </div>
      </div>
    </section>
  );
}
