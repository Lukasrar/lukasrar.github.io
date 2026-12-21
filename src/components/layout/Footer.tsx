import { ArrowUp } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { dictionaries, type Locale } from "@/data/i18n";
import { site } from "@/data/site";

export function Footer({ locale }: { locale: Locale }) {
  const copy = dictionaries[locale].footer;

  return (
    <footer className="border-t border-line bg-canvas text-ink">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-end md:justify-between lg:px-12">
        <div>
          <p className="text-xl font-semibold tracking-tight">
            Lukas Ribeiro<span className="text-muted">.</span>
          </p>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
            {copy.tagline}
            <br />
            {copy.locationLine}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={site.links.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label={copy.linkedinAria}
            className="inline-flex size-11 items-center justify-center rounded-full border border-line transition-colors hover:border-muted hover:bg-panel-soft"
          >
            <LinkedinIcon className="size-5" />
          </a>
          <a
            href={site.links.github}
            target="_blank"
            rel="noreferrer"
            aria-label={copy.githubAria}
            className="inline-flex size-11 items-center justify-center rounded-full border border-line transition-colors hover:border-muted hover:bg-panel-soft"
          >
            <GithubIcon className="size-5" />
          </a>
          <a
            href="#top"
            aria-label={copy.backToTop}
            className="inline-flex size-11 items-center justify-center rounded-full border border-line transition-colors hover:border-muted hover:bg-panel-soft"
          >
            <ArrowUp className="size-5" aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className="border-t border-line">
        <p className="mx-auto w-full max-w-7xl px-5 py-5 font-mono text-xs text-muted sm:px-8 lg:px-12">
          © {new Date().getFullYear()} {site.fullName}. {copy.builtWith}
        </p>
      </div>
    </footer>
  );
}
