# AGENTS.md

This file provides guidance when working with code in this repository.

## Project

Wenhe Wang's personal portfolio website, hosted via GitHub Pages (repo is `Milkistasty.github.io`). Forked from `safdarzareef.github.io` and styled in a research-notebook theme. Pure static site — no build system, no package manager, no tests.

## Files

- `index.html` — single-page site with all content (sections: About, Projects, Posters, Certificates, Education) plus inline `<script>` for interactive widgets. New portfolio entries are added by editing this file directly and dropping an image into `assets/imgs/`.
- `stylesheet.css` — all styling, driven by `:root` CSS custom properties (research-notebook palette, Newsreader/Inter/JetBrains Mono via Google Fonts) and `body.dark-mode` overrides toggled by the moon/sun button.
- `assets/imgs/` — thumbnails, portrait, university logos, and certificate images, referenced with relative paths (`./assets/imgs/<file>` or `assets/imgs/<file>`).
- `assets/imgs/logos/` — company logos used by the hero "path so far" timeline.
- `openspec/` — OpenSpec spec-driven workflow directory (`openspec/config.yaml`, `openspec/specs/`, `openspec/changes/`).
- Local-only gitignored paths (`CLAUDE.md`, `.claude/`, `.codegraph/`, `interview/`, `.serena/`) are not committed or deployed — never link to them from site HTML/CSS.

## Architecture notes (non-obvious)

- **Nav-to-section linking & scroll-spy**: each `<a class="nav-item" href="#<id>" data-nav="...">` corresponds to a `<section id="<id>" class="section" data-section="...">`. The inline `<script>` toggles `.active` on nav links by matching `href` against `.section` `id`s and updates `#progressBar`. Preserve `id`, `class="section"`, and `data-section` when adding sections.
- **Duplicate `#projects` ID**: `index.html:77-79` still has a nested `<div id="projects" class="section">` inside `<section id="projects" class="section">` — pre-existing quirk. Leave it alone unless asked, as removing it can affect scroll-spy matching.
- **Categories, filter bars, and counts**: Projects (`#projectFilter` / `.project-container`) and Certificates (`#certFilter` / `#certificates`) group cards inside `.cert-category[data-brand="<key>"]`. Filter-chip badges and the hero topic graph (`#topicGraph`) count `.project-card` elements dynamically from the DOM, **but** each category header's `<span class="cert-count">N</span>` is hardcoded in HTML — update `.cert-count` whenever you add or remove cards. Adding a new category requires a matching `.filter-chip[data-filter="<key>"]` (and a node in `buildGraph()` for project categories).
- **Hero interactive widgets** (inline `<script>` in `index.html`):
  - **Path-so-far timeline** (`#journeyTrack`, `buildJourney()`): populated from the `J` array in JS using images in `assets/imgs/` (edu) and `assets/imgs/logos/` (work).
  - **Topic graph** (`#topicGraph`, `buildGraph()`): SVG hub-and-spoke map whose nodes filter Projects or jump to `#posters` / `#certificates`.
  - **Typewriter & scroll reveals**: `<head>` adds `.js` to `<html>`, and `IntersectionObserver` reveals `.reveal` elements; animations and typewriter cycling are skipped when `prefers-reduced-motion: reduce` is set.
- **Dark mode**: single `body.dark-mode` class toggled in JS; preference is not persisted across reloads.
- **Direct `file://` preview**: site is intended to render when `index.html` is opened directly without a server. Under `file:`, inline JS swaps `.project-video` YouTube iframes for clickable thumbnail fallbacks (`.video-fallback`) because YouTube embeds require an `http(s)` referrer.

## OpenSpec workflow

This repository uses [OpenSpec](https://openspec.dev) (`schema: spec-driven`, configured in `openspec/config.yaml`) for spec-driven changes.

- Use OpenSpec workflows (`/openspec-propose`, `/openspec-explore`, `/openspec-apply-change`, `/openspec-archive-change`, or `openspec status` / `openspec list` / `openspec validate --all`) when planning multi-part features, layout/design changes, or structural refactors.
- Small, single-purpose content updates (e.g., adding a certificate/project card or fixing copy) can be made directly without creating a change proposal unless requested.

## Running locally

Open `index.html` in a browser, or serve the folder (needed if you want live YouTube embeds):

```
python -m http.server 8000
```

## Deployment

Pushing to `main` publishes via GitHub Pages — there is no CI and no build output to commit.
