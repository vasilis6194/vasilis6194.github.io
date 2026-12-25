# vkatsikas.com — Vasilis Katsikas Portfolio

Personal portfolio for Vasilis Katsikas, Data Scientist at Amplifyd in Athens, Greece. Built with Astro, Tailwind CSS v4, and self-hosted variable typography (`Literata`, `Public Sans`, `JetBrains Mono`), deployed statically to GitHub Pages.

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Preview

```bash
npm run build
npm run preview
```

## Deployment

Merging to `main` triggers `.github/workflows/deploy.yml`, which builds `dist/` (including `public/CNAME` for `vkatsikas.com`) and publishes to GitHub Pages.

> Note: Ensure **Settings -> Pages -> Build and deployment -> Source** is set to **GitHub Actions**.
