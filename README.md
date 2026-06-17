# Leo Zhang — Portfolio

Personal portfolio site. Flat + Apple "Liquid Glass" aesthetic, blue accent, light/dark themes.

Built with **Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4**.

## Features

- **Liquid glass** UI — SVG displacement refraction via `backdrop-filter`, crisp specular edges
- **Light / dark** toggle — persisted to `localStorage`, no flash on load, follows system preference
- **Adaptive project cards** — in-site `<iframe>` live preview when a `liveUrl` is set, otherwise a source link or a status note
- **Dynamic background** — pointer/scroll parallax orbs + drifting particles
- **Motion** — scroll reveals, nav scrollspy, animated gradient name, magnetic buttons
- **Accessible** — respects `prefers-reduced-motion` / `prefers-reduced-transparency`; content stays visible without JS

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Customize

- `app/data/site.ts` — name, role, tagline, email, socials, nav
- `app/data/projects.ts` — projects (title, description, tags, `repoUrl`, `liveUrl`, `image`)
- Theme color — `--accent` in `app/globals.css`
- Project cover images — `public/projects/`

To enable a project's **in-site live preview**, deploy it and set its `liveUrl` in `projects.ts` (the target must allow being embedded in an iframe — for your own apps, set `Content-Security-Policy: frame-ancestors`).

## Deploy

Zero-config on [Vercel](https://vercel.com): import this repo → Deploy.
