/**
 * Certificate platforms and credentials rendered into `#certContainer` by `js/render.js`.
 * Each category's `key` maps to a `--brand-color` rule in `css/components.css`.
 */
(() => {
    window.PORTFOLIO = window.PORTFOLIO || {};
    window.PORTFOLIO.data = window.PORTFOLIO.data || {};

    window.PORTFOLIO.data.certificateCategories = [
        {
            key: 'aws',
            filterLabel: 'AWS',
            name: 'AWS',
            iconHtml: '<i class="fab fa-aws"></i>',
            items: [
                {
                    image: './assets/imgs/aws genai developer professional.png',
                    alt: 'AWS Certified Generative AI Developer – Professional Certificate',
                    title: 'AWS Certified Generative AI Developer – Professional Certificate',
                    links: [
                        { label: 'View Credential', href: 'https://www.credly.com/badges/2fbc262f-dcd1-44b0-a909-20746a262bc5/public_url' }
                    ]
                },
                {
                    image: './assets/imgs/aws mle associate.png',
                    alt: 'AWS Certified Machine Learning Engineer – Associate Certificate',
                    title: 'AWS Certified Machine Learning Engineer – Associate Certificate',
                    links: [
                        { label: 'View Credential', href: 'https://www.credly.com/badges/eb50f966-8494-440e-81de-9d9b74deb67d/linked_in_profile' }
                    ]
                }
            ]
        },
        {
            key: 'anthropic',
            filterLabel: 'Anthropic',
            name: 'Anthropic',
            iconHtml: '<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="currentColor"><rect x="10.5" y="2" width="3" height="20" rx="1.5"/><rect x="2" y="10.5" width="20" height="3" rx="1.5"/><rect x="10.5" y="2" width="3" height="20" rx="1.5" transform="rotate(45 12 12)"/><rect x="10.5" y="2" width="3" height="20" rx="1.5" transform="rotate(-45 12 12)"/></g></svg>',
            items: [
                {
                    image: './assets/imgs/intro-to-claude-cowork.jpg',
                    alt: 'Introduction to Claude Cowork Certificate',
                    title: 'Introduction to Claude Cowork',
                    links: [{ label: 'View Credential', href: './assets/imgs/intro-to-claude-cowork.jpg' }]
                },
                {
                    image: './assets/imgs/claude-101.jpg',
                    alt: 'Claude 101 Certificate',
                    title: 'Claude 101',
                    links: [{ label: 'View Credential', href: './assets/imgs/claude-101.jpg' }]
                },
                {
                    image: './assets/imgs/claude-code-101.jpg',
                    alt: 'Claude Code 101 Certificate',
                    title: 'Claude Code 101',
                    links: [{ label: 'View Credential', href: './assets/imgs/claude-code-101.jpg' }]
                },
                {
                    image: './assets/imgs/claude-code-in-action.jpg',
                    alt: 'Claude Code in Action Certificate',
                    title: 'Claude Code in Action',
                    links: [{ label: 'View Credential', href: './assets/imgs/claude-code-in-action.jpg' }]
                },
                {
                    image: './assets/imgs/claude-ai-fluency.jpg',
                    alt: 'AI Fluency: Framework & Foundations Certificate',
                    title: 'AI Fluency: Framework & Foundations',
                    links: [{ label: 'View Credential', href: './assets/imgs/claude-ai-fluency.jpg' }]
                },
                {
                    image: './assets/imgs/building-with-the-claude-api.jpg',
                    alt: 'Building with the Claude API Certificate',
                    title: 'Building with the Claude API',
                    links: [{ label: 'View Credential', href: './assets/imgs/building-with-the-claude-api.jpg' }]
                },
                {
                    image: './assets/imgs/ai-capabilities-and-limitations.jpg',
                    alt: 'AI Capabilities and Limitations Certificate',
                    title: 'AI Capabilities and Limitations',
                    links: [{ label: 'View Credential', href: './assets/imgs/ai-capabilities-and-limitations.jpg' }]
                },
                {
                    image: './assets/imgs/introduction-to-model-context-protocol.jpg',
                    alt: 'Introduction to Model Context Protocol Certificate',
                    title: 'Introduction to Model Context Protocol',
                    links: [{ label: 'View Credential', href: './assets/imgs/introduction-to-model-context-protocol.jpg' }]
                },
                {
                    image: './assets/imgs/model-context-protocol-advanced-topics.jpg',
                    alt: 'Model Context Protocol: Advanced Topics Certificate',
                    title: 'Model Context Protocol: Advanced Topics',
                    links: [{ label: 'View Credential', href: './assets/imgs/model-context-protocol-advanced-topics.jpg' }]
                },
                {
                    image: './assets/imgs/introduction-to-subagents.jpg',
                    alt: 'Introduction to Subagents Certificate',
                    title: 'Introduction to Subagents',
                    links: [{ label: 'View Credential', href: './assets/imgs/introduction-to-subagents.jpg' }]
                },
                {
                    image: './assets/imgs/introduction-to-agent-skills.jpg',
                    alt: 'Introduction to Agent Skills Certificate',
                    title: 'Introduction to Agent Skills',
                    links: [{ label: 'View Credential', href: './assets/imgs/introduction-to-agent-skills.jpg' }]
                },
                {
                    image: './assets/imgs/claude-with-amazon-bedrock.jpg',
                    alt: 'Claude with Amazon Bedrock Certificate',
                    title: 'Claude with Amazon Bedrock',
                    links: [{ label: 'View Credential', href: './assets/imgs/claude-with-amazon-bedrock.jpg' }]
                }
            ]
        },
        {
            key: 'databricks',
            filterLabel: 'Databricks',
            name: 'Databricks',
            iconHtml: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.5 2 C13.7 5.5 9 7 7.5 10 C5.5 14 7.5 19 12 22 C10 19.5 10 16.5 12 14.5 C14 12.5 16 11 16 8 C16 5.5 14.7 3.5 13.5 2 Z"/></svg>',
            items: [
                {
                    image: './assets/imgs/genai-cert.jpg',
                    alt: 'GenAI Certificate',
                    title: 'Databricks Certified Generative AI Engineer Associate',
                    links: [{ label: 'View Credential', href: 'https://credentials.databricks.com/18902fb5-0c5e-46ca-8837-3b0dd4c42780#acc.M4BvEcYw' }]
                },
                {
                    image: './assets/imgs/mlpro-cert.jpg',
                    alt: 'ML Pro Certificate',
                    title: 'Databricks Certified Machine Learning Professional',
                    links: [{ label: 'View Credential', href: 'https://credentials.databricks.com/d509ad1c-5ce7-4f12-8a3d-9b2f82fdceeb#gs.h7u2z5#acc.aWxX4jKq' }]
                },
                {
                    image: './assets/imgs/depro-cert.jpg',
                    alt: 'DE Pro Certificate',
                    title: 'Databricks Certified Data Engineer Professional',
                    links: [{ label: 'View Credential', href: 'https://credentials.databricks.com/fe351015-3ebf-4840-8247-5ee760831951#acc.jGknm3fh' }]
                },
                {
                    image: './assets/imgs/mlasso-cert.jpg',
                    alt: 'ML Asso Certificate',
                    title: 'Databricks Certified Machine Learning Associate',
                    links: [{ label: 'View Credential', href: 'https://credentials.databricks.com/eb49f1d8-2875-4f78-99a9-07b3b002b467#gs.h7u5c1#acc.3iKfXSbz' }]
                },
                {
                    image: './assets/imgs/deasso-cert.jpg',
                    alt: 'DE Asso Certificate',
                    title: 'Databricks Certified Data Engineer Associate',
                    links: [{ label: 'View Credential', href: 'https://credentials.databricks.com/579cc377-56d5-46f3-adee-790a168c11b3#acc.KbCSVHFU' }]
                },
                {
                    image: './assets/imgs/lakehouse-fund-cert.jpg',
                    alt: 'LH Fund Certificate',
                    title: 'Databricks Lakehouse Fundamentals',
                    links: [{ label: 'View Credential', href: 'https://credentials.databricks.com/7b1d2a82-c3d8-46c8-a16a-bc1b94482cf9#gs.h7u6tw#acc.lrmp09WH' }]
                }
            ]
        },
        {
            key: 'huggingface',
            filterLabel: 'Hugging Face',
            name: 'Hugging Face',
            iconHtml: '<span class="cert-brand-emoji">🤗</span>',
            items: [
                {
                    image: './assets/imgs/mcp-unit3.png',
                    alt: 'Hugging Face MCP for Production Automation',
                    title: 'Hugging Face MCP for Production Automation',
                    links: [
                        { label: 'View Credential,', href: './assets/imgs/mcp-unit3.png' },
                        { label: 'Course Syllabus', href: 'https://huggingface.co/learn/mcp-course/unit1/key-concepts' }
                    ]
                },
                {
                    image: './assets/imgs/fundamentals-of-mcp.webp',
                    alt: 'Hugging Face MCP Course Certificate of Achievement',
                    title: 'Hugging Face MCP Course Certificate of Achievement',
                    links: [
                        { label: 'View Credential,', href: './assets/imgs/fundamentals-of-mcp.webp' },
                        { label: 'Course Syllabus', href: 'https://huggingface.co/learn/mcp-course/unit1/key-concepts' }
                    ]
                },
                {
                    image: './assets/imgs/HF Agents Course Certificate.webp',
                    alt: 'Hugging Face Agentic AI Course Certificate of Excellence',
                    title: 'Hugging Face Agentic AI Course Certificate of Excellence',
                    links: [
                        { label: 'View Credential,', href: './assets/imgs/HF Agents Course Certificate.webp' },
                        { label: 'Course Syllabus', href: 'https://huggingface.co/learn/agents-course/en/unit0/introduction' }
                    ]
                },
                {
                    image: './assets/imgs/HF fundamentals of agents Certificate.webp',
                    alt: 'Hugging Face Fundamentals of Agentic AI Certificate',
                    title: 'Hugging Face Fundamentals of Agentic AI Certificate',
                    links: [
                        { label: 'View Credential,', href: './assets/imgs/HF fundamentals of agents Certificate.webp' },
                        { label: 'Course Syllabus', href: 'https://huggingface.co/learn/agents-course/en/unit0/introduction' }
                    ]
                }
            ]
        }
    ];
})();
