/**
 * Data-driven DOM renderers for Projects, Posters, Certificates, and Education.
 * Reads from `window.PORTFOLIO.data` and exposes `window.PORTFOLIO.renderAll()`.
 */
(() => {
    window.PORTFOLIO = window.PORTFOLIO || {};

    /** Create an element with optional class name and plain text content. */
    function el(tag, className, text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text != null) node.textContent = text;
        return node;
    }

    /**
     * Render YouTube media for a featured project card.
     * Under `file://`, YouTube embeds reject requests without an http(s) Referer,
     * so we render a clickable thumbnail fallback instead of a broken iframe.
     * @param {Object} item
     * @returns {HTMLElement}
     */
    function createVideoMedia(item) {
        const wrap = el('div', 'project-video');
        const id = item.youtubeId;
        const title = item.videoTitle || item.title;

        if (location.protocol === 'file:') {
            const link = el('a', 'video-fallback');
            link.href = `https://www.youtube.com/watch?v=${id}`;
            link.target = '_blank';
            link.rel = 'noopener';

            const img = el('img');
            img.src = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
            img.alt = title;

            const play = el('span', 'play');
            const note = el('span', 'note', 'local preview · opens on YouTube');
            link.append(img, play, note);
            wrap.appendChild(link);
            return wrap;
        }

        const frame = el('iframe');
        frame.src = `https://www.youtube.com/embed/${id}?playsinline=1&rel=0`;
        frame.title = title;
        frame.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
        frame.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
        frame.setAttribute('allowfullscreen', '');
        wrap.appendChild(frame);
        return wrap;
    }

    /** Render a lazy-loaded card thumbnail wrapper. */
    function createImageMedia(item) {
        const wrap = el('div', 'project-image');
        const img = el('img');
        img.src = item.image;
        img.alt = item.alt || item.title;
        img.loading = 'lazy';
        wrap.appendChild(img);
        return wrap;
    }

    /**
     * Build a portfolio card element (shared by projects, posters, and certificates).
     * Plain-text fields use `textContent`; only trusted `authorsHtml` uses `innerHTML`.
     * @param {Object} item
     * @returns {HTMLElement}
     */
    function createCard(item) {
        const card = el('div', item.featured ? 'project-card featured' : 'project-card');
        card.appendChild(item.youtubeId ? createVideoMedia(item) : createImageMedia(item));

        const info = el('div', 'project-info');
        info.appendChild(el('h3', '', item.title));

        if (item.authorsHtml || item.venue) {
            const meta = el('p');
            if (item.authorsHtml) {
                meta.innerHTML = item.authorsHtml;
            }
            if (item.venue) {
                if (item.authorsHtml) meta.appendChild(document.createElement('br'));
                meta.appendChild(el('em', '', item.venue));
            }
            info.appendChild(meta);
        }

        (item.links || []).forEach(linkData => {
            const a = el('a', '', linkData.label);
            a.href = linkData.href;
            info.appendChild(a);
        });

        if (item.description) {
            info.appendChild(el('p', '', item.description));
        }

        card.appendChild(info);
        return card;
    }

    /**
     * Populate a category filter bar with an "All" chip plus one chip per category,
     * deriving badge counts directly from the category item arrays.
     */
    function renderFilterBar(barId, categories) {
        const bar = document.getElementById(barId);
        if (!bar) return;
        bar.textContent = '';

        const total = categories.reduce((sum, cat) => sum + cat.items.length, 0);
        const specs = [
            { key: 'all', label: 'All', count: total },
            ...categories.map(cat => ({ key: cat.key, label: cat.filterLabel || cat.name, count: cat.items.length }))
        ];

        specs.forEach((spec, idx) => {
            const btn = el('button', idx === 0 ? 'filter-chip on' : 'filter-chip');
            btn.type = 'button';
            btn.dataset.filter = spec.key;
            btn.append(document.createTextNode(`${spec.label} `), el('span', '', String(spec.count)));
            bar.appendChild(btn);
        });
    }

    /** Render grouped `.cert-category` blocks with auto-computed `.cert-count` badges. */
    function renderCategories(container, categories, gridClass) {
        if (!container) return;
        container.textContent = '';

        categories.forEach(cat => {
            const block = el('div', 'cert-category');
            block.dataset.brand = cat.key;

            const header = el('div', 'cert-category-header');
            const icon = el('span', 'cert-brand-icon');
            icon.innerHTML = cat.iconHtml;
            const name = el('h3', 'cert-brand-name', cat.name);
            const count = el('span', 'cert-count', String(cat.items.length));
            header.append(icon, name, count);

            const grid = el('div', gridClass);
            cat.items.forEach(item => grid.appendChild(createCard(item)));

            block.append(header, grid);
            container.appendChild(block);
        });
    }

    /** Render research poster cards into `#posterGrid`. */
    function renderPosters(container, posters) {
        if (!container) return;
        container.textContent = '';
        posters.forEach(item => container.appendChild(createCard(item)));
    }

    /** Render education timeline items and coursework chips into `#eduTimeline`. */
    function renderEducation(container, education) {
        if (!container) return;
        container.textContent = '';

        education.forEach(entry => {
            const li = el('li', 'edu-item reveal');

            const logoWrap = el('div', 'edu-logo');
            const img = el('img');
            img.src = entry.logo;
            img.alt = entry.alt || entry.school;
            img.loading = 'lazy';
            logoWrap.appendChild(img);

            const body = el('div', 'edu-body');
            body.appendChild(el('span', 'edu-when', entry.when));
            body.appendChild(el('h3', '', entry.school));
            body.appendChild(el('strong', '', entry.degree));
            body.appendChild(el('p', 'edu-label', 'Notable Coursework'));

            const chips = el('ul', 'course-chips');
            entry.coursework.forEach(course => chips.appendChild(el('li', '', course)));
            body.appendChild(chips);

            li.append(logoWrap, body);
            container.appendChild(li);
        });
    }

    /** Mount all data-driven portfolio sections into the page shell. */
    window.PORTFOLIO.renderAll = function renderAll() {
        const data = window.PORTFOLIO.data || {};
        const projects = data.projectCategories || [];
        const posters = data.posters || [];
        const certificates = data.certificateCategories || [];
        const education = data.education || [];

        renderFilterBar('projectFilter', projects);
        renderCategories(document.getElementById('projectContainer'), projects, 'project-grid');

        renderPosters(document.getElementById('posterGrid'), posters);

        renderFilterBar('certFilter', certificates);
        renderCategories(document.getElementById('certContainer'), certificates, 'project-grid cert-grid');

        renderEducation(document.getElementById('eduTimeline'), education);
    };
})();
