/**
 * Sprint offers.
 * Original seven, in locked order: Page Content Structure, section 5.
 * Updated sprint model (Freeman, Dec 8, 2026): /sprints/ lists only the core offers —
 * Audit, Brand Sprint, Web Sprint, Brand + Web, Creative Retainer. Pitch Deck Sprint,
 * Film Campaign Sprint and AI Workflow Sprint are delisted from /sprints/ but kept in
 * this data (contact dropdown, “Other sprints”) and keep their routes.
 * Order is unchanged from the locked list (it drives the contact dropdown order);
 * Brand + Web is inserted after Web Sprint.
 */
export interface Sprint {
  slug: string;
  name: string;
  duration: string;
  summary: string;
  /** Detail page, only where one exists. */
  href?: string;
  /** Contact-form chip (locked chip list) pre-selected by this sprint’s Start link, if one matches. */
  chip?: string;
  /** Starting price / price as given by Freeman (Dec 8, 2026). */
  price?: string;
  /** Link to the detail page, e.g. “See Brand Sprint”. */
  seeLabel?: string;
  /** Shown on the main /sprints/ listing. */
  listed: boolean;
}

export const sprints: Sprint[] = [
  {
    slug: "audit",
    name: "Audit",
    duration: "Within a week",
    summary:
      "Free senior review with written fix list and recorded walkthrough.",
    listed: true,
  },
  {
    slug: "brand-sprint",
    name: "Brand Sprint",
    duration: "2–3 weeks",
    summary:
      "Two paths: Launch or Full System. Applications chosen from the menu at kickoff.",
    href: "/sprints/brand-sprint/",
    chip: "Brand Identity",
    price: "from $10,000",
    seeLabel: "See Brand Sprint",
    listed: true,
  },
  {
    slug: "web-sprint",
    name: "Web Sprint",
    duration: "2–6 weeks",
    summary:
      "Landing Page, Starter, or Website. Systems handed over for future edits.",
    href: "/sprints/web-sprint/",
    chip: "Web & Digital",
    price: "from $5,000",
    seeLabel: "See Web Sprint",
    listed: true,
  },
  {
    slug: "brand-web",
    name: "Brand + Web",
    duration: "4–7 weeks",
    summary: "Full Brand Sprint followed by Web Sprint. One timeline.",
    href: "/sprints/brand-web/",
    price: "$16,000",
    listed: true,
  },
  {
    slug: "pitch-deck-sprint",
    name: "Pitch Deck Sprint",
    duration: "1 week",
    summary:
      "A clear, senior pitch deck built for the conversation you’re having next.",
    chip: "Pitch deck",
    listed: false,
  },
  {
    slug: "film-campaign-sprint",
    name: "Film Campaign Sprint",
    duration: "3 weeks",
    summary: "Key art, trailer cutdowns and launch assets.",
    chip: "Film & Motion",
    listed: false,
  },
  {
    slug: "ai-workflow-sprint",
    name: "AI Workflow Sprint",
    duration: "2 weeks",
    summary: "We map how your team makes creative, then set up the pipeline.",
    href: "/sprints/ai-workflow-sprint/",
    chip: "AI for my team",
    listed: false,
  },
  {
    slug: "creative-retainer",
    name: "Creative Retainer",
    duration: "Ongoing",
    summary: "One request at a time, the same senior eye.",
    listed: true,
  },
];

/** Core offers shown on /sprints/, in order. */
export const listedSprints: Sprint[] = sprints.filter((s) => s.listed);

export function getSprint(slug: string): Sprint {
  const sprint = sprints.find((s) => s.slug === slug);
  if (!sprint) throw new Error(`Unknown sprint: ${slug}`);
  return sprint;
}

/** Start link: contact form with the sprint pre-selected. */
export function startHref(slug: string): string {
  return `/contact/?interest=${slug}#contact-form`;
}

/** Sprint-card / sprint-page CTAs (Freeman, Dec 8, 2026). */
export const sprintCta = {
  primary: "Start with a call",
  secondary: "Get the free Audit",
} as const;

export interface Tier {
  name: string;
  price: string;
  duration: string;
  includes?: string[];
  bestWhen?: string;
  badge?: string;
}

export const brandTiers: Tier[] = [
  {
    name: "Launch",
    price: "$10,000",
    duration: "2–3 weeks",
    includes: [
      "1 discovery session",
      "Two directions on a live call",
      "2 applications from the menu",
      "Core guidelines",
      "Source files",
    ],
    bestWhen: "you need a solid identity fast.",
  },
  {
    name: "Full System",
    price: "$15,000",
    duration: "3 weeks",
    includes: [
      "2 discovery sessions",
      "Two directions on a live call",
      "3–4 applications from the menu",
      "Full guidelines",
      "Social and campaign direction",
    ],
    bestWhen: "you want ready applications and stronger documentation.",
  },
];

export const brandTiersNote =
  "Applications are chosen from a simple menu on the kickoff call. All source files are handed over.";

export const webTiers: Tier[] = [
  {
    name: "Landing Page",
    price: "from $5,000",
    duration: "1–2 weeks",
    bestWhen: "One offer or launch that needs a single focused page.",
  },
  {
    name: "Starter",
    price: "from $10,000",
    duration: "2–3 weeks",
    badge: "Most clients start here",
    bestWhen: "A small site that needs to look right and convert.",
  },
  {
    name: "Website",
    price: "from $14,000",
    duration: "3–6 weeks",
    bestWhen: "A fuller site with more pages and content.",
  },
];

/** Short “Works best when” line for sprint pages (Freeman’s four ideas, Dec 8, 2026). */
export const worksBestWhen = "One decision-maker and settled positioning.";

export const webTiersNote =
  "Systems and files are handed over so you or your team can extend later.";
