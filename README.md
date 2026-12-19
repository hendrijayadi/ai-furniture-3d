# Forma Studio — AI furniture in 3D

A complete web app UI kit for an AI furniture design tool, built with Next.js, React and three.js. It matches the Figma file screen for screen, in dark and light mode.

## What's inside

- 79 screens: onboarding, home, projects, AI generate, 3D editor, room builder, asset library, render, export, share, credits and billing, profile, settings, help and system states.
- A real three.js editor: orbit, transform, measure, materials, parts, lighting, layers and compare.
- Dark and light themes driven by CSS variables. The choice is saved in `localStorage` (`forma-theme`).
- Mock data only. No backend, API keys or accounts are needed.

## Requirements

- Node.js 20 or newer
- npm 10 or newer

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Make a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Lint the source |
| `npm run typecheck` | Check types |

## Project structure

```
src/
  app/            One folder per route (home, editor, room, library, render, …)
  components/     Shared UI: AppShell, Brand, Stage, AssetCard, SystemState, Theme
    editor/       3D editor panels and toolbar
    generate/     Prompt form, run, results and refine
    room/         Room builder (2D plan, 3D view, AR)
    library/      Asset library
    render/       Render and export
    share/        Sharing, comments and versions
    settings/     Settings pages
    three/        three.js viewport, procedural models, materials and AI helpers
  lib/data.ts     Mock projects, assets and user
public/
  products/       Product photos used for thumbnails
  figma/          Decorative SVGs exported from the Figma file
```

## Theming

All colors live as CSS variables in `src/app/globals.css`, in two blocks: `[data-theme="dark"]` and `[data-theme="light"]`. The names follow the Figma variables (for example `--text-primary`, `--surface-field`, `--border-subtle`). Change a value once and every screen updates.

The accent color is set by `--text-accent` and `--icon-accent`, and by the button gradient in the `.btn-primary` rule.

## Fonts and icons

- Font: Geist, loaded with the `geist` package.
- Icons: Hugeicons free set (`@hugeicons/core-free-icons`).

## Deploy

The app is a standard Next.js project and deploys to Vercel or any Node host with `npm run build` and `npm run start`.
