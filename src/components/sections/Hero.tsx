"use client";

import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useRef, type MouseEvent } from "react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { BlurWords, Magnetic } from "@/components/ui/motion";
import { Reveal } from "@/components/ui/Reveal";
import { dictionaries, resumeHref, type Locale } from "@/data/i18n";
import { site } from "@/data/site";

/** Floating mono chips — real stack/scale facts, drifting at different depths. */
const chips = [
  { label: "React · TypeScript · Next.js", className: "top-[19%] right-[4%]", delay: "0s" },
  { label: "24M+ patients · Mevo", className: "top-[37%] right-[9%]", delay: "1.4s" },
  { label: "RAG · LangGraph · MCP", className: "top-[47%] right-[19%]", delay: "0.7s" },
  { label: "Node.js · NestJS · Go", className: "top-[56%] right-[3%]", delay: "2.1s" },
];

export function Hero({ locale }: { locale: Locale }) {
  const copy = dictionaries[locale].hero;
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  /* Scroll parallax: layers leave at different speeds. */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const auroraY = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const gridY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.15]);
  const chipsY = useTransform(scrollYProgress, [0, 1], [0, -160]);

  /* Mouse parallax, spring-smoothed. */
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 60, damping: 18 });
  const springY = useSpring(mouseY, { stiffness: 60, damping: 18 });
  const auroraMouseX = useTransform(springX, (v) => v * -34);
  const chipMouseX = useTransform(springX, (v) => v * 18);
  const auroraCombinedY = useTransform(
    [auroraY, springY],
    ([scroll, mouse]: number[]) => scroll + mouse * -22,
  );
  const chipsCombinedY = useTransform(
    [chipsY, springY],
    ([scroll, mouse]: number[]) => scroll + mouse * 12,
  );

  const onMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (reduceMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set((event.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      onMouseMove={onMouseMove}
      className="relative overflow-hidden"
    >
      {/* Layer 1 — editorial grid, slowest */}
      <motion.svg
        aria-hidden="true"
        style={reduceMotion ? undefined : { y: gridY }}
        className="pointer-events-none absolute inset-0 h-[120%] w-full text-ink/[0.05]"
      >
        <defs>
          <pattern id="hero-grid" width="72" height="72" patternUnits="userSpaceOnUse">
            <path d="M72 0H0v72" fill="none" stroke="currentColor" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hero-grid)" />
      </motion.svg>

      {/* Layer 2 — spectrum aurora, counter-moves against scroll + mouse */}
      <motion.div
        aria-hidden="true"
        style={reduceMotion ? undefined : { y: auroraCombinedY, x: auroraMouseX }}
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute -top-48 right-[-8%] size-[38rem] rounded-full bg-[#4285f4]/25 blur-[110px]" />
        <div className="absolute top-[18%] right-[16%] size-[30rem] rounded-full bg-[#9b72cb]/25 blur-[110px]" />
        <div className="absolute top-[42%] right-[-4%] size-[26rem] rounded-full bg-[#d96570]/20 blur-[110px]" />
        <div className="absolute bottom-[-20%] left-[-10%] size-[28rem] rounded-full bg-[#f9ab78]/12 blur-[120px]" />
      </motion.div>

      {/* Layer 3 — floating fact chips, fastest (desktop only) */}
      <motion.div
        aria-hidden="true"
        style={reduceMotion ? undefined : { y: chipsCombinedY, x: chipMouseX }}
        className="pointer-events-none absolute inset-0 hidden xl:block"
      >
        {chips.map((chip) => (
          <span
            key={chip.label}
            className={`float-slow absolute ${chip.className} rounded-full border border-ink/15 bg-canvas/55 px-4 py-2 font-mono text-xs tracking-wide text-ink/85 shadow-[0_16px_40px_-16px_rgba(0,0,0,0.9)] backdrop-blur-md`}
            style={{ animationDelay: chip.delay }}
          >
            <span className="spectrum-bg mr-2 inline-block size-1.5 rounded-full align-middle" />
            {chip.label}
          </span>
        ))}
      </motion.div>

      {/* Layer 4 — content */}
      <motion.div
        style={reduceMotion ? undefined : { y: contentY, opacity: contentOpacity }}
        className="relative mx-auto w-full max-w-7xl px-5 pt-36 pb-20 sm:px-8 sm:pt-44 lg:px-12 lg:pb-24"
      >
        <Reveal>
          <p className="flex items-center gap-3 font-mono text-xs tracking-[0.25em] text-muted uppercase">
            <span className="relative inline-flex size-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
            </span>
            {copy.eyebrow}
          </p>
        </Reveal>

        <h1 className="mt-8 max-w-5xl text-[2.9rem] leading-[0.98] font-semibold tracking-[-0.03em] text-balance sm:text-7xl lg:text-[6.5rem]">
          <BlurWords text={copy.title} accentWords={2} delay={0.1} />
        </h1>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal delay={0.35} className="lg:col-span-7">
            <p className="max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
              {copy.intro}
            </p>
          </Reveal>

          <Reveal delay={0.45} className="lg:col-span-5">
            <div className="flex flex-wrap items-center gap-3 lg:justify-end">
              <Magnetic>
                <a
                  href="#contact"
                  className="glow-card inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-canvas"
                >
                  {copy.getInTouch}
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href={resumeHref[locale]}
                  download
                  className="inline-flex items-center gap-2 rounded-full border border-ink/25 bg-canvas/40 px-6 py-3.5 text-sm font-medium backdrop-blur-md transition-colors hover:border-ink"
                >
                  <Download className="size-4" aria-hidden="true" />
                  {copy.resume}
                </a>
              </Magnetic>
              <Magnetic strength={0.45}>
                <a
                  href={site.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={copy.linkedinAria}
                  className="inline-flex size-12 items-center justify-center rounded-full border border-ink/25 bg-canvas/40 backdrop-blur-md transition-colors hover:border-ink"
                >
                  <LinkedinIcon className="size-5" />
                </a>
              </Magnetic>
              <Magnetic strength={0.45}>
                <a
                  href={site.links.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={copy.githubAria}
                  className="inline-flex size-12 items-center justify-center rounded-full border border-ink/25 bg-canvas/40 backdrop-blur-md transition-colors hover:border-ink"
                >
                  <GithubIcon className="size-5" />
                </a>
              </Magnetic>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.55}>
          <dl className="mt-14 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {copy.metadata.map((item) => (
              <div
                key={item.label}
                className="glow-card rounded-3xl border border-line bg-panel/70 p-5 backdrop-blur-md transition-transform duration-300 hover:-translate-y-1"
              >
                <dt className="font-mono text-[0.68rem] tracking-[0.22em] text-muted uppercase">
                  {item.label}
                </dt>
                <dd className="mt-2 text-sm font-medium sm:text-base">{item.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={0.65}>
          <a
            href="#impact"
            className="mt-10 inline-flex items-center gap-2 font-mono text-xs tracking-[0.22em] text-muted uppercase transition-colors hover:text-ink"
          >
            {copy.scroll}
            <ArrowDown className="size-4 animate-bounce" aria-hidden="true" />
          </a>
        </Reveal>
      </motion.div>

      <div aria-hidden="true" className="spectrum-line relative h-px w-full opacity-70" />
    </section>
  );
}
