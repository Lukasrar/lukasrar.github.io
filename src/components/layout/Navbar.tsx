"use client";

import { Download, Menu, X } from "lucide-react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { LanguageToggle } from "@/components/ui/LanguageToggle";
import { dictionaries, resumeHref, type Locale } from "@/data/i18n";

/**
 * Floating pill nav (Antigravity): hides scrolling down, returns scrolling
 * up, with a spectrum scroll-progress line and a sliding active indicator.
 */
export function Navbar({ locale }: { locale: Locale }) {
  const copy = dictionaries[locale].nav;
  const reduceMotion = useReducedMotion();
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const lastY = useRef(0);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    mass: 0.4,
  });

  const navItems = [
    { label: copy.about, href: "#about" },
    { label: copy.experience, href: "#experience" },
    { label: copy.projects, href: "#projects" },
    { label: copy.contact, href: "#contact" },
  ];

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (!open) {
        setHidden(y > 140 && y > lastY.current + 4);
        if (y < lastY.current - 4 || y <= 140) setHidden(false);
      }
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter((el): el is Element => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4"
      animate={{ y: hidden && !reduceMotion ? "-130%" : "0%" }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="relative mx-auto w-full max-w-7xl overflow-hidden rounded-full border border-line/80 bg-canvas/70 shadow-[0_18px_50px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl">
        <nav
          aria-label={copy.primary}
          className="flex h-14 items-center justify-between pr-2 pl-5 sm:pl-6"
        >
          <a
            href="#top"
            className="text-base font-semibold tracking-tight whitespace-nowrap"
            onClick={() => setOpen(false)}
          >
            Lukas Ribeiro<span className="spectrum-text">.</span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <li key={item.href} className="relative">
                <a
                  href={item.href}
                  aria-current={active === item.href ? "true" : undefined}
                  className={`relative z-10 block rounded-full px-4 py-2 text-sm transition-colors ${
                    active === item.href ? "text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  {active === item.href && !reduceMotion && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 -z-10 rounded-full bg-ink/10"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  {item.label}
                </a>
              </li>
            ))}
            <li className="ml-2">
              <LanguageToggle locale={locale} />
            </li>
            <li className="ml-2">
              <a
                href={resumeHref[locale]}
                download
                className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm font-medium text-canvas transition-transform duration-200 hover:-translate-y-px"
              >
                <Download className="size-4" aria-hidden="true" />
                {copy.resume}
              </a>
            </li>
          </ul>

          <div className="flex items-center gap-2 md:hidden">
            <LanguageToggle locale={locale} />
            <button
              type="button"
              className="inline-flex size-10 items-center justify-center rounded-full border border-line"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? copy.closeMenu : copy.openMenu}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? (
                <X className="size-5" aria-hidden="true" />
              ) : (
                <Menu className="size-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>

        {/* Spectrum scroll progress */}
        <motion.div
          aria-hidden="true"
          className="spectrum-bg absolute bottom-0 left-0 h-[2px] w-full origin-left"
          style={{ scaleX: reduceMotion ? 0 : progress }}
        />
      </div>

      {open && (
        <div
          id="mobile-menu"
          className="mx-auto mt-2 w-full max-w-7xl rounded-3xl border border-line/80 bg-canvas/95 p-3 backdrop-blur-xl md:hidden"
        >
          <ul className="space-y-1">
            {navItems.map((item, i) => (
              <motion.li
                key={item.href}
                initial={reduceMotion ? false : { opacity: 0, x: -18 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06, duration: 0.4 }}
              >
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-3 rounded-2xl px-4 py-3 text-2xl font-medium tracking-tight hover:bg-ink/5"
                >
                  <span className="spectrum-text font-mono text-xs">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {item.label}
                </a>
              </motion.li>
            ))}
            <li className="pt-2">
              <a
                href={resumeHref[locale]}
                download
                className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-canvas"
              >
                <Download className="size-4" aria-hidden="true" />
                {copy.downloadResume}
              </a>
            </li>
          </ul>
        </div>
      )}
    </motion.header>
  );
}
