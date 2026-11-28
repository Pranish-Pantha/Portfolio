# pranishpantha.me

Personal site built with [Astro](https://astro.build) and deployed to GitHub Pages.

## Develop

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
npm run preview  # serve the production build
```

## Edit content

| What | Where |
| --- | --- |
| Intro text, skills, social links | `src/data/site.ts` (bio sentence lives in `src/pages/index.astro`) |
| Projects | `src/data/projects.ts` + screenshot in `src/assets/` |
| Blog posts | Markdown files in `src/content/blog/` |
| Colors, fonts, spacing | `src/styles/global.css` |

### Blog

Add `src/content/blog/<slug>.md` with this frontmatter:

```yaml
---
title: 'Post title'
description: 'One sentence for the post list and link previews.'
pubDate: 2026-12-01
draft: false
---
```

Posts with `draft: true` only appear in `npm run dev`. The Blog link, home-page section and RSS link stay hidden until at least one post is published. `src/content/blog/example-post.md` is a draft template; delete it whenever.

## Deploy

Every push to `main` builds and deploys via `.github/workflows/deploy.yml`. The repo's Pages source must be set to **GitHub Actions** (Settings → Pages → Build and deployment → Source).
