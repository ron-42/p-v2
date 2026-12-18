# Ronak Bhalgami — Portfolio

A minimal, typography-driven personal site. Content-first, dark-by-default,
with a light/dark toggle. Prerendered to static HTML.

## Tech

- **Vite + React + TypeScript**
- **Tailwind CSS v4** (`@tailwindcss/vite`), class-based dark mode
- **react-router-dom** — routes: `/`, `/writing`, `/writing/:slug`, `/reading`, `/reading/:slug`, `/gallery`
- **react-markdown + remark-gfm** for rendering markdown bodies
- **front-matter** for parsing frontmatter from raw markdown
- **import.meta.glob** for build-time loading of content and images

## Develop

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build to dist/
npm run preview  # preview the production build
npm run lint
```

## Adding content

### Writing

Drop a markdown file in `src/content/writing/`. Frontmatter:

```md
---
title: My Post Title
date: 2026-06-14
summary: One or two line summary shown in the index.
tags: [optional, tags]
---

Body in **markdown**.
```

The slug is derived from the filename. The index sorts by `date` descending.
No registration step — add the file and rebuild.

### Reading

One markdown file per book in `src/content/books/`. Frontmatter:

```md
---
title: Book Title
author: Author Name
cover: cover.svg        # filename of an image in src/assets/books/
dateRead: 2025-11-02    # optional
rating: 5               # optional, 0–5
---

Your personal notes / summary in markdown.
```

Cover images go in `src/assets/books/` and are referenced by filename.

### Gallery

Drop images into `src/assets/photos/` (`png`, `jpg`, `jpeg`, `webp`, `avif`,
`svg`). They appear in the grid automatically. Optional
captions live in `src/content/photos/captions.ts` as a filename → caption map,
which also sets the order.

For a faster grid, add a square thumbnail (640px) with the same name at
`src/assets/photos/thumbs/<name>.webp`. Without one, the full photo is used.

### Résumé

The home page Résumé link points to an external URL set in
`src/data/resume.ts` (`connect.resume`). Update it to change the target.

## SEO

`npm run build` prerenders every page to static HTML (`scripts/prerender.mjs`).
Titles, descriptions and structured data live in `src/lib/seo.ts`.

Canonical URLs, `sitemap.xml` and the share image need the site's address. On
Vercel the production domain is picked up automatically; elsewhere build with
`SITE_URL=https://example.com npm run build`.

## Deploy

Static site: deploy `dist/` to any static host that serves `/projects` from
`projects.html` and unknown URLs from `404.html`. Redirects for old URLs are
included for Vercel (`vercel.json`) and Netlify (`public/_redirects`).
