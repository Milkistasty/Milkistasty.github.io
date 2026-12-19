# `js/` — Data & Interactive Runtime

All JavaScript uses classic `<script defer>` tags sharing a single namespace (`window.PORTFOLIO`) so the site runs identically on **GitHub Pages (`https://`)** and **direct local disk preview (`file://`)** without ES-module or `fetch()` CORS errors.

## Boot & Data Flow

```mermaid
sequenceDiagram
    participant HTML as index.html (&lt;script defer&gt;)
    participant DATA as js/data/*.js
    participant RENDER as js/render.js
    participant MAIN as js/main.js
    participant WIDGETS as hero.js &amp; topic-graph.js

    HTML->>DATA: Populate window.PORTFOLIO.data
    HTML->>MAIN: Execute boot sequence (loaded last)
    MAIN->>RENDER: PORTFOLIO.renderAll()
    RENDER-->>HTML: Mount filter bars, categories, cards, education
    MAIN->>MAIN: initTheme(), initScrollSpy(), initFilter()
    MAIN->>WIDGETS: initHero() &amp; initTopicGraph({ setProjectFilter })
    WIDGETS-->>HTML: Mount #journeyTrack, typewriter, #topicGraph SVG + robot
    MAIN->>MAIN: initCardSpotlight(), initReveal()
```

## Runtime Modules (`js/`)

| Load Order | File | Export on `window.PORTFOLIO` | Responsibility |
| :-: | :--- | :--- | :--- |
| 1 | `render.js` | `renderAll()` | Renders Projects, Posters, Certificates, and Education from `PORTFOLIO.data`, computes `.cert-count` and filter counts automatically, and swaps YouTube iframes for `.video-fallback` thumbnails under `file://`. |
| 2 | `hero.js` | `initHero({ reduceMotion })` | Builds the interactive `#journeyTrack` timeline and runs the `#typed` typewriter loop. |
| 3 | `topic-graph.js` | `initTopicGraph({ reduceMotion, setProjectFilter })` | Draws the `#topicGraph` neural-network SVG + pointer-tracking robot from live category metadata/counts and routes output clicks to filters or sections. |
| 4 | `main.js` | `setProjectFilter` *(set on boot)* | Runs the initialization pipeline: rendering, persisted dark mode (`localStorage` + system fallback), copyright year, scroll-spy (`section.section[id]` + `#progressBar`), filters, card spotlight, and `IntersectionObserver` scroll reveals. |

## Data Modules (`js/data/`)

| File | Key on `window.PORTFOLIO.data` | Used By |
| :--- | :--- | :--- |
| `data/journey.js` | `journey`, `heroPhrases` | `hero.js` |
| `data/projects.js` | `projectCategories` | `render.js`, `topic-graph.js` |
| `data/posters.js` | `posters` | `render.js`, `topic-graph.js` |
| `data/certificates.js` | `certificateCategories` | `render.js`, `topic-graph.js` |
| `data/education.js` | `education` | `render.js` |

## Schema Cheat-Sheet

### Adding a Project (`js/data/projects.js`)
Append to an existing category's `items` array:

```js
{
    image: './assets/imgs/my-project.png',   // or use youtubeId + videoTitle (+ optional featured: true)
    alt: 'Short accessible description',
    title: 'Project Title',
    authorsHtml: '<b>Wenhe Wang</b>, Co-Author',
    venue: 'Conference / Course / Company',
    links: [{ label: 'Project Page', href: 'https://example.com' }],
    description: 'One-sentence summary of what was built.'
}
```

### Adding a Certificate (`js/data/certificates.js`)
Append to an existing platform's `items` array (`aws`, `anthropic`, `databricks`, or `huggingface`):

```js
{
    image: './assets/imgs/my-cert.png',
    alt: 'Certificate Name',
    title: 'Certificate Name',
    links: [{ label: 'View Credential', href: 'https://credential-url' }]
}
```

All category header counts (`.cert-count`), filter-chip badges, and `#topicGraph` counts update automatically from array lengths — no manual count updates needed.
