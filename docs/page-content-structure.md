# Dunn Creative — Master Website Page Content Structure
**Version:** December 4, 2026  
**Status:** Ready for build (alternate site)  
**Reference site:** https://dunncreative.netlify.app  
**Goal:** Same Direction A light look and feel, significantly clearer structure, stronger flow, more productized services and sprints, and tighter copy across every page.

This document is the single content and structure source for the new site. It incorporates Website Master Brief v07, full sprint and service page copy, the productized template, and all locked decisions.

---

## Global Rules (apply to every page)

- **Voice:** Direct, declarative, sentence case. Section intros under 25 words. Card lines under 12 words.
- **Closing CTA (every page):** “Have a project in mind? Let’s make the brand match the work.”
- **Primary CTA:** “Let’s talk”  
- **Secondary CTA:** “Get a free audit”
- **Price line (all sprints):** “Fixed price, quoted on one call.”
- **Visual:** Direction A light. White pages, wide margins, grey offer cards, black process/closing bands. Teal #1AA6AA only on buttons, links, and numbered labels in dark bands.
- **Founder line** (only in founder band or About): “Every project is directed by Chris Dunn. AI does the legwork. People do the thinking.”
- **Form chips:** Brand Identity · Web & Digital · Content & Campaigns · Film & Motion · Pitch deck · AI for my team · Not sure yet

---

## 1. Home (`/`)

**Title:** Dunn Creative · Creative studio in Jackson, WY

**Hero**
- Headline: Big-studio craft. Small-studio care.
- Sub: Brand, web and film for outdoor brands, filmmakers and founder-led businesses.
- CTAs: Let’s talk · Get a free audit
- Hero image: Real client work (Deeper, Mountain Mind, Asymbol, or montage)

**Sections**
1. Client strip (grayscale approved logos only)
2. What we do — four equal rows:
   - Brand Identity — Strategy, identity and the system that holds it together.
   - Web & Digital — Sites that look right, load fast and get found.
   - Content & Campaigns — The ongoing work that keeps a brand in front of people.
   - Film & Motion — Film-grade campaigns, key art and motion for launches.
3. Selected work (four projects)
4. How to work with us (dark band): Audit → Sprint → Retainer
5. Founder band (photo + founder line + one concrete credit)
6. Closing CTA (dark band)

---

## 2. Work (`/work/`)

**Hero:** Selected work. (project-montage image)

**Sections**
- Four case-study cards only (Ironwood Homes, Mountain Mind Project, Jeremy Jones’ Deeper, Asymbol)
- Area labels on each card
- No filters that would show a single result

**Case study template** (`/work/[project]/`)
- Hero image
- Year + role
- Short challenge / approach / outcome (real lines only)
- Delivered list
- Closing CTA

---

## 3. Services Hub (`/services/`)

**Hero**
- Headline: Everything a brand needs. One studio.
- Supporting: One creative director on every project, specialists by the job, AI in the production line.

**Sections**
- Four area cards (same one-liners as Home) with “Buy it as” and “See it in”
- Line: For teams: the AI Workflow Sprint →
- Five-question FAQ (cost, timeline, who does the work, how AI is used, working remotely)
- Closing CTA

---

## 4. Area Pages (shared template)

**Template structure**
1. Hero (project image + promise headline)
2. Short intro
3. Six offer cards with Includes capsules
4. “How AI helps here” line (under 20 words)
5. Case study
6. How to buy it (black panel)
7. Often paired with
8. 4–6 question FAQ
9. Closing CTA

### Brand Identity (`/services/brand-identity/`)
- Headline: Strategy, identity and the system that holds it together.
- Intro note: For a new business, or one that’s outgrown its look.
- Cards: Brand strategy and positioning · Logo and identity system · Brand guidelines · Story, messaging and copywriting · Branded imagery · Print, packaging and merch
- How AI helps: AI speeds exploration and mockups. Final marks are drawn and decided by people.
- Buy it as: Brand Sprint
- Proof: Ironwood Homes

### Web & Digital (`/services/web-digital/`)
- Headline: Sites that look right, load fast and get found.
- Cards: Web design · Website development · Landing pages · E-commerce · Get found: SEO and AEO · Care and updates
- Platform note: Built on Webflow, Astro or Shopify, whichever your team can run.
- How AI helps: AI drafts copy variants and runs checks. Design and build stay human.
- Buy it as: Web Sprint, then Care
- Proof: Mountain Mind Project

### Content & Campaigns (`/services/content-campaigns/`)
- Headline: The ongoing work that keeps a brand in front of people.
- Cards: Ad creative · Social content · Email campaigns · Content and copywriting · Pitch decks and presentations · AI-directed imagery and content at scale
- How AI helps: AI handles versions, resizes and drafts. A creative director picks what ships. Every AI image is labelled.
- Buy it as: Creative Retainer or Pitch Deck Sprint
- Proof: Asymbol

### Film & Motion (`/services/film-motion/`)
- Headline: Film-grade campaigns, key art and motion for launches.
- Cards: Film campaigns · Key art and packaging · Trailers and cutdowns · Titles and intros · Motion design · Launch support
- How AI helps: AI helps with storyboards, cutdowns and resizes. Key art and edits are directed by hand.
- Buy it as: Film Campaign Sprint
- Proof: Jeremy Jones’ Deeper
- Note: No unproven full launch-film claims.

---

## 5. Sprints Index (`/sprints/`)

**Hero:** Senior work, on a fixed date.

**Seven cards (locked order)**
1. Audit — Within a week — Free senior review with written fix list and recorded walkthrough.
2. Brand Sprint — 2 weeks — Two directions on day 3, finished identity on day 10.
3. Web Sprint — 2–4 weeks — Landing page in two weeks or up to five pages in four.
4. Pitch Deck Sprint — 1 week — A clear, senior pitch deck built for the conversation you’re having next.
5. Film Campaign Sprint — 3 weeks — Key art, trailer cutdowns and launch assets.
6. AI Workflow Sprint — 2 weeks — We map how your team makes creative, then set up the pipeline.
7. Creative Retainer — Ongoing — One request at a time, the same senior eye.

Each card includes the price line and a Start link that pre-selects the contact form.

---

## 6. Sprint Detail Pages (productized template)

**Shared structure for every sprint page**
1. Hero (outcome headline + supporting line + CTAs)
2. What you walk away with (grouped numbered deliverables)
3. The menu (if choices exist)
4. How it runs (timeline with decision days)
5. Proof
6. Is it right for you? (Good fit / Not a fit)
7. Everything is yours (ownership + recorded walkthrough + 30-day fixes)
8. FAQ
9. Other sprints
10. Closing CTA

**Priority detail pages at launch**
- Brand Sprint (full)
- AI Workflow Sprint (full)
- Others can launch as strong index cards and expand later

**AI Workflow Sprint locked specifics**
- Up to three output types
- Decision-rules page
- One tested pipeline
- 90-minute recorded training
- Locked data line on client files and model training
- Proof: Client Zero

---

## 7. About (`/about/`)

**Hero:** Real Wyoming photography (Tetons or Green River)

**Sections**
- Full buyer sentence
- Career timeline with real titles
- One line on specialists
- Founder details
- Closing CTA

---

## 8. Contact (`/contact/`)

- Working Netlify Form (honeypot + success state)
- Locked chips
- Budget question (four ranges)
- Audit card with locked audit wording
- Response line: “We reply within one business day.”
- Booking card only if a real calendar link exists

---

## 9. How we use AI (`/how-we-use-ai/`)

Short page.
- AI does the legwork. People do the thinking.
- Always labelled.
- Commercially safe models.
- Locked data line for client files.

---

## 10. Privacy (`/privacy/`)

Short real policy covering form data, analytics, retention, and contact.

---

## 11. Lab (`/lab/` + posts)

Footer link at launch. Finished pieces only. AI-directed work welcome and labelled. Placeholders hidden.

---

## 12. 404

On the new template. Helpful links back to Home or Services.

---

## Redirects (301)
- /services/marketing-creative/ → /services/content-campaigns/
- /services/ai-creative/ → /services/content-campaigns/
- /services/ai-for-teams/ → /sprints/ai-workflow-sprint/
- /ai/ and /ai-statement/ → /how-we-use-ai/
- Old Squarespace URLs → closest new page

---

## Launch Gates
No production page ships with a non-sending form, lorem ipsum, “To come” chips, or public /held/ or /explore/ content. Basic SEO required on every page.

---

**This document + Website Master Brief v07 are the locked references for the Dunn Creative Site Builder bot and all development on the alternate site.**
