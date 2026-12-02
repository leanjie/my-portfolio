export interface ProjectItem {
  id: string;
  title: string;
  category: 'brand_cms' | 'ecommerce' | 'web_app';
  categoryLabel: string;
  tagline: string;
  description: string;
  fullOverview: string;
  client: string;
  role: string;
  duration: string;
  techStack: string[];
  keyHighlights: string[];
  architecture: string;
  image: string;
  impactMetrics: { label: string; value: string }[];
}

export interface SkillCategory {
  id: string;
  name: string;
  subtitle: string;
  skills: {
    name: string;
    level: string;
    icon: string;
    color: string;
    bg: string;
    category: 'frontend' | 'backend' | 'database' | 'platform';
    description: string;
    years: number;
  }[];
}

export interface BlogPost {
  id: string;
  title: string;
  subtitle: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
  content: {
    heading: string;
    paragraphs: string[];
  }[];
}

export const DEVELOPER_PROFILE = {
  name: 'Leanjie D. Beltran',
  title: 'Senior Full-Stack Developer',
  experienceYears: 9,
  email: 'leanjiedelrosario@gmail.com',
  location: 'Philippines',
  availability: 'Full-Time / Part-Time',
  headline: "Hey I'm Leanjie, Full-Stack Developer",
  bioShort: "I help businesses and government agencies grow by crafting high-performance, resilient web experiences. 9 years of software engineering building brand ecosystems, enterprise web systems, and modern cloud architectures.",
  bioCode: `Hello!\nMy name is Leanjie and I specialize in full-stack web development utilizing NextJS, VueJS, Tailwind, JavaScript, Bootstrap, HTML, PHP (Laravel and CodeIgniter), NodeJS, MySQL, and SQLite.\n\nI am a highly motivated individual and eternal optimist dedicated to writing clear, concise, robust code that works. Striving to never stop learning and improving.\n\nOver 9 years of production engineering, I have spearheaded mission-critical web applications for DSWD (Department of Social Welfare and Development), engineered brand portals with high-throughput Content Management Systems for Unilab's marquee healthcare products (PHCare, GynePro, Conzace, Neozep), and scaled e-commerce storefronts using Magento.`,
  socialLinks: {
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    email: 'leanjiedelrosario@gmail.com'
  },
  stats: [
    { value: '9+', label: 'Years Experience' },
    { value: '15+', label: 'Core Technologies' },
    { value: '20+', label: 'Projects Handled' }
  ]
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'phcare',
    title: 'PHCare Brand CMS & Digital Portal',
    category: 'brand_cms',
    categoryLabel: 'Brand Website & CMS',
    tagline: 'Leading Philippine feminine hygiene brand digital portal with custom CMS.',
    description: 'Engineered the high-traffic brand portal for PHCare (Unilab), featuring custom content management, campaign landing pages, dynamic product catalogs, and responsive interactive modules.',
    fullOverview: 'PHCare is one of the premier consumer healthcare brands under Unilab. This project required building a highly accessible, responsive web application and content management system that enabled brand marketing teams to launch seasonal campaigns, manage product variants, and integrate consumer educational resources without developer friction.',
    client: 'PHCare (Unilab Philippines)',
    role: 'Lead Full-Stack Web Developer',
    duration: 'Multi-Phase Retainer & Releases',
    techStack: ['PHP (Laravel)', 'VueJS', 'Tailwind CSS', 'MySQL', 'JavaScript', 'REST API'],
    keyHighlights: [
      'Engineered custom modular CMS blocks allowing zero-code campaign publishing for marketing teams',
      'Optimized page performance to achieve <1.2s First Contentful Paint across mobile network conditions',
      'Implemented secure asset delivery and SEO structured data tailored for healthcare and wellness compliance',
      'Built localized product variant selectors and store locator integrations'
    ],
    architecture: 'Modular MVC architecture powered by Laravel RESTful backend, VueJS reactive frontend components, Tailwind CSS design system, and cached MySQL read replicas.',
    image: '/src/assets/images/mockup_brand_cms_1793254370840.jpg',
    impactMetrics: [
      { label: 'Uptime', value: '99.9%' },
      { label: 'Page Load Speed', value: '1.2s' },
      { label: 'Mobile Conversion', value: '+42%' }
    ]
  },
  {
    id: 'gynepro',
    title: 'GynePro Antiseptic Brand Experience',
    category: 'brand_cms',
    categoryLabel: 'Brand Website & CMS',
    tagline: 'Clinical-grade healthcare brand web application with educational CMS modules.',
    description: 'Developed the interactive clinical web presence for GynePro, incorporating medical guidelines, interactive symptom & hygiene guides, and product efficacy visualizations.',
    fullOverview: 'GynePro required an authoritative yet approachable digital presence to showcase its medical-grade antiseptic formulation. Designed and developed with high-performance responsive web principles, strict security, and content management workflows.',
    client: 'GynePro (Unilab Consumer Health)',
    role: 'Senior Web Developer',
    duration: 'Full Lifecycle Deployment',
    techStack: ['VueJS', 'PHP (Laravel)', 'Tailwind', 'MySQL', 'Bootstrap / HTML5'],
    keyHighlights: [
      'Interactive clinical advice finder with dynamic filtering based on user needs',
      'Headless CMS content pipeline for doctor-approved medical articles and FAQs',
      'Seamless mobile-first design adhering to strict pharmaceutical compliance standards',
      'Reduced initial page payload by 55% via asset lazy-loading and script deferral'
    ],
    architecture: 'Component-driven Vue frontend layered over a robust PHP backend with schema-validated JSON endpoints and MySQL relational storage.',
    image: '/src/assets/images/gynepro.PNG',
    impactMetrics: [
      { label: 'Monthly Visitors', value: '250K+' },
      { label: 'Payload Reduction', value: '55%' },
      { label: 'Core Web Vitals', value: '98/100' }
    ]
  },
  {
    id: 'conzace',
    title: 'Conzace Immunity & Multivitamin Portal',
    category: 'brand_cms',
    categoryLabel: 'Brand Website & CMS',
    tagline: 'High-engagement immunity supplement brand platform with interactive health assessment.',
    description: 'Built the web experience and content hub for Conzace, delivering zinc-vitamin supplement education, brand ambassadors showcase, and an interactive immunity questionnaire.',
    fullOverview: 'As a top-tier multivitamin brand, Conzace needed an immersive digital touchpoint that could handle major media campaign traffic spikes during national health awareness campaigns.',
    client: 'Conzace (Unilab Pharmaceuticals)',
    role: 'Full-Stack Developer & CMS Architect',
    duration: 'Architecture & Ongoing Maintenance',
    techStack: ['PHP (CodeIgniter & Laravel)', 'NextJS / VueJS', 'Tailwind', 'MySQL', 'JavaScript'],
    keyHighlights: [
      'Architected resilient backend caching layer to effortlessly handle 10x traffic spikes during TVC launches',
      'Interactive immunity readiness self-check quiz with instant personalized product recommendations',
      'Custom admin panel for batch updating nutritional data and clinical certifications',
      'Fully responsive UI styled with Tailwind CSS for pixel-perfect fidelity across tablets and smartphones'
    ],
    architecture: 'Scalable LAMP/LEMP stack with reverse proxy caching, relational MySQL indexing, and reactive JavaScript UI components.',
    image: '/src/assets/images/mockup_brand_cms_1793254370840.jpg',
    impactMetrics: [
      { label: 'Campaign Concurrency', value: '15,000+' },
      { label: 'Quiz Completions', value: '120K+' },
      { label: 'Brand Retention', value: '+38%' }
    ]
  },
  {
    id: 'neozep',
    title: 'Neozep Cold Medicine Brand Ecosystem',
    category: 'brand_cms',
    categoryLabel: 'Brand Website & CMS',
    tagline: 'Philippines #1 cold medicine digital presence with real-time weather & symptom tracker.',
    description: 'Developed the digital ecosystem for Neozep, featuring weather-triggered health tips, pharmacy finder, dosage guide, and rapid content publishing tools.',
    fullOverview: 'Neozep is a household name in Philippine healthcare. The project focused on instantaneous user access to cold relief information, verified pharmacy stock indicators, and easy editorial management for nationwide flu-season advisories.',
    client: 'Neozep (Unilab Healthcare)',
    role: 'Senior Full-Stack Developer',
    duration: 'Full Lifecycle Deployment',
    techStack: ['VueJS', 'PHP', 'Tailwind CSS', 'MySQL', 'REST API', 'HTML5/ES6'],
    keyHighlights: [
      'Interactive symptom-to-dosage recommendation wizard compliant with FDA guidelines',
      'Geo-targeted pharmacy locator with Google Maps integration for immediate product availability',
      'Custom administrative console for rapid publishing of urgent public health bulletins',
      'Progressive Web App features enabling offline access to vital first-aid and dosage data'
    ],
    architecture: 'High-availability PHP Laravel service with Vue frontend components, optimized MySQL query structures, and CDN edge caching.',
    image: '/src/assets/images/mockup_brand_cms_1793254370840.jpg',
    impactMetrics: [
      { label: 'Store Locator Queries', value: '450K+' },
      { label: 'Availability Accuracy', value: '99.4%' },
      { label: 'Engagement Time', value: '2m 45s' }
    ]
  },
  {
    id: 'magento-ecommerce',
    title: 'Enterprise E-Commerce Storefront on Magento',
    category: 'ecommerce',
    categoryLabel: 'E-Commerce Solution',
    tagline: 'High-scale multi-vendor commercial retail storefront built on Magento enterprise platform.',
    description: 'Engineered and scaled an enterprise e-commerce platform using Magento, featuring complex catalog management, dynamic checkout pipelines, payment gateway integrations, and ERP syncing.',
    fullOverview: 'Developed robust Magento e-commerce infrastructure supporting thousands of SKUs, tiered customer pricing, multi-warehouse stock fulfillment, and seamless checkout integrations with local and international payment gateways.',
    client: 'Enterprise Retail Client',
    role: 'Senior E-Commerce Backend & Frontend Engineer',
    duration: '18 Months',
    techStack: ['Magento (Adobe Commerce)', 'PHP', 'MySQL', 'NodeJS', 'Tailwind / Bootstrap', 'Redis'],
    keyHighlights: [
      'Custom Magento module development for automated shipping rate calculations and courier dispatch',
      'Integrated real-time payment gateways (Credit Card, GCash, Maya, Bank Transfer) with webhook confirmations',
      'Optimized MySQL catalog indexing and Redis full-page caching to support Flash Sale traffic surges',
      'Engineered automated inventory synchronization between Magento database and external ERP warehouse software'
    ],
    architecture: 'Magento modular PHP framework, MariaDB/MySQL high-concurrency database, Redis session and cache storage, and Elasticsearch catalog querying.',
    image: '/src/assets/images/blog_laptop_hands_1793254369299.jpg',
    impactMetrics: [
      { label: 'Total Catalog SKUs', value: '18,000+' },
      { label: 'Checkout Success Rate', value: '99.1%' },
      { label: 'Average Order Value', value: '+28%' }
    ]
  },
  {
    id: 'dswd-portal',
    title: 'DSWD Enterprise Web Applications & Management System',
    category: 'web_app',
    categoryLabel: 'Enterprise Web Application',
    tagline: 'Government social welfare enterprise management systems and beneficiary database portals.',
    description: 'Architected and engineered critical government web systems for the Department of Social Welfare and Development (DSWD), managing beneficiary records, public assistance programs, and secure audit trails.',
    fullOverview: 'The Department of Social Welfare and Development (DSWD) administers vital social protection programs across the Philippines. Spearheaded enterprise web application development handling high-volume citizen records, role-based security clearance, automated program eligibility checks, and real-time regional dashboard reporting.',
    client: 'Department of Social Welfare and Development (DSWD Philippines)',
    role: 'Senior Systems Developer & Full-Stack Architect',
    duration: 'Ongoing Enterprise Engagements',
    techStack: ['VueJS', 'NextJS', 'PHP (Laravel & CodeIgniter)', 'NodeJS', 'MySQL', 'SQLite', 'Tailwind'],
    keyHighlights: [
      'Engineered high-security beneficiary record management system handling regional data across all 17 Philippine regions',
      'Designed granular Role-Based Access Control (RBAC) ensuring citizen privacy and ISO audit compliance',
      'Automated welfare payout validation and reporting tools, eliminating manual paperwork delays by 70%',
      'Implemented real-time reporting dashboards with data export (CSV/Excel/PDF) for executive and field staff',
      'Constructed offline-capable data collection modules with SQLite local caching and MySQL server synchronization'
    ],
    architecture: 'Enterprise microservices and modular monolith architecture built on Laravel / NodeJS, VueJS and NextJS client interfaces, relational MySQL cluster with SQLite local field caching, and strict encryption protocols.',
    image: '/src/assets/images/mockup_dswd_system_1793254371119.jpg',
    impactMetrics: [
      { label: 'Records Managed', value: '3,000,000+' },
      { label: 'Processing Time Saved', value: '70%' },
      { label: 'System Reliability', value: '99.95%' }
    ]
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend',
    name: 'Frontend Development',
    subtitle: 'Modern, reactive user interfaces, component architectures, and responsive styling',
    skills: [
      { name: 'VueJS', level: 'Senior / Expert', icon: 'vue', color: '#42b883', bg: 'bg-[#42b883]/10', category: 'frontend', description: 'Vue 3 Composition API, Pinia, Vue Router, component design', years: 8 },
      { name: 'NextJS', level: 'Advanced', icon: 'nextjs', color: '#38bdf8', bg: 'bg-[#38bdf8]/10', category: 'frontend', description: 'Server components, App Router, SSR, API routes', years: 6 },
      { name: 'Tailwind CSS', level: 'Expert', icon: 'tailwind', color: '#00e5c9', bg: 'bg-[#00e5c9]/10', category: 'frontend', description: 'Utility-first architecture, custom design tokens, dark mode', years: 7 },
      { name: 'JavaScript / ES6+', level: 'Expert', icon: 'javascript', color: '#f7df1e', bg: 'bg-[#f7df1e]/10', category: 'frontend', description: 'Modern asynchronous programming, DOM APIs, TypeScript', years: 9 },
      { name: 'Bootstrap & HTML5', level: 'Master', icon: 'html', color: '#e34f26', bg: 'bg-[#e34f26]/10', category: 'frontend', description: 'Semantic markup, accessibility, responsive grid layouts', years: 9 }
    ]
  },
  {
    id: 'backend',
    name: 'Backend & System Development',
    subtitle: 'Server architecture, RESTful APIs, database design, and enterprise integrations',
    skills: [
      { name: 'PHP (Laravel)', level: 'Senior / Expert', icon: 'laravel', color: '#ff2d20', bg: 'bg-[#ff2d20]/10', category: 'backend', description: 'Eloquent ORM, authentication, queue workers, modular packages', years: 9 },
      { name: 'CodeIgniter', level: 'Senior', icon: 'codeigniter', color: '#ee4326', bg: 'bg-[#ee4326]/10', category: 'backend', description: 'Lightweight MVC, legacy modernization, fast execution', years: 8 },
      { name: 'NodeJS', level: 'Advanced', icon: 'nodejs', color: '#22c55e', bg: 'bg-[#22c55e]/10', category: 'backend', description: 'Express, microservices, asynchronous task queues, REST APIs', years: 7 },
      { name: 'MySQL', level: 'Expert', icon: 'mysql', color: '#00758f', bg: 'bg-[#00758f]/10', category: 'database', description: 'Complex relational schema design, indexing, performance tuning', years: 9 },
      { name: 'SQLite', level: 'Advanced', icon: 'sqlite', color: '#0ea5e9', bg: 'bg-[#0ea5e9]/10', category: 'database', description: 'Embedded databases, local offline sync, mobile/desktop caching', years: 7 },
      { name: 'Magento', level: 'Senior Specialist', icon: 'magento', color: '#f97316', bg: 'bg-[#f97316]/10', category: 'platform', description: 'Enterprise e-commerce, custom modules, catalog and checkout flows', years: 6 }
    ]
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'senior-developer-architecture',
    title: 'What does it take to become a high-impact senior web developer?',
    subtitle: 'Lessons from 9 years of architecting brand platforms, government systems, and high-concurrency apps.',
    excerpt: 'Web development, also known as website development, encompasses a variety of tasks and processes involved in creating websites and enterprise applications for the internet. After 9 years in production, here is what truly moves the needle.',
    category: 'Web Development',
    author: 'Leanjie D. Beltran',
    date: '28 Oct 2026',
    readTime: '5 min read',
    image: '/src/assets/images/blog_laptop_hands_1793254369299.jpg',
    content: [
      {
        heading: 'Frontend Engineering: Precision and Performance',
        paragraphs: [
          'Frontend development focuses on the user-facing aspects of a website or web system. It involves creating visual elements that users interact with directly. Over the years, moving from pure jQuery and Bootstrap to reactive paradigms like VueJS and NextJS has fundamentally changed how we construct interactive states.',
          'A senior developer does not merely style pages; they architect sustainable component systems, minimize re-renders, enforce WCAG accessibility guidelines, and ensure sub-second Time to Interactive even on low-bandwidth mobile connections.'
        ]
      },
      {
        heading: 'Backend Scalability: The Quiet Backbone',
        paragraphs: [
          'Backend development involves the behind-the-scenes functionality of a website. It includes server-side scripting, database queries, authentication guards, and the business logic that executes reliably under high traffic spikes.',
          'Working with PHP frameworks like Laravel and CodeIgniter alongside NodeJS has taught me that database architecture is where 90% of performance bottlenecks live. Proper MySQL index design, caching strategies, and defensive query structures are what separate fragile prototypes from enterprise-grade software.'
        ]
      },
      {
        heading: 'Public Sector & Brand Scale Requirements',
        paragraphs: [
          'Engineering government systems for DSWD requires an unwavering focus on security, citizen privacy, and zero data loss. In contrast, brand portals like PHCare and Neozep prioritize visual polish and instantaneous load times. Mastering both worlds is what defines a true full-stack craftsman.'
        ]
      }
    ]
  },
  {
    id: 'vue-tailwind-best-practices',
    title: 'Modern Frontend Architecture with VueJS & Tailwind CSS',
    subtitle: 'How building with Vue 3 Composition API and Tailwind dramatically speeds up enterprise software delivery.',
    excerpt: 'How combining Vue 3 Composition API with modern utility-first CSS transformed our delivery speed across enterprise DSWD applications and brand CMS projects.',
    category: 'Frontend Architecture',
    author: 'Leanjie D. Beltran',
    date: '15 Oct 2026',
    readTime: '4 min read',
    image: '/src/assets/images/dev_workspace_setup_1793254369571.jpg',
    content: [
      {
        heading: 'Why Vue 3 Composition API Excels for Enterprise Codebases',
        paragraphs: [
          'Large enterprise projects often suffer from bloated components where business logic is fragmented across options. Vue 3 Composition API resolves this by enabling clean extraction of composables—encapsulating state, validation, and API synchronization into clean, testable units.',
          'In our DSWD and brand CMS projects, extracting composables like useBeneficiaryData or useBrandContent reduced boilerplate code by over 40% while making our unit testing straightforward.'
        ]
      },
      {
        heading: 'Tailwind CSS: Design Consistency Without CSS Bloat',
        paragraphs: [
          'With Tailwind, styling decisions are constrained to a unified design scale. Developers no longer invent arbitrary pixel margins or wrestle with cascading specificity wars. The generated CSS remains tiny because only the used utility classes are compiled into production.'
        ]
      }
    ]
  },
  {
    id: 'mysql-performance-tuning-laravel',
    title: 'Optimizing MySQL & PHP Laravel for High-Concurrency Portals',
    subtitle: 'Proven database indexing, query caching, and connection pooling techniques for 100k+ daily users.',
    excerpt: 'A practical deep dive into tuning MySQL schema indexes, preventing N+1 queries in Eloquent, and caching strategies tested under peak nationwide traffic.',
    category: 'Backend & Database',
    author: 'Leanjie D. Beltran',
    date: '02 Oct 2026',
    readTime: '6 min read',
    image: '/src/assets/images/mockup_dswd_system_1793254371119.jpg',
    content: [
      {
        heading: 'Eliminating N+1 Queries in Enterprise ORMs',
        paragraphs: [
          'Laravel Eloquent provides a delightful syntax, but unchecked relationship loading can easily bring a production server down during a television advertising campaign or government program rollout. Always use eager loading (with()) and selectively pick only the necessary columns.',
          'Monitoring slow query logs in MySQL helped us pinpoint indexing opportunities that reduced database CPU utilization from 85% down to under 18% during peak hours.'
        ]
      },
      {
        heading: 'SQLite for Local Caching & Field Resilience',
        paragraphs: [
          'In public sector applications where field workers occasionally encounter intermittent internet in remote provincial regions, pairing local SQLite storage with background synchronization to a central MySQL cluster ensures workers never lose citizen records.'
        ]
      }
    ]
  }
];
