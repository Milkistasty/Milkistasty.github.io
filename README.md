# Wenhe Wang — Personal Portfolio

Source code for [milkistasty.github.io](https://milkistasty.github.io/) — a zero-build static portfolio website styled in a research-notebook theme and hosted on GitHub Pages.

## Architecture

```mermaid
flowchart LR
    HTML["index.html<br/>semantic shell + mount points"]

    subgraph CSS["css/ (parallel &lt;link&gt;)"]
        C1["tokens.css → base.css → hero.css<br/>→ components.css → motion.css"]
    end

    subgraph DATA["js/data/ (window.PORTFOLIO.data)"]
        D1["journey · projects · posters<br/>certificates · education"]
    end

    subgraph APP["js/ (&lt;script defer&gt;)"]
        R["render.js"] --> M["main.js"]
        H["hero.js"] --> M
        G["topic-graph.js"] --> M
    end

    ASSETS["assets/imgs/<br/>photos, thumbnails &amp; logos"]

    HTML --> CSS
    HTML --> DATA
    DATA --> R
    DATA --> H
    DATA --> G
    M -->|"DOM, filters, scroll-spy,<br/>theme, reveal"| HTML
    ASSETS -.-> DATA
```

## Directory Map

| Path | Purpose | Docs |
| :--- | :--- | :--- |
| `index.html` | Thin semantic shell (sidebar, hero chrome, waving-hand SVG, section mount points, `<link>` & `<script defer>` tags). | — |
| `css/` | 5 modular stylesheets covering design tokens, layout, hero animations, cards, and responsive/motion rules. | [`css/README.md`](css/README.md) |
| `js/` | 4 runtime scripts (`render`, `hero`, `topic-graph`, `main`) plus 5 structured content modules under `js/data/`. | [`js/README.md`](js/README.md) |
| `assets/imgs/` | Portrait, project/poster thumbnails, certificate images, university logos, and company logos (`assets/imgs/logos/`). | — |
| `openspec/` | OpenSpec spec-driven workflow (`specs/` main specifications and `changes/archive/` history). | — |

## Adding Content

All portfolio sections are data-driven — category counts (`.cert-count`), filter chips, and hero `#topicGraph` badges update automatically.

1. Drop your image into `assets/imgs/` (or `assets/imgs/logos/` for company timeline logos).
2. Add an entry to the matching file in `js/data/`:
   - **Project:** `js/data/projects.js` *(if adding a new category `key`, also add a `--brand-color` rule in `css/components.css`)*
   - **Poster:** `js/data/posters.js`
   - **Certificate:** `js/data/certificates.js`
   - **Timeline stop / typewriter phrase:** `js/data/journey.js`
   - **Education entry:** `js/data/education.js`

## Running Locally

- **Quick preview (no server):** double-click `index.html` (`file://`). All modular CSS/JS load without CORS errors, and the featured YouTube embed automatically falls back to a clickable thumbnail.
- **Full preview (with inline YouTube embeds):**
  ```bash
  python -m http.server 8000
  ```
  Then open `http://localhost:8000`.

## Deployment

Pushing to `main` publishes directly via GitHub Pages — there is no build step, package manager, or CI artifact to maintain.

---

*Forked from Zareef Safdar's [safdarzareef.github.io](https://safdarzareef.github.io/#about) and redesigned in a research-notebook theme.*
