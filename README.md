# CalhounHosting Panel

One Astro app for the CalhounHosting client area and control panel, one login.
Built from the Figma file "CalhounHosting — Client Area & Control Panel".

Example customer throughout: Richelle's Bookstore (fictional), Growth $10/mo,
richellesbookstore.com.

## What it is

- **Client area:** Overview (`/`), Services (`/services`), Invoices (`/invoices`), Support (`/support`)
- **Control panel:** Panel overview (`/panel`), Deploy (`/deploy` — Source, Build, Domain & env, Review & launch, plus empty and live states), Domains (`/domains` — empty state through live, nameservers, verification)
- **Auth:** Login (`/login`), Register (`/register` — first name, last name, password only; no email), Forgot password (`/forgot-password` — support-assisted reset, same day including weekends and holidays; no reset link)
- **Purchase:** Choose plan (`/purchase`), Checkout (`/purchase/checkout` — Stripe card UI + Link), Confirmation (`/purchase/confirmation`)
- **Settings:** (`/settings` — Profile, Password, Plan, Billing)
- Static output (`output: "static"` in `astro.config.mjs`), Astro 7
- Self-hosted fonts (Manrope 400/500 + Pinyon Script, preloaded in the layout head). No Google Fonts at runtime.
- Design: off-white `#faf6ee` background, ink `#17130c`, deep green `#2e5e4e` accent. Body 16px desktop / 14px mobile. No pill navs.

## Status — front-end only

This is a static front end. Nothing is wired up: buttons and forms do not
submit, the drawer is a static open-state page, the deploy log is a static block. No backend, no real auth, no live Stripe charges.
All plans, invoices, and usage numbers are fictional example data. The account
menu in the top bar is a CSS-only toggle (checkbox hack) — no JavaScript.

## Plans

- Starter $5/mo: 5 sites, 25 GB, email, nightly backups
- Growth $10/mo: 10 sites, 50 GB, staging, one-click restore, automated WordPress/plugin updates
- Pro $15/mo: unlimited sites, 100 GB, priority support, monthly performance and uptime report, optional public uptime page
- No prepay. Same price every month.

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

Serves the static build on port 3000 via nginx (see `nginx.conf` for security
headers). Multi-stage build: `node:22-alpine` builds, `nginx:alpine` serves.
Deployed through OpenShip on the CalhounHosting node; public URL is
https://my.calhounhosting.com/ (DNS + cert managed via Cloudflare/OpenShip).
