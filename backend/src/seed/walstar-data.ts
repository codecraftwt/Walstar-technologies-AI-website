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


export const SHOPIFY_PARTNER_SEED = {
  __component: 'sections.shopify-partner' as const,
  heroBadge: 'SHOPIFY DEVELOPMENT PARTNER',
  heroHeadlinePrefix: 'Build a Shopify Store That ',
  heroHeadlineSerif: 'Turns Visitors into Customers',
  heroDescription:
    'Build a custom Shopify store that reflects your brand, drives sales, and supports business growth with seamless development, redesigns, migrations, and integrations.',
  heroBackgroundImageUrl:
    'https://dev.walstartechnologies.com/wp-content/uploads/2026/12/Senior-Shopify-engineer-building-high-converting-storefronts.jpg',
  heroPrimaryCtaLabel: 'Get a Project Estimate →',
  heroSecondaryCtaLabel: 'View Our Work →',
  marqueeSpeedSeconds: 40,
  marqueeItems: [
    'GLOBAL ECOMMERCE DELIVERY',
    '5/5 CLIENT RATING',
    'CUSTOM SHOPIFY DEVELOPMENT',
    '1–2 BUSINESS DAY ONBOARDING',
  ],
  clientLogosHeading:
    'Trusted Shopify development partner for global eCommerce brands and digital agencies',
  clientLogos: [
    { name: 'Jockey (150th Anniversary)', href: 'https://www.jockey.com.au' },
    { name: 'dew of the gods', href: 'https://dew.co' },
    { name: 'hired.', href: 'https://hiredsydney.com.au' },
    { name: 'Joy Bra', href: 'https://joybra.com' },
    { name: 'vb (Vlach Beauty)', href: 'https://vlachbeauty.com.au' },
    { name: 'SF JUPITER (Steadfast Golf)', href: 'https://steadfastgolf.com' },
  ],
  caseStudies: [
    {
      badges: ['APPAREL', 'AU'],
      service: 'Store Modernization',
      title: 'Jockey Australia | Comfortable Men’s & Women’s wear Store',
      description:
        'Optimised the shopping journey across devices with responsive layouts, easy-to-use product filters, size selection, and a smooth browsing experience.',
      metrics: [
        { value: '24/7', label: 'Online Store Availability' },
        { value: '100%', label: 'Mobile Optimisation' },
      ],
      hoverImage: 'https://dev.walstartechnologies.com/wp-content/uploads/2026/12/Jokey.jpg',
      href: '/case-studies/jockey-australia-e-commerce-website-revamp-mothers-day-campaign',
    },
    {
      badges: ['SPORTS & GOLF', 'USA'],
      service: 'E-commerce',
      title: 'Steadfast Golf | Best Custom Jupiter Golf Shafts',
      description:
        'Showcased premium carbon-fiber golf shafts and performance-driven products with an engaging shopping experience.',
      metrics: [
        { value: '+127%', label: 'Organic traffic' },
        { value: '100%', label: 'Data & SEO parity' },
      ],
      hoverImage: 'https://dev.walstartechnologies.com/wp-content/uploads/2026/12/SF-Jupiter.jpg',
      href: '/case-studies/steadfast-golf',
    },
    {
      badges: ['BEAUTY & SKINCARE', 'CANADA'],
      service: 'Customization',
      title: 'Dew of the Gods® | Mindful, vegan skincare Product Store',
      description:
        'Showcased vegan skincare collections through vibrant product displays, intuitive navigation, and a seamless online shopping experience.',
      metrics: [
        { value: '55.6K', label: 'Traffic Analytics' },
        { value: '85%', label: 'Conversion Rate' },
      ],
      hoverImage: 'https://dev.walstartechnologies.com/wp-content/uploads/2026/12/dew-of-gods.jpg',
      href: '/case-studies',
    },
  ],
  stallReasons: [
    {
      num: '01',
      title: 'Scope agreed before work starts',
      description:
        'Every engagement begins with a written scope and milestone plan. Changes are reviewed before they touch timeline or budget.',
    },
    {
      num: '02',
      title: 'No generic templates',
      description:
        'Custom store experiences engineered around your brand identity, product discovery flow, and conversion goals.',
    },
    {
      num: '03',
      title: 'Fast onboarding in 1–2 days',
      description:
        'Kick off within 1 to 2 business days once scope and store access are confirmed, with weekly sprint visibility.',
    },
  ],
  statsBar: [
    { value: '5/5', label: 'Client Rating', sub: 'Verified global reviews' },
    { value: '100%', label: 'Custom Builds', sub: 'Custom Builds' },
    { value: '1–2 Days', label: 'Fast Kickoff', sub: 'After scope sign-off' },
    { value: '4 Hrs', label: 'Typical Reply', sub: 'Dedicated PM & tech lead' },
  ],
  deliverables: [
    {
      title: 'Written scope & change control',
      description:
        'Deliverables, milestones, and pricing agreed in writing—no surprise add-ons mid-sprint.',
    },
    {
      title: 'Weekly delivery visibility',
      description:
        'Staging demos, sprint reports, and proactive risk flags every week so you see real progress.',
    },
    {
      title: 'Senior Shopify specialists',
      description:
        'Engineers vetted for Liquid, Shopify Plus, Checkout UI Extensions, and storefront performance.',
    },
    {
      title: 'Clear IP & ownership terms',
      description:
        'Your code, theme assets, and store data remain 100% yours from day one.',
    },
    {
      title: 'Strict NDA & white-label ready',
      description:
        'NDAs signed before discovery. Agency partner engagements ship invisibly under your brand.',
    },
    {
      title: 'Start focused, scale on demand',
      description:
        'Begin with a store audit or single developer and scale to a full squad as your catalog grows.',
    },
  ],
  differentiators: [
    {
      eyebrow: '01 · ACCOUNTABILITY',
      title: 'Not just coders: accountable delivery',
      description:
        'Dedicated project management, written milestones, and QA sign-off ensure nothing ships half-tested.',
    },
    {
      eyebrow: '02 · SPEED & ARCHITECTURE',
      title: 'Built for speed, simplicity & scale',
      description:
        'Faster mobile experiences, simplified product discovery, and scalable store architecture ready for peak traffic.',
    },
    {
      eyebrow: '03 · TRACK RECORD',
      title: '5/5 verified client rating',
      description:
        'Proven results across Clutch, Google, and GoodFirms from global D2C and B2B Shopify brands.',
    },
    {
      eyebrow: '04 · LONG-TERM PARTNER',
      title: 'Beyond launch day',
      description:
        'Ongoing CRO, seasonal campaign readiness, and app maintenance so your store keeps compounding revenue.',
    },
  ],
  faqs: [
    {
      q: 'How quickly can Walstar start on our Shopify store?',
      a: 'We typically reply within four business hours and deliver an itemised proposal within 24 hours of your discovery call. Onboarding takes 2 to 3 business days after scope sign-off.',
    },
    {
      q: 'Do you build custom themes or only customize templates?',
      a: 'We build 100% custom, mobile-first Shopify themes in Liquid and headless React/Hydrogen tailored to your brand—no generic cookie-cutter layouts.',
    },
    {
      q: 'Can you migrate our existing store and connect our ERP?',
      a: 'Yes. We handle end-to-end migrations from WooCommerce, Magento, and custom platforms, preserving SEO URLs, customer data, and integrating ERPs, CRMs, and 3PLs.',
    },
    {
      q: 'What happens after the store launches?',
      a: 'We offer ongoing technical support, conversion rate optimization, speed tuning, and new feature sprints so your store continues to scale smoothly.',
    },
  ],
  formHeading: 'Tell us about your requirements',
  formDescription: 'Get a tailored Shopify project estimate and timeline.',
  formButtonLabel: 'Get a Project Estimate →',
};

export const SITE_SETTING_THANK_YOU_AND_404_SEED = {
  thankYouTitle: 'Thank You for Reaching Out!',
  thankYouSubtitle: 'Your request has been received. Our team is excited to connect with you.',
  thankYouDescription:
    "We'll review your information and get in touch shortly to explore how we can transform your business digitally.",
  notFoundTitle: 'Nothing back here',
  notFoundDescription:
    "This page doesn't exist. The link may be old, or the address may have a typo.",
  notFoundPrimaryCtaLabel: 'Go to the home page',
  notFoundPrimaryCtaHref: '/',
  notFoundSecondaryCtaLabel: 'Replace the glass',
  thankYouLogoUrl: 'https://strapicrm.walstartechnologies.com/uploads/Logo_38ef472bf8.png',
  notFoundLogoUrl: 'https://strapicrm.walstartechnologies.com/uploads/Logo_38ef472bf8.png',
};
