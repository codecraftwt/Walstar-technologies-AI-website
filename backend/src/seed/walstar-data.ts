export const INITIAL_SITE_SETTING: any = {};
export const INITIAL_SERVICES: any[] = [
  {
    title: 'Startups & SMEs',
    slug: 'startups-and-smes',
    shortDescription:
      'Launch-ready MVPs, scalable web & mobile platforms, and dedicated engineering teams tailored for startups and growing SMEs.',
    isFeatured: true,
    sortOrder: 12,
    sections: [
      {
        __component: 'sections.hero',
        variant: 'compact',
        chip: 'Startups & SMEs',
        headlinePrefix: 'Build & Scale Your',
        headlineSerif: 'Startup Faster',
        description:
          'From rapid MVP development to full-scale product engineering, we help startups and SMEs launch with confidence and scale without technical debt.',
        primaryCtaLabel: 'Get a Quote',
        primaryCtaHref: '#contact-form',
      },
      {
        __component: 'sections.svc-intro',
        pill: 'BUILT FOR GROWTH',
        headingPrefix: 'Launch Smarter,',
        headingSerif: 'Scale Faster',
        description:
          'We partner with founders and SME leaders to turn ideas into reliable digital products—combining lean architecture, modern UI/UX, and predictable delivery.',
        ctaLabel: 'Request a Quote',
        ctaHref: '#contact-form',
      },
      {
        __component: 'sections.svc-capabilities',
        pill: 'WHAT WE DELIVER',
        headingPrefix: 'End-to-End',
        headingSerif: 'Startup & SME Solutions',
        description:
          'Everything you need to go from concept to market and scale sustainably.',
        gridColumns: 'cols_3',
        showCardCta: false,
        capabilityItems: [
          {
            title: 'Rapid MVP Development',
            description:
              'Validate your idea quickly with a production-ready MVP built for speed, feedback, and investor demos.',
            icon: 'rocket',
          },
          {
            title: 'Scalable Web & Mobile Apps',
            description:
              'Modern React, Next.js, and cross-platform mobile applications engineered to grow with your user base.',
            icon: 'code',
          },
          {
            title: 'Dedicated Product Teams',
            description:
              'Flexible, senior engineering pods that integrate seamlessly with your roadmap and business goals.',
            icon: 'team',
          },
        ],
      },
      {
        __component: 'sections.svc-benefits',
        pill: 'WHY CHOOSE US',
        headingPrefix: 'Built for',
        headingSerif: 'Startup Speed & Reliability',
        description:
          'We combine lean product strategy with production-grade engineering so you can move fast without compromising quality.',
        items: [
          {
            title: 'Faster Time-to-Market',
            description: 'Launch your MVP in weeks, not months, with iterative sprints and clear milestones.',
          },
          {
            title: 'Cost-Effective Scaling',
            description: 'Flexible engagement models designed for seed-stage budgets and growing SMEs.',
          },
          {
            title: 'Clean, Maintainable Code',
            description: 'Modern architecture that your future in-house team can easily extend and scale.',
          },
        ],
      },
      {
        __component: 'sections.svc-process',
        pill: 'OUR PROCESS',
        headingPrefix: 'How We',
        headingSerif: 'Build Together',
        description:
          'A transparent, milestone-driven workflow from discovery to launch and beyond.',
        steps: [
          {
            stepNumber: '01',
            title: 'Discovery & Scope',
            description: 'Align on core user flows, MVP priorities, and technical architecture.',
          },
          {
            stepNumber: '02',
            title: 'UI/UX & Prototyping',
            description: 'Design intuitive, conversion-focused interfaces and interactive prototypes.',
          },
          {
            stepNumber: '03',
            title: 'Agile Development',
            description: 'Ship working features in weekly sprints with continuous QA and demos.',
          },
          {
            stepNumber: '04',
            title: 'Launch & Scale',
            description: 'Deploy to production, monitor performance, and iterate based on real user feedback.',
          },
        ],
      },
      {
        __component: 'sections.svc-approach-grid',
        pill: 'OUR APPROACH',
        headingPrefix: 'What Sets',
        headingSerif: 'Our Delivery Apart',
        description:
          'Practical engineering habits that keep startups and SMEs ahead.',
        items: [
          {
            title: 'Lean Product Mindset',
            description: 'Focus on features that drive real user adoption and business metrics.',
          },
          {
            title: 'Full-Stack Ownership',
            description: 'Frontend, backend, cloud, and DevOps handled under one roof.',
          },
          {
            title: 'Transparent Communication',
            description: 'Direct Slack/Meet access, weekly demos, and clear sprint reporting.',
          },
        ],
      },
      {
        __component: 'sections.svc-cta',
        pill: "Let's Talk",
        headingPrefix: 'Ready to Launch Your',
        headingSerif: 'Next Big Idea?',
        description1:
          'Tell us about your product vision and timeline. Our team will help you plan a lean, high-impact roadmap.',
        btn1Label: 'Get a Quote',
        btn1Href: '#contact-form',
      },
    ],
  },
];
export const INITIAL_PRODUCTS: any[] = [];
export const INITIAL_CASE_STUDIES: any[] = [];
export const INITIAL_TESTIMONIALS: any[] = [];
export const INITIAL_FOOTER: Record<string, any> = {};

export const INITIAL_PAGES: Array<Record<string, any>> = [
    {
    "title": "Startups & SMEs",
    "slug": "startups-and-smes",
    "pageType": "service",
    "order": 37,
    "seo": {
      "metaTitle": "Software, AI and Digital Growth for Startups and Growing Businesses | Walstar Technologies",
      "metaDescription": "Walstar helps startups and SMEs turn ideas into working products, automate daily operations and bring in more leads, with flexible engagement, clear communication and technology that scales as you grow."
    },
    "sections": [
      {
        "__component": "sections.hero",
        "variant": "compact",
        "chip": "Startups & SMEs",
        "headlinePrefix": "Software, AI and Digital Growth for ",
        "headlineSerif": "Startups and Growing Businesses",
        "description": "Walstar helps startups and SMEs turn ideas into working products, automate daily operations and bring in more leads, with flexible engagement, clear communication and technology that scales as you grow.",
        "primaryCtaLabel": "Get Free Consultation",
        "primaryCtaHref": "/contact",
        "secondaryCtaLabel": "Explore Capabilities",
        "secondaryCtaHref": "#capabilities"
      },
      {
        "__component": "sections.svc-intro",
        "pill": "Built for Growth",
        "headingPrefix": "Built for Teams That Need to ",
        "headingSerif": "Move Fast and Spend Wisely",
        "description": "Startups and small businesses face the same pressure from different directions: limited budget, small teams, tight deadlines and no room for expensive mistakes. The wrong technology choice, an overbuilt first version or a website that doesn’t bring in customers can cost months of runway.\n\nWalstar works the way growing businesses need a technology partner to work. We help you decide what to build first, build it in focused phases, and add the marketing and automation that turn it into customers and saved time. Because we build and run our own SaaS products, we understand how early-stage products are launched, tested and improved."
      },
      {
        "__component": "sections.svc-challenges",
        "pill": "Challenges & Solutions",
        "headingPrefix": "Common Challenges, ",
        "headingSerif": "Practical Solutions",
        "challengeItems": [
          {
            "title": "“We have an idea but don’t know where to start.”",
            "description": "Discovery workshops, scope definition and a phased roadmap"
          },
          {
            "title": "“Our budget is limited.”",
            "description": "MVP-first builds, so you launch with core features and expand with real feedback"
          },
          {
            "title": "“We don’t have a technical team.”",
            "description": "Dedicated developers, designers and QA who work as part of your team"
          },
          {
            "title": "“Our website doesn’t bring in leads.”",
            "description": "Conversion-focused design, SEO, AI-search visibility and lead capture"
          },
          {
            "title": "“We’re buried in manual work.”",
            "description": "Workflow automation, CRM and AI assistants"
          },
          {
            "title": "“Our tools don’t talk to each other.”",
            "description": "Integrations between your CRM, accounting, payments and apps"
          },
          {
            "title": "“We worry about security and compliance.”",
            "description": "ISO 27001-certified practices and secure-by-design builds"
          },
          {
            "title": "“We need to scale.”",
            "description": "Cloud-ready architecture that grows with your users"
          }
        ]
      },
      {
        "__component": "sections.svc-capabilities",
        "pill": "Capabilities",
        "headingPrefix": "Everything You Need ",
        "headingSerif": "From Idea to Growth",
        "capabilityItems": [
          {
            "title": "MVP and Product Development",
            "description": "Validate your idea quickly with a focused first version, then grow it into a full product based on real user feedback."
          },
          {
            "title": "SaaS and Web Platforms",
            "description": "Multi-tenant platforms, subscription billing, dashboards and admin panels built on modern, scalable technology."
          },
          {
            "title": "Mobile App Development",
            "description": "iOS, Android and cross-platform apps with smooth experiences and secure backends."
          },
          {
            "title": "Websites and eCommerce",
            "description": "Fast, search-friendly websites and online stores designed to build trust and convert visitors into customers."
          },
          {
            "title": "Custom Business Software",
            "description": "CRM, ERP, inventory and workflow tools built around how your small team actually works."
          },
          {
            "title": "AI and Automation",
            "description": "Chatbots, AI assistants and workflow automation that handle repetitive tasks and answer customers around the clock."
          },
          {
            "title": "UI/UX and Product Design",
            "description": "Research-led interfaces and clickable prototypes you can test with users or show to investors before development starts."
          },
          {
            "title": "Cloud and DevOps",
            "description": "Secure, cost-conscious cloud setups that stay reliable as your traffic grows."
          },
          {
            "title": "Digital Growth, SEO and Lead Generation",
            "description": "SEO, AI-search visibility, paid campaigns and conversion work that bring you your first customers and your next hundred."
          },
          {
            "title": "Dedicated Teams and White-Label Development",
            "description": "Add experienced developers, designers and testers without the cost and delay of hiring."
          }
        ]
      },
      {
        "__component": "sections.svc-process",
        "pill": "Growth Stages",
        "headingPrefix": "Support at Every ",
        "headingSerif": "Stage of Growth",
        "steps": [
          {
            "stepNumber": "01",
            "title": "Idea — Clarity and validation",
            "description": "Discovery, scoping, wireframes and a clickable prototype"
          },
          {
            "stepNumber": "02",
            "title": "MVP — A first version that works",
            "description": "Focused build with core features and fast iterations"
          },
          {
            "stepNumber": "03",
            "title": "Launch — A product people can find",
            "description": "Secure deployment, website, SEO and launch campaigns"
          },
          {
            "stepNumber": "04",
            "title": "Early growth — Customers and feedback",
            "description": "Lead generation, analytics, AI chatbots and feature updates"
          },
          {
            "stepNumber": "05",
            "title": "Scale — Reliability and speed",
            "description": "Cloud architecture, DevOps, security and a dedicated team"
          }
        ]
      },
      {
        "__component": "sections.svc-benefits",
        "pill": "Why Walstar",
        "headingPrefix": "Technology for Growing ",
        "headingSerif": "Small and Mid-Sized Businesses",
        "description": "For established SMEs, the goal is often to work faster and compete with larger players, not to start from zero.",
        "benefitItems": [
          {
            "title": "Replace spreadsheets with simple systems",
            "description": "Replace spreadsheets with a simple ERP, CRM or inventory system."
          },
          {
            "title": "Automate daily operations",
            "description": "Automate quotes, invoices, approvals and follow-ups."
          },
          {
            "title": "Get found online",
            "description": "Get found online with a modern website, SEO and local search."
          },
          {
            "title": "Sell online with connected eCommerce",
            "description": "Sell online with an eCommerce store connected to your stock and payments."
          },
          {
            "title": "Serve customers faster",
            "description": "Serve customers faster with an AI chatbot and WhatsApp automation."
          },
          {
            "title": "Live dashboards & insights",
            "description": "See your numbers in live dashboards instead of manual reports."
          },
          {
            "title": "Budget-conscious phased builds",
            "description": "We think about your budget: phased builds that put money into what matters first. Software, AI and growth under one roof with senior attention, ISO 27001-certified security, and global experience across India, the USA, the UK and Australia.",
            "isDark": true
          }
        ]
      },
      {
        "__component": "sections.industry-packages",
        "pill": "Engagement",
        "headingPrefix": "Flexible ",
        "headingSerif": "Custom Plans",
        "packages": [
          {
            "name": "Custom",
            "price": "Custom Quote",
            "badge": "Tailored to Your Stage",
            "description": "Phased MVP, SaaS, AI automation, or dedicated team engagement built around your budget and roadmap.",
            "ctaLabel": "Get Free Consultation",
            "ctaHref": "/contact",
            "isHighlighted": true,
            "features": [
              { "text": "Discovery workshops & phased roadmap" },
              { "text": "MVP-first or full product build" },
              { "text": "Dedicated developers, designers & QA" },
              { "text": "SEO, AI automation & post-launch support" }
            ]
          }
        ]
      },
      {
        "__component": "sections.faq-section",
        "pill": "FAQ",
        "headingPrefix": "Frequently Asked ",
        "headingSerif": "Questions",
        "items": [
          {
            "question": "How much does it cost to build an MVP?",
            "answer": "Cost depends on features, platforms and complexity. A focused MVP costs far less than a full product, which is why we recommend building core features first. After a free consultation we provide a clear estimate, fixed-price or milestone-based."
          },
          {
            "question": "I only have an idea. Can you help me define what to build?",
            "answer": "Yes. We run discovery sessions to clarify your users, features and priorities, and we create wireframes and a prototype before development begins."
          },
          {
            "question": "Can I hire a dedicated developer or team instead of a fixed project?",
            "answer": "Yes. You can add dedicated developers, designers and QA engineers on a monthly basis and scale the team up or down."
          },
          {
            "question": "Can you take over or improve a product that another team started?",
            "answer": "Yes. We review the existing code, fix problems and continue development, or recommend a rebuild when that is the better choice."
          }
        ]
      },
      {
        "__component": "sections.svc-cta",
        "pill": "Start Your Build",
        "headingPrefix": "Ready to launch your ",
        "headingSerif": "next big idea?",
        "description1": "Share your product vision and timeline, and we will send a clear roadmap and estimate within one business day.",
        "btn1Label": "Get free consultation",
        "btn1Href": "/contact"
      }
    ]
  },
];

export const INITIAL_NAVBAR = {
  name: 'Primary Navbar',
  slug: 'main',
  isDefault: true,
  logoHref: '/',
  items: [
    {
      label: 'Home',
      route: '/',
      hasDropdown: false,
      isHighlighted: false,
      openInNewTab: false,
      subItems: [],
    },
    {
      label: 'Services',
      route: '/services',
      hasDropdown: true,
      isHighlighted: false,
      openInNewTab: false,
      subItems: [],
    },
    {
      label: 'Products',
      route: '/products',
      hasDropdown: true,
      isHighlighted: false,
      openInNewTab: false,
      subItems: [],
    },
    {
      label: 'Industries',
      route: '/all-industries',
      hasDropdown: true,
      isHighlighted: false,
      openInNewTab: false,
      subItems: [
        { label: 'Healthcare & Medical', description: 'Doctors, clinics & hospitals', route: '/doctors-and-hospitals-websites', openInNewTab: false },
        { label: 'eCommerce & Retail', description: 'Online stores & retail brands', route: '/ecommerce-retail', openInNewTab: false },
        { label: 'Hospitality & Travel', description: 'Hotels, resorts & tour operators', route: '/hospitality-and-travel-web-solution', openInNewTab: false },
        { label: 'Fashion & Apparel', description: 'Lookbooks & D2C storefronts', route: '/shopify-websites-for-fashion-and-clothing-brands', openInNewTab: false },
        { label: 'Logistics & Transportation', description: 'Fleet, freight & supply chain', route: '/logistic-and-transportation', openInNewTab: false },
        { label: 'Education & E-Learning', description: 'Schools, EdTech & courses', route: '/education-web-solution', openInNewTab: false },
        { label: 'Real Estate & Property', description: 'Developers, brokers & listings', route: '/real-estate', openInNewTab: false },
        { label: 'SaaS & Technology', description: 'Software & AI products', route: '/saas-technology', openInNewTab: false },
        { label: 'Manufacturing & Industrial', description: 'B2B catalogs & RFQ portals', route: '/manufacturing-industry', openInNewTab: false },
        { label: 'Finance & Business Services', description: 'Advisory, accounting & FinTech', route: '/finance-business-services', openInNewTab: false },
        { label: 'Legal Services', description: 'Law firms & attorneys', route: '/legal-web-solutions', openInNewTab: false },
      ],
    },
    {
      label: 'Case Studies',
      route: 'case-studies',
      hasDropdown: false,
      isHighlighted: false,
      openInNewTab: false,
      subItems: [],
    },
    {
      label: 'About Us',
      route: '/about-us',
      hasDropdown: false,
      isHighlighted: false,
      openInNewTab: false,
      subItems: [],
    },
    {
      label: 'Contact',
      route: '/contact',
      hasDropdown: false,
      isHighlighted: false,
      openInNewTab: false,
      subItems: [],
    },
  ],
  ctaShow: true,
  ctaLabel: 'Book a strategy call',
  ctaRoute: '/contact',
  ctaOpenInNewTab: false,
};


export const INITIAL_INDUSTRIES = [
  { title: 'Healthcare & Medical', slug: 'doctors-and-hospitals-websites', description: 'Doctors, clinics & hospitals', route: '/doctors-and-hospitals-websites', order: 1 },
  { title: 'Fashion & Apparel', slug: 'shopify-websites-for-fashion-and-clothing-brands', description: 'Clothing, footwear & lifestyle brands', route: '/shopify-websites-for-fashion-and-clothing-brands', order: 2 },
  { title: 'eCommerce & Retail', slug: 'ecommerce-retail', description: 'Online stores & retail brands', route: '/ecommerce-retail', order: 3 },
  { title: 'Logistics & Transportation', slug: 'logistic-and-transportation', description: 'Freight, 3PL & fleet portals', route: '/logistic-and-transportation', order: 4 },
  { title: 'Education & E-Learning', slug: 'education-web-solution', description: 'Schools, academies & EdTech', route: '/education-web-solution', order: 5 },
  { title: 'Real Estate', slug: 'real-estate', description: 'Developers, brokers & property', route: '/real-estate', order: 6 },
  { title: 'Hospitality & Travel', slug: 'hospitality-and-travel-web-solution', description: 'Hotels, resorts & tour operators', route: '/hospitality-and-travel-web-solution', order: 7 },
  { title: 'SaaS & Technology', slug: 'saas-technology', description: 'Software, AI & tech companies', route: '/saas-technology', order: 8 },
  { title: 'Manufacturing & Industrial', slug: 'manufacturing-industry', description: 'B2B catalogs & RFQ workflows', route: '/manufacturing-industry', order: 9 },
  { title: 'Finance & Business Services', slug: 'finance-business-services', description: 'Advisors, accounting & consulting', route: '/finance-business-services', order: 10 },
  { title: 'Legal Services', slug: 'legal-web-solutions', description: 'Law firms & legal practices', route: '/legal-web-solutions', order: 11 },
  { title: 'Startups & SMEs', slug: 'startups-and-smes', description: 'MVPs, growth & digital launchpads', route: '/startups-and-smes', order: 12 },
];

export const INITIAL_MIGRATIONS = [
  { title: 'Drupal to WordPress', slug: 'drupal-to-wordpress', description: 'Seamless Drupal to WordPress CMS migration', route: '/drupal-to-wordpress', order: 1 },
  { title: 'Joomla to WordPress', slug: 'joomla-to-wordpress', description: 'Zero-downtime Joomla to WordPress migration', route: '/joomla-to-wordpress', order: 2 },
  { title: 'HubSpot to WordPress', slug: 'hubspot-to-wordpress', description: 'HubSpot CMS to WordPress with SEO preserved', route: '/hubspot-to-wordpress', order: 3 },
  { title: 'Squarespace to WordPress', slug: 'squarespace-to-wordpress', description: 'Squarespace to custom WordPress migration', route: '/squarespace-to-wordpress', order: 4 },
  { title: 'Magento to Shopify', slug: 'magento-to-shopify', description: 'Magento store, catalog & order migration to Shopify', route: '/magento-to-shopify', order: 5 },
  { title: 'BigCommerce to Shopify', slug: 'bigcommerce-to-shopify', description: 'BigCommerce to Shopify Plus migration', route: '/bigcommerce-to-shopify', order: 6 },
];

export { INITIAL_BLOG_POSTS } from './blog-posts';
