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
    "title": "Shopify Partner",
    "slug": "shopify-partner",
    "pageType": "service",
    "order": 36,
    "seo": {
      "metaTitle": "Shopify Partner | Walstar Technologies",
      "metaDescription": "Build and scale high-converting Shopify stores with Walstar Technologies—custom store development, redesigns, migrations, and ongoing optimization."
    },
    "sections": [
      {
        "__component": "sections.shopify-hero",
        "heroBadge": "Shopify & Shopify Plus Partner",
        "heroHeadlinePrefix": "Build a Shopify Store That ",
        "heroHeadlineSerif": "Turns Visitors Into Customers",
        "heroDescription": "Build a custom Shopify store that reflects your brand, drives sales, and supports business growth with tailored development, extensions, migrations, and integrations.",
        "heroPrimaryCtaLabel": "Get a Project Estimate",
        "heroSecondaryCtaLabel": "View Our Work",
        "badges": [
          { "title": "Shopify Plus" },
          { "title": "Custom Shopify Development" },
          { "title": "Conversion Focused" }
        ],
        "trustRating": "4.9/5",
        "trustText": "Your Trusted Shopify Development Partner for Global Commerce Brands",
        "previewDomain": "store.walstar-client.com",
        "previewTag": "Shopify Plus",
        "conversionLabel": "Storefront Conversion Lift",
        "conversionValue": "+38.4%",
        "conversionBadge": "↑ Verified",
        "vitalsLabel": "Core Web Vitals",
        "vitalsValue": "98 / 100",
        "uptimeLabel": "Migration Uptime",
        "uptimeValue": "99.9%"
      },
      {
        "__component": "sections.shopify-services",
        "pill": "Shopify Development Services",
        "headingPrefix": "Shopify Development ",
        "headingSerif": "Services",
        "services": [
          {
            "title": "Custom Shopify Store Development",
            "description": "Custom designed Shopify stores built around your brand, products, and business requirements."
          },
          {
            "title": "Shopify Store Redesign",
            "description": "Upgrade your existing store with modern UI/UX, improved navigation, and faster load times."
          },
          {
            "title": "Shopify Theme Customization",
            "description": "Tailor-made Liquid themes, custom sections, and responsive layouts for every device."
          },
          {
            "title": "Shopify Migration",
            "description": "Migrate from WooCommerce, Magento, BigCommerce, or Wix with zero data or SEO loss."
          },
          {
            "title": "Shopify Apps & Integrations",
            "description": "Custom payment gateways, shipping, inventory, ERP, and third-party app integrations."
          }
        ]
      },
      {
        "__component": "sections.shopify-stories",
        "pill": "Selected Shopify Projects",
        "headingPrefix": "Our Shopify ",
        "headingSerif": "Success Stories",
        "ctaLabel": "View Our Work",
        "successStories": [
          {
            "num": "Fashion & Apparel",
            "title": "Ashley Hills",
            "description": "Modern D2C fashion storefront built for high-converting mobile shopping.",
            "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/06/Ashley-hills.jpg"
          },
          {
            "num": "Home & Lifestyle",
            "title": "Devon Wick",
            "description": "Custom bundle builder and subscription-ready Shopify experience.",
            "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/06/Devon-wick.jpg"
          },
          {
            "num": "Cosmetics & Beauty",
            "title": "NAMA",
            "description": "Clean beauty eCommerce store with localized multi-currency checkout.",
            "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/06/NAMA-Shopify.jpg"
          }
        ]
      },
      {
        "__component": "sections.shopify-why-choose",
        "pill": "Why Choose Us",
        "headingPrefix": "Why Choose Walstar For ",
        "headingSerif": "Shopify Development?",
        "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/11/Modern-E-Commerce-Workspace-Still-Life-2.jpg",
        "whyChooseItems": [
          {
            "title": "Experienced Development Team",
            "description": "Dedicated developers, designers and project managers."
          },
          {
            "title": "Custom Store Experiences",
            "description": "No generic designs. Development aligned with your brand."
          },
          {
            "title": "Mobile-First Development",
            "description": "Responsive storefronts optimized for mobile shoppers."
          },
          {
            "title": "Business Integrations",
            "description": "Connect Shopify with your existing business systems."
          },
          {
            "title": "Reliable Development",
            "description": "Testing, deployment and technical support."
          },
          {
            "title": "Ongoing Support",
            "description": "Assistance beyond the initial store launch."
          }
        ]
      },
      {
        "__component": "sections.shopify-feature-band",
        "heading": "Shopify Stores Built For Speed, Simplicity & Scale",
        "features": [
          { "title": "Faster Mobile Experience" },
          { "title": "Simplified Product Discovery" },
          { "title": "Scalable Store Architecture" }
        ]
      },
      {
        "__component": "sections.shopify-testimonials",
        "pill": "Testimonials",
        "headingPrefix": "Designs That Look Great And ",
        "headingSerif": "Convert Better",
        "testimonials": [
          {
            "title": "Saurabh Singh",
            "num": "Founder, UrbanCraft Apparel",
            "description": "\"We partnered with Walstar Technologies for our Shopify store redesign. Their team delivered a fast, modern storefront that immediately improved our conversion rate and mobile checkout experience.\"",
            "imageUrl": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=160&q=80"
          },
          {
            "title": "Girish Gangod",
            "num": "Head of eCommerce, PureVeda",
            "description": "\"From custom metafields to ERP integration, Walstar handled our entire Shopify migration seamlessly. Zero downtime and great post-launch support.\"",
            "imageUrl": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=80"
          },
          {
            "title": "Ananya Deshmukh",
            "num": "Director of Digital, Lumina Skin",
            "description": "\"Their Shopify Plus architecture cut our page load time in half and made international multi-currency selling effortless across the US and UK.\"",
            "imageUrl": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=160&q=80"
          },
          {
            "title": "Marcus Vance",
            "num": "COO, PeakGear Outdoors",
            "description": "\"Clean code, proactive communication, and a design that actually converts. Walstar feels like an extension of our internal product team.\"",
            "imageUrl": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=160&q=80"
          }
        ]
      },
      {
        "__component": "sections.shopify-process",
        "pill": "Our Process",
        "headingPrefix": "A Simple, ",
        "headingSerif": "Transparent Process",
        "processSteps": [
          {
            "num": "1",
            "title": "Discover",
            "description": "Understand your goals & requirements"
          },
          {
            "num": "2",
            "title": "Design",
            "description": "Create a custom conversion-ready UI"
          },
          {
            "num": "3",
            "title": "Develop",
            "description": "Build, integrate & test your store"
          },
          {
            "num": "4",
            "title": "Launch & Support",
            "description": "Go live smoothly with ongoing support"
          }
        ]
      },
      {
        "__component": "sections.shopify-form",
        "pill": "Get Started Today",
        "headingPrefix": "Let's Build Your ",
        "headingSerif": "Shopify Store",
        "description": "Tell us about your project. Our team will review your requirements and get back to you.",
        "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/11/Isometric-E-Commerce-Laptop-Illustration.png",
        "buttonLabel": "Request My Estimate →",
        "serviceOptions": [
          { "title": "Custom Shopify Store Development" },
          { "title": "Shopify Store Redesign" },
          { "title": "Shopify Theme Customization" },
          { "title": "Shopify Migration" },
          { "title": "Shopify Apps & Integrations" }
        ]
      }
    ]
  },
  {
    "title": "Startups & SMEs",
    "slug": "startups-and-smes",
    "pageType": "service",
    "order": 37,
    "seo": {
      "metaTitle": "Startups & SMEs Website Development | Walstar Technologies",
      "metaDescription": "Agile, scalable websites and web applications built to help startups and growing businesses launch faster, validate ideas, and convert early adopters."
    },
    "sections": [
      {
        "__component": "sections.hero",
        "variant": "compact",
        "chip": "Startups & SMEs",
        "headlinePrefix": "Launch faster and scale with ",
        "headlineSerif": "conversion-ready",
        "headlineSuffix": " digital products",
        "description": "We help startups and growing SMEs validate ideas, launch high-converting websites and MVPs, and turn early traffic into paying customers.",
        "primaryCtaLabel": "Start Your Project",
        "primaryCtaHref": "/contact",
        "secondaryCtaLabel": "Explore Packages",
        "secondaryCtaHref": "#packages"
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
