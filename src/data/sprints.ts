/** Seven sprint offers, in brief order (Website Master Brief v07, section 4). */
export interface Sprint {
  slug: string;
  name: string;
  duration: string;
  summary: string;
  /** Detail page, only where the sitemap has one. */
  href?: string;
}

export const sprints: Sprint[] = [
  {
    slug: "audit",
    name: "Audit",
    duration: "Within a week",
    summary:
      "Free senior review with a written fix list and recorded walkthrough.",
  },
  {
    slug: "brand-sprint",
    name: "Brand Sprint",
    duration: "2 weeks",
    summary: "Two directions on day 3, finished identity on day 10.",
    href: "/sprints/brand-sprint/",
  },
  {
    slug: "web-sprint",
    name: "Web Sprint",
    duration: "2–4 weeks",
    summary:
      "Landing page in two weeks or up to five pages in four, live on your domain.",
  },
  {
    slug: "pitch-deck-sprint",
    name: "Pitch Deck Sprint",
    duration: "1 week",
    summary:
      "A clear, senior pitch deck built for the conversation you’re having next.",
  },
  {
    slug: "film-campaign-sprint",
    name: "Film Campaign Sprint",
    duration: "3 weeks",
    summary:
      "Key art, trailer cutdowns and launch assets for a film or athlete project.",
  },
  {
    slug: "ai-workflow-sprint",
    name: "AI Workflow Sprint",
    duration: "2 weeks",
    summary: "We map how your team makes creative, then set up the pipeline.",
    href: "/sprints/ai-workflow-sprint/",
  },
  {
    slug: "creative-retainer",
    name: "Creative Retainer",
    duration: "Ongoing",
    summary: "One request at a time, the same senior eye, month to month.",
  },
];

export function getSprint(slug: string): Sprint {
  const sprint = sprints.find((s) => s.slug === slug);
  if (!sprint) throw new Error(`Unknown sprint: ${slug}`);
  return sprint;
}
