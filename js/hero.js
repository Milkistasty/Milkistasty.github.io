/**
 * Hero interactive widgets: the "path so far" timeline and rotating typewriter line.
 * Exposes `window.PORTFOLIO.initHero(options)`.
 */
(() => {
    window.PORTFOLIO = window.PORTFOLIO || {};

    /**
     * Populate `#journeyTrack` with keyboard- and pointer-interactive career/education stops,
     * defaulting the selection to the most recent stop.
     * @param {Array<Object>} journey
     */
    function initJourney(journey) {
        const track = document.getElementById('journeyTrack');
        const note = document.getElementById('journeyNote');
        if (!track || !note || !journey.length) return;

        track.textContent = '';
        const show = j => {
            note.textContent = '';
            const b = document.createElement('b');
            b.textContent = j.name;
            const span = document.createElement('span');
            span.textContent = j.when;
            note.append(b, document.createTextNode(` · ${j.what} `), span);
        };

        journey.forEach((j, i) => {
            const li = document.createElement('li');
            li.className = 'stop ' + (j.edu ? 'edu' : 'work') + (j.now ? ' now' : '');
            li.style.setProperty('--i', i);
            li.tabIndex = 0;
            li.setAttribute('aria-label', `${j.name}, ${j.what}, ${j.when}`);

            const yr = document.createElement('span');
            yr.className = 'yr';
            yr.textContent = j.yr;

            const dot = document.createElement('span');
            dot.className = 'dot';

            const lg = document.createElement('span');
            lg.className = `lg${j.cover ? ' cover' : ''}${j.zoom ? ' zoom' : ''}${j.dark ? ' dark' : ''}`;
            const img = document.createElement('img');
            img.src = j.src;
            img.alt = j.name;
            lg.appendChild(img);

            li.append(yr, dot, lg);
            ['mouseenter', 'focus'].forEach(ev => li.addEventListener(ev, () => {
                track.querySelectorAll('.stop').forEach(s => s.classList.toggle('sel', s === li));
                show(j);
            }));
            track.appendChild(li);
        });

        const last = track.lastElementChild;
        if (last) {
            last.classList.add('sel');
            show(journey[journey.length - 1]);
        }
    }

    /**
     * Cycle phrases in `#typed` with a delete/type cadence; skipped when reduced motion is enabled.
     * @param {string[]} phrases
     * @param {boolean} reduceMotion
     */
    function initTypewriter(phrases, reduceMotion) {
        const typed = document.getElementById('typed');
        if (!typed || !phrases.length || reduceMotion) return;

        let p = 0;
        let i = phrases[0].length;
        let deleting = true;

        setTimeout(function tick() {
            const word = phrases[p];
            i += deleting ? -1 : 1;
            typed.textContent = word.slice(0, i);
            let wait = deleting ? 35 : 70;
            if (!deleting && i === word.length) {
                deleting = true;
                wait = 2200;
            } else if (deleting && i === 0) {
                deleting = false;
                p = (p + 1) % phrases.length;
                wait = 300;
            }
            setTimeout(tick, wait);
        }, 2600);
    }

    /**
     * Initialize hero timeline and typewriter widgets.
     * @param {{ reduceMotion?: boolean }} [options]
     */
    window.PORTFOLIO.initHero = function initHero(options) {
        const data = window.PORTFOLIO.data || {};
        initJourney(data.journey || []);
        initTypewriter(data.heroPhrases || [], Boolean(options && options.reduceMotion));
    };
})();
