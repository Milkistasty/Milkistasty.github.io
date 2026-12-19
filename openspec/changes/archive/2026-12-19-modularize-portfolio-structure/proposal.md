# Proposal

## Why

The portfolio site has grown to 1,234 lines in `index.html` (including 334 lines of inline JavaScript and ~700 lines of repeated card markup) and 1,080 lines in `stylesheet.css`, making routine content updates noisy and tightly coupling unrelated UI widgets, data, and styles. Splitting into focused CSS, JS, and data modules while preserving zero-build GitHub Pages deployment and direct `file://` preview makes the codebase maintainable and production-ready.

## What Changes

- Split `stylesheet.css` into focused stylesheets under `css/` (`tokens.css`, `base.css`, `hero.css`, `components.css`, `motion.css`) loaded via parallel `<link rel="stylesheet">` tags in `index.html`, and move Google Fonts from CSS `@import` to `<link rel="preconnect">` / `<link rel="stylesheet">` in `<head>`.
- Extract portfolio content (journey stops, projects, posters, certificates, and education entries) into structured zero-build JavaScript data files under `js/data/` (`journey.js`, `projects.js`, `posters.js`, `certificates.js`, `education.js`), and render those sections dynamically from a thin semantic `index.html` shell.
- Split the 334-line inline `<script>` in `index.html` into dedicated modules under `js/` (`render.js`, `hero.js`, `topic-graph.js`, `main.js`) loaded via `<script defer>` (avoiding ES modules and `fetch()` so direct `file://` preview continues to work without CORS errors).
- Derive category header counts (`.cert-count`), filter-chip counts, and `#topicGraph` counts from a single source of truth instead of hardcoded HTML numbers.
- Fix pre-existing structural and UX gaps during the re-org: remove the duplicate nested `<div id="projects">` element, scope scroll-spy cleanly to `section.section[id]`, and persist dark-mode preference across reloads via `localStorage` (defaulting to system `prefers-color-scheme` when unset).
- Remove obsolete root `stylesheet.css` once replaced by `css/` and update `AGENTS.md` to document the new file layout and maintenance workflow.

## Capabilities

### New Capabilities
- `portfolio-content-rendering`: Structured data-driven rendering of portfolio sections (hero journey, projects, posters, certificates, education), automatic category/filter/graph counts, interactive filtering, and local `file://` YouTube fallback.
- `portfolio-site-architecture`: Zero-build modular CSS/JS asset organization compatible with both GitHub Pages (`https://`) and direct local disk (`file://`) preview, non-blocking font loading, unique-ID scroll-spy navigation, and persisted dark-mode preference.

### Modified Capabilities
<!-- No existing specs in openspec/specs/ -->

## Impact

- **Removed / replaced:** Root `stylesheet.css` (replaced by `css/*.css`); inline `<script>` and hardcoded card markup in `index.html`.
- **Added:** `css/` (5 stylesheets), `js/data/` (5 data files), `js/` (4 application scripts).
- **Updated:** `index.html` (reduced to semantic shell + hero chrome + script/link tags), `AGENTS.md` (updated architecture and contribution notes).
- **Unchanged:** `assets/imgs/` paths, GitHub Pages zero-build deployment from `main`, visual design and all interactive widgets (waving hand, typewriter, journey track, neural-net robot graph, filters, spotlight, scroll reveals).
