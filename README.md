<div align="center">
  <img src="./public/icon.png" alt="Arctri logo" width="88" />

  # Arctri Website
  **The official landing and download experience for an AI agent-first terminal.**

  [![Vue](https://img.shields.io/badge/Vue-3-42B883?logo=vuedotjs&logoColor=white)](https://vuejs.org/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
  [![Tailwind](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
  [![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev/)

  [Website Repository](https://github.com/7sadakonr/WebPageArctri) · [Arctri Application](https://github.com/7sadakonr/Arctri) · [App Releases](https://github.com/7sadakonr/Arctri/releases)
</div>

## Overview

**Arctri Website** is a responsive marketing and download website for [Arctri](https://github.com/7sadakonr/Arctri), a terminal designed around AI coding-agent workflows. Built with **Vue 3, TypeScript, Vite, and Tailwind CSS**, the site presents the product, demonstrates its UI, and serves platform-specific installers.

> This repository contains **the website**, not the Arctri desktop terminal's application source code.

## Features

- **Product landing page** with hero, feature grid, agent overview, FAQ, and download section.
- **Interactive terminal mockup** demonstrating the product interface.
- **Bilingual content** in English and Thai using Vue I18n.
- **Platform-specific downloads** for Windows x64, macOS Apple Silicon, and macOS Intel when builds are available.
- **Latest release from GitHub**: the download buttons always show the newest version and installers.
- **Responsive layout** built with Tailwind CSS.

## Tech Stack

| Technology | Usage |
| --- | --- |
| Vue 3 | Component-based interface |
| TypeScript | Typed application logic |
| Vite 8 | Development and production build |
| Tailwind CSS 4 | Styling and responsive layout |
| Vue I18n | English and Thai localization |
| Lucide Vue Next | Icons |
| Vercel Functions | Latest-release lookup and admin API |

## Architecture

```mermaid
flowchart LR
    A[Arctri GitHub Releases] --> B["/api/release"]
    B --> C[Vue website]
    C --> D[Platform-specific download links]
    D --> A
```

The site calls `/api/release` (`api/release.ts`), which returns the newest non-draft GitHub release, pre-releases included, cached at Vercel's edge for 5 minutes. A download link appears only when that release has the platform's installer. Publishing a release on GitHub is all it takes to update the site.

`npm run dev` does not serve `/api`; use `vercel dev` to see the download links locally.

## Local Development

**Requirements:** Node.js compatible with Vite 8 and npm.

```bash
git clone https://github.com/7sadakonr/WebPageArctri.git
cd WebPageArctri
npm install
npm run dev
```

### Production Build

```bash
npm run build      # Vue type-check + Vite build
npm run preview    # Preview production build
```

Output: `dist/`.

## Admin Analytics (`/admin`)

A password-protected dashboard at `/admin` shows page visits (Vercel Web Analytics) and release download counts (GitHub). Design: `docs/superpowers/specs/2026-11-11-admin-analytics-design.md`.

Set these in the Vercel project's environment variables (server-side only, **never** `VITE_*`):

| Variable | Purpose |
| --- | --- |
| `ADMIN_PASSWORD` | Shared dashboard password |
| `ADMIN_SESSION_SECRET` | Long random string used to sign the 12-hour session cookie |
| `VERCEL_ACCESS_TOKEN` | Vercel token (scope: the team that owns this project) used to query Web Analytics |
| `VERCEL_PROJECT_ID` | This project's ID (Project Settings → General) |
| `VERCEL_TEAM_ID` | Optional, if the project belongs to a team |
| `GITHUB_TOKEN` | Optional, raises the GitHub API rate limit |

One-time setup in the Vercel dashboard:

1. Enable **Web Analytics** for the project (data starts accumulating after the next deploy).
2. Add a Firewall rate-limit rule for `/api/admin/login` (about 5 requests per minute per IP) to slow down password guessing.

The dashboard also compares visits with the previous period of the same length.

Notes: visit counts are lower bounds (ad-blockers hide some visits). Clicks on the website download buttons are **not** counted because querying custom events needs a Vercel Pro plan; the downloads table shows GitHub's own all-time counts only. Run `npm test` for the test suite and `npm run typecheck:api` for the serverless functions.

## SEO

`index.html` carries the static metadata (title, description, Open Graph, Twitter card, JSON-LD `SoftwareApplication`) with `__SITE_URL__` placeholders. The `vite/seo.ts` plugin fills them at build time and emits `robots.txt` and `sitemap.xml`. The site origin is `SITE_URL`, else Vercel's `VERCEL_PROJECT_PRODUCTION_URL`, else `https://arctri-website.vercel.app`, so moving to a custom domain needs no code change. `/admin` and `/api/*` are kept out of search with `X-Robots-Tag: noindex` (see `vercel.json`) and `robots.txt`. After deploying, check the result with `curl -s <site> | grep -E "canonical|og:|ld\+json"`, Google's Rich Results Test and Search Console.

## Project Structure

```text
WebPageArctri/
├── src/
│   ├── components/           # Landing page and terminal mockup
│   ├── composables/          # Latest release and OS detection
│   ├── admin/                # /admin dashboard (lazy-loaded)
│   ├── i18n/                 # English / Thai translations
│   ├── config.ts             # Repository configuration
│   └── App.vue               # Page composition
├── vite/                     # Build-time SEO plugin (canonical, robots.txt, sitemap)
├── api/                      # Vercel Functions (latest release, /admin)
├── public/                   # Branding assets
└── vite.config.ts            # Vite configuration
```

## Deployment

Build and deploy the `dist/` folder to Vercel or another static host. The `/api` functions need Vercel (or an equivalent serverless host).

## License

See the [LICENSE](LICENSE) file.

---

<div align="center">Part of the <a href="https://github.com/7sadakonr/Arctri">Arctri</a> project.</div>
