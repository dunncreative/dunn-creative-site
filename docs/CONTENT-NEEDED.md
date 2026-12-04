# Content needed before launch

The site follows two joint locked references:
- `docs/website-master-brief-v07.md` (Website Master Brief v07)
- `docs/page-content-structure.md` (Dunn Creative — Master Website Page Content Structure, Dec 4, 2026)

Locked copy is used exactly where the docs give it. Nothing here has been invented. Missing content
is left as a **content slot**, or (for the Work area and images) as an explicit **placeholder**.

**Course change (Freeman, Dec 4, 2026):** the current site at dunncreative.netlify.app is only a loose
reference and is **not** a content source. Nothing on this site is taken from it. For now, images are
neutral grey placeholders everywhere, and the four case studies are placeholders (Example 1–4) with
lorem ipsum. **All placeholders and lorem ipsum must be replaced before launch.**

## How slots and placeholders work

- **Content slots** (`src/components/ContentSlot.astro`) output an HTML comment
  `<!-- CONTENT SLOT [id]: … -->` in every build, and a visible “Content needed” note **only in `astro dev`**.
- **Placeholder images** (`src/components/ImageSlot.astro`) are neutral grey panels with
  `role="img"` and `aria-label="Placeholder image"`, shown in every build.
- **Lorem ipsum** is used, visibly in production, for the case-study sections and sprint Proof content.
- Empty scaffold blocks that would otherwise be blank in production carry `dev-only` and are hidden:
  Includes capsules, “Often paired with”, unanswered FAQs, About career timeline and specialists line,
  founder credit, contact Budget field, empty sprint-template sections.
- **Launch gates** forbid placeholders and lorem ipsum in production. Pages that still have unfilled
  slots or placeholders are `noindex`. `/how-we-use-ai/` has all four of its points and is indexable.
- The Netlify contact form (success page `/contact/thanks/`) has not been tested end to end.

## Placeholders that must be replaced before launch

| Placeholder | Where |
|-------------|-------|
| Grey placeholder images (heroes, cards, founder band, About, case studies) | All pages with images |
| Client strip: six grey logo boxes (approved grayscale logos needed) | `/` |
| Case studies **Example 1–4** (`/work/example-1/` … `/work/example-4/`), one per area: Example 1 Brand Identity, Example 2 Web & Digital, Example 3 Content & Campaigns, Example 4 Film & Motion | `/work/`, Home Selected work, area pages case study, Services hub “See it in”, Brand Sprint Proof |
| Lorem ipsum: Year, Role, Challenge, Approach, Outcome, Delivered list | Each Example case study |
| Lorem ipsum: Proof content | `/sprints/brand-sprint/`, `/sprints/ai-workflow-sprint/` (label “Client Zero (Lab note)” is locked and kept) |

## Mapped to brief v07 section 8, “What Freeman provides”

| # | Freeman provides | Status |
|---|------------------|--------|
| 1 | Approved client logos | **Needed** (grey logo boxes shown) |
| 2 | Real hero frames for Home, area pages, About, and case studies | **Needed** (grey placeholders shown) |
| 3 | Year + role for each case study | **Needed** (lorem ipsum shown) |
| 4 | Any real outcome lines or quotes | **Needed** (lorem ipsum shown) |
| 5 | Confirmation of audit wording, reply line, and retainer terms | Reply line confirmed in the Page Content Structure: “We reply within one business day.” Audit wording given there too. Retainer terms still needed. |
| 6 | Budget ranges | **Needed.** Four ranges called for, no values given. Budget field hidden in production. |
| 7 | Approval of How we use AI and Privacy drafts | How we use AI filled with the four points from the Page Content Structure, section 9 (incl. the locked data line). **Privacy still needed.** |

## Other gaps

| Gap | Where | Slot id(s) |
|-----|-------|------------|
| Includes capsule contents for the six offer cards on each area page | Four area pages | `<area>-offer-1-includes` … `<area>-offer-6-includes` |
| “Often paired with” areas | Four area pages | `<area>-paired` |
| Short intro for Content & Campaigns and Film & Motion | Those two area pages (section omitted) | — |
| Services hub FAQ: question wording and answers for timeline, who does the work, how AI is used, working remotely (only Cost is filled, with the price line) | `/services/` | `services-hub-faq-*` |
| Area page FAQ questions and answers (4–6 per area; only Cost is filled) | Four area pages | `<area>-faq-*` |
| Sprint detail content: Brand Sprint deliverables, AI Workflow timeline, Good fit / Not a fit, ownership wording, FAQ, menu | Sprint detail pages | `brand-sprint-deliverables`, `ai-workflow-sprint-timeline`, `*-good-fit`, `*-not-fit`, `*-ownership`, `*-faq` |
| One concrete founder credit; About founder details | `/`, `/about/` | `home-founder-credit`, `about-founder-credits` |
| About career timeline with real titles; one line on specialists | `/about/` | `about-timeline`, `about-specialists` |
| Privacy policy | `/privacy/` | `privacy-body` |
| Lab finished pieces | `/lab/` | `lab-body` |
| Old Squarespace URLs to redirect | `netlify.toml` | — |
| Open Graph share image | All pages | — |
| Booking card on Contact: omitted because no real calendar link exists | `/contact/` | — |

## Wording differences between the two locked docs (newer Page Content Structure used)

| Sprint | Brief v07 | Page Content Structure (used) |
|--------|-----------|-------------------------------|
| Audit | Free senior review with **a** written fix list and recorded walkthrough. | Free senior review with written fix list and recorded walkthrough. |
| Web Sprint | Landing page in two weeks or up to five pages in four**, live on your domain**. | Landing page in two weeks or up to five pages in four. |
| Film Campaign Sprint | Key art, trailer cutdowns and launch assets **for a film or athlete project**. | Key art, trailer cutdowns and launch assets. |
| Creative Retainer | One request at a time, the same senior eye**, month to month**. | One request at a time, the same senior eye. |

## Notes

- The stray trailing `file_path=...` line has been removed from both docs.
- Detail pages exist only for Brand Sprint and AI Workflow Sprint, per the sitemap.
- Start links use `/contact/?interest=<sprint-slug>`. The sprint select is set to that sprint, and the
  matching locked chip is ticked where there is one (Brand Sprint → Brand Identity, Web Sprint → Web &
  Digital, Pitch Deck Sprint → Pitch deck, Film Campaign Sprint → Film & Motion, AI Workflow Sprint →
  AI for my team). Audit and Creative Retainer have no matching chip, so only the sprint select is set.
