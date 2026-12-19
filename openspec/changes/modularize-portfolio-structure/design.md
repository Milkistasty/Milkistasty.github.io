# Design

## Context

See `proposal.md` for motivation and scope. Currently, `index.html` (1,234 lines) and `stylesheet.css` (1,080 lines) hold the entire portfolio: static markup, hardcoded category counts, a duplicate `<div id="projects">` quirk, CSS `@import` Google Fonts, and 334 lines of inline JavaScript powering 9 interactive features.

Key repository constraints:
- Hosted directly from `main` on GitHub Pages with no build step, no `package.json`, and no CI.
- Must continue rendering cleanly when `index.html` is opened directly from local disk via `file://` (without a local HTTP server).
- Visual appearance, theme tokens, animations, `prefers-reduced-motion` support, and accessibility behaviors must remain intact.

## Goals / Non-Goals

**Goals:**
- Decompose `stylesheet.css` into 5 cohesive stylesheets under `css/` with clear ownership and zero CSS `@import` chains.
- Decompose portfolio content into 5 structured JS data modules under `js/data/` so adding/updating an item requires editing a small object instead of raw HTML.
- Decompose inline JS into 4 focused scripts under `js/` with deterministic load order and zero global-variable sprawl.
- Eliminate count drift (`.cert-count`, filter chips, `#topicGraph`), eliminate the duplicate `#projects` ID, and persist dark-mode preference safely.

**Non-Goals:**
- Introducing a build system, bundler, Node toolchain, CSS preprocessor, or frontend framework.
- Redesigning visual aesthetics, typography, layout breakpoints, or SVG artwork.
- Changing any asset paths under `assets/imgs/` or modifying gitignored local directories (`interview/`, `.serena/`, etc.).

## Decisions

### 1. Classic `<script defer>` with a single `window.PORTFOLIO` namespace (instead of ES modules + `fetch`)
- **Decision:** Load all data and app scripts via ordered `<script defer src="js/...">` tags attaching to a single namespace (`window.PORTFOLIO = window.PORTFOLIO || {}`), with each module wrapped in an IIFE.
- **Rationale:** Browsers block `<script type="module">` and `fetch('data/*.json')` over `file://` due to null-origin CORS restrictions. `<script defer>` executes in document order after HTML parsing, works identically on `file://` and `https://`, and keeps zero tooling overhead.
- **Alternative considered:** ES modules + JSON files — rejected because it breaks the documented `file://` preview requirement unless users always run `python -m http.server`.

### 2. Five-file CSS split loaded via parallel `<link rel="stylesheet">` tags
- **Decision:** Replace `stylesheet.css` with:
  1. `css/tokens.css` — `:root` and `body.dark-mode` CSS custom properties only.
  2. `css/base.css` — box-sizing reset, typography, notebook background grid, progress bar, 2-column `.container` layout, sidebar, nav, social/theme buttons, status pulse, `.section` spacing, and `.footer`.
  3. `css/hero.css` — `.hero`, `.hero-grid`, waving-hand SVG animation, `.typeline` / typewriter caret, `.shipped` chips, `.journey` path-so-far timeline, `#topicGraph` neural-network + robot SVG, and `.float-chip` badges.
  4. `css/components.css` — `.filter-bar`, `.cert-category` brand colors & headers, `.project-grid` / `.poster-grid` / `.cert-grid`, `.project-card`, `.project-video` / `.video-fallback`, `.epigraph`, and `.edu-timeline`.
  5. `css/motion.css` — `.js .reveal` scroll-reveal transitions, `@media (prefers-reduced-motion: reduce)`, and responsive breakpoints (`@media (max-width: 1100px)` and `820px`).
- **Rationale:** Mirrors the natural sectioning already present in `stylesheet.css`, keeps every file ~80–350 lines, preserves exact CSS cascade order (`tokens` → `base` → `hero` → `components` → `motion`), and allows parallel HTTP/2 fetches without `@import` waterfalls.
- **Font loading:** Replace `@import url(...)` with `<link rel="preconnect" href="https://fonts.googleapis.com">`, `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>`, and `<link rel="stylesheet" href="https://fonts.googleapis.com/...">` in `<head>`.

### 3. Five focused JS data files under `js/data/`
- **Decision:** Store structured arrays under `window.PORTFOLIO.data`:
  - `js/data/journey.js` — `journey` (9 industry/education timeline stops) and `heroPhrases` (5 typewriter strings).
  - `js/data/projects.js` — `projectCategories` (5 categories with `key`, `filterLabel`, `name`, `iconHtml`, `topicLabel`, `topicColor`, `topicGlow`, `topicFrom`, and `items[]` supporting `featured`, `youtubeId` or `image`, `alt`, `title`, `authorsHtml`, `venue`, `links[]`, `description`).
  - `js/data/posters.js` — `posters` (2 research poster items using the same card schema).
  - `js/data/certificates.js` — `certificateCategories` (4 platforms with `key`, `filterLabel`, `name`, `iconHtml`, and `items[]` with `image`, `alt`, `title`, `links[]`).
  - `js/data/education.js` — `education` (3 entries with `logo`, `alt`, `when`, `school`, `degree`, `coursework[]`).
- **Rationale:** Separating data by portfolio section keeps each file short (~30–180 lines) and makes adding a new certificate or project a clean single-file diff. Co-locating `topicColor`/`topicFrom` on `projectCategories` ensures adding a new project category automatically updates the filter bar, section header, and `#topicGraph` without editing 3 separate files.

### 4. Four focused JS runtime modules under `js/` (ordered via `defer`)
1. `js/render.js` — Renders Projects (filter bar + categories + cards, emitting `.video-fallback` directly when `location.protocol === 'file:'` or YouTube `<iframe>` otherwise), Posters, Certificates (filter bar + categories + cards), and Education into mount containers inside `index.html`. Automatically writes `.cert-count` from `cat.items.length`.
2. `js/hero.js` — Builds `#journeyTrack` from `PORTFOLIO.data.journey` and runs the `#typed` typewriter loop from `PORTFOLIO.data.heroPhrases` (respecting `prefers-reduced-motion`).
3. `js/topic-graph.js` — Builds `#topicGraph` SVG neural network + interactive robot, reading counts and category metadata directly from `PORTFOLIO.data` and wiring output node clicks to `PORTFOLIO.setProjectFilter` or `#posters`/`#certificates`.
4. `js/main.js` — Orchestrates initialization order: calls `renderAll()`, wires persisted dark mode (`localStorage` key `'theme'` with `try/catch` guard + `prefers-color-scheme: dark` fallback), sets `#current-year`, initializes scroll-spy on `section.section[id]` + `#progressBar`, initializes project & certificate filters, invokes hero & topic-graph builders, attaches card cursor spotlight (`pointermove`), and initializes `IntersectionObserver` scroll reveals.

### 5. Avoiding flash of wrong theme on reload
- **Decision:** Keep the tiny inline `<script>` in `<head>` (which already adds `.js` to `<html>`) and extend it by 4 lines to read `localStorage.getItem('theme')` (falling back to `matchMedia('(prefers-color-scheme: dark)')`) and set a class or `data-theme` before first paint, synced immediately with `body.dark-mode` in `js/main.js` (or apply `.dark-mode` on `documentElement` / `body`). To minimize CSS churn, `body.dark-mode` can be kept as the CSS selector while `main.js` applies it on `DOMContentLoaded` and `<head>` sets `html.dark-mode` mirrored by `html.dark-mode, body.dark-mode` in `css/tokens.css`.
- **Rationale:** Zero white flash when reloading in dark mode while keeping `body.dark-mode` compatibility.

### 6. Safe DOM construction in `js/render.js`
- **Decision:** Use `textContent` / DOM element builders for plain-text fields (`title`, `venue`, `description`, `alt`, `coursework`) and restrict `innerHTML` only to trusted static icon SVGs/Font Awesome markup and explicit `authorsHtml` (for bolding `<b>Wenhe Wang</b>`).
- **Rationale:** Prevents accidental broken HTML from characters like `&`, `<`, `>`, or quotes when adding future entries.

## Risks / Trade-offs

- **[Risk] Client-side rendered cards are empty when JavaScript is disabled or before scripts execute** → Mitigation: Provide a brief `<noscript>` fallback notice in `index.html`; scripts are small local `defer` files that execute immediately on parse with no network `fetch()` latency.
- **[Risk] Removing the duplicate nested `<div id="projects">` could subtly shift scroll-spy calculation** → Mitigation: Query `document.querySelectorAll('section.section[id]')` explicitly in `js/main.js` and verify scroll-spy active states across all 5 sections in headless Chromium (Edge/Playwright) during implementation.
- **[Risk] Splitting CSS into 5 files could alter cascade precedence if rules are misordered** → Mitigation: Preserve exact source order (`tokens` → `base` → `hero` → `components` → `motion`) and visually compare desktop (1440px) and mobile (390px) light & dark screenshots against the pre-refactor baseline.
- **[Risk] Multiple `<script defer>` files depend on `window.PORTFOLIO` existing** → Mitigation: Every script begins with `window.PORTFOLIO = window.PORTFOLIO || {};` and `main.js` loads last to invoke module initializers cleanly.

## Migration Plan

1. Create `css/`, `js/data/`, and `js/` modules alongside the existing files.
2. Update `index.html` to reference the new `<link>` and `<script defer>` files and replace hardcoded card HTML and inline `<script>` with semantic mount containers.
3. Remove root `stylesheet.css` and update `AGENTS.md`.
4. Verify in headless browser under **both** `file://` and `http://localhost` (desktop + mobile, light + dark mode, filter clicks, journey clicks, topic-graph clicks, scroll-spy, zero console errors).
5. Rollback if needed is a single `git revert` commit since deployment is static GitHub Pages from `main`.
