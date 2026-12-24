# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

### Main Portfolio (Vanilla JS)
```bash
npm install       # Install live-server
npm run dev       # Serve at localhost:3000
npm run cv        # Rebuild the FR/EN résumé PDFs in assets/ (needs Chrome)
```

### React Sub-project
```bash
cd react-portfolio
npm install
npm run dev       # Vite dev server
npm run build     # Production build
npm run lint      # ESLint
npm run preview   # Preview production build
```

There are no tests in either project.

## Architecture

This is a dual-stack portfolio for Yendouboan MINLEKIB (originally forked from Shifra Williams' template), deployed to GitHub Pages.

### Main Portfolio (`/`)
A single-page static site built with plain HTML/CSS/JS — no bundler or framework. `script.js` renders every section from the data in `data.js`.

All portfolio content (projects, experience, skills, appearances) lives in `data.js`. The site is bilingual (EN/FR): translatable values are `{ en, fr }` objects resolved by `tr()` in `script.js`, and static HTML text uses `data-i18n` keys from `UIStrings` in `data.js`.

`script.js` handles initialization, sidebar/tab interaction, scroll-synced navigation, typing animations, keyboard shortcuts (Alt+1–9 jumps to the Nth visible tab), and mobile overlay logic.

**Design concept:** the site mimics a database IDE (DBeaver/pgAdmin aesthetic) — sidebar file explorer, tab bar with `.sql` filenames, SQL hero block, status bar footer. The color palette uses CSS variables defined at the top of `styles.css`: dark by default, overridden by `:root[data-theme="light"]`. The theme is set before first paint by an inline script in `<head>` and toggled by `.theme-toggle` in `script.js`.

### React Sub-project (`/react-portfolio/`)
A separate Vite + React 19 app. Currently minimal — appears to be an alternative implementation in progress. It has its own `package.json` and is independent from the main portfolio.

### Résumé (`/cv/`)
`cv/build.mjs` holds the résumé content in French and English and prints one-page PDFs to `assets/`. The sidebar links to both PDFs; the hero button follows the current language (`ResumeFiles` in `data.js`). Keep it in sync with `data.js`, and never edit the PDFs directly.

## Deployment

The main portfolio deploys as a static GitHub Pages site from the repo root. `.nojekyll` disables Jekyll processing. No build step is needed — the source files are the deployed files.

**Cache busting:** GitHub Pages lets browsers cache files for 10 minutes. `index.html` loads `styles.css`, `data.js` and `script.js` with a `?v=YYYYMMDD` suffix — bump it whenever those files change, otherwise visitors can get a new `index.html` with stale CSS/JS and a broken page.
