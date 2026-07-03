# Termination Site — Design Spec

**Date:** 2026-07-03
**Repo:** https://github.com/Atharv-Shukla-987/termination-site/
**Stack:** React 19 + Vite 7 + Tailwind CSS v4 (already in place)

## Goal
Turn the rough placeholder site into a stunning, single-page landing experience for
**Termination** — a Hack Club YSWS where teens design & build combat robots and fight
them IRL at a robowar in India. Theme: **factory / combat arena**.

## Direction (decided)
- **Single-page vertical scroll** landing, following the polished HC YSWS pattern
  (Highway, Boba): Hero → How it works → Screws & Bolts + Tiers → FAQ → Footer/Contact.
  Nav links smooth-scroll to sections.
- **Gritty industrial aesthetic** on the existing palette: maroon `#220707`, blood
  `#700404`, creame `#EDD9CC`, ink `#080808`, plus an ember/weld accent `#ff6a00`.
  Blueprint grid, hazard stripes, riveted metal panels, weld-glow, scanlines,
  target-lock cursor (existing `TargetCursor`).
- **Hero visual:** CSS/SVG-driven (animated hazard stripes, glowing title, robot
  silhouette, spark/ember particles). The real `robo.glb` (36 MB) is deferred — it must
  be compressed (Draco/meshopt to ~1–3 MB) before use, so it is out of scope for v1 to
  keep the site fast.

## Sections
1. **Nav** (sticky, blurred): HC logo, anchor links (How it works, Rewards, FAQ), RSVP button.
2. **Hero**: "TERMINATION" wordmark, tagline "Build a robot. Enter the arena.", short
   description, RSVP CTA (→ rsvp.hackclub.community/termination), "Coming Soon" tag,
   animated robot/spark backdrop.
3. **Hazard marquee**: scrolling stripe ("FREE · BUILD · FIGHT · WIN · …").
4. **How it works**: 5 numbered steps (Pitch → Design & document → Earn Screws →
   Get funding & build IRL → Earn Bolts & redeem), as metal cards.
5. **Screws & Bolts (Rewards)**: explainer of the two currencies + the tier table
   (T1 6.5, T2 5, T3 3.5 for Screws/hr and Bolts/hr), 1S = $1, 8B = $8 stipend.
6. **FAQ**: accordion built from the provided FAQ content (General, How it works,
   Currency & Funding, The Shop).
7. **Footer / Contact**: RSVP, join #termination on Hack Club Slack, Hack Club link,
   non-profit note, credit.

## Component structure (`src/`)
- `index.css` — design tokens (@theme), fonts, base, utilities, keyframes.
- `App.jsx` — renders the single-page layout + one global `TargetCursor`.
- `Pages/Home.jsx` — composes all sections.
- `Components/` — `Nav.jsx`, `Hero.jsx`, `HazardStripe.jsx`, `HowItWorks.jsx`,
  `Rewards.jsx`, `Faq.jsx`, `Footer.jsx`, `Bg.jsx`, `TargetCursor.jsx` (kept),
  `SectionHeading.jsx` (shared).
- `data/` — `faqs.js`, `steps.js`, `tiers.js` (content separated from markup).

## Fixes folded in
- Replace global `* { color: #700404 }` with a readable base (creame on dark).
- Fix asset paths: `/hclogo.png`, `/logo.png`, fonts at `/karma/...` (not `../public/...`).
- Render `TargetCursor` once globally (currently duplicated in Nav + Home).
- Add `.gitignore` and untrack `node_modules/` and `dist/` (currently committed).
- Fix `index.html` favicon path + title.
- Remove now-unused `Pages/Faqs.jsx`, `Pages/Contact.jsx` (folded into sections).

## Non-goals (v1)
- Loading the 36 MB 3D model (needs compression first).
- Backend/forms (RSVP is an external link).
- Team-signup / shop flows (marked TBD in the program itself).

## Success criteria
- Loads fast, looks polished and on-theme, fully responsive, content accurate to the
  program, no console errors, `npm run build` succeeds.
