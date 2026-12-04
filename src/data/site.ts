/** Site-wide locked copy from Website Master Brief v07 and the Page Content Structure (Dec 4, 2026). */
export const site = {
  name: "Dunn Creative",
  homeHeadline: ["Big-studio craft.", "Small-studio care."],
  homeHeroLine:
    "Brand, web and film for outdoor brands, filmmakers and founder-led businesses.",
  buyerSentence:
    "Dunn Creative works with founder-led and family-run businesses whose brand hasn’t caught up with their work: outdoor and lifestyle brands, filmmakers and athletes, wellness studios and retreats, and established local companies ready to modernize.",
  founderLine:
    "Every project is directed by Chris Dunn. AI does the legwork. People do the thinking.",
  closingCta: "Have a project in mind? Let’s make the brand match the work.",
  footerLine: "Strategic thinking. Clean design. Built to perform.",
  priceLine: "Fixed price, quoted on one call.",
  cta: {
    primary: "Let’s talk",
    secondary: "Get a free audit",
    sprints: "Start a sprint",
  },
  servicesHub: {
    headline: "Everything a brand needs. One studio.",
    supporting:
      "One creative director on every project, specialists by the job, AI in the production line.",
    forTeams: "For teams: the AI Workflow Sprint →",
  },
  aiDataLine:
    "Where a tool allows it, we set it up so your files aren’t used to train models, and we tell you which settings we used. Client imagery uses commercially safe models.",
  homeTitle: "Dunn Creative · Creative studio in Jackson, WY",
  responseLine: "We reply within one business day.",
  howWeUseAi: [
    "AI does the legwork. People do the thinking.",
    "Always labelled.",
    "Commercially safe models.",
  ],
  contactChips: [
    "Brand Identity",
    "Web & Digital",
    "Content & Campaigns",
    "Film & Motion",
    "Pitch deck",
    "AI for my team",
    "Not sure yet",
  ],
} as const;

export const nav = [
  { label: "Work", href: "/work/" },
  { label: "Services", href: "/services/" },
  { label: "Sprints", href: "/sprints/" },
  { label: "About", href: "/about/" },
] as const;

export const footerLinks = [
  { label: "Lab", href: "/lab/" },
  { label: "How we use AI", href: "/how-we-use-ai/" },
  { label: "Privacy", href: "/privacy/" },
] as const;
