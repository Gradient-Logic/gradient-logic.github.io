# AGENTS.md

## Cursor Cloud specific instructions

This repo is a single static frontend: the **Gradient Logic** marketing site (Vite 8 + React 19 + TypeScript, vanilla CSS, deployed as static files to GitHub Pages). There is no backend, database, or other service in this repo. The only runnable service is the Vite dev server.

- Node 22 is expected (CI uses Node 22; Vite 8 requires Node 20.19+ or 22.12+). The dependency install (`npm ci`) runs automatically on startup via the update script.
- Standard commands are defined in `package.json` scripts; use those rather than duplicating them:
  - `npm run dev` — Vite dev server on `http://localhost:5173` (does not print a URL until ready; use `--host` to expose on the network).
  - `npm run lint` — TypeScript typecheck only (`tsc --noEmit`); there is no ESLint.
  - `npm run build` — runs `tsc --noEmit` then `vite build` into `dist/`. The "chunks larger than 500 kB" warning (from the `SharedCanvas`/three.js bundle) is expected and not an error.
  - `npm run preview` — serves the built `dist/` (default port `4173`).
- There is **no automated test suite** (no Vitest/Jest/Playwright). "Testing" means manual browser verification of the static site.
- The site renders a Three.js/WebGL scroll experience and has an EN/EL (English/Greek) locale toggle in the header that is UI-only. All copy lives in `src/content.ts`.
- `seoPrerenderPlugin.ts` injects a static English HTML shell + JSON-LD into `index.html` at build time, so the built `dist/index.html` differs from the dev HTML. This is intentional.
- Optional env vars (site works without them): `VITE_GA_ID` (GA4 measurement ID) and `VITE_WEBMCP_ORIGIN_TRIAL` (Chrome WebMCP origin trial token). WebMCP tools only activate in Chrome with WebMCP enabled.
