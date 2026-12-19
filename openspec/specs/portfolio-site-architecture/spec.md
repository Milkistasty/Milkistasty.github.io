# portfolio-site-architecture Specification

## Purpose

Defines the zero-build static asset organization, dual `file://` and GitHub Pages runtime compatibility, non-blocking font delivery, scroll-spy navigation correctness, and persisted dark-mode preference for the portfolio site.

## Requirements

### Requirement: Dual file-protocol and static-hosting compatibility
The site SHALL load and run all modular stylesheets, data files, and interactive scripts with zero runtime errors both when served from GitHub Pages (`https://`) and when opened directly from local disk (`file://`) without a build step or local HTTP server.

#### Scenario: Direct local file preview without server
- **WHEN** `index.html` is opened directly in a modern browser using the `file://` protocol
- **THEN** all CSS files, JS data modules, and interactive widgets (journey timeline, typewriter, neural-network robot graph, filters, dark mode, scroll-spy, and scroll reveals) SHALL initialize cleanly with zero CORS or module-loading console errors

#### Scenario: Static deployment on GitHub Pages
- **WHEN** the repository `main` branch is published directly by GitHub Pages with no build step
- **THEN** all relative stylesheet, script, and `assets/imgs/` references SHALL resolve and render identically to local preview

### Requirement: Non-blocking parallel stylesheet and font delivery
The site SHALL load modular stylesheets and external Google Fonts via `<link>` elements in the document `<head>` rather than chained CSS `@import` statements so the browser fetches assets in parallel.

#### Scenario: Document head loads fonts and split stylesheets in parallel
- **WHEN** the browser parses `index.html`
- **THEN** Google Fonts SHALL be loaded via `<link rel="preconnect">` and `<link rel="stylesheet">` in `<head>`, and each split CSS file under `css/` SHALL be loaded directly via `<link rel="stylesheet">` with zero CSS `@import` rules

### Requirement: Unique section IDs and accurate scroll-spy tracking
The site SHALL maintain unique `id` attributes for every top-level section and keep sidebar navigation active states and the top reading progress bar synchronized as the visitor scrolls.

#### Scenario: No duplicate section IDs in rendered DOM
- **WHEN** the document is inspected after initial load
- **THEN** every navigation target (`#about`, `#projects`, `#posters`, `#certificates`, `#education`) SHALL map to exactly one `<section class="section" id="...">` element in the DOM

#### Scenario: Scroll-spy highlights the current section
- **WHEN** a visitor scrolls through the page across sections
- **THEN** the corresponding sidebar `.nav-item` link SHALL receive the `.active` class and the top `#progressBar` width SHALL reflect scroll completion from `0%` to `100%`

### Requirement: Persisted dark-mode preference
The site SHALL persist the visitor's dark-mode selection across reloads and respect the operating system's color-scheme preference when no explicit choice has been stored.

#### Scenario: Toggling and reloading preserves chosen theme
- **WHEN** a visitor toggles dark mode via `#darkModeToggle` and reloads the page
- **THEN** the chosen light or dark theme and corresponding toggle icon SHALL be restored automatically

#### Scenario: First-time visit respects system color scheme
- **WHEN** a visitor with no stored theme preference opens the page while `prefers-color-scheme: dark` is active
- **THEN** the page SHALL apply dark mode on initial load without requiring a manual toggle

#### Scenario: Storage access unavailable gracefully falls back
- **WHEN** `localStorage` throws an error or is restricted by browser privacy settings
- **THEN** the dark-mode toggle SHALL still function for the current session without uncaught exceptions
