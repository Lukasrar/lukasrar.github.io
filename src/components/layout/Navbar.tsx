"use client";

import { Download, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { LanguageToggle } from "@/components/ui/LanguageToggle";
import { dictionaries, resumeHref, type Locale } from "@/data/i18n";

export function Navbar({ locale }: { locale: Locale }) {
  const copy = dictionaries[locale].nav;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const navItems = [
    { label: copy.about, href: "#about" },
    { label: copy.experience, href: "#experience" },
    { label: copy.projects, href: "#projects" },
    { label: copy.contact, href: "#contact" },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled || open
          ? "border-b border-line/80 bg-canvas/85 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav
        aria-label={copy.primary}
        className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12"
      >
        <a href="#top" className="text-base font-semibold tracking-tight" onClick={() => setOpen(false)}>
          Lukas Ribeiro
          <span className="text-muted">.</span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-sm text-muted transition-colors hover:text-ink"
              >
                {item.label}
              </a>
            </li>
          ))}
          <li>
            <LanguageToggle locale={locale} />
          </li>
          <li>
            <a
              href={resumeHref[locale]}
              download
              className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-medium text-canvas transition-transform duration-200 hover:-translate-y-px"
            >
              <Download className="size-4" aria-hidden="true" />
              {copy.resume}
            </a>
          </li>
        </ul>

        <div className="flex items-center gap-3 md:hidden">
          <LanguageToggle locale={locale} />
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-full border border-line"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? copy.closeMenu : copy.openMenu}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-line/80 md:hidden">
          <ul className="space-y-1 px-5 py-4">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-3 text-2xl font-medium tracking-tight hover:bg-ink/5"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="pt-3">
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
    </header>
  );
}
