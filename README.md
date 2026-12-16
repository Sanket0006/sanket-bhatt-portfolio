# Sanket Bhatt | Portfolio

A personal portfolio built with Next.js (App Router), TypeScript, Tailwind CSS v4, and Framer Motion. All content lives in plain TypeScript files under `src/content/`. There's no CMS; you edit content by editing those files and pushing to GitHub, and Vercel deploys automatically.

## Tech stack

- **Framework:** Next.js 16 (App Router) + TypeScript
- **Styling:** Tailwind CSS v4, tokens in `src/app/globals.css`, rules in `DESIGN.md`
- **Font:** Schibsted Grotesk via `next/font`
- **Hosting:** Vercel
- No animation, theming or icon libraries. The only client component is the search diagram.

## Project structure

```
DESIGN.md              # the design system: read before changing any style
scripts/make-icons.py  # regenerates favicon.ico + apple-icon.png from the SB mark
src/
  app/
    page.tsx           # the whole site: hero, work, extracurriculars, experience, skills, education, courses, contact
    projects/[slug]/   # case study pages
    archive/           # past terms of ongoing roles (experience entries with archived: true)
    music/             # built but HIDDEN (404) until site.features.music is true
    opengraph-image.tsx # social preview image, generated at build
    icon.svg           # the SB mark
    not-found.tsx      # custom 404 ("Lost in the clouds")
  components/          # Header, Footer, Logo, Section, SearchDiagram, ExternalLink
  content/             # ALL site content, this is what you edit
  lib/cv.ts            # shows the CV link only when public/cv.pdf exists
```

Old routes (`/work`, `/experience`, `/education`, `/skills`, `/contact`, `/about`, `/extras`) permanently redirect to the matching section of the home page (see `next.config.ts`).

## Editing content

| File | What it controls |
|---|---|
| `site.ts` | Name, hero statement, availability line, email, social links, `features` flags |
| `projects.ts` | Case studies. The first one is the lead and gets the full-width band. Each has problem / decision / outcome |
| `experience.ts` | Work history (most recent first). Set `archived: true` on a past term to move it to /archive |
| `skills.ts` | Skill groups |
| `education.ts` | Formal education only (the degree), including the transcript link |
| `extracurriculars.ts` | Clubs and interests (CPC, music, aviation) with their links |
| `courses.ts` | Online courses (CS50x, CS50P) with certificate links |

## Transcript, CV & certificate links

- **CV:** drop it at `public/cv.pdf` and push. The orange "Download CV (PDF)" button and the header CV link appear automatically (checked at build time). Until then the hero shows a transcript link instead.
- **Transcript:** `public/transcript.pdf`.
- **Certificates:** `courses.ts` entries have an optional `certificateUrl`.
- **Project screenshot:** add `image: { src, alt, width, height }` to a project in `projects.ts` and put the file in `public/`.

## Run locally

```bash
npm install
npm run dev
```

Opens at `http://localhost:3000`. Not required day-to-day, the normal workflow is edit, commit, push, and Vercel deploys.

## Deploying to Vercel

- **Framework Preset:** Next.js (should auto-detect)
- **Build command:** `next build` (default)
- No environment variables required.
- Every push to `main` deploys automatically.

## Content checklist (TODO)

- [ ] **CV** → `public/cv.pdf`
- [ ] **ISC** → a before/after screenshot of the homepage, and one sentence on the hardest decision (`projects.ts`)
- [ ] **Construction note** → set `constructionNote` to `""` in `site.ts` when the site is finished
- [ ] **Music** → set `features.music` to `true` in `site.ts` to publish `/music`

## Notes

- Live domain: `https://www.sanketbhatt.com`, used in `src/app/layout.tsx`, `src/app/sitemap.ts`, and `src/app/robots.ts` for SEO/OG metadata.
- The old music-only site (pre-portfolio) is preserved on the `music-site-archive` branch and at the `backup-old-portfolio` tag, untouched.
