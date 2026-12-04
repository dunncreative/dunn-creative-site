/**
 * Seven sprint offers, in locked order.
 * Card wording: Page Content Structure, section 5 (it shortens three brief v07 summaries;
 * see docs/CONTENT-NEEDED.md).
 */
export interface Sprint {
  slug: string;
  name: string;
  duration: string;
  summary: string;
  /** Detail page, only where the sitemap has one. */
  href?: string;
  /** Contact-form chip (locked chip list) pre-selected by this sprint’s Start link, if one matches. */
  chip?: string;
}

export const sprints: Sprint[] = [
  {
    slug: "audit",
    name: "Audit",
    duration: "Within a week",
    summary:
      "Free senior review with written fix list and recorded walkthrough.",
  },
  {
    slug: "brand-sprint",
    name: "Brand Sprint",
    duration: "2 weeks",
    summary: "Two directions on day 3, finished identity on day 10.",
    href: "/sprints/brand-sprint/",
    chip: "Brand Identity",
  },
  {
    slug: "web-sprint",
    name: "Web Sprint",
    duration: "2–4 weeks",
    summary: "Landing page in two weeks or up to five pages in four.",
    chip: "Web & Digital",
  },
  {
    slug: "pitch-deck-sprint",
    name: "Pitch Deck Sprint",
    duration: "1 week",
    summary:
      "A clear, senior pitch deck built for the conversation you’re having next.",
    chip: "Pitch deck",
  },
  {
    slug: "film-campaign-sprint",
    name: "Film Campaign Sprint",
    duration: "3 weeks",
    summary: "Key art, trailer cutdowns and launch assets.",
    chip: "Film & Motion",
  },
  {
    slug: "ai-workflow-sprint",
    name: "AI Workflow Sprint",
    duration: "2 weeks",
    summary: "We map how your team makes creative, then set up the pipeline.",
    href: "/sprints/ai-workflow-sprint/",
    chip: "AI for my team",
  },
  {
    slug: "creative-retainer",
    name: "Creative Retainer",
    duration: "Ongoing",
    summary: "One request at a time, the same senior eye.",
  },
];

export function getSprint(slug: string): Sprint {
  const sprint = sprints.find((s) => s.slug === slug);
  if (!sprint) throw new Error(`Unknown sprint: ${slug}`);
  return sprint;
}

/** Start link: contact form with the sprint pre-selected. */
export function startHref(slug: string): string {
  return `/contact/?interest=${slug}#contact-form`;
}
