/**
 * Project categories and cards rendered by `js/render.js` and indexed by `js/topic-graph.js`.
 * Category `topic*` fields drive the hero neural-network output pills; items support either
 * `youtubeId` (rendered as iframe over HTTP(S) or thumbnail link over `file:`) or `image`.
 */
(() => {
    window.PORTFOLIO = window.PORTFOLIO || {};
    window.PORTFOLIO.data = window.PORTFOLIO.data || {};

    window.PORTFOLIO.data.projectCategories = [
        {
            key: 'nlp',
            filterLabel: 'NLP',
            name: 'Natural Language Processing',
            iconHtml: '<i class="fas fa-comments"></i>',
            topicLabel: 'NLP & LLMs',
            topicColor: 'var(--violet)',
            topicGlow: '#a493ff',
            topicFrom: [0],
            items: [
                {
                    featured: true,
                    youtubeId: 'P7-3LDrC1aM',
                    videoTitle: 'Create Drawings Automatically with Autodesk Assistant',
                    title: 'Autodesk Assistant Personalization: Predictive Prompts and Next-Generation Agentic Software',
                    authorsHtml: '<b>Wenhe Wang</b>',
                    venue: 'Senior Applied Machine Learning Scientist, Personalization Team, AEC, Autodesk',
                    links: [
                        { label: 'Watch the Autodesk Fusion demo on YouTube', href: 'https://www.youtube.com/watch?v=P7-3LDrC1aM' }
                    ],
                    description: 'Global launched Predictive Prompts across Autodesk products, and developing next-generation agentic capabilities as part of Autodesk Assistant, integrating with offline and real-time personalization data, tool, MCP pipelines with model evaluation and guardrail research, while advancing user chat-history research, context engineering, and prompt engineering to deliver relevant, personalized, and reliable user experiences.'
                },
                {
                    image: './assets/imgs/nlp-PO.jpg',
                    alt: 'Preference Optimization',
                    title: 'Preference Optimization',
                    authorsHtml: '<b>Wenhe Wang</b>, Gouttham Nambirajam, and Raj Shreyas Penukonda',
                    venue: 'SFU Class Project, CMPT 713: Natural Language Processing',
                    links: [
                        { label: 'Project Page', href: 'https://anoopsarkar.github.io/nlp-class/hw4.html' }
                    ],
                    description: 'Improved instruction-following behavior of Qwen 2.5 0.5B-Instruct by fine-tuning with the ORPO preference-optimization framework as an alternative to RLHF.'
                },
                {
                    image: './assets/imgs/nlp-prefixtuning.jpg',
                    alt: 'Prompt Tuning for Text Generation',
                    title: 'Prompt Tuning for Text Generation',
                    authorsHtml: '<b>Wenhe Wang</b>, Gouttham Nambirajam, and Raj Shreyas Penukonda',
                    venue: 'SFU Class Project, CMPT 713: Natural Language Processing',
                    links: [
                        { label: 'Project Page', href: 'https://anoopsarkar.github.io/nlp-class/hw3.html' }
                    ],
                    description: 'Adapted GPT-2 to table-to-text generation via lightweight prompt tuning, demonstrating parameter-efficient adaptation without full fine-tuning.'
                },
                {
                    image: './assets/imgs/nlp-bertchunking.jpg',
                    alt: 'BERT Finetuning for Robust Phrasal Chunking',
                    title: 'BERT Finetuning for Robust Phrasal Chunking',
                    authorsHtml: '<b>Wenhe Wang</b>, Gouttham Nambirajam, and Raj Shreyas Penukonda',
                    venue: 'SFU Class Project, CMPT 713: Natural Language Processing',
                    links: [
                        { label: 'Project Page', href: 'https://anoopsarkar.github.io/nlp-class/hw2.html' }
                    ],
                    description: 'Built a robust phrasal chunker by fine-tuning a BERT-based Transformer, comparing transformer transfer learning against classical sequence-labeling baselines.'
                },
                {
                    image: './assets/imgs/nlp-analogy.jpg',
                    alt: 'Word Vectors and the Analogy Task',
                    title: 'Word Vectors and the Analogy Task',
                    authorsHtml: '<b>Wenhe Wang</b>, Gouttham Nambirajam, and Raj Shreyas Penukonda',
                    venue: 'SFU Class Project, CMPT 713: Natural Language Processing',
                    links: [
                        { label: 'Project Page', href: 'https://anoopsarkar.github.io/nlp-class/hw1.html' }
                    ],
                    description: 'Solved word-analogy tasks with pre-trained GloVe embeddings, then improved their semantic structure via retrofitting against external lexical resources.'
                },
                {
                    image: './assets/imgs/nlp-ensegment.jpg',
                    alt: 'Segmentation into Words',
                    title: 'Segmentation into Words',
                    authorsHtml: '<b>Wenhe Wang</b>, Gouttham Nambirajam, and Raj Shreyas Penukonda',
                    venue: 'SFU Class Project, CMPT 713: Natural Language Processing',
                    links: [
                        { label: 'Project Page', href: 'https://anoopsarkar.github.io/nlp-class/hw0.html' }
                    ],
                    description: 'Recovered word boundaries from unsegmented English text using an N-gram language model, returning the most plausible segmentation under a probabilistic scoring function.'
                }
            ]
        },
        {
            key: 'cv',
            filterLabel: 'Vision & Graphics',
            name: 'Computer Vision & Graphics',
            iconHtml: '<i class="fas fa-eye"></i>',
            topicLabel: 'Vision & Graphics',
            topicColor: 'var(--green)',
            topicGlow: '#6cc79c',
            topicFrom: [1],
            items: [
                {
                    image: './assets/imgs/hologram.jpg',
                    alt: 'Unity Cyberpunk Hologram and Teleport effects',
                    title: 'Unity Cyberpunk Hologram and Teleport effects',
                    authorsHtml: '<b>Wenhe Wang</b> and Gouttham Nambirajam',
                    venue: 'SFU Class Final Project, CMPT 766: Computer Animation',
                    links: [
                        { label: 'Final Effect,', href: 'https://drive.google.com/file/d/1JZXf-9xNkrojzsw_pUExbjAIIx6uAZZ7/view?usp=sharing' },
                        { label: 'Presentation Slides', href: 'https://docs.google.com/presentation/d/1wmeqJLUH5gBu10zW9S1dUVnSXDkdheku/edit?usp=sharing&ouid=117583969342236003405&rtpof=true&sd=true' }
                    ],
                    description: 'Reimplemented two Cyberpunk-inspired 3D visual effects — a hologram and a teleport — from scratch in Unity using custom shader scripts and the Unity Render Pipeline.'
                },
                {
                    image: './assets/imgs/cv-neuralfield.jpeg',
                    alt: '3D Reconstruction using Neural Fields',
                    title: '3D Reconstruction using Neural Fields (NeRF)',
                    authorsHtml: '<b>Wenhe Wang</b>',
                    venue: 'SFU Class Project, CMPT 743: Practices in Visual Computing 2',
                    links: [
                        { label: 'Project Page', href: 'https://github.com/Milkistasty/CMPT743-Visual-Computing-2?tab=readme-ov-file' }
                    ],
                    description: 'Reconstructed 3D objects from occupancy-field samples by training an MLP over a learned 3D feature grid — a neural-field alternative to mesh-based reconstruction.'
                },
                {
                    image: './assets/imgs/cv-latentmanipulation.png',
                    alt: 'Latent Manipulation with StyleGAN2',
                    title: 'Latent Manipulation with StyleGAN2',
                    authorsHtml: '<b>Wenhe Wang</b>',
                    venue: 'SFU Class Project, CMPT 743: Practices in Visual Computing 2',
                    links: [
                        { label: 'Project Page', href: 'https://github.com/Milkistasty/CMPT743-Visual-Computing-2?tab=readme-ov-file' }
                    ],
                    description: "Controlled generated image attributes via StyleGAN2's latent space — combining interpolation, style mixing, and directional manipulation to seamlessly blend and alter visual features."
                },
                {
                    image: './assets/imgs/cv-cyclegan.jpg',
                    alt: 'Image to image translation with CycleGAN',
                    title: 'Image to image translation with CycleGAN',
                    authorsHtml: '<b>Wenhe Wang</b>',
                    venue: 'SFU Class Project, CMPT 743: Practices in Visual Computing 2',
                    links: [
                        { label: 'Project Page', href: 'https://github.com/Milkistasty/CMPT743-Visual-Computing-2?tab=readme-ov-file' }
                    ],
                    description: 'Translated between unpaired image domains (Apple ↔ Windows emojis) by re-implementing CycleGAN from scratch, preserving structural content while transferring style without paired training data.'
                },
                {
                    image: './assets/imgs/cv-posenet.png',
                    alt: 'Pose Regression with PoseNet',
                    title: 'Pose Regression with PoseNet',
                    authorsHtml: '<b>Wenhe Wang</b>',
                    venue: 'SFU Class Project, CMPT 743: Practices in Visual Computing 2',
                    links: [
                        { label: 'Project Page', href: 'https://github.com/Milkistasty/CMPT743-Visual-Computing-2?tab=readme-ov-file' }
                    ],
                    description: 'Regressed 6-DoF camera pose from single images by re-implementing PoseNet with a modified InceptionV1 backbone pre-trained on the Places dataset.'
                },
                {
                    image: './assets/imgs/cv-objectdetection.png',
                    alt: 'Object Detection with SSD',
                    title: 'Object Detection with SSD',
                    authorsHtml: '<b>Wenhe Wang</b>',
                    venue: 'SFU Class Project, CMPT 743: Practices in Visual Computing 2',
                    links: [
                        { label: 'Project Page', href: 'https://github.com/Milkistasty/CMPT743-Visual-Computing-2?tab=readme-ov-file' }
                    ],
                    description: 'Built a simplified Single-Shot MultiBox Detector with multi-scale feature maps and anchor priors, contrasting the SSD approach against YOLO-style single-grid detection.'
                },
                {
                    image: './assets/imgs/cv-fps.jpg',
                    alt: 'FPS VR Game with Unity',
                    title: 'FPS VR Game with Unity',
                    authorsHtml: '<b>Wenhe Wang</b>',
                    venue: 'SFU Class Project, CMPT 742: Practices in Visual Computing 1',
                    links: [
                        { label: 'Project Page', href: 'https://github.com/Milkistasty/CMPT742-Visual-Computing-1' }
                    ],
                    description: 'Built a first-person shooter game in Unity with reactive AI enemies and a full player / environment interaction loop in a complex 3D scene.'
                },
                {
                    image: './assets/imgs/cv-epipolargeo.png',
                    alt: 'Epipolar geometry',
                    title: 'Epipolar geometry',
                    authorsHtml: '<b>Wenhe Wang</b>',
                    venue: 'SFU Class Project, CMPT 742: Practices in Visual Computing 1',
                    links: [
                        { label: 'Project Page', href: 'https://github.com/Milkistasty/CMPT742-Visual-Computing-1' }
                    ],
                    description: 'Recovered 3D scene structure from two views by implementing the normalized 8-point algorithm to estimate the fundamental matrix from point correspondences.'
                },
                {
                    image: './assets/imgs/cv-unet.png',
                    alt: 'Image segmentation with UNet',
                    title: 'Image segmentation with UNet',
                    authorsHtml: '<b>Wenhe Wang</b>',
                    venue: 'SFU Class Project, CMPT 742: Practices in Visual Computing 1',
                    links: [
                        { label: 'Project Page', href: 'https://github.com/Milkistasty/CMPT742-Visual-Computing-1' }
                    ],
                    description: 'Implemented U-Net from scratch in PyTorch — preserving the symmetric encoder / decoder structure with skip connections — and trained it for high-fidelity cell-image segmentation.'
                },
                {
                    image: './assets/imgs/cv-poissonblending.jpg',
                    alt: 'Poisson Blending',
                    title: 'Poisson Blending',
                    authorsHtml: '<b>Wenhe Wang</b>',
                    venue: 'SFU Class Project, CMPT 742: Practices in Visual Computing 1',
                    links: [
                        { label: 'Project Page', href: 'https://github.com/Milkistasty/CMPT742-Visual-Computing-1' }
                    ],
                    description: 'Seamlessly blended image patches by solving Poisson equations over second-order derivatives — eliminating visible seams without manual masking.'
                },
                {
                    image: './assets/imgs/cv-activecontours.png',
                    alt: 'Active Contours',
                    title: 'Active Contours',
                    authorsHtml: '<b>Wenhe Wang</b>',
                    venue: 'SFU Class Project, CMPT 742: Practices in Visual Computing 1',
                    links: [
                        { label: 'Project Page', href: 'https://github.com/Milkistasty/CMPT742-Visual-Computing-1' }
                    ],
                    description: 'Delineated object boundaries on brain and dental scans by implementing the classical Active Contours (Snakes) model and minimizing its internal / external energy terms.'
                }
            ]
        },
        {
            key: 'asr',
            filterLabel: 'ASR & TTS',
            name: 'ASR & TTS',
            iconHtml: '<i class="fas fa-microphone"></i>',
            topicLabel: 'ASR & TTS',
            topicColor: 'var(--gold)',
            topicGlow: '#e0b35a',
            topicFrom: [2],
            items: [
                {
                    image: './assets/imgs/uat-bot-project.jpg',
                    alt: 'UAT Callbot architecture',
                    title: 'UAT Callbot',
                    authorsHtml: '<b>Wenhe Wang</b>',
                    venue: 'A self project',
                    links: [
                        { label: 'Project Architecture', href: './assets/imgs/uat-bot-project.jpg' }
                    ],
                    description: 'Automated QA validation for an ASR callbot via a Kaldi-based UAT framework — handling real-world speech ingestion, dialog management, and synthetic call generation for end-to-end regression testing.'
                }
            ]
        },
        {
            key: 'cloud',
            filterLabel: 'Cloud',
            name: 'Cloud & Systems',
            iconHtml: '<i class="fas fa-cloud"></i>',
            topicLabel: 'Cloud',
            topicColor: 'var(--coral)',
            topicGlow: '#ff7a5c',
            topicFrom: [0, 3],
            items: [
                {
                    image: './assets/imgs/serverless-serverful-deployment.jpg',
                    alt: 'Containerized or Serverless Learning',
                    title: 'Containerized or Serverless Learning',
                    authorsHtml: '<b>Wenhe Wang</b>, Zareef Raiyan Safdar, Gouttham Nambirajam, Midhun Jisha Manoj, and Ashwin Abraham John',
                    venue: 'SFU Class Final Project, CMPT 756: Distributed & Cloud Systems',
                    links: [
                        { label: 'Project Page', href: 'https://github.com/Milkistasty/756-final-proj' }
                    ],
                    description: 'Quantified cost and latency trade-offs for ML inference on GCP by benchmarking serverless vs. containerized deployments of a PyTorch fall-detection model.'
                }
            ]
        },
        {
            key: 'finance',
            filterLabel: 'Finance',
            name: 'Finance',
            iconHtml: '<i class="fas fa-chart-line"></i>',
            topicLabel: 'Finance',
            topicColor: 'var(--gold)',
            topicGlow: '#e0b35a',
            topicFrom: [3],
            items: [
                {
                    image: './assets/imgs/optionpricing.png',
                    alt: 'Option Pricing',
                    title: 'Option Pricing',
                    authorsHtml: '<b>Wenhe Wang</b>',
                    venue: 'UoR Class Final Project, ICM 286: Advanced Derivatives Modelling',
                    links: [
                        { label: 'Project Page', href: 'https://github.com/Milkistasty/ICM286-Option-Pricing' }
                    ],
                    description: 'Priced non-vanilla financial instruments in C++ by extending beyond Black-Scholes to multi-factor models for more accurate portfolio valuation.'
                },
                {
                    image: './assets/imgs/qmf-final-project.jpg',
                    alt: 'MSCI Belgium Index Trading Strategy',
                    title: 'MSCI Belgium Index Trading Strategy',
                    authorsHtml: 'Juan Santiago, <b>Wenhe Wang</b>, Jake Shoer, Ana-Maria Badea, Yaqi Yang, Yue Zhang',
                    venue: 'UoR Class Final Project, ICM 103: Quantitative Methods for Finance',
                    links: [
                        { label: 'Report', href: 'https://drive.google.com/file/d/1golhvFcCTfS4-KAmrtePW9y4Z4QihKZE/view?usp=sharing' }
                    ],
                    description: 'Designed a time-series momentum trading strategy for the MSCI Belgium index, evaluating signal robustness and risk-adjusted returns on the Belgian stock exchange.'
                }
            ]
        }
    ];
})();
