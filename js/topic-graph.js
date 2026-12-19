/**
 * Interactive SVG neural-network map (`#topicGraph`) with a pointer-tracking robot.
 * Reads live category metadata and counts from `window.PORTFOLIO.data` and routes
 * output pill clicks to the Projects filter bar or Posters / Certificates sections.
 */
(() => {
    window.PORTFOLIO = window.PORTFOLIO || {};

    /**
     * Build and wire the `#topicGraph` SVG visualization.
     * @param {{ reduceMotion?: boolean, setProjectFilter?: (key: string) => void }} [options]
     */
    window.PORTFOLIO.initTopicGraph = function initTopicGraph(options) {
        const svg = document.getElementById('topicGraph');
        if (!svg) return;

        const reduceMotion = Boolean(options && options.reduceMotion);
        const setProjectFilter = options && options.setProjectFilter;
        const data = window.PORTFOLIO.data || {};
        const projectCategories = data.projectCategories || [];
        const postersCount = (data.posters || []).length;
        const certificatesCount = (data.certificateCategories || []).reduce((sum, c) => sum + c.items.length, 0);

        svg.textContent = '';

        const NS = 'http://www.w3.org/2000/svg';
        const el = (tag, attrs, parent, text) => {
            const e = document.createElementNS(NS, tag);
            for (const k in attrs) e.setAttribute(k, attrs[k]);
            if (text != null) e.textContent = text;
            parent.appendChild(e);
            return e;
        };
        const column = (x, n, gap) => Array.from({ length: n }, (_, i) => ({ x, y: 225 + (i - (n - 1) / 2) * gap }));
        const curve = (a, b) => {
            const m = (a.x + b.x) / 2;
            return `C${m} ${a.y} ${m} ${b.y} ${b.x} ${b.y}`;
        };

        // Deterministic PRNG so edge stroke weights stay consistent across reloads
        let seed = 11;
        const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;

        const ME = { x: 222, y: 225 };
        const PILL_X = 372;
        const inputs = column(58, 4, 56).map((p, i) => ({ ...p, label: ['text', 'pixels', 'audio', 'tables'][i] }));
        const h1 = column(128, 6, 50);
        const h2 = column(318, 5, 56);

        const outs = [
            ...projectCategories.map(cat => ({
                label: cat.topicLabel || cat.filterLabel || cat.name,
                filter: cat.key,
                color: cat.topicColor || 'var(--violet)',
                glow: cat.topicGlow || '#a493ff',
                from: cat.topicFrom || [0],
                n: cat.items.length
            })),
            { label: 'Posters', target: '#posters', color: 'var(--violet)', glow: '#a493ff', n: postersCount, from: [1, 0] },
            { label: 'Certificates', target: '#certificates', color: 'var(--coral)', glow: '#ff7a5c', n: certificatesCount, from: [0, 3] }
        ];

        // Precompute highlighted edge keys per output pill for hover/focus path tracing
        column(PILL_X, outs.length, 56).forEach((p, m) => {
            const o = Object.assign(outs[m], p);
            o.as = [...new Set(o.from.flatMap(i => [i, i + 2]))];
            o.bs = [m % 5, (m + 2) % 5];
            o.keys = [
                ...o.from.flatMap(i => [i, i + 2].map(j => `i${i}-a${j}`)),
                ...o.as.map(j => `a${j}-me`),
                ...o.bs.map(k => `me-b${k}`),
                ...o.bs.map(k => `b${k}-o${m}`)
            ];
        });

        // Fully connected inter-layer edges with varied visual weight
        const gE = el('g', {}, svg);
        const E = {};
        const link = (a, b, key) => {
            const w = rnd();
            E[key] = el('path', {
                class: 'nn-e',
                d: `M${a.x} ${a.y} ${curve(a, b)}`,
                'stroke-width': (0.6 + w * 1.1).toFixed(2),
                'stroke-opacity': (0.08 + w * 0.26).toFixed(2)
            }, gE);
        };
        inputs.forEach((a, i) => h1.forEach((b, j) => link(a, b, `i${i}-a${j}`)));
        h1.forEach((a, j) => link(a, ME, `a${j}-me`));
        h2.forEach((b, k) => link(ME, b, `me-b${k}`));
        h2.forEach((a, k) => outs.forEach((o, m) => link(a, o, `b${k}-o${m}`)));

        // Ambient forward-pass pulses travelling from inputs through the robot to each output
        if (!reduceMotion) {
            const gD = el('g', {}, svg);
            outs.forEach((o, m) => {
                const a = inputs[o.from[0]];
                const b = h1[o.as[0]];
                const c = h2[o.bs[0]];
                const dot = el('circle', { r: 3.4, style: `fill:${o.color}` }, gD);
                el('animateMotion', {
                    dur: '4.2s',
                    begin: `-${(m * 0.6).toFixed(1)}s`,
                    repeatCount: 'indefinite',
                    path: `M${a.x} ${a.y} ${curve(a, b)} ${curve(b, ME)} ${curve(ME, c)} ${curve(c, o)}`
                }, dot);
            });
        }

        // Layer neurons and axis labels
        const gN = el('g', {}, svg);
        const neuron = (p, layer, j) => (p.el = el('circle', { class: 'nn-n', cx: p.x, cy: p.y, r: 7, style: `--l:${layer};--j:${j}` }, gN));
        inputs.forEach((p, i) => {
            neuron(p, 0, i);
            el('text', { class: 'nn-in', x: p.x - 14, y: p.y + 3.5, 'text-anchor': 'end' }, gN, p.label);
        });
        h1.forEach((p, j) => neuron(p, 1, j));
        h2.forEach((p, k) => neuron(p, 3, k));
        [[58, 'x'], [128, 'h₁'], [ME.x, 'wenhe(x)'], [318, 'h₂'], [PILL_X + 40, 'ŷ']].forEach(([x, t]) =>
            el('text', { class: 'nn-cap', x, y: 446, 'text-anchor': 'middle' }, svg, t));

        // Central robot avatar
        const bot = el('g', {
            class: 'bot',
            transform: `translate(${ME.x} ${ME.y})`,
            tabindex: 0,
            role: 'img',
            'aria-label': 'A small robot that stands in for Wenhe'
        }, svg);
        el('circle', { class: 'bot-orbit', r: 66 }, bot);
        const body = el('g', { class: 'bot-body' }, bot);
        el('line', { class: 'bot-stem', x1: 0, y1: -44, x2: 0, y2: -60 }, body);
        el('circle', { class: 'bot-bulb', cy: -65, r: 6 }, body);
        el('rect', { class: 'bot-ear', x: -58, y: -10, width: 12, height: 22, rx: 6 }, body);
        el('rect', { class: 'bot-ear', x: 46, y: -10, width: 12, height: 22, rx: 6 }, body);
        el('rect', { class: 'bot-shadow', x: -46, y: -40, width: 100, height: 88, rx: 38 }, body);
        el('rect', { class: 'bot-head', x: -50, y: -44, width: 100, height: 88, rx: 38 }, body);
        el('ellipse', { class: 'bot-cheek', cx: -29, cy: 12, rx: 7, ry: 4.5 }, body);
        el('ellipse', { class: 'bot-cheek', cx: 29, cy: 12, rx: 7, ry: 4.5 }, body);
        const look = el('g', { class: 'bot-look' }, body);
        const eyes = el('g', { class: 'bot-eyes' }, look);
        [-16, 16].forEach(x => {
            el('circle', { class: 'bot-eye', cx: x, cy: -6, r: 8 }, eyes);
            el('circle', { class: 'bot-shine', cx: x + 2.6, cy: -9, r: 2.6 }, eyes);
        });
        const REST = 'M-7 10 Q0 16 7 10';
        const SMILE = 'M-10 8 Q0 23 10 8 Z';
        const mouth = el('path', { class: 'bot-mouth', d: REST }, look);
        const say = el('g', { class: 'bot-say' }, bot);
        el('rect', { x: -68, y: -112, width: 136, height: 28, rx: 14 }, say);
        el('path', { d: 'M-7 -84.5 L0 -77 L7 -84.5' }, say);
        el('text', { x: 0, y: -94, 'text-anchor': 'middle' }, say, "hi, I'm Wenhe 👋");

        // Map screen pointer coords into SVG space via inverse CTM, throttled to rAF
        let target = null;
        let lastMove = 0;
        let raf = 0;
        const lookAt = (x, y) => {
            const dx = x - ME.x;
            const dy = y - ME.y;
            const d = Math.hypot(dx, dy) || 1;
            const k = Math.min(1, d / 160);
            look.style.transform = `translate(${(dx / d * 7 * k).toFixed(1)}px, ${(dy / d * 5 * k).toFixed(1)}px)`;
        };
        window.addEventListener('pointermove', e => {
            lastMove = Date.now();
            if (target || raf) return;
            raf = requestAnimationFrame(() => {
                raf = 0;
                const ctm = svg.getScreenCTM();
                if (!ctm) return;
                const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(ctm.inverse());
                lookAt(p.x, p.y);
            });
        }, { passive: true });
        if (!reduceMotion) {
            setInterval(() => {
                if (target || Date.now() - lastMove < 4000) return;
                const o = outs[Math.floor(Math.random() * outs.length)];
                lookAt(o.x + 40, o.y);
            }, 2600);
        }

        // Brief greeting bubble on load, robot click, or waving-hand hover
        const greet = on => bot.classList.toggle('say', on);
        setTimeout(() => greet(true), 900);
        setTimeout(() => greet(false), 4200);
        let greetTimer = 0;
        const hi = () => {
            greet(true);
            clearTimeout(greetTimer);
            greetTimer = setTimeout(() => greet(false), 2500);
        };
        bot.addEventListener('click', hi);
        document.querySelector('.hero-title .wave')?.addEventListener('mouseenter', hi);

        const focusOn = o => {
            target = o;
            svg.classList.add('focus');
            svg.style.setProperty('--hc', o.color);
            bot.style.setProperty('--eye', o.glow);
            bot.classList.add('happy');
            mouth.setAttribute('d', SMILE);
            o.keys.forEach(k => {
                E[k].classList.add('hot');
                gE.appendChild(E[k]); // raise active edges above dimmed ones
            });
            [...o.from.map(i => inputs[i]), ...o.as.map(j => h1[j]), ...o.bs.map(k => h2[k])].forEach(p => p.el.classList.add('on'));
            lookAt(o.x + 40, o.y);
        };
        const focusOff = () => {
            target = null;
            svg.classList.remove('focus');
            svg.querySelectorAll('.hot, .on').forEach(e => e.classList.remove('hot', 'on'));
            bot.style.removeProperty('--eye');
            bot.classList.remove('happy');
            mouth.setAttribute('d', REST);
        };

        // Clickable & keyboard-accessible output pills
        outs.forEach(o => {
            const w = Math.max(96, o.label.length * 7.4 + 44);
            const h = 32;
            const cx = o.x + w / 2;
            const g = el('g', { class: 'node', tabindex: 0, role: 'button', 'aria-label': `${o.label}: ${o.n}` }, svg);
            el('rect', { x: o.x, y: o.y - h / 2, width: w, height: h, rx: 16, style: `--c:${o.color}` }, g);
            el('text', { x: cx - 6, y: o.y + 4.5, 'text-anchor': 'middle', class: 'node-t' }, g, o.label);
            el('text', { x: o.x + w - 16, y: o.y + 4.5, 'text-anchor': 'middle', class: 'node-n', style: `fill:${o.color}` }, g, o.n);

            const go = () => {
                if (o.filter && typeof setProjectFilter === 'function') {
                    setProjectFilter(o.filter);
                    document.getElementById('projectFilter')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                } else if (o.target) {
                    document.querySelector(o.target)?.scrollIntoView({ behavior: 'smooth' });
                }
            };
            g.addEventListener('click', go);
            g.addEventListener('keydown', e => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    go();
                }
            });
            g.addEventListener('mouseenter', () => focusOn(o));
            g.addEventListener('mouseleave', focusOff);
            g.addEventListener('focus', () => focusOn(o));
            g.addEventListener('blur', focusOff);
        });
    };
})();
