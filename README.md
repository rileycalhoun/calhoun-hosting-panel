# CalhounHosting Panel

One Astro app for the CalhounHosting client area and control panel, one login.
Billing, services, invoices, support, site overview, app installer, Node.js/Python
deploys, and DNS — all in one place.

Example customer throughout: Maya's Bakery (fictional), Growth $10/mo,
mayasbakery.com, WordPress 6.7, staging ready, nightly backups, 6 mailboxes.

## What it is

- **Client area:** Overview (`/`), Services (`/services`), Invoices (`/invoices`), Support (`/support`)
- **Control panel:** Site overview (`/panel`), App Installer (`/installer`), Deploy a project (`/deploy`), DNS (`/dns`)
- Static output (`output: "static"` in `astro.config.mjs`), Astro 7
- Self-hosted fonts (Manrope + Pinyon Script, preloaded in the layout head). No Google Fonts at runtime.
- Design: off-white `#faf6ee` background, ink `#17130c`, deep green `#2e5e4e` accent.

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # static build to dist/
npm run preview  # serve the build locally
```

## Docker

```bash
docker compose up --build
```

Serves the static build on port 80 via nginx (see `nginx.conf` for security
headers). Multi-stage build: `node:20-alpine` builds, `nginx:alpine` serves.

## Demo status — no live backend yet

Everything interactive is front-end only and clearly labelled in the UI:

- **Installer wizard:** 3 steps (where, site details, review) with a fake
  progress checklist ending in a "site is live" state. Installs nothing.
- **Restore buttons:** show a "Restore queued" state client-side. Nothing is restored.
- **Deploy page:** repo connect / upload forms and a fake build log. Nothing deploys.
- **Support form:** shows a confirmation state. No ticket is sent.
- **Search boxes** (installer catalog, services list) filter client-side with a ~200ms debounce.
- **Skeleton screens:** overview cards on `/` and `/panel` render a shimmer first, then swap in content on load.
- All plans, invoices, mailboxes, and usage numbers are made-up example data.

## Plans

- Starter $5/mo: 5 sites, 25 GB, email, nightly backups
- Growth $10/mo: 10 sites, 50 GB, staging, one-click restore, automated WordPress/plugin updates
- Pro $15/mo: unlimited sites, 100 GB, priority email support, monthly performance/uptime report, optional public uptime page
