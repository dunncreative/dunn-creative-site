# Dunn Creative website

Astro scaffold of the Dunn Creative website, built to two joint locked references: **Website Master Brief v07** (`docs/website-master-brief-v07.md`)
and the **Master Website Page Content Structure** (`docs/page-content-structure.md`, Dec 4, 2026).

## Stack

- Astro (static output, trailing slashes), no UI framework.
- Netlify: `netlify.toml` runs `npm run build` and publishes `dist`. It also holds the 301 redirects
  marketing-creative → `/services/content-campaigns/` and ai-for-teams → `/sprints/ai-workflow-sprint/`.

## Commands

```bash
npm install
npm run dev      # local dev; content-slot notes are visible here
npm run build    # static build to dist/
npm run preview
```

## Structure

- `src/layouts/BaseLayout.astro`: SEO (title, description, canonical, Open Graph, favicon), header, footer.
- `src/components/`: Header, Footer, ClosingCTA (locked site-wide CTA), SprintPage (10-section
  productized sprint template), SprintCard, AreaCard, ContentSlot, ImageSlot.
- `src/data/`: `site.ts` (locked site-wide copy), `areas.ts` (four areas), `sprints.ts` (seven sprints),
  `projects.ts` (four case studies).
- `src/pages/`: every route in brief section 5.
- `docs/CONTENT-NEEDED.md`: every missing content slot, mapped to brief section 8.

## Before launch

All pages are `noindex` while content slots are unfilled. See `docs/CONTENT-NEEDED.md`.
