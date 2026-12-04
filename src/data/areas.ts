/** Four service areas. Copy is locked in Website Master Brief v07, section 3. */
export interface Area {
  slug: string;
  name: string;
  oneLine: string;
  buyItAs: string;
  /** Where the “Buy it as” panel links. Detail pages exist only for Brand Sprint and AI Workflow Sprint. */
  buyHref: string;
  proof: { name: string; projectSlug: string };
  howAiHelps: string;
}

export const areas: Area[] = [
  {
    slug: "brand-identity",
    name: "Brand Identity",
    oneLine: "Strategy, identity and the system that holds it together.",
    buyItAs: "Brand Sprint",
    buyHref: "/sprints/brand-sprint/",
    proof: { name: "Ironwood Homes", projectSlug: "ironwood-homes" },
    howAiHelps:
      "AI speeds exploration and mockups. Final marks are drawn and decided by people.",
  },
  {
    slug: "web-digital",
    name: "Web & Digital",
    oneLine: "Sites that look right, load fast and get found.",
    buyItAs: "Web Sprint, then Care",
    buyHref: "/sprints/",
    proof: { name: "Mountain Mind Project", projectSlug: "mountain-mind-project" },
    howAiHelps:
      "AI drafts copy variants and runs checks. Design and build stay human.",
  },
  {
    slug: "content-campaigns",
    name: "Content & Campaigns",
    oneLine: "The ongoing work that keeps a brand in front of people.",
    buyItAs: "Creative Retainer or Pitch Deck Sprint",
    buyHref: "/sprints/",
    proof: { name: "Asymbol", projectSlug: "asymbol" },
    howAiHelps:
      "AI handles versions, resizes and drafts. A creative director picks what ships. Every AI image is labelled.",
  },
  {
    slug: "film-motion",
    name: "Film & Motion",
    oneLine: "Film-grade campaigns, key art and motion for launches.",
    buyItAs: "Film Campaign Sprint",
    buyHref: "/sprints/",
    proof: { name: "Jeremy Jones’ Deeper", projectSlug: "jeremy-jones-deeper" },
    howAiHelps:
      "AI helps with storyboards, cutdowns and resizes. Key art and edits are directed by hand.",
  },
];
