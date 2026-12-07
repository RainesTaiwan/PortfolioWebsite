# Portfolio + Road to an Offer

Static site built with **Astro** (SSG) and **Vue islands**, hosted on **Azure Static Web Apps**.

## Why this architecture

The site is mostly content: a portfolio, a learning map, LeetCode notes and a pitfalls log.
Content like that should be HTML on arrival, not something JavaScript builds in the browser:

| Need | How it is met |
|---|---|
| Link previews (LinkedIn, Slack, LINE) | Every page is pre-rendered with its own `<title>`, description, `og:*` tags and a 1200×630 `og:image` generated at build time (`src/pages/og/[...slug].png.ts`, satori + resvg). |
| Search engines / no-JS readers | All text is in the static HTML. `sitemap-index.xml` lists every page with `hreflang` alternates. |
| Interactivity where it matters | Only the step-by-step player, flashcards and interview deck ship JavaScript, as Vue islands (`client:visible` / `client:only`). Each problem page lazy-loads just its own step module. |
| Two languages | English at `/…`, Traditional Chinese at `/zh/…` — both fully rendered, linked with `hreflang`. |
| Clean URLs | `trailingSlash: "never"` in `staticwebapp.config.json`; real 404s via `404.html`; old `.html` / `#/` URLs redirect. |

## Layout

```
content/              single source of the learning content (also the PKM AI demo corpus)
src/pages/            routes; [...lang] renders each page for en and zh
src/components/       static .astro components (zero JS)
src/islands/          interactive Vue components
src/leetcode/steps/   step generators that execute each algorithm
src/site.js           public origin (change when the custom domain is live)
```

## Commands

```
npm ci
npm run dev       # local dev server
npm run build     # astro check (types) + static build to dist/
npm run preview   # serve dist/
```

Requires Node ≥ 22.23. CI builds with GitHub Actions and uploads `dist/` to Azure Static Web Apps.
