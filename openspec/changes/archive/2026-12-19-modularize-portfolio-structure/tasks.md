# Tasks

## 1. Modular CSS Architecture

- [x] 1.1 Create `css/tokens.css` with `:root` and `html.dark-mode, body.dark-mode` design tokens (no `@import` rules) and verify all color/font custom properties from `stylesheet.css` are preserved
- [x] 1.2 Create `css/base.css` with reset, typography, notebook grid, `#progressBar`, two-column `.container` layout, sidebar/nav/social/status styles, `.section` spacing, and `.footer` rules, verifying zero missing selectors from `stylesheet.css`
- [x] 1.3 Create `css/hero.css` with `.hero`, `.hero-grid`, waving-hand SVG keyframes, typewriter, `.shipped` chips, `.journey` timeline, `#topicGraph` neural-net & robot styles, and `.float-chip` rules, verifying all animations and dark-mode overrides remain intact
- [x] 1.4 Create `css/components.css` with `.filter-bar`, `.cert-category` brand colors & headers, `.project-grid` / `.poster-grid` / `.cert-grid`, `.project-card` spotlight & featured layout, `.project-video` / `.video-fallback`, `.epigraph`, and `.edu-timeline` styles, verifying parity with `stylesheet.css`
- [x] 1.5 Create `css/motion.css` with `.js .reveal` scroll transitions, `@media (prefers-reduced-motion: reduce)`, and `@media (max-width: 1100px)` / `(max-width: 820px)` responsive rules, verifying cascade order matches original `stylesheet.css`

## 2. Portfolio Data Modules (`js/data/`)

- [x] 2.1 Create `js/data/journey.js` populating `window.PORTFOLIO.data.journey` (all 9 industry/education stops) and `window.PORTFOLIO.data.heroPhrases` (5 typewriter strings) and verify all logo paths exist under `assets/imgs/`
- [x] 2.2 Create `js/data/projects.js` populating `window.PORTFOLIO.data.projectCategories` (all 5 categories and 21 projects, including Autodesk Assistant featured YouTube metadata and topic-graph metadata) and verify every `image` path exists under `assets/imgs/`
- [x] 2.3 Create `js/data/posters.js` populating `window.PORTFOLIO.data.posters` (all 2 research posters with authors, venue, links, and descriptions) and verify image paths exist
- [x] 2.4 Create `js/data/certificates.js` populating `window.PORTFOLIO.data.certificateCategories` (all 4 platforms and 24 certificates, including brand icons and credential links) and verify every `image` path exists under `assets/imgs/`
- [x] 2.5 Create `js/data/education.js` populating `window.PORTFOLIO.data.education` (all 3 institutions with logos, dates, degrees, and coursework arrays) and verify all 3 logo paths exist

## 3. Modular JavaScript Runtime (`js/`)

- [x] 3.1 Create `js/render.js` exposing `window.PORTFOLIO.renderAll()` to render Projects (filter bar + categories + cards with `file:` YouTube thumbnail fallback vs HTTP(S) `<iframe>`), Posters, Certificates (filter bar + categories + cards), and Education using safe DOM builders and dynamically computed `.cert-count` values; verify zero hardcoded counts remain
- [x] 3.2 Create `js/hero.js` exposing `window.PORTFOLIO.initHero()` to populate `#journeyTrack` / `#journeyNote` and run the `#typed` typewriter respecting `prefers-reduced-motion`; verify keyboard focus and hover interactions work identically
- [x] 3.3 Create `js/topic-graph.js` exposing `window.PORTFOLIO.initTopicGraph()` to draw the `#topicGraph` neural-network SVG and interactive robot using live counts and category metadata from `window.PORTFOLIO.data`, wired to `window.PORTFOLIO.setProjectFilter` and section scrolling; verify hover, keyboard activation, and click navigation work
- [x] 3.4 Create `js/main.js` orchestrating `renderAll()`, persisted dark-mode toggle (`localStorage` with `try/catch` + `prefers-color-scheme` fallback), `#current-year`, scroll-spy scoped to `section.section[id]` + `#progressBar`, project & certificate filter chips, `initHero()`, `initTopicGraph()`, card cursor spotlight, and `IntersectionObserver` scroll reveals; verify initialization completes cleanly without globals leaking outside `window.PORTFOLIO`

## 4. HTML Shell, Cleanup & Documentation

- [x] 4.1 Refactor `index.html` into a thin semantic shell: add Google Fonts `<link rel="preconnect">` / `<link rel="stylesheet">` and the 5 `css/*.css` `<link>` tags in `<head>`, extend the tiny `<head>` inline script to apply persisted/system dark mode before first paint, remove the duplicate nested `<div id="projects">` wrapper, replace hardcoded card markup with mount containers + `<noscript>` notice, and load all `js/data/*.js` and `js/*.js` via `<script defer>`; verify `index.html` has zero inline app logic and zero duplicate IDs
- [x] 4.2 Delete obsolete root `stylesheet.css` and update `AGENTS.md` to reflect the new `css/`, `js/data/`, and `js/` structure, automatic `.cert-count` calculation, persisted dark mode, and removal of the duplicate `#projects` quirk; verify no broken references to `stylesheet.css` remain in the repo

## 5. End-to-End Integration Verification

- [x] 5.1 Run a headless browser verification script (Playwright/Edge) opening `index.html` via **both** `file://` and `http://127.0.0.1` to verify: zero console/page errors, zero broken `<img>` elements, exact rendered counts (9 journey stops, 21 projects, 2 posters, 24 certificates, 3 education items), unique section IDs, YouTube `.video-fallback` under `file://` and `<iframe>` under `http://`, working project/certificate filters, working topic-graph click routing, working scroll-spy active nav states, and persisted dark-mode toggle across reloads
- [x] 5.2 Capture and visually inspect desktop (`1440×900`, light & dark) and mobile (`390×844`) screenshots to confirm visual parity with the pre-refactor site

## Workflow follow-up

- Archive the change (`openspec archive modularize-portfolio-structure`) after implementation and verification are complete.
