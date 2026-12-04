# Content needed before launch

Scaffold of the Astro site against **Website Master Brief v07** (`docs/website-master-brief-v07.md`).
Locked copy is used exactly where the brief gives it. Nothing below has been invented: missing
content is left as a **content slot**.

## How slots work

- **Content slots** (`src/components/ContentSlot.astro`) output an HTML comment
  `<!-- CONTENT SLOT [id]: … -->` in every build, and a visible “Content needed” note **only in `astro dev`**.
- **Image slots** (`src/components/ImageSlot.astro`) are neutral grey panels. The alt-text TODO is in an
  HTML comment; the panel is `aria-hidden` until a real photo is added.
- Empty scaffold blocks that would otherwise show as blank cards/fields in production
  (the six offer cards on area pages, Year/Role on case studies, the Budget field on Contact)
  carry the `dev-only` class and are hidden in production builds.
- **Launch gates (brief section 7)** forbid placeholders in production. Every page is therefore
  marked `noindex` (`<meta name="robots" content="noindex">`). Remove `noindex` from a page only
  once its slots are filled. Also set the production domain in `astro.config.mjs` (`site` /
  `SITE_URL`) so canonical and Open Graph URLs become absolute.
- The Netlify contact form has not been tested end to end; confirm it sends after the first deploy
  (launch gate: no form that does not send).

## Mapped to brief section 8, “What Freeman provides”

| # | Freeman provides (section 8) | Where it is needed | Slot id(s) |
|---|------------------------------|--------------------|------------|
| 1 | Approved client logos | Not placed yet; no logo strip in the scaffold | — |
| 2 | Real hero frames for Home, area pages, About, and case studies | `/`, `/services/[area]/` (case-study hero), `/about/` (Wyoming photography hero), `/work/[project]/`, sprint detail pages | `home-hero`, `brand-identity-case-hero`, `web-digital-case-hero`, `content-campaigns-case-hero`, `film-motion-case-hero`, `about-hero`, `ironwood-homes-hero`, `mountain-mind-project-hero`, `asymbol-hero`, `jeremy-jones-deeper-hero`, `home-work-*`, `work-*`, `brand-sprint-hero`, `ai-workflow-sprint-hero` |
| 3 | Year + role for each case study | `/work/ironwood-homes/`, `/work/mountain-mind-project/`, `/work/asymbol/`, `/work/jeremy-jones-deeper/` (fields `year` / `role` in `src/data/projects.ts`) | `*-year`, `*-role` |
| 4 | Any real outcome lines or quotes | Case-study pages; Proof section on sprint detail pages | `*-story`, `brand-sprint-proof`, `ai-workflow-sprint-proof` |
| 5 | Confirmation of audit wording, reply line, and retainer terms | Audit card on `/contact/`; reply line on `/contact/`; Creative Retainer card on `/sprints/` | `contact-audit-wording`, `contact-reply-line` |
| 6 | Budget ranges | Budget question on `/contact/` | `contact-budget` |
| 7 | Approval of How we use AI and Privacy drafts | `/how-we-use-ai/`, `/privacy/` | `how-we-use-ai-body`, `privacy-body` |

## Other gaps (not listed in section 8, still needed)

| Gap | Where | Slot id(s) |
|-----|-------|------------|
| Six offer cards per area (title, line, Includes capsules) | `/services/brand-identity/`, `/services/web-digital/`, `/services/content-campaigns/`, `/services/film-motion/` | `<area>-offer-1` … `<area>-offer-6` |
| FAQ questions and answers | Area pages; Services hub (five questions); sprint detail pages | `<area>-faq`, `services-hub-faq-1` … `services-hub-faq-5`, `brand-sprint-faq`, `ai-workflow-sprint-faq` |
| “How to work with us” process steps (dark band) | `/` | `home-how-to-work` |
| Sprint deliverables beyond the locked AI Workflow list | `/sprints/brand-sprint/` | `brand-sprint-deliverables` |
| Day/week timeline with decision points | `/sprints/ai-workflow-sprint/` (Brand Sprint shows only the locked Day 3 / Day 10 points) | `ai-workflow-sprint-timeline` |
| Good fit / Not a fit criteria | Both sprint detail pages | `*-good-fit`, `*-not-fit` |
| Approved wording for ownership, recorded walkthrough, 30-day fixes | Both sprint detail pages (the three labels come from the template outline in section 4) | `*-ownership` |
| Menu of choices, if any exist | Sprint detail pages (section omitted when no menu data) | — |
| Career timeline with real titles | `/about/` | `about-timeline` |
| Lab content | `/lab/` | `lab-body` |
| Production domain | `astro.config.mjs` | — |
| Open Graph share image | All pages (none set) | — |

## Notes

- The uploaded brief ends with a stray line: `file_path="/workspace/artifacts/Website-Master-Brief-v07-Dunn-Creative.md"`. It was left as uploaded.
- Detail pages exist only for Brand Sprint and AI Workflow Sprint, per the sitemap. The other five
  offers appear as cards on `/sprints/`.
