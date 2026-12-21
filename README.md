# Lukas Ribeiro — Portfolio

Personal portfolio of **Lukas Rodrigo Araújo Ribeiro**, Senior Software Engineer
(frontend-heavy fullstack). Live at [lukasrar.github.io](https://lukasrar.github.io).

A bilingual (English / Português), dark, single-page editorial portfolio:
impact metrics, professional experience (Yalo, Mevo, independent work),
selected projects (MyndVault, fyndmypet), technical expertise, and contact.
English is the default (`/en/`); Portuguese lives at `/pt/`, and the root
redirects by browser language.

## Stack

- **Next.js** (App Router, static export) + **React** + **TypeScript** (strict)
- **Tailwind CSS** for styling and responsive layout
- **Motion** for reveal animations (reduced-motion safe, content visible without JS)
- **Lucide React** icons, Geist fonts via `next/font`
- Content lives in `src/data/` — UI copy in `src/data/i18n.ts`, experience,
  projects, and technologies keyed by locale, all editable without touching
  UI components. No i18n library, no middleware (static-export friendly)

No backend, no database.

## Development

```bash
npm install
npm run dev        # http://localhost:3000 (redirects to /en/ or /pt/)
npm run typecheck  # tsc --noEmit
npm run build      # static export to ./out
```

## Deployment — GitHub Pages

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds the
static export and deploys it with GitHub Pages.

One-time repository setup: in **Settings → Pages**, set the source to
**GitHub Actions**.

## Notes

- `public/lukas-ribeiro-senior-software-engineer-resume.pdf` (English, linked from `/en/`) and
  `public/lukas-ribeiro-curriculo-pt.pdf` (Português, linked from `/pt/`) are the downloadable
  resumes. Both are binaries: if the code is pushed through a text-only
  snapshot, upload both PDFs manually via the GitHub web UI
  (`public/` → Add file → Upload files) or the resume buttons will 404.
- Project visuals are abstract SVG compositions — no screenshots are faked.
