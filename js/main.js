/**
 * Portfolio bootstrapper (loaded last via `<script defer>`).
 * Order matters: render dynamic sections first so filters, card spotlights,
 * scroll-spy, and IntersectionObserver reveals attach to the final DOM.
 */
(() => {
    const PORTFOLIO = window.PORTFOLIO = window.PORTFOLIO || {};
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function readStoredTheme() {
        try {
            return localStorage.getItem('theme');
        } catch {
            return null;
        }
    }

    function writeStoredTheme(theme) {
        try {
            localStorage.setItem('theme', theme);
        } catch {
            // Ignore storage errors in restricted browsing modes
        }
    }

    /**
     * Sync light/dark mode on both `<html>` and `<body>` (matching the `<head>` anti-flash script),
     * defaulting to system `prefers-color-scheme` when no explicit choice is stored.
     */
    function initTheme() {
        const darkModeToggle = document.getElementById('darkModeToggle');
        const toggleIcon = document.getElementById('toggleIcon');
        const stored = readStoredTheme();
        const preferDark = stored ? stored === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;

        const applyTheme = isDark => {
            document.documentElement.classList.toggle('dark-mode', isDark);
            document.body.classList.toggle('dark-mode', isDark);
            if (toggleIcon) toggleIcon.textContent = isDark ? '☀️' : '🌙';
        };

        applyTheme(preferDark);

        if (darkModeToggle) {
            darkModeToggle.addEventListener('click', () => {
                const nextIsDark = !document.body.classList.contains('dark-mode');
                applyTheme(nextIsDark);
                writeStoredTheme(nextIsDark ? 'dark' : 'light');
            });
        }
    }

    /** Highlight the active sidebar nav link and update the top `#progressBar` on scroll. */
    function initScrollSpy() {
        const navLinks = document.querySelectorAll('.nav-item');
        const sections = document.querySelectorAll('section.section[id]');
        const progressBar = document.getElementById('progressBar');

        function highlightNavOnScroll() {
            let currentSection = '';
            sections.forEach(section => {
                const sectionTop = section.getBoundingClientRect().top + window.scrollY;
                if (window.scrollY >= sectionTop - window.innerHeight / 3) {
                    currentSection = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                link.classList.toggle('active', link.getAttribute('href').slice(1) === currentSection);
            });

            if (progressBar) {
                const max = document.documentElement.scrollHeight - window.innerHeight;
                progressBar.style.width = (max > 0 ? window.scrollY / max * 100 : 0) + '%';
            }
        }

        window.addEventListener('scroll', highlightNavOnScroll, { passive: true });
        highlightNavOnScroll();
    }

    /**
     * Wire category filter chips to toggle `.is-hidden` on `.cert-category` groups.
     * Newly shown cards receive `.in` immediately so off-screen filtered items aren't stuck invisible.
     * @param {string} barId
     * @param {string} scopeSelector
     * @returns {(filterKey: string) => void}
     */
    function initFilter(barId, scopeSelector) {
        const chips = document.querySelectorAll(`#${barId} .filter-chip`);
        const categories = document.querySelectorAll(`${scopeSelector} .cert-category`);

        const set = filterKey => {
            chips.forEach(chip => chip.classList.toggle('on', chip.dataset.filter === filterKey));
            categories.forEach(cat => {
                const show = filterKey === 'all' || cat.dataset.brand === filterKey;
                cat.classList.toggle('is-hidden', !show);
                if (show) cat.querySelectorAll('.reveal').forEach(r => r.classList.add('in'));
            });
        };

        chips.forEach(chip => {
            const filterKey = chip.dataset.filter;
            const badge = chip.querySelector('span');
            if (badge) {
                badge.textContent = document.querySelectorAll(
                    filterKey === 'all'
                        ? `${scopeSelector} .project-card`
                        : `${scopeSelector} [data-brand="${filterKey}"] .project-card`
                ).length;
            }
            chip.addEventListener('click', () => set(filterKey));
        });

        return set;
    }

    /** Update `--mx`/`--my` CSS variables so the radial hover spotlight tracks the cursor. */
    function initCardSpotlight() {
        document.querySelectorAll('.project-card').forEach(card => {
            card.addEventListener('pointermove', e => {
                const r = card.getBoundingClientRect();
                card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
                card.style.setProperty('--my', (e.clientY - r.top) + 'px');
            });
        });
    }

    /** Progressively reveal `.reveal` elements as they enter the viewport (or immediately if reduced motion). */
    function initReveal() {
        document.querySelectorAll('.cert-category-header, .project-card, .filter-bar').forEach(e => e.classList.add('reveal'));

        if ('IntersectionObserver' in window && !reduceMotion) {
            const io = new IntersectionObserver(entries => {
                entries.forEach(en => {
                    if (!en.isIntersecting) return;
                    en.target.classList.add('in');
                    io.unobserve(en.target);
                });
            }, { rootMargin: '0px 0px -8% 0px' });
            document.querySelectorAll('.reveal').forEach(e => io.observe(e));
        } else {
            document.querySelectorAll('.reveal').forEach(e => e.classList.add('in'));
        }
    }

    // Boot sequence
    if (typeof PORTFOLIO.renderAll === 'function') PORTFOLIO.renderAll();

    initTheme();

    const yearEl = document.getElementById('current-year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    initScrollSpy();

    const setProjectFilter = initFilter('projectFilter', '#projectContainer');
    PORTFOLIO.setProjectFilter = setProjectFilter;
    initFilter('certFilter', '#certContainer');

    if (typeof PORTFOLIO.initHero === 'function') {
        PORTFOLIO.initHero({ reduceMotion });
    }

    if (typeof PORTFOLIO.initTopicGraph === 'function') {
        PORTFOLIO.initTopicGraph({ reduceMotion, setProjectFilter });
    }

    initCardSpotlight();
    initReveal();
})();
