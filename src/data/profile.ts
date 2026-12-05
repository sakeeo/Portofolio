// Single source of truth for the portfolio content.
// Edit this file to update the site; layout lives in src/pages and src/layouts.
// Keep every claim factual (from the CV or the public repos). Do not add a phone number here: the site is public.

export const profile = {
  name: 'Muhammad Salim',
  title: 'Full-Stack Software Engineer & AI Engineer',
  tagline:
    '10+ years building enterprise web applications. Now focused on self-hosted, privacy-first AI systems, plus technical SEO and web security.',
  headline: 'Full-Stack & AI Engineer building secure, self-hosted systems.',
  intro:
    '10+ years shipping enterprise web apps. Now focused on privacy-first AI, with technical SEO and web security baked in.',
  statement:
    'I design and ship full-stack systems end to end, from Postgres schemas to Core Web Vitals. Lately I build AI tools that keep data on your own servers.',
  location: 'Bali, Indonesia',
  availability: 'Open to Remote, Hybrid & On-site',
  email: 'ig.muhammadlim@gmail.com',
  links: {
    github: 'https://github.com/sakeeo',
    linkedin: 'https://www.linkedin.com/in/muhammad-salim-090556215/',
  },
  summary: [
    'Full-Stack Software Engineer with 10+ years of experience building enterprise web applications with PHP (Laravel, CodeIgniter), Python, Node.js/TypeScript, React and Next.js.',
    'I build production-minded AI systems (LLM integration, RAG with citations, guarded text-to-SQL and WhatsApp chatbots) with self-hosted and privacy-first designs.',
    'I also bring technical SEO (Core Web Vitals, site architecture) and web security expertise, including training 60 military personnel to a 93% Junior Pentester certification pass rate.',
  ],
};

export const stats = [
  { value: '10+', label: 'years shipping' },
  { value: '60', label: 'security trainees' },
  { value: '93%', label: 'pentester pass rate' },
  { value: '23', label: 'VibeGuard rules' },
];

export type Project = {
  name: string;
  kind: string;
  problem: string;
  solution: string;
  highlights: string[];
  stack: string[];
  image: string; // public/images/projects/<file>, 1200x750 WebP
  imageAlt: string;
  repo?: string;
  demo?: string;
  extra?: { label: string; href: string };
};

export const featuredProjects: Project[] = [
  {
    name: 'NAWA.AI',
    kind: 'Enterprise AI platform',
    problem:
      'Companies want AI answers over their own documents and databases, but cannot send sensitive data to a public cloud.',
    solution:
      'A self-hosted intelligence platform that runs fully offline with local models.',
    highlights: [
      'Document Q&A with hybrid retrieval and citations',
      'Natural-language business analytics via guarded, read-only text-to-SQL',
      'AI agents that act only with human approval',
    ],
    stack: ['Python', 'FastAPI', 'Next.js', 'PostgreSQL'],
    image: 'nawa-ai.webp',
    imageAlt: 'NAWA.AI logo: a layered diamond mark and the tagline Self-hosted enterprise intelligence',
    repo: 'https://github.com/sakeeo/nawa.ai',
  },
  {
    name: 'VibeGuard',
    kind: 'Security scanner · published on npm',
    problem:
      'AI-built ("vibe-coded") apps often ship exposed Supabase/Firebase data, leaked secrets and unsigned payment webhooks.',
    solution:
      'A local security scanner that grades an app A–F and explains each finding.',
    highlights: [
      '23 detection rules: exposed data, leaked secrets, insecure headers, payment webhooks',
      'CLI, local dashboard, SARIF output and an MCP server',
      'Published to npm with provenance as @muhammadlim/vibeguard',
    ],
    stack: ['TypeScript', 'Next.js', 'SQLite'],
    image: 'vibeguard.webp',
    imageAlt: 'VibeGuard logo: a blue-violet diamond mark and the tagline Local-first security scanner',
    repo: 'https://github.com/sakeeo/vibeguard',
    demo: 'https://sakeeo.github.io/vibeguard/',
    extra: { label: 'npm', href: 'https://www.npmjs.com/package/@muhammadlim/vibeguard' },
  },
  {
    name: 'AutoBot',
    kind: 'WhatsApp AI assistant',
    problem:
      'Small businesses answer the same WhatsApp questions all day, and generic chatbots make things up.',
    solution:
      'An auto-reply assistant grounded in the business’s own documents and Google Sheets.',
    highlights: [
      'Relevance gate and human handoff when the bot is unsure',
      'Admin panel for knowledge and conversations',
      'Hardened security: Argon2, mandatory TOTP, CSP, audit log',
    ],
    stack: ['TypeScript', 'SQLite FTS5', 'Claude / OpenAI-compatible APIs'],
    image: 'autobot.webp',
    imageAlt: 'AutoBot logo: a chat bubble with a spark, and the tagline Balas WA Otomatis pakai AI',
    repo: 'https://github.com/sakeeo/AutoBot',
  },
  {
    name: 'AI Powered CRM',
    kind: 'Multi-tenant SaaS',
    problem:
      'Sales teams lose leads across spreadsheets and chat apps, with no single view of the customer.',
    solution:
      'A multi-tenant, SaaS-ready CRM covering lead acquisition, sales conversion and customer retention.',
    highlights: [
      'Tenant-scoped database conventions on a modular-monolith Next.js codebase',
      'BullMQ worker for email and task reminders; MinIO object storage',
      'Vitest unit/integration and Playwright end-to-end tests; Docker Compose deployment runbook',
    ],
    stack: ['TypeScript', 'Next.js', 'PostgreSQL', 'Prisma', 'Redis', 'Docker'],
    image: 'kerabat-crm.webp',
    imageAlt: 'Kerabat CRM logo: a green diamond mark and the tagline Multi-tenant CRM, SaaS-ready',
    repo: 'https://github.com/sakeeo/AI-Powered-CRM',
  },
  {
    name: 'SEO Suite',
    kind: 'Technical SEO tooling',
    problem:
      'SEO audits and Search Console reporting are slow, manual and hard to repeat across clients.',
    solution:
      'A set of tools that audit pages and turn Search Console data into action lists.',
    highlights: [
      'On-page analyzer API scoring a URL against 200+ rules, with a Next.js score-card UI',
      'Python toolkit: high-potential queries, low-CTR pages, keyword roadmaps, change detection',
      'AI SEO analyst agent design (PRD & prompts) for monthly client reports',
    ],
    stack: ['TypeScript', 'Node.js', 'Next.js', 'Python'],
    image: 'seo-suite.webp',
    imageAlt: 'SEO on-page analyzer results with section scores and pass/issue rules',
    repo: 'https://github.com/sakeeo/api-seo-on-page',
    extra: { label: 'More repos', href: 'https://github.com/sakeeo?tab=repositories&q=seo' },
  },
  {
    name: 'Theocosma',
    kind: 'Custom editorial CMS',
    problem:
      'Company websites often rely on bloated plugin stacks or rigid templates that slow pages down and weaken SEO and security.',
    solution:
      'A self-contained Laravel 13 company profile and editorial CMS with zero Filament, built-in technical SEO and strict query hygiene.',
    highlights: [
      '11-section drag-and-drop page builder (SortableJS), Tiptap blog editor with HTMLPurifier sanitization, and WebP/SVG media vault',
      'Technical SEO baked in: JSON-LD structured data, dynamic sitemap/robots.txt, cached 301/302 redirects and batch-hydrated media (zero N+1)',
      'RBAC with 3 roles and 21 permissions, honeypot & rate-limited contact inbox, HTTP security headers, Pest tests and PHPStan',
    ],
    stack: ['PHP', 'Laravel 13', 'Tailwind CSS', 'Alpine.js', 'Pest'],
    image: 'theocosma.webp',
    imageAlt: 'Theocosma hero banner showing logo, Laravel 13 custom editorial CMS tagline, and tech stack badges',
    repo: 'https://github.com/sakeeo/Theocosma',
  },
];

// Live websites from client and employer work. Descriptions are the site's own industry, not a claim of scope.
export const websites = [
  { name: 'Codexa Digital', href: 'https://www.codexadigital.id/', image: 'codexa.webp', description: 'Data, AI & business systems consulting, Indonesia' },
  { name: 'NakedPress Australia', href: 'https://nakedpress.com.au/', image: 'nakedpress.webp', description: 'Aromatherapy & essential oils e-commerce, Australia' },
  { name: 'Mitrais', href: 'https://www.mitrais.com/', image: 'mitrais.webp', description: 'Software development & IT services company' },
  { name: 'Bali Pro Solusi', href: 'https://baliprosolusi.com/', image: 'baliprosolusi.webp', description: 'Business setup, accounting & immigration services, Bali' },
  { name: 'DADA by mannaQueen', href: 'https://dada.co.id/', image: 'dada.webp', description: 'Brand website, Indonesia' },
];

export const experience = [
  {
    role: 'Technical Webmaster',
    company: 'PT. Mous Media Bali',
    period: 'Jan 2025 – Nov 2026',
    points: [
      'Managed, monitored and optimized the core architecture of multiple client websites in a collaborative team.',
      'Implemented technical SEO focused on Core Web Vitals, page speed and clean site architecture.',
    ],
  },
  {
    role: 'Cyber Security Trainer',
    company: 'Satinduk BAIS TNI',
    period: 'Apr 2025 – Jun 2025',
    points: [
      'Trained 60 participants from multiple TNI units in web security fundamentals, with hands-on vulnerability-assessment labs.',
      'Achieved a 93% pass rate for the Junior Pentester certification.',
    ],
  },
  {
    role: 'Full-Stack Software Engineer',
    company: 'PT. Kreasi Ratu Manna',
    period: 'Sep 2022 – Oct 2024',
    points: [
      'Designed, built and maintained enterprise Laravel applications supporting multi-department operations.',
      'Improved maintainability and database query performance, reducing latency and technical debt.',
    ],
  },
  {
    role: 'Full-Stack Software Engineer',
    company: 'MannaQueen',
    period: 'Dec 2016 – Sep 2022',
    points: [
      'Built internal enterprise applications and client-facing platforms from scratch with CodeIgniter.',
      'Focused on data processing, operational performance and secure coding practices.',
    ],
  },
  {
    role: 'Trainer – System Analyst',
    company: 'CRDC Makassar',
    period: '2015',
    points: [
      'Taught systems analysis and the information-system development life cycle.',
      'Led system analysis and architecture design of an electronic medical records (EMR) system.',
    ],
  },
  {
    role: 'Freelance Web Developer',
    company: 'Self-employed',
    period: '2013 – 2016',
    points: ['Built custom web applications and secure company websites with Laravel and CodeIgniter.'],
  },
];

export const skills = [
  { group: 'Languages', items: ['PHP', 'Python', 'JavaScript', 'TypeScript', 'SQL', 'HTML', 'CSS'] },
  { group: 'Backend', items: ['Laravel', 'CodeIgniter', 'Node.js', 'FastAPI', 'REST APIs'] },
  { group: 'Frontend', items: ['React', 'Next.js', 'Astro', 'Electron'] },
  { group: 'AI / LLM', items: ['LLM integration', 'RAG', 'Hybrid retrieval', 'Text-to-SQL', 'AI agents', 'Chatbots', 'LiteLLM'] },
  { group: 'Data & DevOps', items: ['MySQL', 'PostgreSQL', 'SQLite', 'Redis', 'Prisma', 'Docker', 'GitHub Actions'] },
  { group: 'CMS & SEO', items: ['WordPress', 'Shopify', 'Technical SEO', 'Core Web Vitals', 'Search Console'] },
  { group: 'Security', items: ['Web app security', 'Vulnerability assessment', 'Secure coding', 'Pentest training'] },
];

export const education = [
  { degree: 'Bachelor of Information Systems (S1), Cum Laude', school: 'STMIK Profesional Makassar', period: '2015 – 2018' },
  { degree: 'Associate Degree in Informatics Management (D3)', school: 'STMIK Profesional Makassar', period: '2012 – 2015' },
];
