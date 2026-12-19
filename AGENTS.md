# AGENTS.md

This file provides guidance when working with code in this repository.

## Project

Wenhe Wang's personal portfolio website, hosted via GitHub Pages (repo is `Milkistasty.github.io`). Forked from `safdarzareef.github.io` and styled in a research-notebook theme. Pure zero-build static site — no bundler, no package manager, no CI build step.

## Files

- `index.html` — thin semantic shell (head links, sidebar, hero chrome, waving-hand SVG, section mount containers, and ordered `<script defer>` tags).
- `css/` — modular stylesheets loaded via parallel `<link rel="stylesheet">` tags in `index.html` (no CSS `@import` chains):
  - `css/tokens.css` — `:root` and `html.dark-mode, body.dark-mode` CSS custom properties.
  - `css/base.css` — reset, typography, notebook grid, `#progressBar`, two-column layout, sidebar, nav, social/theme controls, and footer.
  - `css/hero.css` — hero grid, waving-hand SVG animations, typewriter, shipped chips, path-so-far timeline, neural-network `#topicGraph` + robot, and floating chips.
  - `css/components.css` — filter bars, category brand themes & headers, project/poster/certificate cards, video fallback, and education timeline.
  - `css/motion.css` — `.js .reveal` scroll transitions, `prefers-reduced-motion` guards, and responsive breakpoints (`1100px`, `820px`).
- `js/data/` — structured portfolio content modules attached to `window.PORTFOLIO.data`:
  - `js/data/journey.js` — hero "path so far" timeline stops and typewriter phrases.
  - `js/data/projects.js` — project categories, topic-graph metadata, and project cards.
  - `js/data/posters.js` — research poster cards.
  - `js/data/certificates.js` — certificate platforms, icons, and certificate cards.
  - `js/data/education.js` — education timeline entries and coursework chips.
  To add a new project, poster, certificate, or timeline stop, edit the corresponding file in `js/data/` and drop the image into `assets/imgs/`.
- `js/` — runtime modules loaded via `<script defer>` on `window.PORTFOLIO` (classic scripts, avoiding ES modules/`fetch` so direct `file://` preview works without CORS errors):
  - `js/render.js` — renders Projects, Posters, Certificates, and Education from `window.PORTFOLIO.data`, computes `.cert-count` automatically, and emits `.video-fallback` under `file:`.
  - `js/hero.js` — populates `#journeyTrack` and drives the `#typed` typewriter.
  - `js/topic-graph.js` — builds the `#topicGraph` neural-network SVG and interactive robot using live data counts and category metadata.
  - `js/main.js` — boots `renderAll()`, persisted dark mode, scroll-spy, filters, hero widgets, card cursor spotlight, and `IntersectionObserver` scroll reveals.
- `assets/imgs/` — thumbnails, portrait, university logos, and certificate images (`./assets/imgs/<file>` or `assets/imgs/<file>`).
- `assets/imgs/logos/` — company logos used by the hero "path so far" timeline.
- `openspec/` — OpenSpec spec-driven workflow directory (`openspec/config.yaml`, `openspec/specs/`, `openspec/changes/`).
- Local-only gitignored paths (`CLAUDE.md`, `.claude/`, `.codegraph/`, `interview/`, `.serena/`) are not committed or deployed — never link to them from site HTML/CSS.

## Architecture notes (non-obvious)

- **Nav-to-section linking & scroll-spy**: each `<a class="nav-item" href="#<id>" data-nav="...">` corresponds to a single unique `<section id="<id>" class="section" data-section="...">`. `js/main.js` queries `section.section[id]` to toggle `.active` on nav links and update `#progressBar`. Preserve unique `id`, `class="section"`, and `data-section` when adding sections.
- **Categories, filter bars, and counts**: `js/render.js` builds filter bars (`#projectFilter`, `#certFilter`), category headers (`.cert-category[data-brand="<key>"]`), and `.cert-count` badges directly from `window.PORTFOLIO.data`. `#topicGraph` also reads project categories and counts from `window.PORTFOLIO.data`, so adding a category or item updates every count automatically (add a `--brand-color` rule in `css/components.css` when introducing a brand-new `key`).
- **Dark mode**: toggled on both `<html>` and `<body>` (`.dark-mode`) and persisted in `localStorage` under `'theme'`, falling back to `prefers-color-scheme: dark` when unset. A tiny inline `<head>` script pre-applies `html.dark-mode` before first paint to prevent a theme flash.
- **Direct `file://` preview**: site is intended to work when `index.html` is opened directly from disk without a server. Keep scripts as `<script defer>` (no `type="module"` or `fetch()` for local data). Under `file:`, `js/render.js` emits clickable `.video-fallback` thumbnails instead of YouTube iframes.

## OpenSpec workflow

This repository uses [OpenSpec](https://openspec.dev) (`schema: spec-driven`, configured in `openspec/config.yaml`) for spec-driven changes.

- Use OpenSpec workflows (`/openspec-propose`, `/openspec-explore`, `/openspec-apply-change`, `/openspec-archive-change`, or `openspec status` / `openspec list` / `openspec validate --all`) when planning multi-part features, layout/design changes, or structural refactors.
- Small, single-purpose content updates (e.g., adding a certificate/project card in `js/data/` or fixing copy) can be made directly without creating a change proposal unless requested.

## Running locally

Open `index.html` in a browser, or serve the folder (needed if you want live YouTube embeds):

```
python -m http.server 8000
```

## Deployment

Pushing to `main` publishes via GitHub Pages — there is no CI and no build output to commit.
