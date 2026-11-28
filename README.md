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

Posts with `draft: true` only appear in `npm run dev`. The Blog link and home-page section stay hidden until at least one post is published.

For a post published elsewhere, add `externalUrl` (and optionally `publisher`) to the frontmatter and leave the body empty. It's listed like any other post but links out instead of getting its own page; see `src/content/blog/roblox-cache-1-38b-qps.md`. While that is the only post, the header's Blog link goes straight to it.

## Deploy

Every push to `main` builds and deploys via `.github/workflows/deploy.yml`. The repo's Pages source must be set to **GitHub Actions** (Settings → Pages → Build and deployment → Source).
