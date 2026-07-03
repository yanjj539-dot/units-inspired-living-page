# Units Inspired Living Page

An original responsive front-end concept for a modern all-inclusive living space brand. The page uses bold color blocks, large lifestyle imagery, modular sections, and motion-enhanced interactions inspired by contemporary student housing and shared-living websites.

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React

## Project Structure

```text
src/
  components/       Page sections and shared UI
  data/             Replaceable page content, images, links, and icons
  lib/              Motion presets
  styles/           Tailwind entry and global CSS
index.html          Vite HTML entry
vite.config.ts      Vite config
vercel.json         Vercel static deployment config
```

## Local Development

```bash
npm install
npm run dev
```

The dev server runs with Vite. Open the local URL printed in the terminal, usually:

```text
http://127.0.0.1:5173/
```

## Build

```bash
npm run build
```

Build output:

```text
dist
```

Preview the production build locally:

```bash
npm run preview
```

## Vercel Deployment

This project is configured for Vercel as a static Vite site.

Recommended Vercel settings:

```text
Install Command: npm install
Build Command: npm run build
Output Directory: dist
```

Steps:

1. Push this repository to GitHub.
2. Open Vercel and choose Add New Project.
3. Import the GitHub repository.
4. Keep Framework Preset as Vite, or use the settings above.
5. Deploy.

No backend, database, auth, or serverless API is required.

## GitHub Pages Deployment

Vercel is the preferred deployment target for this project.

If you want to use GitHub Pages instead, Vite project pages usually need a repository base path. This repository uses:

```bash
npm run build:pages
```

That command builds `dist` with `/units-inspired-living-page/` as the base path. This repository publishes a checked-in `docs` directory from the `main` branch for GitHub Pages. If deploying to a root custom domain, use `npm run build` instead so the base path remains `/`.

## Custom Domain On Vercel

1. Open the Vercel project.
2. Go to Settings.
3. Open Domains.
4. Add your domain.
5. Open your domain provider DNS dashboard.
6. For a subdomain such as `www.example.com`, add the CNAME record Vercel shows.
7. For a root domain such as `example.com`, add the A record or other DNS records Vercel shows.
8. Wait for DNS propagation.
9. Confirm HTTPS is automatically active in Vercel.

## Static Contact Behavior

The page does not submit forms or call backend APIs. The final CTA uses:

```text
your-email@example.com
```

Replace it with your real contact email before publishing.

## GitHub Push

If the repository has not been created yet:

1. Create a new empty GitHub repository.
2. Copy its HTTPS URL.
3. Run:

```bash
git remote add origin <your-github-repository-url>
git branch -M main
git push -u origin main
```
