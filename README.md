# Storfolio

Personal portfolio site — a project catalog styled like a store front. Built
with Next.js 16 (App Router), TypeScript and Tailwind CSS 4.

## Structure

- `src/lib/projects.ts` — all project content (copy, tech stack, screenshots,
  links). Add a project by adding an entry here; `/projects/[slug]` picks it
  up automatically via `generateStaticParams`.
- `src/app/page.tsx` — home page (hero, featured work, about).
- `src/app/projects/page.tsx` — full project catalog.
- `src/app/projects/[slug]/page.tsx` — project case-study page.
- `src/components/` — `Nav`, `Footer`, `ProjectCard`, `StatusPill`.
- `public/images/<project>/` — screenshots and assets per project.

## Commands

```bash
npm run dev     # local dev server at localhost:3000
npm run build   # production build
npm run start   # run the production build
npm run lint    # eslint
```

## Adding a project

Add an object to the `projects` array in `src/lib/projects.ts`, drop its
screenshots in `public/images/<slug>/`, and reference them from `cover` and
`gallery`. Leave `cover: ""` and `gallery: []` for projects without visuals
yet — the project card falls back to a name-on-gradient placeholder and the
detail page skips the screenshot section.
