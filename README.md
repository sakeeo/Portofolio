# Portfolio: Muhammad Salim

Personal portfolio site: **https://sakeeo.github.io/Portofolio/**

Static site built with [Astro](https://astro.build) (no client-side JavaScript), deployed to GitHub Pages by GitHub Actions on every push to `master`.

## Edit content

All text lives in [`src/data/profile.ts`](src/data/profile.ts): profile, stats, featured projects, client websites, experience, skills and education. Layout is in `src/pages/index.astro`, styles in `src/styles/global.css`.

Do not add a phone number: the site is public. Do not use the em dash character (U+2014) in any text. `npm run check` fails the build if either appears.

## Run locally

Requires Node.js 18.20+ (CI uses Node 22).

```bash
npm ci
npm run dev      # http://localhost:4321/Portofolio/
npm run build    # output in dist/
npm run check    # post-build checks: internal links, anchors, SEO tags, no phone number
```

## Deploy

`.github/workflows/deploy.yml` builds, runs `npm run check`, and publishes `dist/` to GitHub Pages (Settings → Pages → Source: GitHub Actions).

The site is served from the `/Portofolio` base path. To move it to `https://sakeeo.github.io/` (repo renamed to `sakeeo.github.io`) or a custom domain, set `base: '/'` in `astro.config.mjs` and update `BASE` in `scripts/check-links.mjs` and the sitemap URL in `public/robots.txt`.
