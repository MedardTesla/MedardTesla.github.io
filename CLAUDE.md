# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

### Main Portfolio (Vanilla JS)
```bash
npm install       # Install live-server
npm run dev       # Serve at localhost:3000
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

This is a dual-stack portfolio for Shifra Williams, deployed to GitHub Pages.

### Main Portfolio (`/`)
A single-page static site built with plain HTML/CSS/JS — no bundler or framework. It uses a **component-based vanilla JS pattern** centered on `BaseComponent.js`, with seven components in `components/`:

- `BaseComponent.js` — abstract base class with lifecycle hooks (all other components extend this)
- `NavigationComponent.js` — sidebar file-explorer tree
- `ThemeToggleComponent.js` — appearance/theme switching
- `ProjectsComponent.js`, `SkillsComponent.js`, `AppearancesComponent.js`, `CardComponent.js` — section renderers

All portfolio content (projects, experience, skills, appearances) lives in `data.js` as exported arrays. Adding or editing content means editing `data.js` only.

`script.js` handles initialization, sidebar/tab interaction, scroll-synced navigation, typing animations, keyboard shortcuts (Alt+1–8 for section jumps), and mobile overlay logic.

**Design concept:** the site mimics a database IDE (DBeaver/pgAdmin aesthetic) — sidebar file explorer, tab bar with `.sql` filenames, SQL hero block, status bar footer. The color palette uses OKLCH variables defined at the top of `styles.css`.

### React Sub-project (`/react-portfolio/`)
A separate Vite + React 19 app. Currently minimal — appears to be an alternative implementation in progress. It has its own `package.json` and is independent from the main portfolio.

## Deployment

The main portfolio deploys as a static GitHub Pages site from the repo root. `.nojekyll` disables Jekyll processing. No build step is needed — the source files are the deployed files.
