# Sunday Alabi — Portfolio

Personal portfolio built with **React + TypeScript + Tailwind CSS v4** (Vite).

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build     # outputs to dist/
npm run preview   # serve the production build
```

## Deploy (GitHub Pages)

```bash
npm run deploy    # builds and pushes dist/ to the gh-pages branch
```

GitHub Pages serves the `gh-pages` branch (Settings → Pages → Branch: gh-pages, / root).
`vite.config.ts` uses `base: './'`, so the build works at `/myPortfolio/` or any static host.

## Editing content

All text, links, projects, tech stack, experience and education live in
`src/data/profile.ts`. Images are in `public/images`, tech icons in `public/icons`,
and the CV is served from `public/Sunday_Alabi_CV.pdf`.

## Structure

- `src/components/Header.tsx` — floating pill header (local time, CV, Contact, mobile menu)
- `src/components/SideNav.tsx` — sticky section nav + socials (desktop)
- `src/components/About.tsx` — bento-grid intro
- `src/components/Sections.tsx` — Projects, Tech stack, Experience, My story, Contact, Footer
- `src/hooks/useScroll.ts` — active-section tracking, reveal-on-scroll, live clock
