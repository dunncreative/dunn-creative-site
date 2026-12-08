# Design system

Layout, type, spacing, header, buttons and rounded panels follow the structure of the reference site
(https://dunncreative.netlify.app, its `a.css` “Direction A master template”). **Only structure and styling
came from it.** Its copy, photography and case-study content were not used.

## Tokens (`src/styles/global.css`)

| Token | Value |
| --- | --- |
| Ink / white | `#0b0c0d` / `#ffffff` |
| Grey card / well / rules | `#f4f4f3` / `#f2f2f0` / `#e6e6e3` (field and capsule borders `#dcdcd9`) |
| Secondary text | `#6b6e72` on light, `#b9bbbe` on black |
| Teal | `#1aa6aa` for buttons and numbers on black; `#10777a` for small teal text on light |
| Placeholder grey | `#d8d8d6` (home hero image placeholder `#8e9094` under the gradient) |
| Fonts | Inter variable (opsz + wght), self-hosted; Instrument Serif italic, self-hosted (one accent phrase on the Home and Sprints hero) |
| Body | 17px / 1.55, weight 400 |
| Headlines | Inter weight 300, `opsz` 32, letter-spacing -0.035em. H1 `clamp(44px, 6.2vw, 92px)` / 0.98 (Home 46–100px). H2 `clamp(40px, 4.6vw, 64px)` / 1.02 (36–56px in dark panels). H3 30px / 1.1, weight 400 |
| Eyebrow | 13px, uppercase, +0.08em, secondary grey |
| Max width / gutter | 1280px / `clamp(20px, 4vw, 48px)` |
| Radius | panel 20px, media 16px, button 10px, pill 999px, services cards 24px, header pill 14px (12px on phones) |
| Spacing | 8, 12, 20, 28, 40, 48, 72, 96px. Sections have 72px top padding |
| Buttons | 48px tall, 10px radius, 15px type. Primary teal with ink text. Secondary is an outline (ink on light, white on dark) |
| Shadows | Only the floating header pill and the phone menu panel |

## Rules

- **No full-bleed areas.** Heroes, dark bands, the closing CTA, cards and image placeholders all sit inside the inset container
  with rounded corners. The footer is inset with hairline rules.
- **Header:** logo and nav on white at the top, outlined “Let’s talk” on the right. After 40px of scroll the logo and nav sit in a
  frosted pill and the CTA becomes a black pill. On phones the nav collapses into a Menu button.
- **Accessibility:** skip link, visible focus rings (ink on light, white on dark), `aria-current` on the active nav item, and a
  Menu button with `aria-expanded` and `aria-controls`. Escape, link clicks and outside clicks close the menu. Reduced-motion is respected.
  axe-core (WCAG 2 A/AA) reports no violations on any page at 1440px and 390px.

## Assets taken from the reference

- `public/brand/dunn-creative-logo.png`: the Dunn Creative mark and wordmark, from
  `https://dunncreative.netlify.app/v2/assets/dunn-creative-logo-black.png`. The reference has only PNG, not SVG.
- `public/favicon-32.png` and `public/apple-touch-icon.png`: the same mark, from `/favicon-32.png` and `/apple-touch-icon.png`.
- `public/fonts/inter-latin-opsz-normal.woff2` (Inter) and `public/fonts/instrument-serif-latin-400-italic.woff2`
  (Instrument Serif). Both are SIL Open Font License families.

## Differences from the reference

- The phone menu is a button with `aria-expanded` (the reference uses `<details>`).
- Not brought over: its imagery, copy, client names, the “held” chips and the mobile sticky CTA.
- The reference’s second hero button (“Get a free audit”) on the closing CTA is not added: our closing CTA keeps the locked single “Let’s talk”.
- The footer columns are “Pages / More / Contact” with our own links. No email address is shown.
