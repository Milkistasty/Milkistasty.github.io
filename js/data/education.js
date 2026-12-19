/**
 * Education timeline entries rendered into `#eduTimeline` by `js/render.js`.
 */
(() => {
    window.PORTFOLIO = window.PORTFOLIO || {};
    window.PORTFOLIO.data = window.PORTFOLIO.data || {};

    window.PORTFOLIO.data.education = [
        {
            logo: 'assets/imgs/sfu.png',
            alt: 'Simon Fraser University',
            when: 'September 2023 to December 2024',
            school: 'Simon Fraser University',
            degree: 'Master of Science (Applied Sciences) in Visual Computing',
            coursework: [
                'Visual Computing Lab',
                'Machine Learning',
                'Distributed and Cloud Systems',
                'Computer Vision',
                'Natural Language Processing',
                'Computer Animation'
            ]
        },
        {
            logo: 'assets/imgs/uor.png',
            alt: 'University of Reading',
            when: 'September 2018 to July 2019',
            school: 'University of Reading',
            degree: 'Master of Science in Financial Engineering',
            coursework: [
                'Quantitative Methods for Finance',
                'Securities, Futures and Options',
                'Fixed Income and Equity Investments',
                'Stochastic Calculus and Probability',
                'C++ for Financial Engineering',
                'Essentials of Financial Engineering',
                'Derivatives Modelling',
                'Numerical Methods for Financial Engineering',
                'Derivative Securities: Pricing, Trading and Hedging',
                'Advanced Derivatives Modelling'
            ]
        },
        {
            logo: 'assets/imgs/nankai.png',
            alt: 'Nankai University',
            when: 'September 2013 to June 2017',
            school: 'Nankai University',
            degree: 'Bachelor of Economics in Financial Engineering',
            coursework: [
                'C++ Fundamentals',
                'Matlab for Finance',
                'Econometrics',
                'Linear Algebra',
                'Advanced Mathematics',
                'Statistics',
                'Microeconomics',
                'Macroeconomics'
            ]
        }
    ];
})();
