/**
 * Four service areas.
 * One-liners, Buy it as, Proof and How AI helps: Website Master Brief v07, section 3.
 * Offer card names, Brand intro note, Web platform note: Page Content Structure, section 4.
 * The Proof column (named projects) is replaced for now by placeholder case studies
 * Example 1–4, one per area: see projectForArea() in src/data/projects.ts.
 */
export interface Area {
  slug: string;
  name: string;
  /** Promise headline / one line. */
  oneLine: string;
  /** Short intro under the hero, where the docs give one. */
  intro?: string;
  /** Platform note, where the docs give one. */
  platformNote?: string;
  /** Six named offer cards. Includes capsule contents are not given in either doc. */
  offers: string[];
  buyItAs: string;
  /** Where the “How to buy it” panel links. */
  buyHref: string;
  /**
   * Updated how-to-buy wording (Freeman, Dec 8, 2026) for Brand Identity and Web & Digital.
   * When present it replaces the “Buy it as” value on /services/ and the “How to buy it” panel text.
   */
  buyUpdate?: {
    text: string;
    links: { label: string; href: string }[];
  };
  howAiHelps: string;
}

export const areas: Area[] = [
  {
    slug: "brand-identity",
    name: "Brand Identity",
    oneLine: "Strategy, identity and the system that holds it together.",
    intro: "For a new business, or one that’s outgrown its look.",
    offers: [
      "Brand strategy and positioning",
      "Logo and identity system",
      "Brand guidelines",
      "Story, messaging and copywriting",
      "Branded imagery",
      "Print, packaging and merch",
    ],
    buyItAs: "Brand Sprint",
    buyHref: "/sprints/brand-sprint/",
    buyUpdate: {
      text: "Available as a Brand Sprint — from $10,000. Two paths (Launch or Full System).",
      links: [
        { label: "See Brand Sprint", href: "/sprints/brand-sprint/" },
        { label: "Brand + Web", href: "/sprints/brand-web/" },
      ],
    },
    howAiHelps:
      "AI speeds exploration and mockups. Final marks are drawn and decided by people.",
  },
  {
    slug: "web-digital",
    name: "Web & Digital",
    oneLine: "Sites that look right, load fast and get found.",
    platformNote: "Built on Webflow, Astro or Shopify, whichever your team can run.",
    offers: [
      "Web design",
      "Website development",
      "Landing pages",
      "E-commerce",
      "Get found: SEO and AEO",
      "Care and updates",
    ],
    buyItAs: "Web Sprint, then Care",
    buyHref: "/sprints/web-sprint/",
    buyUpdate: {
      text: "Available as a Web Sprint — from $10,000. Landing Page, Starter, or Website.",
      links: [
        { label: "See Web Sprint", href: "/sprints/web-sprint/" },
        { label: "Brand + Web", href: "/sprints/brand-web/" },
      ],
    },
    howAiHelps:
      "AI drafts copy variants and runs checks. Design and build stay human.",
  },
  {
    slug: "content-campaigns",
    name: "Content & Campaigns",
    oneLine: "The ongoing work that keeps a brand in front of people.",
    offers: [
      "Ad creative",
      "Social content",
      "Email campaigns",
      "Content and copywriting",
      "Pitch decks and presentations",
      "AI-directed imagery and content at scale",
    ],
    buyItAs: "Creative Retainer or Pitch Deck Sprint",
    buyHref: "/sprints/",
    howAiHelps:
      "AI handles versions, resizes and drafts. A creative director picks what ships. Every AI image is labelled.",
  },
  {
    slug: "film-motion",
    name: "Film & Motion",
    oneLine: "Film-grade campaigns, key art and motion for launches.",
    offers: [
      "Film campaigns",
      "Key art and packaging",
      "Trailers and cutdowns",
      "Titles and intros",
      "Motion design",
      "Launch support",
    ],
    buyItAs: "Film Campaign Sprint",
    buyHref: "/sprints/",
    howAiHelps:
      "AI helps with storyboards, cutdowns and resizes. Key art and edits are directed by hand.",
  },
];
