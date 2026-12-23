import { cache } from "react";
import type { Locale } from "@/data/i18n";

/*
 * Skills come straight from the public repository, read at build time.
 * Publishing a folder under skills/ there is enough: the next build (the
 * deploy workflow runs on a schedule) picks it up.
 *
 * A failed request throws on purpose: the build stops and the site that is
 * already published stays up, instead of going live without the skills.
 */
const REPO = "Lukasrar/ai-sdlc-skills";
const BRANCH = "main";

export const skillsRepoUrl = `https://github.com/${REPO}`;

export interface Skill {
  slug: string;
  url: string;
  /** First paragraph of the README, per locale (README.pt.md is optional). */
  summary: Record<Locale, string>;
}

async function request(url: string) {
  const token = process.env.GITHUB_TOKEN;
  const response = await fetch(url, {
    headers:
      token && url.startsWith("https://api.github.com/")
        ? { Authorization: `Bearer ${token}` }
        : {},
  });
  if (!response.ok) throw new Error(`${response.status} while reading ${url}`);
  return response;
}

async function readSummary(path: string) {
  const url = `https://raw.githubusercontent.com/${REPO}/${BRANCH}/${path}`;
  const markdown = await (await request(url)).text();

  return markdown
    .replace(/^\s*# .*\n+/, "")
    .trim()
    .split(/\n\s*\n/)[0]
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[`*_]/g, "");
}

export const getSkills = cache(async (): Promise<Skill[]> => {
  const url = `https://api.github.com/repos/${REPO}/git/trees/${BRANCH}?recursive=1`;
  const { tree } = (await (await request(url)).json()) as {
    tree: { path: string }[];
  };
  const files = tree.map((node) => node.path);
  const slugs = files
    .map((path) => /^skills\/([^/]+)\/SKILL\.md$/.exec(path)?.[1])
    .filter((slug): slug is string => Boolean(slug));

  return Promise.all(
    slugs.map(async (slug) => {
      const dir = `skills/${slug}`;
      const en = await readSummary(`${dir}/README.md`);
      const pt = files.includes(`${dir}/README.pt.md`)
        ? await readSummary(`${dir}/README.pt.md`)
        : en;

      return {
        slug,
        url: `${skillsRepoUrl}/tree/${BRANCH}/${dir}`,
        summary: { en, pt },
      };
    }),
  );
});
