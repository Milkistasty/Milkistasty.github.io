/**
 * Research poster cards rendered into `#posterGrid` by `js/render.js`.
 * Follows the same card schema as `js/data/projects.js` items.
 */
(() => {
    window.PORTFOLIO = window.PORTFOLIO || {};
    window.PORTFOLIO.data = window.PORTFOLIO.data || {};

    window.PORTFOLIO.data.posters = [
        {
            image: './assets/imgs/nlp-finalproject.png',
            alt: 'LLaVa Project',
            title: 'Contrastive Approach in LLaVa',
            authorsHtml: 'Gouttham Nambirajam, <b>Wenhe Wang</b>, and Raj Shreyas Penukonda',
            venue: 'SFU Class Final Project, CMPT 713: Natural Language Processing',
            links: [
                { label: 'Poster,', href: './assets/imgs/nlp-finalproject.png' },
                { label: 'Code', href: 'https://github.com/Milkistasty/CMPT713-NLP/tree/main/project' }
            ],
            description: 'Classified paired-image relationships by modifying the LLaVa 3.1 architecture and fine-tuning it on a contrastive dataset of augmented image / prompt pairs.'
        },
        {
            image: './assets/imgs/cv-stylegan3.jpeg',
            alt: 'StyleGAN3',
            title: 'This Cow Does Not Exist: Applying StyleGAN3 for Creating Realistic Cow Images',
            authorsHtml: '<b>Wenhe Wang</b> and Hongchen Song',
            venue: 'SFU Class Final Project, CMPT 743: Practices in Visual Computing 2',
            links: [
                { label: 'Poster,', href: './assets/imgs/cv-stylegan3.jpeg' },
                { label: 'Project Introduction,', href: 'https://github.com/Milkistasty/This-Cow-Does-Not-Exist' },
                { label: 'Try it out,', href: 'https://milkistasty.github.io/This-Cow-Does-Not-Exist/index.html' },
                { label: 'Code', href: 'https://github.com/Milkistasty/CMPT743-Visual-Computing-2/tree/main/Final_Project' }
            ],
            description: 'Generated a synthetic cow-image dataset by re-training StyleGAN3 on a curated set of real cow photographs — demonstrating high-fidelity domain-specific image synthesis.'
        }
    ];
})();
