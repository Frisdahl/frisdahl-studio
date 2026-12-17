# Frisdahl Studio

The website for Frisdahl Studio, my web design and development studio. Live at [frisdahlstudio.dk](https://frisdahlstudio.dk).

## Stack

- **React 19, TypeScript, Vite** with Tailwind CSS 4
- **GSAP, Lenis and Motion** for scroll and page animation (see [docs/MOTION.md](docs/MOTION.md))
- **Cloudflare Worker** that serves the built site and handles the contact form

## How it works

- **Pages:** home, case studies with detail pages, contact, about and privacy policy (`src/pages`).
- **Contact form:** `POST /api/contact` is handled in [`worker/index.ts`](worker/index.ts). It validates and trims input, rejects bots with a honeypot field, and sends the message through Resend. The Resend key is a Worker secret and never reaches the browser.
- **Images:** `scripts/optimize-images.mjs` runs before every dev and build to produce optimised formats and sizes.
- **SEO:** `scripts/generate-route-pages.mjs` writes a static HTML entry per route after the build, so each page has its own title and meta tags.

## Run locally

```bash
npm install
npm run dev          # Vite dev server
npm run worker:dev   # build, then run the Worker locally with Wrangler
```

Copy `.dev.vars.example` to `.dev.vars` and fill in the Resend values to test the contact form locally.

| Command | What it does |
|---|---|
| `npm run build` | Type-check, build and generate route pages |
| `npm run lint` | ESLint |
| `npm run deploy` | Build and deploy the Worker to Cloudflare |
