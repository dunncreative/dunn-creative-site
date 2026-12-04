/**
 * Four placeholder case studies, one per area (Freeman, Dec 4, 2026: use Example 1–4
 * in place of the named proof projects until real case studies are supplied).
 * Every text section is lorem ipsum and must be replaced before launch
 * (see docs/CONTENT-NEEDED.md).
 */
export interface Project {
  slug: string;
  name: string;
  areaSlug: string;
  areaName: string;
  year: string;
  role: string;
  challenge: string;
  approach: string;
  outcome: string;
  delivered: string[];
  /** Placeholder case study: lorem ipsum throughout. */
  placeholder: true;
}

const LOREM_SHORT = "Lorem ipsum dolor sit amet.";
const LOREM_PARA =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.";

export const projects: Project[] = [
  { slug: "example-1", name: "Example 1", areaSlug: "brand-identity", areaName: "Brand Identity" },
  { slug: "example-2", name: "Example 2", areaSlug: "web-digital", areaName: "Web & Digital" },
  { slug: "example-3", name: "Example 3", areaSlug: "content-campaigns", areaName: "Content & Campaigns" },
  { slug: "example-4", name: "Example 4", areaSlug: "film-motion", areaName: "Film & Motion" },
].map((p) => ({
  ...p,
  year: "Lorem ipsum",
  role: LOREM_SHORT,
  challenge: LOREM_PARA,
  approach: LOREM_PARA,
  outcome: LOREM_PARA,
  delivered: ["Lorem ipsum", "Dolor sit amet", "Consectetur adipiscing", "Eiusmod tempor"],
  placeholder: true as const,
}));

export function getProject(slug: string): Project {
  const project = projects.find((p) => p.slug === slug);
  if (!project) throw new Error(`Unknown project: ${slug}`);
  return project;
}

/** Placeholder case study for an area (replaces the named proof project for now). */
export function projectForArea(areaSlug: string): Project {
  const project = projects.find((p) => p.areaSlug === areaSlug);
  if (!project) throw new Error(`No placeholder project for area: ${areaSlug}`);
  return project;
}
