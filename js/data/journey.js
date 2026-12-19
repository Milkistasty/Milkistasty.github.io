/**
 * Hero copy and "path so far" timeline data.
 * Stop flags: `edu` (education styling), `now` (active pulse),
 * and logo framing helpers (`cover`, `zoom`, `dark`).
 */
(() => {
    window.PORTFOLIO = window.PORTFOLIO || {};
    window.PORTFOLIO.data = window.PORTFOLIO.data || {};

    window.PORTFOLIO.data.heroPhrases = [
        'agents that act.',
        'models that see.',
        'retrieval that grounds answers.',
        'evals that catch failures.',
        'ML systems that scale.'
    ];

    window.PORTFOLIO.data.journey = [
        { k: 'nankai', edu: 1, yr: '2013', name: 'Nankai University', what: 'B.Ec. Financial Engineering', when: '2013 – 2017', src: 'assets/imgs/nankai.png' },
        { k: 'kpmg', yr: '2017', name: 'KPMG', what: 'Consulting', when: '2017 – 2018', src: 'assets/imgs/logos/kpmg.png' },
        { k: 'uor', edu: 1, yr: '2018', name: 'University of Reading', what: 'M.Sc. Financial Engineering', when: '2018 – 2019', src: 'assets/imgs/uor.png' },
        { k: 'cgb', yr: '2019', name: 'China Guangfa Bank', what: 'Fintech · fraud detection', when: '2019 – 2021', src: 'assets/imgs/logos/cgb.png', zoom: 1 },
        { k: 'tiktok', yr: '2021', name: 'TikTok', what: 'Short-video platform · content moderation', when: '2021 – 2023', src: 'assets/imgs/logos/tiktok.png', dark: 1 },
        { k: 'sfu', edu: 1, yr: '2023', name: 'Simon Fraser University', what: 'M.Sc. Visual Computing', when: '2023 – 2024', src: 'assets/imgs/sfu.png' },
        { k: 'cavallo', yr: '2024', name: 'Cavallo Technologies', what: 'Fintech · banking AI', when: '2024 – 2025', src: 'assets/imgs/logos/cavallo.png' },
        { k: 'samsung', yr: '2025', name: 'Samsung Research Canada', what: 'Edge devices · multi-agent assistant', when: '2025', src: 'assets/imgs/logos/samsung.png', cover: 1 },
        { k: 'autodesk', yr: 'now', name: 'Autodesk', what: 'CAD & BIM · Autodesk Assistant', when: '2025 – present', src: 'assets/imgs/logos/autodesk.png', now: 1 }
    ];
})();
