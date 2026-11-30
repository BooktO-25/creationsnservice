# G Creations & Service — Website

Single-page website for **G Creations & Service** (home interiors). Plain HTML/CSS/JS, no build step.

## What's inside
- `index.html` — the whole site (styles + script inline)
- `assets/logo.png`, `assets/icon.png` — brand logo (transparent)

## WhatsApp lead flow
Customers pick their home type, spaces, finish, style and timeline in **Plan your home**, add name + mobile, and tap **Send on WhatsApp**. The site opens WhatsApp with a pre-filled message (all selections + budget estimate) addressed to the business number.

## Before going live — edit these in `index.html`
1. `WA_NUMBER` (top of the `<script>`) — business WhatsApp number, e.g. `919XXXXXXXXX` (country code, no `+`).
2. Phone, email and studio address in the **Visit or reach us** section.
3. Sample prices in `scope` / `tiers` (plan builder) and payment percentages in `flow`.
4. Social links in the footer.

## Live site
**Vercel:** https://creationsnservice.vercel.app — auto-deploys on every push to `main` (Vercel project `creationsnservice`, team `spaceq1`). Pull requests / other branches get preview URLs.

## Deploy (GitHub Pages, optional)
Settings → Pages → Source: *Deploy from a branch* → `main` / root. Add a `CNAME` file for a custom domain.
