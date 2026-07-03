# Deployment Guide

## Current Project Type

- Type: static front-end site
- Framework: Vite + React + TypeScript
- Install command: `npm install`
- Build command: `npm run build`
- Output directory: `dist`
- Backend: none
- Database: none
- Auth: none

## Vercel

Use Vercel for the primary deployment.

```text
Install Command: npm install
Build Command: npm run build
Output Directory: dist
```

Vercel can import the GitHub repository directly. The included `vercel.json` stores the same static build settings.

## GitHub Pages

GitHub Pages is optional. For this project page under `https://yanjj539-dot.github.io/units-inspired-living-page/`, use:

```bash
npm run build:pages
```

Then copy the generated `dist` directory into `docs` and publish GitHub Pages from `main` / `/docs`. For a root custom domain, use `npm run build` so the base path remains `/`.

## Manual Values To Fill

- GitHub repository URL
- Vercel account and project
- Production domain, if any
- Contact email replacing `your-email@example.com`

## Deployment Checklist

- [ ] `npm install` succeeds.
- [ ] `npm run build` succeeds.
- [ ] `dist` is generated.
- [ ] The page opens locally.
- [ ] Images load.
- [ ] Mobile width has no horizontal overflow.
- [ ] The final CTA email is replaced before public launch.
