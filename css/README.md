# `css/` — Modular Stylesheets

Styling is split into **5 ordered stylesheets** loaded via parallel `<link rel="stylesheet">` tags in `index.html` (avoiding CSS `@import` request waterfalls).

## Cascade Order

```mermaid
flowchart LR
    T["1/5 tokens.css<br/>CSS variables &amp; themes"]
    --> B["2/5 base.css<br/>reset, layout &amp; sidebar"]
    --> H["3/5 hero.css<br/>hero widgets &amp; SVGs"]
    --> C["4/5 components.css<br/>filters, cards &amp; edu"]
    --> M["5/5 motion.css<br/>reveals, a11y &amp; mobile"]
```

## File Reference

| # | File | Responsibility | Key Selectors / Hooks |
| :-: | :--- | :--- | :--- |
| 1 | `tokens.css` | Light & dark color palettes and font stacks (`Newsreader`, `Inter`, `JetBrains Mono`). | `:root`, `html.dark-mode, body.dark-mode` |
| 2 | `base.css` | Box-sizing reset, typography, notebook grid (`body::before`), reading bar, two-column shell, sidebar nav, social/theme controls, footer. | `#progressBar`, `.container`, `.left-column`, `.right-column`, `.footer` |
| 3 | `hero.css` | Hero grid, animated waving-hand SVG, typewriter caret, shipped chips, "path so far" timeline, `#topicGraph` neural-net & robot, floating chips. | `.hero`, `.wave`, `.typeline`, `.journey`, `#topicGraph`, `.float-chip` |
| 4 | `components.css` | Project/certificate filter bars, per-category `--brand-color` themes, responsive card grids, cursor spotlight, YouTube embed & fallback, education timeline. | `.filter-bar`, `.cert-category[data-brand]`, `.project-card`, `.video-fallback`, `.edu-timeline` |
| 5 | `motion.css` | Progressive scroll-reveal transitions, reduced-motion overrides, and responsive layout breakpoints. | `.js .reveal`, `prefers-reduced-motion`, `@media (max-width: 1100px / 820px)` |

## Key Conventions

### Anti-Flash Dark Mode
`index.html` runs a tiny inline `<head>` script that adds `dark-mode` to `<html>` before first paint when saved in `localStorage` or matched by `prefers-color-scheme: dark`. `js/main.js` keeps `<html>` and `<body>` in sync on toggle, so theme overrides target `html.dark-mode, body.dark-mode` (and `:is(html, body).dark-mode` for dark SVG fills).

### Category Brand Colors
Each category block in `components.css` sets `--brand-color` via `[data-brand="<key>"]`, which automatically styles the category icon badge, count pill, and card hover shadow:

| Section | Keys in `components.css` |
| :--- | :--- |
| Projects | `nlp`, `cv`, `asr`, `cloud`, `finance` |
| Certificates | `aws`, `anthropic`, `databricks`, `huggingface` |

When adding a brand-new category `key` in `js/data/`, add a matching `.cert-category[data-brand="<key>"] { --brand-color: ...; }` line in `css/components.css`.

### Responsive Breakpoints & Motion
- **`≤ 1100px`:** Hero collapses to a single column; featured project card stacks vertically.
- **`≤ 820px`:** Sidebar converts into a sticky top header with horizontal scrollable nav; floating hero chips hide; grids tighten for mobile.
- **`prefers-reduced-motion: reduce`:** Disables all CSS animations/transitions and smooth scrolling globally.
