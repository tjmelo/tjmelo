# AGENT.md

## Project

This repository contains Thiago Melo's personal portfolio, a single-page React application built with Vite. The page presents profile, selected work, stack, experience, contact details, and a downloadable resume.

## Stack

- React 19 with JSX
- Vite
- Tailwind CSS 4 through `@tailwindcss/vite`
- Lucide React icons
- Static content and assets; no backend or database

## Repository layout

- `src/main.jsx`: application entry point and section composition
- `src/components/Header.jsx`: sticky navigation and mobile menu
- `src/components/Hero.jsx`: hero content and terminal-style visual
- `src/components/Sections.jsx`: work, stack, about, experience, contact, and footer sections
- `src/components/ui.jsx`: shared brand, button, and section-label components
- `src/data/portfolio.js`: portfolio projects, skill groups, and experience records
- `src/style.css`: Tailwind import, theme tokens, global styles, and marquee animation
- `index.html`: document metadata and the React mount point
- `resumes/`: downloadable PDF resume variants
- `images/`: repository imagery, including the README logo
- `vite.config.js`: React and Tailwind Vite plugins

## Working rules

1. Inspect the related component and `src/data/portfolio.js` before changing content.
2. Keep the page as a small, stateless single-page application. Reuse components from `src/components/ui.jsx` before creating another visual primitive.
3. Keep content data in `src/data/portfolio.js` when a section already consumes structured records.
4. Preserve the existing visual language: dark `#333`/ink surfaces, amber and acid accents, restrained borders, bold display typography, monospace labels, and rounded cards.
5. Prefer Tailwind utility classes and theme tokens from `src/style.css`. Add global CSS only for behavior that utilities or the theme block do not express cleanly.
6. Preserve responsive behavior. Every layout change must account for desktop, tablet, and mobile breakpoints already used by the components.
7. Preserve keyboard and screen-reader behavior for links, navigation, and the mobile menu. Use existing `aria-*` attributes and meaningful link labels.
8. Keep external links intentional; do not introduce a backend or environment configuration for a static page.
9. Update `index.html` metadata when changing the site identity or primary description.
10. Do not manually edit `dist/`; it is generated and ignored.
11. Avoid unrelated cleanup, dependency upgrades, or broad formatting changes.

## Commands

Run commands from the repository root:

```bash
yarn install
yarn dev
yarn build
yarn preview
yarn release
```

There is currently no test runner or lint script. The required validation is `yarn build`.

Run `yarn release` from a clean working tree and the `main` branch. `standard-version` uses Conventional Commits to update the package version and `CHANGELOG.md`, then creates a release commit and Git tag. The script then builds the site and publishes `dist/` to the `gh-pages` branch on `origin`.

Enable GitHub Pages once in the repository settings: choose **Deploy from a branch**, select `gh-pages` and `/(root)`. The portfolio is served at `https://tjmelo.github.io/tjmelo/`. After the release deploys, push the release commit and tag with `git push --follow-tags origin main`.

## Change workflow

1. Identify whether the task changes composition, a reusable component, content data, styling, or assets.
2. Read the smallest relevant component and shared files.
3. Make a surgical edit using the existing JSX and Tailwind patterns.
4. Run `yarn build`.
5. Inspect the resulting diff to ensure no generated `dist/` files or unrelated files were added.

## Validation checklist

- `yarn build` exits successfully.
- The page renders at desktop and mobile widths.
- Anchor navigation reaches existing section IDs.
- Mobile navigation opens, closes, and exposes the correct `aria-expanded` state.
- Buttons and contact links retain usable destinations.
- The selected work and experience lists remain complete and correctly ordered.
