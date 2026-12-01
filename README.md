# Vijaya Tech Solutions: landing page

Vite + React + Framer Motion. Single page, English and Tamil.

## Run locally
    npm install
    npm run dev

## Before going live (src/config.js)
- `email`: your Gmail address
- `phoneDisplay` and `whatsapp`: your mobile number (WhatsApp links use `whatsapp`, digits only with 91)

All page text (English + Tamil) is in `src/content.js`.

## Deploy on GitHub Pages
1. Create a GitHub repo and push this folder to the `main` branch.
   - Repo named `<username>.github.io` gives the clean URL `https://<username>.github.io/`.
   - Any other repo name gives `https://<username>.github.io/<repo>/`.
2. Repo Settings > Pages > Source: **GitHub Actions**.
3. Every push to `main` builds and deploys (`.github/workflows/deploy.yml`).

The workflow sets the site URL and base path automatically. Canonical link, social preview
tags, structured data, `sitemap.xml` and `robots.txt` are all generated from it.

## After the first deploy
- Add the live URL in Google Search Console (URL-prefix property) and submit `sitemap.xml`.
- Test the share preview by sending the link on WhatsApp.
- When you buy a domain: add it under Pages > Custom domain, then set `VITE_SITE_URL` and
  `VITE_BASE=/` in the workflow.
