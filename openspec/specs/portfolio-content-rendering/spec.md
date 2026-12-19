# portfolio-content-rendering Specification

## Purpose

Defines how structured portfolio data (hero journey stops, projects, posters, certificates, and education entries) is rendered into the page, counted consistently across UI widgets, filtered interactively, and adapted for local `file://` video previews.

## Requirements

### Requirement: Data-driven section rendering
The site SHALL render the hero journey timeline, projects by category, posters, certificates by platform, and education timeline from structured portfolio data definitions without requiring hand-duplicated card markup in `index.html`.

#### Scenario: Initial page render populates all sections
- **WHEN** a visitor loads the portfolio page in a JavaScript-enabled browser
- **THEN** all journey stops (9 entries), project categories and cards (21 projects across 5 categories, including the featured video card), posters (2 entries), certificate categories and cards (24 certificates across 4 platforms), and education entries (3 institutions with coursework chips) SHALL be rendered with their titles, media, metadata, links, and accessibility attributes intact

#### Scenario: Safe text and link rendering
- **WHEN** portfolio entries contain special characters, multiple links, or author formatting
- **THEN** rendered card titles, links, image `alt` text, and descriptions SHALL display accurately without malformed HTML or broken relative asset paths

### Requirement: Single-source-of-truth category and widget counts
The site SHALL compute category header badges, filter-chip badges, and hero neural-network topic node counts dynamically from the rendered portfolio data so counts never drift when entries are added or removed.

#### Scenario: Counts remain synchronized across UI surfaces
- **WHEN** the page initializes after rendering projects, posters, and certificates
- **THEN** every category header count badge, every project/certificate filter chip (including "All"), and every output node in the hero topic graph SHALL display the exact count of entries currently defined for that category or section

### Requirement: Interactive category filtering and topic navigation
The site SHALL allow visitors to filter project categories and certificate platforms via filter chips and jump directly to a filtered project category or target section from the hero topic graph.

#### Scenario: Filtering projects by category chip
- **WHEN** a visitor clicks a category filter chip (e.g. "NLP" or "AWS")
- **THEN** only the matching category container SHALL remain visible, the clicked chip SHALL be marked active, and newly revealed cards SHALL be visible without getting stuck hidden by scroll-reveal state

#### Scenario: Clicking an output node in the hero topic graph
- **WHEN** a visitor clicks or activates via keyboard a project-category output node in the hero topic graph
- **THEN** the corresponding project filter SHALL be activated and the viewport SHALL scroll smoothly to the Projects filter bar

### Requirement: Local file-protocol YouTube embed fallback
The site SHALL display a clickable YouTube thumbnail fallback instead of a broken embed iframe whenever a project card includes a YouTube video and the page is opened via `file://`.

#### Scenario: Opening locally from disk via file protocol
- **WHEN** the page is opened with `location.protocol === 'file:'`
- **THEN** featured YouTube video entries SHALL render a clickable thumbnail link pointing to `https://www.youtube.com/watch?v=<id>` with a play overlay and local-preview badge instead of an iframe

#### Scenario: Opening over HTTP or HTTPS
- **WHEN** the page is served over `http:` or `https:` (such as GitHub Pages or a local HTTP server)
- **THEN** featured YouTube video entries SHALL render an embedded YouTube `<iframe>` with `referrerpolicy="strict-origin-when-cross-origin"`
