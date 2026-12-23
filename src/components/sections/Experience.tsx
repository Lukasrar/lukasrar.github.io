"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { earlierExperience, experience } from "@/data/experience";
import { dictionaries, type Locale } from "@/data/i18n";

export function Experience({ locale }: { locale: Locale }) {
  const copy = dictionaries[locale].experience;
  const reduceMotion = useReducedMotion();
  const listRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 0.75", "end 0.55"],
  });
  const lineScale = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    mass: 0.4,
  });

  return (
    <section id="experience" className="border-t border-line">
      <div className="mx-auto w-full max-w-7xl px-5 py-24 sm:px-8 sm:py-32 lg:px-12">
        <SectionHeading index="03" eyebrow={copy.eyebrow} title={copy.title} />

        <div ref={listRef} className="relative mt-16 pl-8 sm:pl-12">
          {/* Rail + spectrum progress line that draws as you scroll */}
          <div aria-hidden="true" className="absolute top-0 bottom-0 left-0 w-px bg-line" />
          <motion.div
            aria-hidden="true"
            className="spectrum-bg absolute top-0 bottom-0 left-0 w-[2px] origin-top rounded-full"
            style={{ scaleY: reduceMotion ? 1 : lineScale }}
          />

          {experience[locale].map((entry) => (
            <article
              key={entry.company}
              className="relative grid gap-8 border-t border-line py-14 first:border-t-0 first:pt-2 lg:grid-cols-12 lg:gap-12"
            >
              {/* Node on the rail */}
              <span
                aria-hidden="true"
                className="spectrum-bg absolute top-16 -left-8 size-2.5 -translate-x-1/2 rounded-full ring-4 ring-canvas first:top-4 sm:-left-12"
              />
              <div className="lg:col-span-4">
                <div className="lg:sticky lg:top-32">
                  <Reveal>
                    <p className="font-mono text-xs tracking-[0.22em] text-muted uppercase">
                      {entry.period}
                    </p>
                    <h3 className="mt-3 text-5xl font-semibold tracking-tight sm:text-6xl">
                      {entry.company}
                    </h3>
                    <p className="mt-3 text-base font-medium">{entry.role}</p>
                    <p className="mt-1 text-sm text-muted">{entry.location}</p>
                    <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Technologies">
                      {entry.technologies.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-full border border-line px-2.5 py-1 font-mono text-[0.68rem] text-muted transition-colors hover:border-ink/40 hover:text-ink"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                </div>
              </div>

              <Reveal delay={0.1} className="lg:col-span-8">
                <p className="text-lg leading-relaxed text-muted">{entry.summary}</p>
                <ul className="mt-8 space-y-4">
                  {entry.highlights.map((highlight) => (
                      <li key={highlight} className="group flex gap-4 leading-relaxed">
                        <span
                          aria-hidden="true"
                          className="mt-[0.65rem] h-px w-6 shrink-0 bg-ink/40 transition-all duration-300 group-hover:w-10 group-hover:bg-[#9b72cb]"
                        />
                        <span>{highlight}</span>
                      </li>
                  ))}
                </ul>
              </Reveal>
            </article>
          ))}

          <Reveal>
            <div className="grid gap-8 border-t border-line pt-12 md:grid-cols-2">
              {earlierExperience[locale].map((role) => (
                <article
                  key={role.company}
                  className="glow-card rounded-[1.75rem] border border-line bg-panel/70 p-7 transition-transform duration-300 hover:-translate-y-1"
                >
                  <p className="font-mono text-xs tracking-[0.22em] text-muted uppercase">
                    {role.period}
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold tracking-tight">
                    {role.company}
                    <span className="ml-3 text-base font-normal text-muted">{role.role}</span>
                  </h3>
                  <p className="mt-3 leading-relaxed text-muted">{role.note}</p>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
