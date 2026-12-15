export const INITIAL_SITE_SETTING = {
  siteName: 'Walstar Technologies',
  logoAccentText: 'TECHNOLOGIES',
  footerLogoAccentText: 'TECHNOLOGIES PVT. LTD.',
  topbarEmail: 'sales@walstartechnologies.com',
  topbarPhone: '+91 9665764568',
  socialLinks: [
    { platform: 'LinkedIn', href: '#' },
    { platform: 'X', href: '#' },
    { platform: 'Facebook', href: '#' },
    { platform: 'Instagram', href: '#' },
  ],
  navLinks: [
    { label: 'Home', href: '/', hasDropdown: false },
    { label: 'Services', href: '/services', hasDropdown: true },
    { label: 'Products', href: '/products', hasDropdown: false },
    { label: 'Our Work', href: '/#', hasDropdown: false },
    { label: 'About Us', href: '/about-us', hasDropdown: false },
    { label: 'Contact', href: '/contact', hasDropdown: false },
  ],
  headerCtaLabel: 'Book a strategy call',
  headerCtaHref: '/contact',
  tagline: 'AI-Powered Innovation  Digital Solutions  Business Growth',
  heroTitle: 'AI-Powered Software, Apps & Websites That Grow Your Business',
  heroSubtitle:
    'Walstar Technologies helps startups, SMEs, and enterprises build intelligent AI solutions, scalable software, high-performance websites, and digital experiences that turn business ideas into measurable results.',
  contactEmail: 'info@walstartechnologies.com',
  footerAbout:
    'Results-driven digital agency building secure, scalable solutions for global businesses.',
  footerNewsletterTitle: 'Have Project in mind?',
  footerNewsletterSubtitle: "Let's create something great",
  footerNewsletterButtonLabel: 'Free Consultation',
  footerBigPrefix: 'Build',
  footerBigSerif: 'AI Products',
  footerBigSuffix: 'that actually Ships.',
  footerCtaLabel: 'Contact Now',
  footerCtaHref: '/contact',
  footerPrimaryLinks: [
    { label: 'Home', href: '/', hasDropdown: false },
    { label: 'About', href: '/about-us', hasDropdown: false },
    { label: 'Blog', href: '/#', hasDropdown: false },
    { label: 'Portfolio', href: '/#', hasDropdown: false },
  ],
  footerSecondaryLinks: [
    { label: 'Services', href: '/services', hasDropdown: false },
    { label: 'Career', href: '/#', hasDropdown: false },
    { label: 'Contact', href: '/contact', hasDropdown: false },
    { label: 'Events & Programs', href: '/#', hasDropdown: false },
  ],
  officeAddress:
    '2103/47 E, Rukmini Nagar, Front of Datta Mandir Kolhapur, Maharashtra 416005',
  officePhones: 'HR: +91 7775032331\nSales: +91 9665784568 | +1 617 610 1904',
  copyrightText:
    'Copyright  2026 All Rights Reserved, Terms of Use and Privacy Policy',
};

const SHARED_PARTNER_LOGOS = [
  {
    name: 'BIGCOMMERCE',
    image: { url: '/images/partners/bigcommerce.png', alternativeText: 'BIGCOMMERCE' },
  },
  {
    name: 'shopify partner',
    image: { url: '/images/partners/shopify.png', alternativeText: 'Shopify Partner' },
  },
  {
    name: 'BLACKSMITH',
    image: { url: '/images/partners/blacksmith.png', alternativeText: 'BLACKSMITH' },
  },
  {
    name: 'Razorpay',
    image: { url: '/images/partners/razorpay.png', alternativeText: 'Razorpay' },
  },
  {
    name: 'Certified',
    image: { url: '/images/partners/certified.png', alternativeText: 'Certified' },
  },
  {
    name: ' Clutch',
    image: { url: '/images/partners/clutch.png', alternativeText: 'Clutch' },
  },
];

const SHARED_TRUSTED_LOGOS = [
  { name: 'LEON' },
  { name: 'Meridian' },
  { name: 'LEXOPULUS' },
  { name: 'CENTURY' },
  { name: '' },
  { name: 'GLN' },
  { name: 'HOT' },
  { name: 'WebWorks' },
];

const SHARED_PROCESS_STEPS = [
  {
    stepNumber: 1,
    title: 'Strategy & Planning',
    description:
      'Define business goals, understand audiences, and create a roadmap for measurable success.',
    isHighlighted: false,
  },
  {
    stepNumber: 2,
    title: 'Design & Architecture',
    description:
      'Create user flows, scalable architecture, wireframes, and responsive brand-aligned interfaces.',
    isHighlighted: false,
  },
  {
    stepNumber: 3,
    title: 'Development & Testing',
    description:
      'Build with agile methods, clean code, continuous feedback, and comprehensive quality testing.',
    isHighlighted: true,
  },
  {
    stepNumber: 4,
    title: 'Deploy & Scale',
    description:
      'Launch securely, optimize performance, and continuously improve for sustainable business growth.',
    isHighlighted: false,
  },
];

const SHARED_BEFORE_AFTER = {
  __component: 'sections.before-after' as const,
  beforeEyebrow: 'BEFORE',
  beforeTitle: 'Your Team Today',
  beforeCaption: '40 hrs / week of manual work',
  afterEyebrow: 'AFTER',
  afterTitle: 'With Walstar AI',
  afterCaption: '85% less manual effort. 05 hrs / week',
};

const SHARED_CTA_BAND = {
  __component: 'sections.cta-band' as const,
  pill: 'CTA',
  heading: 'For Instant Support, Please Contact Us',
  subheading: 'Have a project in mind?',
  buttonLabel: 'Connect With Us ↗',
  buttonHref: '#',
};

const CONTACT_INTEREST_OPTIONS = [
  'ERP & CRM Development',
  'Web Development',
  'AI & Automation Solutions',
  'Cyber security',
  'Digital Marketing',
  'Maintenance & Support',
  'UX Design',
  'Mobile App Development',
  'Amazon Service',
].map((label) => ({ label }));

const CONTACT_BUDGET_OPTIONS = [
  'Under $5,000',
  '$5,000  $15,000',
  '$15,000  $50,000',
  '$50,000+',
  'Not sure yet',
].map((label) => ({ label }));

const SHARED_GLOBAL_OFFICES = {
  __component: 'sections.global-offices' as const,
  pill: 'Areas we serve',
  headingPrefix: 'Our Global',
  headingSerif: 'Offices',
  showWorldMap: true,
  mapPins: [
    {
      label: 'Dallas, TX USA',
      latitude: 33.1972,
      longitude: -96.6398,
      leftPercent: 23,
      topPx: 45,
      flagVariant: 'us' as const,
    },
    {
      label: 'Burgess Hill, England UK',
      latitude: 50.9536,
      longitude: -0.1264,
      leftPercent: 50,
      topPx: 25,
      flagVariant: 'uk' as const,
    },
    {
      label: 'Kolhapur | Pune, India',
      latitude: 16.7050,
      longitude: 74.2433,
      leftPercent: 70,
      topPx: 60,
      flagVariant: 'in' as const,
    },
    {
      label: 'Brisbane, QLD Australia',
      latitude: -27.5028,
      longitude: 153.1009,
      leftPercent: 92,
      topPx: 125,
      flagVariant: 'au' as const,
    },
  ],
  offices: [
    {
      regionLabel: 'India  HQ',
      title: 'SHIVAJI PARK',
      cityRegion: 'Kolhapur, Maharashtra',
      address:
        '2103/47 E, Rukmini Nagar, Back side of Sayaji Hotel, Kolhapur, Maharashtra 416005',
      latitude: 16.7050,
      longitude: 74.2433,
      isHeadquarters: true,
    },
    {
      regionLabel: 'USA',
      title: 'McKinney',
      cityRegion: 'Dallas, Texas',
      address: '5860 Collin McKinney Pkwy, St# 601, McKinney TX 75070 USA',
      latitude: 33.1972,
      longitude: -96.6398,
      isHeadquarters: false,
    },
    {
      regionLabel: 'Australia',
      title: 'Carindale',
      cityRegion: 'Queensland, Australia',
      address: '105 Bridgnorth Street, Carindale Qld 4152, Australia',
      latitude: -27.5028,
      longitude: 153.1009,
      isHeadquarters: false,
    },
    {
      regionLabel: 'UK',
      title: 'Burgess Hill',
      cityRegion: 'England, UK',
      address: 'Wolstonbury Court Burgess Hill, RH15',
      latitude: 50.9536,
      longitude: -0.1264,
      isHeadquarters: false,
    },
    {
      regionLabel: 'India',
      title: 'Warje',
      cityRegion: 'Pune, Maharashtra',
      address:
        'Wallstreet 24, Above Mc-Donald, Mumbai-Banglore Highway. Warje, Pune 411058',
      latitude: 18.4800,
      longitude: 73.8000,
      isHeadquarters: false,
    },
    {
      regionLabel: 'India',
      title: 'Goregaon West',
      cityRegion: 'Mumbai, India',
      address:
        '7/210, Siddharth nagar, SV Road, Goregaon West, Maharashtra 400104',
      latitude: 19.1663,
      longitude: 72.8526,
      isHeadquarters: false,
    },
  ],
};

export const INITIAL_SERVICES = [
  {
    title: 'AI Solutions & Business Automation',
    slug: 'ai-solutions-business-automation',
    more: 'Explore AI solutions',
    isWide: true,
    description:
      'Build AI-powered applications, intelligent agents, chatbots, and automated workflows that reduce repetitive work and improve business efficiency.',
    icon: '✦',
    image: {
      url: 'https://res.cloudinary.com/dwwykeft2/image/upload/v1794897929/Collaborative_AI_in_a_Modern_Office_1_59e5ed1401.png',
      alternativeText: 'AI Solutions & Business Automation',
    },
    themeVariant: 'a' as const,
    order: 1,
  },
  {
    title: 'Digital Marketing & Performance Growth',
    slug: 'digital-marketing-performance-growth',
    tag: 'Grow with intent',
    more: 'Explore digital growth',
    isWide: false,
    description:
      'Get discovered, attract the right visitors, and turn measurable campaign performance into qualified leads.',
    icon: '◀',
    themeVariant: 'b' as const,
    order: 2,
  },
  {
    title: 'Custom Software Development',
    slug: 'custom-software-development',
    tag: 'Built around you',
    more: 'Explore business software',
    isWide: false,
    description:
      'Make complex operations feel simple with custom ERP, CRM, inventory, and connected business systems.',
    icon: '▣',
    themeVariant: 'c' as const,
    order: 3,
  },
  {
    title: 'Web & SaaS Product Development',
    slug: 'web-saas-product-development',
    tag: 'Made to scale',
    more: 'Web & SaaS development',
    isWide: false,
    description:
      'Launch fast, secure websites and scalable SaaS products, with visibility and performance built in from day one.',
    icon: '◉',
    themeVariant: 'd' as const,
    order: 4,
  },
  {
    title: 'Mobile App Development',
    slug: 'mobile-app-development',
    tag: 'Made for people',
    more: 'Explore mobile apps',
    isWide: false,
    description:
      'Reach customers wherever they are with intuitive Android and iOS apps, dependable integrations, and a scalable foundation.',
    icon: '📱',
    themeVariant: 'a' as const,
    order: 5,
  },
  {
    title: 'ECommerce & Shopify Solutions',
    slug: 'ecommerce-shopify-solutions',
    tag: 'Sell seamlessly',
    more: 'Explore eCommerce',
    isWide: false,
    description:
      'Create smooth digital shopping experiences with B2B portals and the payment, shipping, and inventory tools you need.',
    icon: '🛍',
    themeVariant: 'b' as const,
    order: 6,
  },
  {
    title: 'Cloud, DevOps & Platform Engineering',
    slug: 'cloud-devops-platform-engineering',
    tag: 'Scale confidently',
    more: 'Explore cloud solutions',
    isWide: false,
    description:
      'Ship with confidence using secure cloud foundations and smarter deployments that keep applications fast, stable.',
    icon: '☁',
    themeVariant: 'c' as const,
    order: 7,
  },
  {
    title: 'Cybersecurity & Managed IT',
    slug: 'cybersecurity-managed-it',
    tag: 'Stay protected',
    more: 'Explore security & support',
    isWide: false,
    description:
      'Protect your systems and keep applications healthy, secure, and reliable with responsive ongoing technical support.',
    icon: '🛡',
    themeVariant: 'd' as const,
    order: 8,
  },
  {
    title: 'UI/UX & Product Design',
    slug: 'ui-ux-product-design',
    tag: 'Design that works',
    more: 'Explore product design',
    isWide: false,
    description:
      'Turn user research and testing into clear, on-brand experiences designed to earn sign-ups, sales.',
    icon: '✏',
    themeVariant: 'a' as const,
    order: 9,
  },
  {
    title: 'White-Label Development & Dedicated Teams',
    slug: 'white-label-development-dedicated-teams',
    tag: 'Build together',
    more: 'Explore team partnerships',
    moreHref: '/services/white-label-development-dedicated-teams',
    isWide: false,
    description:
      'Extend your team without the hiring burden. Work with us as a confidential delivery partner, or add dedicated developers to your own workflow.',
    icon: '👥',
    themeVariant: 'b' as const,
    order: 10,
  },
  {
    title: 'Amazon EBC & Brand Content',
    slug: 'amazon-ebc-brand-content',
    tag: 'Make your brand stand out',
    more: 'Explore Amazon EBC Services',
    isWide: false,
    description:
      'Enhance your Amazon product listings with compelling A+ Content, engaging Brand Stories, and professional Brand Stores that build trust, showcase your brand, and drive more conversions.',
    icon: '🛍',
    themeVariant: 'a' as const,
    order: 11,
  },
];

export const INITIAL_PRODUCTS = [
  {
    name: 'NRI Circle',
    slug: 'nri-circle',
    tagline: 'NRI Service Management Platform',
    description:
      ' NRI Circle is a digital service-management platform designed to help Indians living abroad manage their families, properties, and everyday responsibilities in India.',
    isFeatured: true,
    accentGradient: 'linear-gradient(135deg,#0d1230,#1a2b6b 60%,#2f80ff)',
    image: {
      url: '/images/placeholder.png',
      alternativeText: 'NRI Circle Platform',
    },
    ctaLabel: 'Read More',
    ctaUrl: 'https://nri-circle.com/',
    order: 1,
  },
  {
    name: 'Talk2site',
    slug: 'talk2site',
    tagline: 'Turn Website Visitors into AI Sales',
    description:
      'Talk2Site is an AI-powered sales assistant platform that transforms traditional business websites into autonomous revenue engines.',
    isFeatured: false,
    accentGradient: 'linear-gradient(135deg,#fff,#ffd9c2)',
    image: {
      url: '/images/placeholder.png',
      alternativeText: 'Talk2site Platform',
    },
    ctaLabel: 'Read More',
    ctaUrl: 'https://talk2site.com/',
    order: 2,
  },
  {
    name: 'Panchayat Pro',
    slug: 'panchayat-pro',
    tagline: 'Digital governance and citizen services',
    description:
      'Panchayat Pro is a digital Panchayat management platform designed to modernize village-level administration.',
    isFeatured: false,
    accentGradient: 'linear-gradient(135deg,#5b8a4a,#2e3d2c)',
    image: {
      url: '/images/placeholder.png',
      alternativeText: 'Panchayat Pro Platform',
    },
    ctaLabel: 'Read More',
    ctaUrl: 'https://panchayatpro.in/',
    order: 3,
  },
  {
    name: 'Smart Aptitude',
    slug: 'smart-aptitude',
    tagline: 'Tests for Modern Institutions',
    description:
      'Create, manage, and analyze aptitude exams with a powerful multi-tenant SaaS platform. Go from setup to results fast.',
    isFeatured: false,
    accentGradient: 'linear-gradient(135deg,#1a1a1a,#c9a227)',
    image: {
      url: '/images/placeholder.png',
      alternativeText: 'Smart Aptitude Platform',
    },
    ctaLabel: 'Read More',
    ctaUrl: 'https://smartapti.com/',
    order: 4,
  },
  {
    name: 'Multispecialty Hospital',
    slug: 'multispecialty-hospital',
    tagline: 'Management System',
    description:
      'All-in-One Hospital Software: EMR, Billing, Appointments, Labs, Pharmacy, Analytics. For Hospital Management.',
    isFeatured: false,
    accentGradient: 'linear-gradient(135deg,#0b2d52,#2fb5d9)',
    image: {
      url: '/images/placeholder.png',
      alternativeText: 'Multispecialty Hospital Management System',
    },
    ctaLabel: 'Read More',
    ctaUrl: '#',
    order: 5,
  },
  {
    name: 'Swift Reach',
    slug: 'swift-reach',
    tagline: 'Vehicle Service App',
    description:
      'Smart vehicle service platform with Booking, Payments, Tracking and Automation. Streamline operations and more.',
    isFeatured: false,
    accentGradient: 'linear-gradient(135deg,#8aa0a8,#2c3a40)',
    image: {
      url: '/images/placeholder.png',
      alternativeText: 'Swift Reach Vehicle Service App',
    },
    ctaLabel: 'Read More',
    ctaUrl: 'https://swiftreachservice.com/',
    order: 6,
  },
  {
    name: 'Chat Walstargroup',
    slug: 'chat-walstargroup',
    tagline: 'WhatsApp Automation Tool',
    description:
      'WhatsApp marketing platform with chatbots, drip campaigns, and CRM integration. Automate engagement.',
    isFeatured: false,
    accentGradient: 'linear-gradient(135deg,#7a8a8f,#d6dde0)',
    image: {
      url: '/images/placeholder.png',
      alternativeText: 'Chat Walstargroup WhatsApp Automation Tool',
    },
    ctaLabel: 'Read More',
    ctaUrl: 'https://chat.walstargroup.com/',
    order: 7,
  },
  {
    name: 'Team Trackify',
    slug: 'team-trackify',
    tagline: 'Team Trackify  Manage Your Workforce',
    description:
      'Real-time workforce tracking, verified visit proof, and complete operational control all from one intelligent platform.',
    isFeatured: false,
    accentGradient: 'linear-gradient(135deg,#fff,#ffd9c2)',
    image: {
      url: '/images/placeholder.png',
      alternativeText: 'Team trackify',
    },
    ctaLabel: 'Read More',
    ctaUrl: 'https://www.teamtrackify.com/',
    order: 8,
  },
];

export const INITIAL_CASE_STUDIES = [
  {
    title: 'Rapid Recovery Clinic',
    slug: 'rapid-recovery-clinic',
    category: 'Healthcare',
    metaOneLabel: 'INDUSTRY',
    metaOneValue: 'Medical  Physiotherapy & Recovery',
    metaTwoLabel: 'REGION',
    metaTwoValue: 'Australia',
    metaThreeLabel: 'SERVICES',
    metaThreeValue: 'Local SEO & Content Strategy',
    summary:
      'Built strong local search visibility and Google Maps rankings for Rapid Recovery Clinic across Healesville, Seville, and Ferntree Gully.',
    content:
      'Targeted local SEO, Google Business Profile optimization, and treatment-focused content strategy to turn local searches into patient bookings.',
    coverImage: { url: '/images/placeholder.png', alternativeText: 'Rapid Recovery Clinic' },
    themeVariant: 'a' as const,
    order: 1,
  },
  {
    title: 'Steadfast Golf',
    slug: 'steadfast-golf',
    category: 'E-commerce',
    metaOneLabel: 'INDUSTRY',
    metaOneValue: 'Sports & Lifestyle',
    metaTwoLabel: 'REGION',
    metaTwoValue: 'United States',
    metaThreeLabel: 'SERVICES',
    metaThreeValue: 'Shopify  E-Commerce',
    summary:
      'High-converting direct-to-consumer Shopify storefront and digital growth strategy for Steadfast Golf.',
    content:
      'Delivered a fast, mobile-first e-commerce experience tailored for golf enthusiasts.',
    coverImage: { url: '/images/placeholder.png', alternativeText: 'Steadfast Golf' },
    themeVariant: 'b' as const,
    order: 2,
  },
  {
    title: 'Terra Bella Flowers',
    slug: 'terra-bella-flowers',
    category: 'E-commerce',
    metaOneLabel: 'INDUSTRY',
    metaOneValue: 'eCommerce  Floral & Gifting',
    metaTwoLabel: 'REGION',
    metaTwoValue: 'Global',
    metaThreeLabel: 'SERVICES',
    metaThreeValue: 'Google Ads Strategy & Management',
    summary:
      'Full-funnel Google Ads architecture and weekly data-driven optimization for scalable month-over-month floral gifting growth.',
    content:
      'Restructured paid acquisition around seasonal gifting demand, high-intent search, and conversion tracking.',
    coverImage: { url: '/images/placeholder.png', alternativeText: 'Terra Bella Flowers' },
    themeVariant: 'a' as const,
    order: 3,
  },
  {
    title: 'Mirai Clinical Organic Growth',
    slug: 'mirai-clinical-organic-growth',
    category: 'Skincare & Wellness',
    metaOneLabel: 'INDUSTRY',
    metaOneValue: 'eCommerce (Skincare & Wellness)',
    metaTwoLabel: 'REGION',
    metaTwoValue: 'Global',
    metaThreeLabel: 'SERVICES',
    metaThreeValue: 'SEO + AEO Strategy',
    summary:
      'Strengthened organic search visibility, non-branded traffic, and Page 1 rankings through SEO + AEO content optimization.',
    content:
      'Combined keyword mapping, intent-driven educational content, and Answer Engine Optimization for Mirai Clinical.',
    coverImage: { url: '/images/placeholder.png', alternativeText: 'Mirai Clinical Organic Growth' },
    themeVariant: 'b' as const,
    order: 4,
  },
  {
    title: 'Jockey Australia Website Revamp',
    slug: 'jockey-australia-e-commerce-website-revamp-mothers-day-campaign',
    category: 'E-commerce',
    metaOneLabel: 'CLIENT',
    metaOneValue: 'Jockey Australia',
    metaTwoLabel: 'REGION',
    metaTwoValue: 'Australia & New Zealand',
    metaThreeLabel: 'SERVICES',
    metaThreeValue: 'Magento to Shopify Migration',
    summary:
      'Migrated Jockey Australia from Magento to Shopify while preserving SEO rankings and delivering a mobile-first Mothers Day campaign.',
    content:
      'Partnered with Fix Web Issue to optimize Core Web Vitals, mobile speed, and SEO visibility during platform migration.',
    coverImage: { url: '/images/placeholder.png', alternativeText: 'Jockey Australia Website Revamp' },
    themeVariant: 'a' as const,
    order: 5,
  },
  {
    title: 'Patient Capital',
    slug: 'building-a-high-conversion-patient-financing-website-for-ophthalmology',
    category: 'Healthcare',
    metaOneLabel: 'CLIENT',
    metaOneValue: 'LCG (Leon Capital Group)',
    metaTwoLabel: 'REGION',
    metaTwoValue: 'United States',
    metaThreeLabel: 'PROJECT TYPE',
    metaThreeValue: 'B2B SaaS / Financial Services',
    summary:
      'Built a high-conversion patient financing website for ophthalmology practices with clear proof points and a demo-focused journey.',
    content:
      'Designed and built a B2B healthcare/fintech web experience highlighting 95% approval messaging, $0-down options, and practice revenue.',
    coverImage: { url: '/images/placeholder.png', alternativeText: 'Patient Capital' },
    themeVariant: 'b' as const,
    order: 6,
  },
  {
    title: 'FRED.ai',
    slug: 'fred-ai-ai-strategy-automation-website',
    category: 'AI & Automation',
    metaOneLabel: 'INDUSTRY',
    metaOneValue: 'AI Strategy & Automation',
    metaTwoLabel: 'REGION',
    metaTwoValue: 'Global',
    metaThreeLabel: 'SERVICES',
    metaThreeValue: 'Framer  UI/UX  SEO',
    summary:
      'Modern, responsive Framer website, brand positioning, and SEO optimization for FRED.ai.',
    content:
      'Delivered UI/UX design, CMS implementation, and performance optimization for an AI strategy and automation brand.',
    coverImage: { url: '/images/placeholder.png', alternativeText: 'FRED.ai' },
    themeVariant: 'a' as const,
    order: 7,
  },
  {
    title: 'AlcoEaze',
    slug: 'building-a-high-converting-shopify-store-for-a-fast-growing-wellness-brand',
    category: 'E-commerce',
    metaOneLabel: 'INDUSTRY',
    metaOneValue: 'Health & Wellness',
    metaTwoLabel: 'REGION',
    metaTwoValue: 'United States',
    metaThreeLabel: 'SERVICES',
    metaThreeValue: 'Shopify  CRO  E-Commerce',
    summary:
      'High-converting Shopify store built for customer acquisition, retention, and fast mobile checkout.',
    content:
      'Optimized product pages, conversion flows, and mobile UX for a fast-growing wellness brand.',
    coverImage: { url: '/images/placeholder.png', alternativeText: 'AlcoEaze' },
    themeVariant: 'b' as const,
    order: 8,
  },
  {
    title: 'Nama',
    slug: 'elevating-a-premium-activewear-brand-through-modern-e-commerce-experiences',
    category: 'E-commerce',
    metaOneLabel: 'INDUSTRY',
    metaOneValue: 'Activewear & Apparel',
    metaTwoLabel: 'REGION',
    metaTwoValue: 'Global',
    metaThreeLabel: 'SERVICES',
    metaThreeValue: 'Shopify  UI/UX',
    summary:
      'Elevated a premium activewear brand with a modern, high-speed e-commerce experience.',
    content:
      'Crafted a clean, mobile-responsive storefront focused on visual storytelling and seamless shopping.',
    coverImage: { url: '/images/placeholder.png', alternativeText: 'Nama' },
    themeVariant: 'a' as const,
    order: 9,
  },
  {
    title: 'EverByX',
    slug: 'building-a-luxury-shopify-experience-for-a-global-fashion-brand',
    category: 'E-commerce',
    metaOneLabel: 'INDUSTRY',
    metaOneValue: 'Luxury Fashion',
    metaTwoLabel: 'REGION',
    metaTwoValue: 'Global',
    metaThreeLabel: 'SERVICES',
    metaThreeValue: 'Shopify  Luxury UI/UX',
    summary:
      'Luxury Shopify experience designed for a global fashion brand with refined typography and fast performance.',
    content:
      'Built a bespoke Shopify storefront balancing editorial aesthetics with conversion-ready product discovery.',
    coverImage: { url: '/images/placeholder.png', alternativeText: 'EverByX' },
    themeVariant: 'b' as const,
    order: 10,
  },
  {
    title: 'AGE Defy',
    slug: 'building-a-premium-e-commerce-experience-for-a-modern-wellness-brand',
    category: 'E-commerce',
    metaOneLabel: 'INDUSTRY',
    metaOneValue: 'Wellness & Longevity',
    metaTwoLabel: 'REGION',
    metaTwoValue: 'Global',
    metaThreeLabel: 'SERVICES',
    metaThreeValue: 'Shopify  Branding',
    summary:
      'Premium e-commerce experience for a modern longevity and wellness brand.',
    content:
      'Delivered a scalable Shopify storefront with clear product education and conversion optimization.',
    coverImage: { url: '/images/placeholder.png', alternativeText: 'AGE Defy' },
    themeVariant: 'a' as const,
    order: 11,
  },
  {
    title: 'Macwell',
    slug: 'building-a-premium-brand-presence-for-a-global-creative-agency',
    category: 'Creative Agency',
    metaOneLabel: 'INDUSTRY',
    metaOneValue: 'Creative & Digital Agency',
    metaTwoLabel: 'REGION',
    metaTwoValue: 'Global',
    metaThreeLabel: 'SERVICES',
    metaThreeValue: 'Web Development  Branding',
    summary:
      'Premium digital brand presence and portfolio experience for a global creative agency.',
    content:
      'Built a modern, responsive agency website showcasing case studies and creative capabilities.',
    coverImage: { url: '/images/placeholder.png', alternativeText: 'Macwell' },
    themeVariant: 'b' as const,
    order: 12,
  },
  {
    title: 'Itinerary Insiders',
    slug: 'itinerary-insiders-travel-planning-itinerary-website',
    category: 'Travel',
    metaOneLabel: 'INDUSTRY',
    metaOneValue: 'Travel & Tourism',
    metaTwoLabel: 'REGION',
    metaTwoValue: 'Global',
    metaThreeLabel: 'SERVICES',
    metaThreeValue: 'Web Development  UI/UX',
    summary:
      'Custom travel planning and itinerary website built for seamless trip discovery.',
    content:
      'Designed and developed an intuitive travel planning experience with structured itinerary flows.',
    coverImage: { url: '/images/placeholder.png', alternativeText: 'Itinerary Insiders' },
    themeVariant: 'a' as const,
    order: 13,
  },
  {
    title: 'Onhand Solution',
    slug: 'onhand-solution-business-digitalization-website',
    category: 'SaaS & Digitalization',
    metaOneLabel: 'INDUSTRY',
    metaOneValue: 'Business Digitalization',
    metaTwoLabel: 'REGION',
    metaTwoValue: 'Global',
    metaThreeLabel: 'SERVICES',
    metaThreeValue: 'Web Development  UI/UX',
    summary:
      'Business digitalization website presenting workflow automation and operational efficiency.',
    content:
      'Built a clean B2B web presence focused on clarity, lead generation, and responsive performance.',
    coverImage: { url: '/images/placeholder.png', alternativeText: 'Onhand Solution' },
    themeVariant: 'b' as const,
    order: 14,
  },
  {
    title: 'Ezyrack',
    slug: 'building-a-modern-e-commerce-experience-for-modular-storage-solutions',
    category: 'E-commerce',
    metaOneLabel: 'INDUSTRY',
    metaOneValue: 'Modular Storage Solutions',
    metaTwoLabel: 'REGION',
    metaTwoValue: 'Australia',
    metaThreeLabel: 'SERVICES',
    metaThreeValue: 'E-Commerce  UI/UX',
    summary:
      'Modern e-commerce experience for modular storage solutions with clear product categorization.',
    content:
      'Streamlined product browsing and checkout for modular storage systems.',
    coverImage: { url: '/images/placeholder.png', alternativeText: 'Ezyrack' },
    themeVariant: 'a' as const,
    order: 15,
  },
  {
    title: 'Siro',
    slug: 'siro-strategic-growth-advisory-website',
    category: 'Advisory',
    metaOneLabel: 'INDUSTRY',
    metaOneValue: 'Strategic Growth Advisory',
    metaTwoLabel: 'REGION',
    metaTwoValue: 'Global',
    metaThreeLabel: 'SERVICES',
    metaThreeValue: 'Web Development  Branding',
    summary:
      'Executive-grade strategic growth advisory website built for credibility and lead conversion.',
    content:
      'Delivered a refined, fast-loading B2B advisory website.',
    coverImage: { url: '/images/placeholder.png', alternativeText: 'Siro' },
    themeVariant: 'b' as const,
    order: 16,
  },
  {
    title: 'AI Fitness Coaching Platform',
    slug: 'ai-fitness-coaching-platform-transforming-personal-training-with-smart-technology',
    category: 'AI & Fitness',
    metaOneLabel: 'INDUSTRY',
    metaOneValue: 'Fitness & Smart Technology',
    metaTwoLabel: 'REGION',
    metaTwoValue: 'Global',
    metaThreeLabel: 'SERVICES',
    metaThreeValue: 'AI Platform  Web & Mobile',
    summary:
      'AI-powered fitness coaching platform transforming personal training with smart technology.',
    content:
      'Built a scalable digital platform for personalized fitness coaching and progress tracking.',
    coverImage: { url: '/images/placeholder.png', alternativeText: 'AI Fitness Coaching Platform' },
    themeVariant: 'a' as const,
    order: 17,
  },
  {
    title: 'Konduskar Kia',
    slug: 'fast-website-delivery-building-online-presence-for-family-business',
    category: 'Automotive',
    metaOneLabel: 'INDUSTRY',
    metaOneValue: 'Automotive Dealership',
    metaTwoLabel: 'REGION',
    metaTwoValue: 'India',
    metaThreeLabel: 'SERVICES',
    metaThreeValue: 'Fast Website Delivery  SEO',
    summary:
      'Fast website delivery building a strong online presence and lead funnel for Konduskar Kia.',
    content:
      'Launched a responsive dealership website with vehicle showcase and inquiry workflows.',
    coverImage: { url: '/images/placeholder.png', alternativeText: 'Konduskar Kia' },
    themeVariant: 'b' as const,
    order: 18,
  },
  {
    title: 'Top Tutors Connect',
    slug: 'top-tutors-connect',
    category: 'Education',
    metaOneLabel: 'INDUSTRY',
    metaOneValue: 'EdTech & Tutoring',
    metaTwoLabel: 'REGION',
    metaTwoValue: 'Global',
    metaThreeLabel: 'SERVICES',
    metaThreeValue: 'Web Platform  UI/UX',
    summary:
      'Connected students and tutors through a streamlined, responsive EdTech web platform.',
    content:
      'Built an intuitive tutoring marketplace with search, matching, and booking workflows.',
    coverImage: { url: '/images/placeholder.png', alternativeText: 'Top Tutors Connect' },
    themeVariant: 'a' as const,
    order: 19,
  },
  {
    title: 'EcosTravel',
    slug: 'ecostravel-blog-website',
    category: 'Travel',
    metaOneLabel: 'INDUSTRY',
    metaOneValue: 'Travel & Editorial Blog',
    metaTwoLabel: 'REGION',
    metaTwoValue: 'Global',
    metaThreeLabel: 'SERVICES',
    metaThreeValue: 'CMS  SEO  Blog Platform',
    summary:
      'SEO-optimized travel blog and editorial publishing platform for EcosTravel.',
    content:
      'Delivered a fast, content-first travel blog with clean typography and organic search structure.',
    coverImage: { url: '/images/placeholder.png', alternativeText: 'EcosTravel' },
    themeVariant: 'b' as const,
    order: 20,
  },
  {
    title: 'RoverDent',
    slug: 'roverdent',
    category: 'Healthcare',
    metaOneLabel: 'INDUSTRY',
    metaOneValue: 'Veterinary & Dental Care',
    metaTwoLabel: 'REGION',
    metaTwoValue: 'United States',
    metaThreeLabel: 'SERVICES',
    metaThreeValue: 'Web Development  SEO',
    summary:
      'Modern healthcare web platform for RoverDent focused on patient trust and appointment bookings.',
    content:
      'Built a responsive, accessible website with clear service presentation and lead capture.',
    coverImage: { url: '/images/placeholder.png', alternativeText: 'RoverDent' },
    themeVariant: 'a' as const,
    order: 21,
  },
];
export const INITIAL_TESTIMONIALS = [
  {
    authorName: 'Nathan Fowler',
    quote:
      'Walstar Technologies Pvt Ltd has delivered working websites that drive engagement, strengthen brands, and support business growth.',
    companyName: 'Company name',
    rating: 5,
    avatar: {
      url: '/images/testimonials/nathan-fowler.png',
      alternativeText: 'Nathan Fowler',
    },
    isHighlighted: false,
    order: 1,
  },
  {
    authorName: 'Fred Fuller',
    quote:
      'I was impressed with their communications, knowledge, and fair pricing, along with their professionalism, commitment to delivering quality results.',
    companyName: 'Company name',
    rating: 5,
    avatar: {
      url: '/images/testimonials/fred-fuller.png',
      alternativeText: 'Fred Fuller',
    },
    isHighlighted: true,
    order: 2,
  },
  {
    authorName: 'Derek Campbell',
    quote:
      'Working with Walstar Technologies was a great experience. Their team provided excellent support throughout the project.',
    companyName: 'Company name',
    rating: 5,
    avatar: {
      url: '/images/testimonials/derek-campbell.png',
      alternativeText: 'Derek Campbell',
    },
    isHighlighted: false,
    order: 3,
  },
];

export const INITIAL_PAGES = [
  {
    title: 'Homepage',
    slug: 'home',
    isHomepage: true,
    pageType: 'homepage' as const,
    order: 1,
    summary:
      'Primary Walstar Technologies landing page controlled via Strapi Dynamic Zone sections.',
    content:
      'Edit or reorder the Dynamic Zone sections below inside Strapi Admin to customize the Walstar Technologies homepage.',
    seo: {
      metaTitle: 'Walstar Technologies | AI, Automation & Software',
      metaDescription:
        'AI-powered innovation, intelligent automation, and modern software engineering powered by Next.js, Strapi CMS, and PostgreSQL.',
    },
    sections: [
      {
        __component: 'sections.hero' as const,
        chip: 'BUILD SMARTER. AUTOMATE FASTER. GROW WITHOUT LIMITS.',
        headlinePrefix: 'AI-Powered Software, Apps &\nWebsites That',
        headlineSerif: 'Grow Your Business',
        headlineSuffix: '',
        description:
          'Your Technology Partner for AI-Powered Software Development & Digital Growth.\nWalstar Technologies helps startups, SMEs, and enterprises build intelligent AI\nsolutions, scalable software, high-performance websites, and digital experiences\nthat turn business ideas into measurable results.',
        primaryCtaLabel: 'Get a Free Consultation',
        primaryCtaHref: '#',
        secondaryCtaLabel: 'View Our Work',
        secondaryCtaHref: '#',
      },
      {
        __component: 'sections.partner-strip' as const,
        ariaLabel: 'Partners',
        animationDurationSeconds: 110,
        scrollDirection: 'left' as const,
        logos: SHARED_PARTNER_LOGOS,
      },
      {
        __component: 'sections.about' as const,
        tag: 'About us',
        headingPrefix: 'Technology Expertise.\nBusiness-First Thinking.',
        headingSerif: 'Reliable Delivery.',
        headingSuffix: '',
        description:
          'Since 2017, Walstar Technologies has helped businesses turn ideas into\ndigital products and technology solutions. From custom software and\nmobile applications to AI-powered automation and digital growth, we\ncombine engineering, design, and strategy to support your business goals.',
        ratingStars: 5,
        ratingLabel: 'Rated 5/5 on',
        ratingPlatforms: [
          { name: 'Clutch' },
          { name: 'Google' },
          { name: 'GoodFirms' },
        ],
        stats: [
          { value: '08', label: 'Products\nDeveloped' },
          { value: '11', label: 'Core Service\nCategories' },
          { value: '02', label: 'ISO Quality\nCertifications' },
          { value: '12', label: 'Industries\nServed' },
        ],
        primaryImage: {
          url: '/images/about/about-primary.png',
          alternativeText: 'About Walstar Technologies',
        },
        secondaryImage: {
          url: '/images/about/about-secondary.png',
          alternativeText: 'Walstar Team',
        },
        ctaLabel: null,
        ctaHref: '/about-us',
      },
      {
        __component: 'sections.capabilities' as const,
        pill: 'Capabilities',
        headingPrefix: 'Custom Software, AI, Cloud, Security\nand Digital Growth',
        headingSerif: 'Under One Roof',
        subtitle:
          'From AI-driven automation to custom enterprise software, we deliver digital solutions that solve real problems, streamline operations, and help businesses scale.',
        showAllServices: true,
        overlapBannerTitle: "Have a Project in Mind? Let's Build It Together.",
        overlapBannerDescription:
          "Whether you're planning an AI solution, developing custom business software, modernizing an existing application, or improving your digital growth, Walstar Technologies can help you explore the right approach. Tell us what you want to achieve. We'll discuss your requirements and the next steps.",
        overlapBannerCtaLabel: 'Discuss Your Project',
        overlapBannerCtaHref: '/contact',
      },
      {
        __component: 'sections.process' as const,
        pill: 'OUR PROCESS',
        headingPrefix: 'From',
        headingSerif: 'idea',
        headingSuffix: 'to production',
        note:
          'Attaining the best, yet through a certain measure of time, it comes about with great labor and pain. Indeed, even to the slightest degree.',
        videoLabel: 'Video Presentation',
        videoUrl: '#cta',
        hasTopOverlap: true,
        steps: SHARED_PROCESS_STEPS,
      },
      {
        __component: 'sections.products-showcase' as const,
        tag: 'Our products',
        headingPrefix: 'Everything you need to create',
        headingSerif: 'smarter, faster',
        subtitle: 'Products built to simplify business',
        showAllProducts: true,
      },
      {
        __component: 'sections.trust-banner' as const,
        tag: 'Trust',
        headingPrefix: 'Trusted by 10k+',
        headingSerif: 'fast-growing',
        headingSuffix: 'businesses',
        topRowDurationSeconds: 70,
        topRowDirection: 'left' as const,
        bottomRowDurationSeconds: 140,
        bottomRowDirection: 'right' as const,
        logos: SHARED_TRUSTED_LOGOS,
      },
      {
        __component: 'sections.case-studies' as const,
        tag: 'Case studies',
        headingPrefix: 'Real Projects. Measurable\n',
        headingSerif: 'Business Results.',
        subtitle:
          'Selected technology projects built where clean engineering meets measurable business impact, reliability and data-led performance.',
        ctaLabel: 'View All Case Studies',
        ctaHref: '#',
        showAllCaseStudies: true,
        ctaBannerTitle: "Let's Turn Your Idea Into Something Exceptional.",
        ctaBannerDescription:
          'Whether you need an AI-powered solution, custom software, a modern website, or a digital growth strategy, Walstar Technologies can help you plan, build, and scale with confidence.',
        ctaBannerLabel: 'Discuss Your Project',
        ctaBannerHref: '/contact',
      },
      {
        __component: 'sections.digital-solutions' as const,
        tag: 'Digital Solutions',
        headingPrefix: 'Digital Solutions For Different\n',
        headingSerif: 'Business Needs',
        description:
          'From healthcare and retail to logistics and SaaS, we build software, AI and digital growth solutions that fit how your industry actually works.',
        items: [
          { title: 'Healthcare', color: 'bg-[#DFF1FF]' },
          { title: 'eCommerce & Retail', color: 'bg-[#DFF1FF]' },
          { title: 'Fashion & Apparel', color: 'bg-[#F8F6EF]' },
          { title: 'Education & E-Learning', color: 'bg-[#F8F6EF]' },
          { title: 'Real Estate', color: 'bg-[#F8F6EF]' },
          { title: 'Logistics & Transportation', color: 'bg-[#F8F6EF]' },
          { title: 'Hospitality & Travel', color: 'bg-[#DFF1FF]' },
          { title: 'SaaS & Technology', color: 'bg-[#F8F6EF]' },
          { title: 'Manufacturing', color: 'bg-[#F8F6EF]' },
          { title: 'Finance & Business Services', color: 'bg-[#DFF1FF]' },
          { title: 'Legal Services', color: 'bg-[#F8F6EF]' },
          { title: 'Startups & SMEs', color: 'bg-[#DFF1FF]' },
        ],
      },
      {
        __component: 'sections.testimonials' as const,
        tag: 'Honest clients',
        headingPrefix: 'What Our Clients Say About',
        headingSerif: 'Working With Walstar',
        description:
          'Real feedback from businesses across the USA, UK, Australia and India that trust us with their software, AI and digital growth.',
        showAllTestimonials: true,
      },
      {
        __component: 'sections.faq-section' as const,
        badgeText: 'FAQ',
        heading: 'Common Questions About\nWorking',
        headingAccent: 'With Walstar',
        image: {
          url: '/images/placeholder.png',
          alternativeText: 'FAQ illustration',
        },
        items: [
          {
            question: 'What services does Walstar Technologies offer?',
            answer:
              'We offer AI development and automation, cloud and DevOps, cybersecurity and IT management, IT and digital transformation, mobile app development, custom ERP and CRM software, eCommerce, web and SaaS development, UI/UX design, and white-label or dedicated development teams.',
            defaultOpen: true,
          },
          {
            question: 'Who do you work with?',
            answer:
              'We work with startups, small and medium-sized businesses, enterprises, and agencies looking for reliable technology and digital solutions.',
            defaultOpen: false,
          },
          {
            question: 'Can you add AI to our existing website or software?',
            answer:
              'Yes. We can integrate AI-powered features, intelligent automation, chatbots, and custom AI solutions into your existing website, applications, and business software.',
            defaultOpen: false,
          },
          {
            question: 'Can you work as a white-label partner for our agency?',
            answer:
              'Yes. We provide white-label development services, allowing agencies to deliver technology solutions to their clients under their own brand.',
            defaultOpen: false,
          },
          {
            question: 'Do you work across time zones?',
            answer:
              'Yes. We collaborate with clients across different countries and time zones, with flexible communication and project coordination.',
            defaultOpen: false,
          },
        ],
      },
      SHARED_BEFORE_AFTER,
      SHARED_CTA_BAND,
    ],
  },
  {
    title: 'About Us',
    slug: 'about-us',
    isHomepage: false,
    pageType: 'about' as const,
    order: 2,
    summary:
      'Engineering an Intelligent Future through practical AI systems, intelligent automation, and full-stack software delivery.',
    content: [
      'From intelligent agents to connected business workflows, Walstar Technologies designs and implements practical AI solutions that help businesses save time, improve decisions, and deliver better customer experiences every day.',
      '',
      'Headquartered in Pune, India with global delivery capabilities, we partner with fast-growing startups and enterprise teams across e-commerce, healthcare, SaaS, and financial services.',
    ].join('\n'),
    seo: {
      metaTitle: 'About Us | Walstar Technologies',
      metaDescription:
        'Building digital experiences that move business forward. Meet the leadership, engineering teams, and global offices of Walstar Technologies.',
    },
    sections: [
      {
        __component: 'sections.hero' as const,
        variant: 'compact' as const,
        chip: 'About Us',
        headlinePrefix: 'Building Digital',
        headlineSerif: 'Experiences',
        headlineSuffix: '\nThat Move Business Forward.',
      },
      {
        __component: 'sections.who-we-are' as const,
        pill: 'Who we are',
        headingPrefix: 'A trusted partner for\n',
        headingSerif: 'whats next',
        description: [
          'Founded with a mission to transform digital experiences, Walstar Technologies has grown into a trusted IT partner for startups, SMEs, and enterprises worldwide.',
          'We focus on performance, security, scalability, and user-centric design to maximize engagement and conversions.',
        ].join('\n'),
        ctaLabel: 'See what we do',
        ctaHref: '/services/ai-solutions-business-automation',
      },
      {
        __component: 'sections.journey-stats' as const,
        pill: 'The Walstar Way',
        headingPrefix: 'From first idea to\n',
        headingSerif: 'lasting impact',
        description:
          'We combine innovation, technology, and creativity to build solutions that improve user experience, increase online visibility, and boost revenue growth.',
        milestones: [
          {
            era: '2017',
            title: 'Where It Began',
            description:
              'Walstar Technologies was established with a mission to transform digital experiences.',
            isCurrent: false,
          },
          {
            era: 'Today',
            title: 'A Trusted Partner',
            description:
              'Serving startups, SMEs, and enterprises worldwide with secure, scalable solutions.',
            isCurrent: true,
          },
          {
            era: 'NEXT',
            title: 'What Comes Next',
            description:
              'Becoming a global leader in intelligent, secure, and customer-centric IT services.',
            isCurrent: false,
          },
        ],
        stats: [
          { value: '9+', label: 'Years of\nexperience' },
          { value: '1K+', label: 'Projects\ndelivered' },
          { value: '5+', label: 'Global\noffices' },
          { value: '8', label: 'Ideas\nin motion' },
        ],
      },
      {
        __component: 'sections.solutions-grid' as const,
        pill: 'What we do',
        headingPrefix: 'Digital solutions',
        headingSerif: 'Scale',
        subtitle:
          'Our multi-disciplinary team of designers, developers, strategists, and digital marketers works collaboratively to deliver meaningful outcomes.',
        hasTopOverlap: true,
        direction: 'left' as const,
        speedSeconds: 30,
        items: [
          {
            number: '01',
            title: 'AI & Automation Solutions',
            category: 'AI-Powered Business Automation',
            href: '/services/ai-solutions-business-automation',
          },
          {
            number: '02',
            title: 'Digital Marketing & Performance Growth',
            category: 'Search, Social & Brand Visibility',
            href: '/services/digital-marketing-performance-growth',
          },
          {
            number: '03',
            title: 'Custom Software Development',
            category: 'Digital Growth Solutions',
            href: '/services/custom-software-development',
          },
          {
            number: '04',
            title: 'Web & SaaS Product Development',
            category: 'Websites and SaaS built to scale.',
            href: '/services/web-saas-product-development',
          },
          {
            number: '05',
            title: 'Mobile App Development',
            category: 'Scalable Android and iOS apps.',
            href: '/services/mobile-app-development',
          },
          {
            number: '06',
            title: 'ECommerce & Shopify Solutions',
            category: 'Seamless online shopping solutions',
            href: '/services/ecommerce-shopify-solutions',
          },
          {
            number: '07',
            title: 'Cloud & DevOps Engineering',
            category: 'Scalable Cloud Infrastructure',
            href: '/services/cloud-devops-engineering',
          },
          {
            number: '08',
            title: 'Cybersecurity & Data Protection',
            category: 'Secure enterprise solutions',
            href: '/services/cybersecurity-data-protection',
          },
          {
            number: '09',
            title: 'UI/UX & Product Design',
            category: 'Intuitive user experiences',
            href: '/services/ui-ux-design-branding',
          },
          {
            number: '10',
            title: 'Dedicated Development Teams',
            category: 'Pre-vetted engineering squads',
            href: '/services/dedicated-teams',
          },
        ],
      },
      {
        __component: 'sections.why-choose' as const,
        pill: 'Why choose Walstar',
        headingPrefix: 'Built different. ',
        headingSerif: 'Built\nfor impact.',
        reasons: [
          {
            iconImage: { url: '/images/why-choose/web-app-solutions.png', alternativeText: 'Customized Web And App Solutions' },
            title: 'Customized Web And App Solutions',
            description:
              'We dont believe in templates. Every website and application is built from scratch based on business objectives and user behavior.',
          },
          {
            iconImage: { url: '/images/why-choose/industry-experience.png',             alternativeText: '9+ Years Of Industry Experience' },
            title: '9+ Years Of Industry Experience',
            description:
              'Since 2017, we have successfully delivered 500+ digital projects across multiple industries worldwide.',
          },
          {
            iconImage: { url: '/images/why-choose/cost-effective.png', alternativeText: 'Cost-Effective Development' },
            title: 'Cost-Effective Development',
            description:
              'We provide high-quality web design and software development at competitive pricing without compromising performance.',
          },
          {
            iconImage: { url: '/images/why-choose/conversion-focused.png', alternativeText: 'Conversion-Focused Approach' },
            title: 'Conversion-Focused Approach',
            description:
              'Our websites are not just visually appealing. They are optimized for SEO, speed, and lead generation.',
          },
          {
            iconImage: { url: '/images/why-choose/global-clientele.png', alternativeText: 'Global Clientele' },
            title: 'Global Clientele',
            description:
              'We proudly serve clients across India, the United States, Australia, and the United Kingdom.',
          },
        ],
        tickerItems: [
          {
            label: 'Improve User Experience',
            iconImage: { url: '/images/why-choose/ticker-badge.png', alternativeText: 'Improve User Experience Badge' },
          },
          {
            label: 'Increase Online Visibility',
            iconImage: { url: '/images/why-choose/ticker-badge.png', alternativeText: 'Increase Online Visibility Badge' },
          },
          {
            label: 'Generate Qualified Leads',
            iconImage: { url: '/images/why-choose/ticker-badge.png', alternativeText: 'Generate Qualified Leads Badge' },
          },
          {
            label: 'Boost Revenue Growth',
            iconImage: { url: '/images/why-choose/ticker-badge.png', alternativeText: 'Boost Revenue Growth Badge' },
          },
        ],
      },
      {
        __component: 'sections.vision-mission' as const,
        pill: 'Our Purpose',
        headingPrefix: 'Shaping the',
        headingSerif: 'future',
        headingSuffix: '\ntogether',
        visionIcon: '?',
        visionTitle: 'Our Vision',
        visionDescription:
          'To become a trusted global technology partner by delivering innovative digital solutions that shape the future of businesses.',
        visionCtaLabel: 'Work With Us',
        visionCtaHref: '/contact',
        missionIcon: '?',
        missionTitle: 'Our Mission',
        missionDescription:
          'Our mission is to empower businesses with reliable, scalable technology solutions. We combine creativity, innovation, and expertise to build digital experiences that help clients grow.',
      },
      {
        __component: 'sections.team-showcase' as const,
        pill: 'Our Leadership',
        headingPrefix: 'We do things that\n',
        headingSerif: 'matter',
        executiveLabel: 'Executive Team',
        executiveQuote: 'Quality Is Not Optional. It Is Our Foundation.',
        executiveQuoteAuthor: '-Walstar Technologies',
        executives: [
          {
            name: 'Pratap Patil',
            role: 'CEO',
            linkedinUrl: 'https://www.linkedin.com/company/walstar-technologies-pvt-ltd/',
          },
          {
            name: 'Pramod Gaikwad',
            role: 'CTO',
            linkedinUrl: 'https://www.linkedin.com/company/walstar-technologies-pvt-ltd/',
          },
          {
            name: 'Megha Patil',
            role: 'Director',
            linkedinUrl: 'https://www.linkedin.com/company/walstar-technologies-pvt-ltd/',
          },
        ],
        advisoryTitle: 'Global Advisory Panel',
        advisoryMembers: [
          {
            name: 'Vasant Manwadkar',
            role: 'Advisor',
            linkedinUrl: 'https://www.linkedin.com/in/manwadkar',
          },
         {
            name: 'Uday Jadhav',
            role: 'Advisor',
            linkedinUrl: 'https://www.linkedin.com/in/uday-jadhav-21309920',
          },
          {
            name: 'Manoj Joshi',
            role: 'Strategic Growth Partner',
            linkedinUrl: 'https://www.linkedin.com/in/manwadkar',
          },
        ],
        salesTitle: 'Global Sales Leadership',
        salesMembers: [
          {
            name: 'James Turner',
            role: 'Regional Sales Manager (USA)',
            linkedinUrl: 'https://www.linkedin.com/in/james-turner-9054a4220/',
          },
          {
            name: 'Stefan Saric',
            role: 'Regional Sales Manager (UAE)',
            linkedinUrl: 'https://www.linkedin.com/in/uxbystefan/',
          },
          {
            name: 'Aslan-Gabriel Morn',
            role: 'Regional Sales Manager (USA)',
            linkedinUrl: 'https://www.linkedin.com/in/aslan-gabriel-morn-a49aaa232',
          },
          {
            name: 'Amber Nicole Clement',
            role: 'Strategic Sales Manager',
            linkedinUrl: 'https://www.linkedin.com/in/amber-nicole-clement-968119221/',
          },
          {
            name: 'Denise Maryea',
            role: 'Strategic Partnerships Manager',
            linkedinUrl: 'https://www.linkedin.com/in/denise-maryea-b295b790',
          },
         {
            name: 'Lisa Marie Semerly',
            role: 'Strategic Growth Manager',
            linkedinUrl: 'https://www.linkedin.com/in/lisa-marie-semerly-9136a118/',
          },
          {
            name: 'Fernando Zeledon',
            role: 'Business Development Executive)',
            linkedinUrl: 'https://www.linkedin.com/in/fernando-zeledon',
          },
          {
            name: 'Ephraim Picker',
            role: 'Business Development Executive',
            linkedinUrl: 'https://www.linkedin.com/in/ephraim-picker',
          },
          {
            name: 'Sue Ann Miller Saffold',
            role: 'Business Development Partner',
            linkedinUrl: 'http://linkedin.com/in/sue-ann-miller-saffold-7a969a385/',
          },
          {
            name: 'Horacio Lerch',
            role: 'Strategic Partner & Product Manager',
            linkedinUrl: 'https://www.linkedin.com/in/horacio-lerch',
          },
        ],
      },
      {
        __component: 'sections.global-offices' as const,
        pill: '?Global Reach',
        headingPrefix: 'Our global',
        headingSerif: 'offices',
        showWorldMap: true,
        mapPins: [
          {
            label: 'Dallas, TX USA',
            latitude: 33.1972,
            longitude: -96.6398,
            leftPercent: 23,
            topPx: 45,
            flagVariant: 'us' as const,
          },
          {
            label: 'Burgess Hill, England UK',
            latitude: 50.9536,
            longitude: -0.1264,
            leftPercent: 50,
            topPx: 25,
            flagVariant: 'uk' as const,
          },
          {
            label: 'Kolhapur | Pune, India',
            latitude: 16.7050,
            longitude: 74.2433,
            leftPercent: 70,
            topPx: 60,
            flagVariant: 'in' as const,
          },
          {
            label: 'Brisbane, QLD Australia',
            latitude: -27.5028,
            longitude: 153.1009,
            leftPercent: 92,
            topPx: 125,
            flagVariant: 'au' as const,
          },
        ],
        offices: [
          {
            regionLabel: 'India  HQ',
            title: 'SHIVAJI PARK',
            cityRegion: 'Kolhapur, Maharashtra',
            address:
              '2103/47 E, Rukmini Nagar, Back side of Sayaji Hotel, Kolhapur, Maharashtra 416005',
            latitude: 16.7050,
            longitude: 74.2433,
            isHeadquarters: true,
          },
          {
            regionLabel: 'USA',
            title: 'McKinney',
            cityRegion: 'Dallas, Texas',
            address:
              '5860 Collin McKinney Pkwy, St# 601, McKinney TX 75070 USA',
            latitude: 33.1972,
            longitude: -96.6398,
            isHeadquarters: false,
          },
          {
            regionLabel: 'Australia',
            title: 'Carindale',
            cityRegion: 'Queensland, Australia',
            address: '105 Bridgnorth Street, Carindale Qld 4152, Australia',
            latitude: -27.5028,
            longitude: 153.1009,
            isHeadquarters: false,
          },
          {
            regionLabel: 'UK',
            title: 'Burgess Hill',
            cityRegion: 'England, UK',
            address: 'Wolstonbury Court Burgess Hill, RH15',
            latitude: 50.9536,
            longitude: -0.1264,
            isHeadquarters: false,
          },
          {
            regionLabel: 'India',
            title: 'Warje',
            cityRegion: 'Pune, Maharashtra',
            address:
              'Wallstreet 24, Above Mc-Donald, Mumbai-Banglore Highway. Warje, Pune 411058',
            latitude: 18.4800,
            longitude: 73.8000,
            isHeadquarters: false,
          },
          {
            regionLabel: 'India',
            title: 'Goregaon West',
            cityRegion: 'Mumbai, India',
            address:
              '7/210, Siddharth nagar, SV Road, Goregaon West, Maharashtra 400104',
            latitude: 19.1663,
            longitude: 72.8526,
            isHeadquarters: false,
          },
        ],
      },
      {
        ...SHARED_CTA_BAND,
        pill: 'CTA',
        heading: 'For Instant Support, Please Contact Us',
        subheading: 'Have a project in mind?',
        buttonLabel: 'Connect With Us',
        buttonHref: '/contact',
      },
    ],
  },
  {
    title: 'Contact',
    slug: 'contact',
    isHomepage: false,
    pageType: 'contact' as const,
    order: 3,
    summary:
      'Connect with Walstar Technologies for AI solutions, automation audits, and custom software engineering.',
    content:
      'Reach our engineering leadership team in Pune or UK/global offices to schedule your AI & product discovery session.',
    seo: {
      metaTitle: 'Contact Us | Walstar Technologies',
      metaDescription:
        'Book a strategy call or send a project inquiry to Walstar Technologies.',
    },
    sections: [
      {
        __component: 'sections.hero' as const,
        chip: 'Contact Walstar',
        headlinePrefix: 'Your Next',
        headlineSerif: 'Digital Journey',
        headlineSuffix: '\nStarts Here',
        variant: 'compact' as const,
      },
      {
        __component: 'sections.contact-interest' as const,
        tag: 'Contact Walstar',
        headingPrefix: "Let's build something\n",
        headingSerif: 'great',
        headingSuffix: 'together',
        subtitle:
          'Have an idea, project, or challenge in mind? Lets connect and turn it into something impactful.',
        options: CONTACT_INTEREST_OPTIONS,
      },
      {
        __component: 'sections.contact-section' as const,
        tag: "Let's talk about your business",
        headingPrefix: 'Reach out',
        headingSerif: 'directly',
        subtitle:
          "Prefer a quick conversation? We're just a call or email away.",
        showOfficeDetails: true,
        callLabel: 'Call Us :',
        callPhones: '+91 9665784568\n+44 7877 910843\n+1 617 610 9184',
        emailLabel: 'Email Us :',
        emailAddresses:
          'career@walstartechnologies.com\nsales@walstartechnologies.com',
        formTitle: "Let's Get Started",
        formSubtitle:
          'Receive a free consultation for your project to discuss ideas, solutions, and next steps.',
        formButtonLabel: 'Send Message',
        formSource: 'contact-page',
        budgetOptions: CONTACT_BUDGET_OPTIONS,
        serviceOptions: CONTACT_INTEREST_OPTIONS,
      },
      SHARED_GLOBAL_OFFICES,
      {
        ...SHARED_CTA_BAND,
        pill: 'CTA',
        heading: 'For Instant Support, Please Contact Us',
        subheading: 'Have a project in mind?',
        buttonLabel: 'Connect With Us',
        buttonHref: '#',
      },
    ],
  },
  {
    title: 'Our Services',
    slug: 'services',
    isHomepage: false,
    pageType: 'standard' as const,
    order: 4,
    summary:
      'AI, digital marketing, software, web, mobile, ecommerce, cloud, security and design services from Walstar Technologies.',
    content:
      'Comprehensive digital services including AI solutions, digital marketing, custom software, web & SaaS, mobile apps, ecommerce, cloud, cybersecurity, UI/UX design, dedicated teams, and Amazon EBC.',
    seo: {
      metaTitle: 'Our Services | Walstar Technologies',
      metaDescription:
        'AI, digital marketing, software, web, mobile, ecommerce, cloud, security and design services from Walstar Technologies.',
    },
    sections: [
      {
        __component: 'sections.hero' as const,
        variant: 'compact' as const,
        chip: 'Our Expertise',
        headlinePrefix: 'Smart Digital Solutions That\nMove',
        headlineSerif: 'Your Business Forward.',
        headlineSuffix: '',
      },
      {
        __component: 'sections.service-grid' as const,
        pill: 'Services',
        headingPrefix: '',
        headingSerif: 'Solutions',
        headingSuffix: 'We Deliver',
        description:
          'We offer a comprehensive range of digital services designed to meet your evolving business needs. From web and software development to digital marketing, AI-powered solutions, and business automation, our expertise helps streamline operations, enhance customer experiences, improve efficiency, and create new opportunities for sustainable business growth.',
        showAllServices: true,
      },
      {
        ...SHARED_CTA_BAND,
        pill: 'CTA',
        heading: 'For Instant Support, Please Contact Us',
        subheading: 'Have a project in mind?',
        buttonLabel: 'Connect With Us',
        buttonHref: '/contact',
      },
    ],
  },
  {
    title: 'AI Solutions & Business Automation',
    slug: 'ai-solutions-business-automation',
    isHomepage: false,
    pageType: 'service' as const,
    order: 4,
    summary:
      'AI Solutions, Business Automation, Custom Software, and SaaS Product Engineering capabilities.',
    content:
      'Comprehensive technical services spanning AI agents, workflow automation, web/SaaS engineering, and conversion-focused digital growth.',
    seo: {
      metaTitle: 'AI Solutions & Automation | Walstar Technologies',
      metaDescription:
        'Discover Walstar Technologies AI engineering, automation workflows, and production software delivery process.',
    },
    sections: [
      {
        __component: 'sections.hero' as const,
        variant: 'compact' as const,
        chip: 'Services',
        headlinePrefix: '',
        headlineSerif: 'AI',
        headlineSuffix: 'Solutions &\nBusiness Automation',
        },
      {
        __component: 'sections.svc-intro' as const,
        pill: 'AI Solutions & Business Automation',
        headingPrefix: 'AI Agents and Automation that cut\n',
        headingSerif: 'Manual Work',
        headingSuffix: 'and bring in\nmore Leads',
        description:
          'Walstar is an AI development company in India helping startups, SMEs and enterprises build AI chatbots, AI agents and workflow automation that respond faster, work around the clock and turn your data into decisions.',
        image: {
          url: 'https://res.cloudinary.com/dwwykeft2/image/upload/v1794897929/Collaborative_AI_in_a_Modern_Office_1_59e5ed1401.png',
          alternativeText: 'AI Solutions & Business Automation',
        },
        ctaLabel: 'Get a Free AI Consultation',
        ctaHref: '#',
      },
      {
        __component: 'sections.svc-challenges' as const,
        pill: 'AI Solutions & Business Automation',
        headingPrefix: 'Turn everyday Business challenges\ninto',
        headingSerif: 'Intelligent Solutions',
        description1:
          'Most businesses lose time and leads to the same problems: slow replies, repeated manual tasks, scattered data and processes that depend on one person. AI can fix much of this, but only when it is built around how your business actually runs.',
        description2:
          "Walstar designs and builds AI solutions that connect to your website, CRM, WhatsApp and internal tools. We don't sell AI as a buzzword. We start with a business problem, such as missed leads or hours of manual data entry, and build the smallest solution that solves it. Because we also build and run our own AI products, we know what works in real businesses and what only works in a demo.",
        challengeItems: [
          {
            icon: '◷',
            title: 'Slow replies',
            description: 'Leads go cold while they wait for an answer.',
          },
          {
            icon: '⚙',
            title: 'Repeated manual tasks',
            description: 'Hours lost to data entry and routine follow-ups.',
          },
          {
            icon: '✲',
            title: 'Scattered data',
            description: 'Information spread across tools and teams.',
          },
          {
            icon: '☻',
            title: 'Processes that depend on one person',
            description: 'Work stops when that person is unavailable.',
          },
        ],
      },
      {
        __component: 'sections.svc-capabilities' as const,
        pill: 'Capabilities',
        headingPrefix: 'What we',
        headingSerif: 'Build',
        showCardCta: false,
        useSection80Width: true,
        capabilityItems: [
          {
            icon: 'robot',
            tag: 'SMART AI SUPPORT',
            bgColor: 'sky' as const,
            ctaStyle: 'none' as const,
            title: 'AI Chatbots & Virtual Assistants',
            description:
              'Deliver faster, more consistent customer support with AI-powered assistants that answer common questions, guide users, qualify leads, and help customers find the information they need.',
          },
          {
            icon: 'clipboard',
            tag: 'SMARTER OPERATIONS',
            bgColor: 'sky' as const,
            ctaStyle: 'none' as const,
            title: 'Business Process Automation',
            description:
              'Reduce repetitive manual work by automating routine business tasks, approvals, notifications, data entry, and other workflows.',
          },
          {
            icon: 'flow',
            tag: 'WORKFLOW AI',
            bgColor: 'sky' as const,
            ctaStyle: 'none' as const,
            title: 'AI Workflow Automation & Integration',
            description:
              'Connect your business applications and automate processes across CRM systems, ERP platforms, websites, eCommerce stores, and third-party tools.',
          },
          {
            icon: 'brain',
            tag: 'TAILORED AI',
            bgColor: 'sky' as const,
            ctaStyle: 'none' as const,
            title: 'Custom AI Development',
            description:
              'Build AI-powered applications, intelligent features, and tailored solutions designed around your business requirements, data, and operational challenges.',
          },
          {
            icon: 'chart',
            tag: 'DATA INSIGHTS',
            bgColor: 'sky' as const,
            ctaStyle: 'none' as const,
            title: 'AI Data Processing & Intelligent Analytics',
            description:
              'Turn business data into useful insights with automated data processing, intelligent reporting, pattern analysis, and decision-support tools.',
          },
          {
            icon: 'chat',
            tag: 'WHATSAPP AI',
            bgColor: 'sky' as const,
            ctaStyle: 'none' as const,
            title: 'WhatsApp Business Automation',
            description:
              'Streamline customer communication through automated replies, lead qualification, inquiry management, notifications, and conversational workflows on WhatsApp.',
          },
          {
            icon: 'sparkles',
            tag: 'SMART ASSISTANCE',
            bgColor: 'sky' as const,
            ctaStyle: 'none' as const,
            title: 'Generative AI & Business Assistants',
            description:
              'Explore AI-powered assistants that help teams find information, summarize documents, generate content, and work with business knowledge more efficiently.',
          },
          {
            icon: 'plug',
            tag: 'SMART UPGRADES',
            bgColor: 'sky' as const,
            ctaStyle: 'none' as const,
            title: 'AI Integration for Existing Software',
            description:
              'Enhance your current websites, mobile apps, and business software with AI capabilities without necessarily rebuilding your entire technology platform.',
          },
        ],
      },
      {
        __component: 'sections.svc-benefits' as const,
        pill: 'Benefits',
        headingPrefix: 'What an AI Automation do',
        headingSerif: '\nfor Your Business?',
        benefitItems: [
          {
            icon: '◷',
            title: 'Save Time on Repetitive Tasks',
            description:
              'Automate routine activities and reduce the need for manual intervention across everyday workflows.',
            isDark: false,
          },
          {
            icon: '☺',
            title: 'Improve Customer Engagement',
            description:
              'Automate routine activities and reduce the need for manual intervention across everyday workflows.',
            isDark: true,
          },
          {
            icon: '◎',
            title: 'Streamline Business Operations',
            description:
              'Connect systems, reduce unnecessary handoffs, and make business processes more consistent.',
            isDark: false,
          },
          {
            icon: '◍',
            title: 'Make Better-Informed Decisions',
            description:
              'Use available business data to identify patterns, generate insights, and support decision-making.',
            isDark: false,
          },
          {
            icon: '▣',
            title: 'Scale With Greater Efficiency',
            description:
              'Build automation workflows that can adapt as your business, customer base, and operational needs grow.',
            isDark: false,
          },
        ],
      },
      {
        __component: 'sections.svc-process' as const,
        pill: 'How we work',
        headingPrefix: 'Our AI Development &',
        headingSerif: '\nAutomation Process',
        steps: [
          {
            number: '01',
            title: 'Discovery & Business Analysis',
            description:
              'We learn about your goals, current workflows, challenges, and existing technology to identify suitable AI opportunities.',
          },
          {
            number: '02',
            title: 'AI Strategy & Solution Planning',
            description:
              'We define the scope, select appropriate technologies, and create a practical implementation roadmap aligned with your business priorities.',
          },
          {
            number: '03',
            title: 'Design and Development',
            description:
              'We build your AI solution, automation workflows, and required integrations around your use cases and technical environment.',
          },
          {
            number: '04',
            title: 'Integration & Testing',
            description:
              'We test functionality, validate outputs, review security considerations, and check how the solution works with your existing systems.',
          },
          {
            number: '05',
            title: 'Deployment & Improvement',
            description:
              'We help deploy the solution, monitor its performance, and identify opportunities for ongoing improvements and support.',
          },
        ],
      },
      {
        __component: 'sections.svc-approach' as const,
        pill: 'Our Approach',
        headingPrefix: 'AI Solutions Built Around',
        headingSerif: '\nYour Business',
        description1:
          'Every business has different processes, customers, and technology requirements. We take a practical approach to AI development, focusing on solutions that address real operational needs rather than adding AI simply for the sake of innovation.',
        description2:
          'Our team can help you assess automation opportunities, integrate AI into your existing systems, and develop custom solutions that can evolve with your business.',
        question: 'What you get?',
        questionPoints: [
          { label: 'Business-focused AI strategy and implementation' },
          { label: 'Integration with existing business applications' },
          { label: 'Solutions designed for scalability and maintainability' },
          { label: 'Appropriate data privacy and security considerations' },
          { label: 'Ongoing optimization and technical support' },
        ],
      },
      {
        __component: 'sections.svc-cta' as const,
        pill: "Let's Talk",
        headingPrefix: 'Ready to Make Your',
        headingSerif: 'Business Smarter?',
        description1:
          'Discover how AI solutions and business automation can help simplify your operations, improve customer experiences, and unlock new opportunities for growth.',
        description2:
          "Let's discuss your goals and find the right solution for your business.",
        btn1Label: 'Discuss Your AI Project',
        btn1Href: '#',
      },
      {
        ...SHARED_CTA_BAND,
        pill: 'CTA',
        heading: 'For Instant Support, Please Contact Us',
        subheading: 'Have a project in mind?',
        buttonLabel: 'Connect With Us',
        buttonHref: '/contact',
      },
    ],
  },
  {
    title: 'Custom Software Development',
    slug: 'custom-software-development',
    isHomepage: false,
    pageType: 'service' as const,
    order: 5,
    summary:
      'Custom ERPs, CRMs, inventory systems, workflow automation, and enterprise application integration designed around your business.',
    content:
      'From business management systems to workflow automation, we develop scalable software solutions designed to simplify operations and improve productivity.',
    seo: {
      metaTitle: 'Custom Software Development | Walstar Technologies',
      metaDescription:
        'From business management systems to workflow automation, we develop scalable software solutions designed to simplify operations and improve productivity.',
    },
    sections: [
      {
        __component: 'sections.hero' as const,
        variant: 'compact' as const,
        chip: 'Services',
        headlinePrefix: 'Custom Software Built',
        headlineSerif: 'for Your Business',
        headlineSuffix: '',
        description: '',
      },
      {
        __component: 'sections.svc-intro' as const,
        pill: 'Designed to Scale',
        headingPrefix: 'Build ',
        headingSerif: 'Custom Software',
        headingSuffix: ' That\nWorks the Way Your Business\nWorks',
        description:
          'From business management systems to workflow automation, we develop scalable software solutions designed to simplify operations and improve productivity.',
        image: {
          url: '/images/placeholder.png',
          alternativeText: 'Custom Software Built for Your Business',
        },
        ctaLabel: 'Discuss Your Software Project',
        ctaHref: '#',
      },
      {
          "__component": "sections.svc-capabilities",
          "pill": "Capabilities",
          "headingPrefix": "Custom Software Solutions for\nBetter ",
          "headingSerif": "Business Management",
          "headingSuffix": "",
          "description": "Every business has its own processes, challenges, and operational requirements. Off-the-shelf software may not always provide the flexibility or functionality you need. Our custom software development services help businesses build applications that fit their workflows, connect their systems, and support their long-term goals.",
          "showCardCta": true,
          "useSection80Width": true,
          "gridColumns": "cols_4",
          "capabilityItems": [
            {
              "icon": "layers",
              "tag": "ERP SOLUTIONS",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "Custom ERP Software Development",
              "description": "Manage finance, sales, inventory, purchasing, and employees with customized ERP solutions that streamline business operations and reporting."
            },
            {
              "icon": "users",
              "tag": "SALES AUTOMATION",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "CRM Software Development",
              "description": "Build stronger customer relationships with custom CRM solutions for managing leads, sales, communication, follow-ups, and business opportunities."
            },
            {
              "icon": "package",
              "tag": "STOCK CONTROL",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "Inventory & Stock Management Systems",
              "description": "Gain inventory control with stock tracking, purchase orders, warehouse management, supplier coordination, and real-time reporting."
            },
            {
              "icon": "settings",
              "tag": "SMART WORKFLOWS",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "Business Process & Workflow Automation",
              "description": "Automate approvals, notifications, data entry, and task assignments to reduce manual work and improve operational efficiency."
            },
            {
              "icon": "layout",
              "tag": "WEB DEVELOPMENT",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "Custom Business Applications",
              "description": "Build custom web applications tailored to business needs, streamlining internal management, operations, and specialized workflows."
            },
            {
              "icon": "plug",
              "tag": "API INTEGRATION",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "Enterprise Application Integration",
              "description": "Connect software, databases, and business applications for seamless data sharing and smoother, more efficient workflows."
            },
            {
              "icon": "trending-up",
              "tag": "DATA ANALYTICS",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "Reporting & Business Intelligence Solutions",
              "description": "Gain business insights through customized dashboards, reports, and data visualizations that support smarter decision-making."
            },
            {
              "icon": "thumbs-up",
              "tag": "SMARTER SOFTWARE",
              "bgColor": "sky",
              "ctaStyle": "button",
              "title": "Ready To Build Software Around Your Business?",
              "description": "Let's design and build custom software tailored to your workflows, systems, and long-term business goals.",
              "ctaLabel": "Discuss Your Project ↗",
              "ctaHref": "#footer-consultation"
            }
          ]
        },
      {
        __component: 'sections.svc-benefits' as const,
        pill: 'Benefits',
        headingPrefix: 'How Custom Software\n',
        headingSerif: 'Helps Your Business',
        benefitItems: [
          {
            icon: 'target',
            title: 'Reach More Relevant\nCustomers',
            description:
              'Improve your visibility where potential customers search for products, services, and solutions like yours.',
            contentAlignment: 'left' as const,
            isDark: false,
          },
          {
            icon: 'sliders',
            title: 'Simplify Daily\nOperations',
            description:
              'Bring important business processes into organized systems and reduce the complexity of managing multiple tools.',
            contentAlignment: 'left' as const,
            isDark: false,
          },
          {
            icon: 'bolt',
            title: 'Improve\nProductivity',
            description:
              'Automate repetitive activities and give your team more time to focus on important business tasks.',
            contentAlignment: 'left' as const,
            isDark: false,
          },
          {
            icon: 'db',
            title: 'Centralize Business\nInformation',
            description:
              'Manage customer, inventory, sales, and operational information through connected systems.',
            contentAlignment: 'left' as const,
            isDark: false,
          },
          {
            icon: 'bars',
            title: 'Improve Business\nVisibility',
            description:
              'Use dashboards and reports to understand performance, identify issues, and make informed decisions.',
            contentAlignment: 'left' as const,
            isDark: false,
          },
          {
            icon: 'sliders',
            title: 'Adapt to Your\nBusiness Needs',
            description:
              'Build software around your processes, with the flexibility to introduce new features as your business evolves.',
            contentAlignment: 'left' as const,
            isDark: false,
          },
          {
            icon: 'net',
            title: 'Connect Your Existing Systems',
            description:
              'Integrate business applications and reduce unnecessary manual data\ntransfers between platforms.',
            contentAlignment: 'left' as const,
            isDark: true,
          },
        ],
      },
      {
        __component: 'sections.svc-process' as const,
        pill: 'Process',
        headingPrefix: 'Our Custom Software\n',
        headingSerif: 'Development Process',
        steps: [
          {
            number: '01',
            title: 'Requirement Analysis\n& Discovery',
            description:
              'We understand your operations, challenges,\nobjectives, users, and functional requirements\nto define the right software solution.',
            contentAlignment: 'left' as const,
          },
          {
            number: '02',
            title: 'Planning & Solution\nArchitecture',
            description:
              'We identify the required features, application\nstructure, technology stack, integrations, and\ndevelopment roadmap.',
            contentAlignment: 'left' as const,
          },
          {
            number: '03',
            title: 'UI/UX Design &\nPrototyping',
            description:
              'We design intuitive user interfaces and\napplication workflows that make your\nsoftware easier to use and manage.',
            contentAlignment: 'left' as const,
          },
          {
            number: '04',
            title: 'Development &\nIntegration',
            description:
              'Our development team builds the application,\nimplements required functionality, and\nconnects it with relevant business systems.',
            contentAlignment: 'left' as const,
          },
          {
            number: '05',
            title: 'Testing & Quality\nAssurance',
            description:
              'We test application functionality,\nperformance, usability, and integrations to\nidentify and resolve issues before deployment.',
            contentAlignment: 'left' as const,
          },
          {
            number: '06',
            title: 'Deployment &\nOngoing Support',
            description:
              'We help launch your software and provide\nmaintenance, technical support, and\nenhancements based on your requirements.',
            contentAlignment: 'left' as const,
          },
        ],
      },
      {
        __component: 'sections.svc-approach-grid' as const,
        pill: 'Our Approach',
        headingPrefix: 'Software Designed Around\n',
        headingSerif: 'Your Business Requirements',
        description:
          'We believe business software should solve real operational challenges rather\nthan force your team to change the way everything works.\nOur approach focuses on understanding your requirements and building\nsolutions that are practical, reliable, and adaptable.',
        cards: [
          { icon: 'target', title: 'Customized features and business workflows' },
          { icon: 'monitor', title: 'User-friendly interfaces and application experiences' },
          { icon: 'net', title: 'Scalable application architecture' },
          { icon: 'plug', title: 'Integration with existing business systems' },
          { icon: 'shield', title: 'Role-based access and permission management' },
          { icon: 'bars', title: 'Data management and reporting capabilities' },
          { icon: 'head', title: 'Ongoing maintenance and technical support' },
        ],
      },
      {
        __component: 'sections.svc-cta' as const,
        pill: "Let's Talk",
        headingPrefix: 'Ready to Build Software\n',
        headingSerif: 'Around Your Business?',
        description1:
          'Let\'s discuss your business challenges, understand your requirements, and explore\nhow custom software can simplify your operations and support your growth.',
        btn1Label: 'Discuss Your Software Project',
        btn1Href: '#',
      },
      {
        ...SHARED_CTA_BAND,
        pill: 'CTA',
        heading: 'For Instant Support, Please Contact Us',
        subheading: 'Have a project in mind?',
        buttonLabel: 'Connect With Us',
        buttonHref: '#',
      },
    ],
  },
  {
    title: 'Welcome to Walstar Technologies',
    slug: 'welcome',
    isHomepage: false,
    pageType: 'standard' as const,
    order: 5,
    summary:
      'Explore how Next.js, Strapi v5, and PostgreSQL power dynamic content across the Walstar platform.',
    content: [
      'Your full-stack platform is powered by Next.js App Router on the frontend and Strapi v5 + PostgreSQL on the backend.',
      '',
      'Manage homepage sections, About Us, Contact, Service 1, products, case studies, testimonials, and custom CMS pages directly inside Strapi Admin.',
    ].join('\n'),
    seo: {
      metaTitle: 'Welcome | Walstar Technologies CMS',
      metaDescription:
        'Dynamic page architecture powered by Strapi v5 Page Collection and Next.js.',
    },
    sections: [
      {
        __component: 'sections.rich-content' as const,
        tag: 'CMS Powered',
        headingPrefix: 'Manage every page from',
        headingSerif: 'Strapi Admin',
        body: [
          'Every route under the Page collection (`home`, `about-us`, `contact`, `service-1`, and any additional pages you create later) is composed from reusable Dynamic Zone sections.',
          '',
          'Add, reorder, or customize sections inside Strapi Content Manager -> Page, publish your changes, and Next.js automatically renders the updated layout.',
        ].join('\n'),
        ctaLabel: 'Back to Homepage',
        ctaHref: '/',
      },
      {
        ...SHARED_CTA_BAND,
        buttonHref: '/contact',
      },
    ],
  },
  {
    title: 'Digital Marketing & Performance Growth',
    slug: 'digital-marketing-performance-growth',
    isHomepage: false,
    pageType: 'service' as const,
    order: 6,
    summary:
      'SEO, AI search visibility and performance marketing services from Walstar Technologies.',
    seo: {
      metaTitle: 'Digital Marketing & Performance Growth | Walstar Technologies',
      metaDescription:
        'SEO, AI search visibility and performance marketing services from Walstar Technologies.',
    },
    sections: [
      {
        __component: 'sections.hero',
        variant: 'compact',
        chip: 'Services',
        headlinePrefix: 'Digital Marketing &',
        headlineSerif: '\nPerformance Growth',
        headlineSuffix: '',
        description: null,
      },
      {
        __component: 'sections.svc-intro',
        pill: 'Growth & Visibility',
        headingPrefix: 'SEO, AI Search Visibility &',
        headingSerif: 'Performance Marketing',
        headingSuffix: '',
        description:
          'From business management systems to workflow automation, we\ndevelop scalable software solutions designed to simplify operations and\nimprove productivity.',
        image: {
          url: '/images/services/digital-marketing.png',
          alternativeText: 'Marketing team reviewing performance dashboards',
        },
        ctaLabel: 'Free AI & SEO Audit',
        ctaHref: '#',
      },
      {
          "__component": "sections.svc-capabilities",
          "pill": "Capabilities",
          "headingPrefix": "Digital Strategies Designed to\n",
          "headingSerif": "Drive Business Growth",
          "headingSuffix": "",
          "showCardCta": true,
          "useSection80Width": true,
          "gridColumns": "cols_4",
          "capabilityItems": [
            {
              "icon": "search",
              "tag": "SEO GROWTH",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "Search Engine Optimization (SEO)",
              "description": "Technical fixes, keyword research, on-page optimization and link building that lift your rankings for the searches your buyers actually make."
            },
            {
              "icon": "robot",
              "tag": "AI VISIBILITY",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "AI-Search Optimization",
              "description": "Clear, well-structured, expert content with schema markup, so ChatGPT, Gemini and Google AI Overviews can find, understand and cite your business."
            },
            {
              "icon": "map-pin",
              "tag": "LOCAL VISIBILITY",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "Local SEO And Listing Optimization",
              "description": "Google Business Profile setup, consistent listings and location-focused content that put you in front of nearby customers."
            },
            {
              "icon": "file-text",
              "tag": "CONTENT STRATEGY",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "Content Marketing And Strategy",
              "description": "Articles, guides and pages built around real buyer questions, designed to earn trust, rank in search and support the sales process."
            },
            {
              "icon": "megaphone",
              "tag": "WEB SOLUTIONS",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "Paid Advertising And PPC",
              "description": "Build custom web applications tailored to business needs, streamlining internal management, operations, and specialized workflows."
            },
            {
              "icon": "share-2",
              "tag": "SOCIAL GROWTH",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "Social Media Marketing",
              "description": "A consistent, platform-specific content plan that builds awareness and engages the right audience, with performance tracked."
            },
            {
              "icon": "mail",
              "tag": "SOCIAL GROWTH",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "Email Marketing And Automation",
              "description": "Targeted email and follow-up sequences that nurture leads and turn subscribers into customers."
            },
            {
              "icon": "filter",
              "tag": "DATA ANALYTICS",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "Lead Generation And Conversion Optimization",
              "description": "Gain business insights through customized dashboards, reports, and data visualizations that support smarter decision-making."
            },
            {
              "icon": "shopping-cart",
              "tag": "STORE GROWTH",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "ECommerce Marketing",
              "description": "Technical fixes, keyword research, on-page optimization and link building that lift your rankings for the searches your buyers actually make."
            },
            {
              "icon": "bar-chart-2",
              "tag": "DATA TRACKING",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "Analytics And Performance Tracking",
              "description": "GA4, conversion tracking and CRM connection, with reports that show which channels bring real leads and revenue."
            },
            {
              "icon": "thumbs-up",
              "tag": "DATA TRACKING",
              "bgColor": "sky",
              "ctaStyle": "button",
              "isWide": true,
        "title": "Ready To Accelerate Your Digital Growth?",
              "description": "Let's strengthen your online presence with strategic digital marketing, targeted campaigns, and data-driven strategies that attract the right audience, generate qualified leads, and drive sustainable business growth.",
              "ctaLabel": "Get Started ↗",
              "ctaHref": "#footer-consultation"
            }
          ]
        },
      {
        __component: 'sections.svc-benefits',
        pill: 'Benefits',
        headingPrefix: 'How Digital Marketing Helps\nYour Business ',
        headingSerif: 'Grow',
        benefitItems: [
          {
            icon: 'users-group',
            title: 'Reach More\nRelevant Customers',
            description:
              'Improve your visibility\nwhere potential customers\nsearch for products,\nservices, and solutions like\nyours.',
            isDark: false,
          },
          {
            icon: 'target',
            title: 'Generate Better-\nQualified Leads',
            description:
              'Align your content,\ntargeting, and landing\npages with the needs and\nintent of your ideal\ncustomers.',
            isDark: true,
          },
          {
            icon: 'growth-chart',
            title: 'Improve Marketing\nEfficiency',
            description:
              'Use data to identify\nunderperforming\ncampaigns, refine targeting,\nand make informed\nmarketing decisions.',
            isDark: false,
          },
          {
            icon: 'cursor-click',
            title: 'Turn More Visitors\nInto Inquiries',
            description:
              'Reduce friction in the\ncustomer journey with\nclearer messaging, better\nlanding pages, and\nstronger calls to action.',
            isDark: false,
          },
          {
            icon: 'growth-chart',
            title: 'Build Long-Term\nOnline Visibility',
            description:
              'Develop a sustainable\ndigital presence through\nuseful content, sound SEO\npractices, and consistent\noptimization.',
            isDark: false,
          },
        ],
      },
      {
        __component: 'sections.svc-process',
        pill: 'How we work',
        headingPrefix: 'Our Digital Marketing\n',
        headingSerif: 'Process',
        steps: [
          {
            number: '01',
            title: 'Discovery & Goal\nSetting',
            description:
              'Understand your business,\ntarget audience,\ncompetitors, current digital\npresence, and growth\nobjectives.',
          },
          {
            number: '02',
            title: 'Research &\nStrategy',
            description:
              'Identify relevant search\nopportunities, audience needs,\ncontent priorities, suitable\nmarketing channels, and\nperformance indicators.',
          },
          {
            number: '03',
            title: 'Implementation &\nCampaign Launch',
            description:
              'Execute the agreed strategy\nacross SEO, content, paid\ncampaigns, conversion\noptimization, and other\nselected channels.',
          },
          {
            number: '04',
            title: 'Measurement &\nAnalysis',
            description:
              'Review available analytics and\ncampaign data to understand\naudience behavior, lead\nquality, conversions, and\nmarketing performance.',
          },
          {
            number: '05',
            title: 'Optimization &\nGrowth',
            description:
              'Refine campaigns, content,\ntargeting, and website\nexperiences based on\nperformance insights and\nchanging business priorities.',
          },
        ],
      },
      {
        __component: 'sections.svc-approach',
        pill: 'Your goals first',
        headingPrefix: 'Digital Growth Strategies\nTailored to ',
        headingSerif: 'Your Business',
        description1:
          'Every business has different audiences, competition, budgets, and growth\nobjectives. We develop digital marketing strategies around your specific\nneeds rather than applying the same approach to every business.',
        description2:
          'Whether you want to improve organic search rankings, increase qualified\ninquiries, strengthen AI-search visibility, or get more value from paid\ncampaigns, we help identify practical opportunities and build a strategy\naligned with your goals.\n\nOur approach emphasizes useful content, sound technical foundations,\nrelevant audience targeting, transparent reporting, and continuous\nimprovement.',
        question: '',
        questionPoints: [
          { label: 'Useful Content', icon: 'document-text' },
          { label: 'Sound Technical Foundations', icon: 'gear' },
          { label: 'Relevant Audience Targeting', icon: 'target-arrow' },
          { label: 'Transparent Reporting', icon: 'growth-chart' },
          { label: 'Continuous Improvement', icon: 'trending-up' },
        ],
      },
      {
        __component: 'sections.svc-cta',
        pill: 'Lets talk',
        headingPrefix: 'Ready to Turn Your Digital\nPresence Into ',
        headingSerif: 'Business Growth?',
        description1:
          "Let's identify the right opportunities to improve your online visibility, reach your\ntarget audience, and generate more meaningful business inquiries.",
        btn1Label: 'Discuss Your Growth Strategy',
        btn1Href: '#',
      },
      {
        ...SHARED_CTA_BAND,
        heading: 'For Instant Support, Please Contact Us',
        subheading: 'Have a project in mind?',
        buttonHref: '/contact',
      },
    ],
  },
  {
    title: 'Web & SaaS Product Development',
    slug: 'web-saas-product-development',
    isHomepage: false,
    pageType: 'service' as const,
    order: 7,
    summary:
      'Custom website, web application and SaaS product development from Walstar Technologies.',
    seo: {
      metaTitle: 'Web & SaaS Product Development | Walstar Technologies',
      metaDescription:
        'Custom website, web application and SaaS product development from Walstar Technologies.',
    },
    sections: [
      {
        __component: 'sections.hero',
        variant: 'compact',
        chip: 'Services',
        headlinePrefix: 'Web & SaaS\n',
        headlineSerif: 'Product Development',
        headlineSuffix: '',
        description: null,
      },
      {
        __component: 'sections.svc-intro',
        pill: 'Web & SaaS',
        headingPrefix: 'Build Powerful Web Experiences\n and ',
        headingSerif: 'Scalable SaaS Products',
        headingSuffix: '',
        description:
          'From business management systems to workflow automation, we\ndevelop scalable software solutions designed to simplify operations and\nimprove productivity.',
        image: {
          url: '/images/services/web-saas.png',
          alternativeText: 'Team working with web application dashboards',
        },
        ctaLabel: 'Discuss Your Web Project',
        ctaHref: '#',
      },
      {
          "__component": "sections.svc-capabilities",
          "pill": "Capabilities",
          "headingPrefix": "Web & SaaS Solutions\nDesigned for ",
          "headingSerif": "Your Business",
          "headingSuffix": "",
          "description": "Every digital product has a purpose. Your website needs to communicate your value, your web application needs to solve a problem, and your SaaS platform needs to deliver a consistent experience as it grows. Our web and SaaS development services focus on building reliable, user-friendly, and scalable digital solutions aligned with your business objectives.",
          "showCardCta": false,
          "useSection80Width": true,
          "gridColumns": "cols_4",
          "capabilityItems": [
            {
              "icon": "monitor",
              "tag": "CUSTOM WEBSITES",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "Custom Website Development",
              "description": "Build a professional online presence with custom-designed websites that communicate your brand, showcase your services, and create meaningful experiences for visitors."
            },
            {
              "icon": "code",
              "tag": "SMARTER OPERATIONS",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "Web Application Development",
              "description": "Develop powerful web-based applications tailored to your business requirements, including interactive dashboards, customer portals, management platforms, and specialized business tools."
            },
            {
              "icon": "cloud",
              "tag": "WORKFLOW AI",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "SaaS Product Development",
              "description": "Turn your software idea into a market-ready SaaS product with subscription-based access, user management, application dashboards, and scalable product architecture."
            },
            {
              "icon": "cpu",
              "tag": "TAILORED AI",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "SaaS MVP Development",
              "description": "Validate your product idea with a Minimum Viable Product (MVP) that focuses on essential features, core functionality, and early user feedback before expanding into a full-scale platform."
            },
            {
              "icon": "palette",
              "tag": "UI/UX DESIGN",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "UI/UX Design & Product Experience",
              "description": "Create intuitive digital experiences through user research, wireframes, interactive prototypes, and modern interface design that make your products easier to use."
            },
            {
              "icon": "plug",
              "tag": "ADMIN DASHBOARDS",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "API Development & Third-Party Integrations",
              "description": "Connect your digital products with external services, payment gateways, communication platforms, business applications, and other systems through suitable APIs and integrations."
            },
            {
              "icon": "robot",
              "tag": "SMART ASSISTANCE",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "Generative AI & Business Assistants",
              "description": "Explore AI-powered assistants that help teams find information, summarize documents, generate content, and work with business knowledge more efficiently."
            },
            {
              "icon": "layout",
              "tag": "APP MODERNIZATION",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "SaaS Modernization & Product Enhancement",
              "description": "Improve existing web applications and SaaS platforms with updated interfaces, enhanced functionality, better performance, and maintainable architecture."
            }
          ]
        },
      {
        __component: 'sections.svc-benefits',
        pill: 'Benefits',
        headingPrefix: 'How Web & SaaS Development\n Helps Your ',
        headingSerif: 'Business Grow',
        benefitItems: [
          {
            icon: 'phone',
            title: 'Create Better\n Digital\n Experiences',
            description:
              'Deliver modern, responsive,\n and user-friendly\n experiences that help\n customers interact with\n your business across\n devices.',
            isDark: false,
          },
          {
            icon: 'rocket',
            title: 'Turn Ideas Into\n Digital\n Products',
            description:
              'Transform your software\n concept into a functional\n product through\n structured planning,\n design, development,\n and testing.',
            isDark: true,
          },
          {
            icon: 'refresh',
            title: 'Build Recurring\n Revenue\n Opportunities',
            description:
              'Develop subscription-based\n software platforms with\n suitable plans, user access,\n and billing integrations to\n support your business\n model.',
            isDark: false,
          },
          {
            icon: 'network-nodes',
            title: 'Scale With\n Your\n Business',
            description:
              'Build flexible software\n architecture that can\n accommodate new\n users, features,\n integrations, and\n changing requirements.',
            isDark: false,
          },
          {
            icon: 'cloud-upload',
            title: 'Reach Customers\n Beyond Your\n Location',
            description:
              'Make your services and\n digital products\n accessible through web-\n based platforms that\n customers can use from\n different locations.',
            isDark: false,
          },
        ],
      },
      {
        __component: 'sections.svc-process',
        pill: 'Process',
        headingPrefix: 'Our Web & SaaS Product\n',
        headingSerif: 'Development Process',
        steps: [
          {
            number: '01',
            title: 'Discovery & Product\n Planning',
            description:
              'We understand your business objectives,\n target audience, product idea, functional\n requirements, and expected outcomes to\n define the project scope.',
          },
          {
            number: '02',
            title: 'Strategy & Technical\n Architecture',
            description:
              'We plan the application structure, technology\n stack, database architecture, integrations,\n and development roadmap based on your\n product requirements.',
          },
          {
            number: '03',
            title: 'UI/UX Design &\n Prototyping',
            description:
              'We create wireframes, user journeys, and\n interactive designs to establish a clear and\n intuitive product experience before\n development begins.',
          },
          {
            number: '04',
            title: 'Development &\n Integration',
            description:
              'Our developers build the website, web\n application, or SaaS platform with the\n required features, functionality, and third-\n party integrations.',
          },
          {
            number: '05',
            title: 'Testing & Quality\n Assurance',
            description:
              'We evaluate functionality, usability,\n responsiveness, performance, and security\n considerations to prepare the product for\n launch.',
          },
          {
            number: '06',
            title: 'Deployment &\n Ongoing Support',
            description:
              'We support deployment, monitor the product\n after launch, and help introduce\n improvements, new features, and technical\n enhancements as your requirements evolve.',
          },
        ],
      },
      {
        __component: 'sections.svc-approach-grid' as const,
        pill: 'Our Approach',
        headingPrefix: 'Built for Performance,\n',
        headingSerif: 'Flexibility & Growth',
        description:
          'A successful website or SaaS product needs more than attractive design. It\n requires a strong technical foundation, a smooth user experience, and the\n flexibility to adapt as business needs change.\n At Walstar Technologies, we focus on building digital products with:',
        cards: [
          { icon: 'layout-grid', title: 'Responsive and user-friendly interfaces' },
          { icon: 'network-nodes', title: 'Scalable and maintainable application architecture' },
          { icon: 'bolt', title: 'Performance-focused development' },
          { icon: 'shield-lock', title: 'Secure authentication and access management' },
          { icon: 'gear', title: 'API and third-party service integrations' },
          { icon: 'gear', title: 'Flexible product features and functionality' },
          { icon: 'wrench', title: 'Ongoing technical maintenance and improvements' },
        ],
      },
      {
        __component: 'sections.svc-cta',
        pill: 'Lets talk',
        headingPrefix: 'Have an Idea for Your\n Next ',
        headingSerif: 'Digital Product?',
        description1:
          "Whether you're planning a new website, launching a SaaS startup, or improving an existing web application,\n Walstar Technologies can help turn your idea into a functional digital product.\n Let's discuss your vision, explore the possibilities, and plan the right development approach for your business.",
        btn1Label: 'Discuss Your Project',
        btn1Href: '#',
        btn2Label: 'Contact Our Team',
        btn2Href: '#',
      },
      {
        ...SHARED_CTA_BAND,
        buttonHref: '/contact',
      },
    ],
  },
  {
    title: 'Mobile App Development',
    slug: 'mobile-app-development',
    isHomepage: false,
    pageType: 'service' as const,
    order: 8,
    summary:
      'Android, iOS and cross-platform mobile app development from Walstar Technologies.',
    seo: {
      metaTitle: 'Mobile App Development | Walstar Technologies',
      metaDescription:
        'Android, iOS and cross-platform mobile app development from Walstar Technologies.',
    },
    sections: [
      {
        __component: 'sections.hero',
        variant: 'compact',
        chip: 'Services',
        headlinePrefix: 'Mobile App\n',
        headlineSerif: 'Development',
        headlineSuffix: '',
        description: null,
      },
      {
        __component: 'sections.svc-intro',
        pill: 'Mobile App Development',
        headingPrefix: 'Build Powerful Mobile Apps That\n Connect ',
        headingSerif: 'Your Business With\nCustomers',
        headingSuffix: '',
        description:
          'We design and develop user-friendly, high-performance mobile\n applications that help businesses improve customer engagement,\n simplify operations, and grow digitally.',
        image: {
          url: '/images/services/mobile-app.png',
          alternativeText: 'Person holding a smartphone showing app analytics',
        },
        ctaLabel: 'Discuss Your App Project',
        ctaHref: '#',
      },
      {
          "__component": "sections.svc-capabilities",
          "pill": "Capabilities",
          "headingPrefix": "Mobile App Solutions Designed\n",
          "headingSerif": "Around Your Business",
          "headingSuffix": "",
          "description": "Every mobile application serves a different purpose. Whether you want to reach more customers, improve internal operations, or launch a new digital product, we develop mobile solutions tailored to your business goals and user requirements.",
          "showCardCta": false,
          "useSection80Width": true,
          "gridColumns": "cols_3",
          "capabilityItems": [
            {
              "icon": "smartphone",
              "tag": "ANDROID DEVELOPMENT",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "Android App Development",
              "description": "Reach a wider audience with custom Android applications designed for performance, usability, and compatibility across supported Android devices."
            },
            {
              "icon": "smartphone",
              "tag": "IOS DEVELOPMENT",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "iOS App Development",
              "description": "Deliver seamless experiences to Apple users with custom iPhone and iPad applications designed around your product requirements and platform guidelines."
            },
            {
              "icon": "layers",
              "tag": "MULTI-PLATFORM APPS",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "Cross-Platform App Development",
              "description": "Build Android and iOS apps using Flutter and React Native with a shared codebase, consistent experiences, and faster development across platforms."
            },
            {
              "icon": "palette",
              "tag": "MOBILE UI/UX",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "UI/UX Design For Mobile Apps",
              "description": "Create intuitive and engaging mobile experiences through user research, wireframes, interactive prototypes, and user-focused interface design."
            },
            {
              "icon": "briefcase",
              "tag": "BRIEFCASE-BUSINESS",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "Business & Enterprise Mobile Applications",
              "description": "Simplify business operations with mobile applications for employee management, field operations, customer communication, service management, and internal workflows."
            },
            {
              "icon": "shopping-cart",
              "tag": "MOBILE COMMERCE",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "ECommerce & MCommerce App Development",
              "description": "Make shopping more convenient with mobile commerce applications that support product browsing, customer accounts, shopping carts, payment integrations."
            },
            {
              "icon": "layout",
              "tag": "PROGRESSIVE WEB APPS",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "Progressive Web App (PWA) Development",
              "description": "Create web applications that offer app-like experiences through modern browser technologies, responsive interfaces, and installable functionality where supported."
            },
            {
              "icon": "plug",
              "tag": "APP INTEGRATION",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "App Integration & API Development",
              "description": "Connect mobile applications with existing business software, CRM and ERP systems, payment gateways, maps, communication tools, and other third-party services."
            },
            {
              "icon": "wrench",
              "tag": "APP MAINTENANCE",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "App Maintenance & Support",
              "description": "Keep your application updated and reliable through bug fixes, compatibility updates, performance improvements, technical support, and feature enhancements."
            }
          ]
        },
      {
        __component: 'sections.svc-benefits',
        pill: 'Benefits',
        headingPrefix: 'Our Mobile App\n',
        headingSerif: 'Development Process',
        benefitItems: [
          {
            icon: 'globe',
            title: 'Improve\n Customer\n Engagement',
            description:
              'Give customers a\n convenient way to access\n your products, services, and\n business information\n directly from their mobile\n devices.',
            isDark: false,
          },
          {
            icon: 'megaphone',
            title: 'Strengthen\n Your Digital\n Presence',
            description:
              'Extend your brand\n experience beyond your\n website and create\n more opportunities to\n connect with\n customers.',
            isDark: true,
          },
          {
            icon: 'users-group',
            title: 'Simplify\n Business\n Operations',
            description:
              'Support internal teams\n with mobile tools that\n streamline workflows,\n communication, and\n everyday business\n activities.',
            isDark: false,
          },
          {
            icon: 'cursor-click',
            title: 'Deliver Better\n User\n Experiences',
            description:
              'Make important\n services and features\n easier to access\n through intuitive\n navigation and user-\n friendly interfaces.',
            isDark: false,
          },
          {
            icon: 'growth-chart',
            title: 'Support\n Business\n Growth',
            description:
              'Build flexible mobile\n applications that can\n evolve with new features,\n integrations, and\n changing customer\n requirements.',
            isDark: false,
          },
        ],
      },
      {
        __component: 'sections.svc-process',
        pill: 'Process',
        headingPrefix: 'Our Mobile App\n',
        headingSerif: 'Development Process',
        steps: [
          {
            number: '01',
            title: 'Discovery &\n Requirement Analysis',
            description:
              'We understand your business objectives,\n target users, application idea, expected\n features, and technical requirements to\n define the project scope.',
          },
          {
            number: '02',
            title: 'Strategy &\n Technology Selection',
            description:
              'We identify the appropriate development\n approach, whether native Android, native\n iOS, or cross-platform, based on your\n requirements, budget, and project goals.',
          },
          {
            number: '03',
            title: 'UI/UX Design &\n Prototyping',
            description:
              'We create wireframes, user journeys, and\n application designs that focus on usability,\n accessibility, and a consistent user\n experience.',
          },
          {
            number: '04',
            title: 'App Development\n & Integration',
            description:
              'Our developers build the application,\n implement its features, and integrate the\n required APIs, databases, payment gateways,\n and third-party services.',
          },
          {
            number: '05',
            title: 'Testing & Quality\n Assurance',
            description:
              'We test application functionality, performance,\n compatibility, usability, and security\n considerations across supported devices and\n operating system versions.',
          },
          {
            number: '06',
            title: 'Deployment & App\n Store Submission',
            description:
              'We prepare the application for release and\n assist with publishing it to the Google Play\n Store and Apple App Store, subject to their\n respective review and approval processes.',
          },
          {
            number: '07',
            title: 'Maintenance &\n Continuous Improvement',
            description:
              'After launch, we provide technical support,\n bug fixes, updates, and feature enhancements\n to help your application evolve over time.',
          },
        ],
      },
      {
        __component: 'sections.svc-approach-grid' as const,
        pill: 'Our Approach',
        headingPrefix: 'Built for Performance,\n',
        headingSerif: 'Usability & Scalability',
        description:
          "A successful mobile application needs more than attractive screens. It should provide a reliable experience, work smoothly across supported devices, and adapt as your business grows.\n\nWe select the development technologies and architecture based on the application's functionality, target platforms, and long-term requirements.",
        cards: [
          { icon: 'layout-grid', title: 'Intuitive and user-friendly interfaces' },
          { icon: 'api-plug', title: 'API and third-party service integrations' },
          { icon: 'responsive-devices', title: 'Responsive experiences across supported devices' },
          { icon: 'layers', title: 'Scalable application architecture' },
          { icon: 'gauge', title: 'Performance-focused application development' },
          { icon: 'clipboard-check', title: 'Testing and quality assurance' },
          { icon: 'shield-lock', title: 'Secure authentication and data handling' },
          { icon: 'wrench', title: 'Ongoing maintenance and technical support' },
        ],
      },
      {
        __component: 'sections.svc-cta',
        pill: 'Lets talk',
        headingPrefix: 'Have an Idea for a\n',
        headingSerif: 'Mobile App?',
        description1:
          "Let's turn your idea into a mobile experience that helps your business connect\n with customers, simplify operations, and create new opportunities for growth.",
        btn1Label: 'Discuss Your Project',
        btn1Href: '#',
        btn2Label: 'Contact Our Team',
        btn2Href: '#',
      },
      {
        ...SHARED_CTA_BAND,
        buttonHref: '/contact',
      },
    ],
  },
  {
    title: 'ECommerce & Shopify Solutions',
    slug: 'ecommerce-shopify-solutions',
    isHomepage: false,
    pageType: 'service' as const,
    order: 9,
    summary:
      'Custom eCommerce stores, Shopify development, WooCommerce, and B2B commerce solutions from Walstar Technologies.',
    seo: {
      metaTitle: 'ECommerce & Shopify Solutions | Walstar Technologies',
      metaDescription:
        'Custom eCommerce stores, Shopify development, WooCommerce, and B2B commerce solutions from Walstar Technologies.',
    },
    sections: [
      {
        __component: 'sections.hero',
        variant: 'compact',
        chip: 'Services',
        headlinePrefix: 'ECommerce &\n',
        headlineSerif: 'Shopify Solutions',
        headlineSuffix: '',
        description: null,
      },
      {
        __component: 'sections.svc-intro',
        pill: 'ECommerce & Shopify Solutions',
        headingPrefix: 'Build an Online Store\nReady for ',
        headingSerif: "What's Next",
        headingSuffix: '',
        description:
          'Launch a powerful eCommerce experience with custom Shopify and online store solutions designed to help your business sell, grow, and scale.',
        image: {
          url: '/images/case-studies/jockey-australia.jpg',
          alternativeText: 'Online store and eCommerce shopping experience',
        },
        ctaLabel: 'Discuss Your Web Project',
        ctaHref: '#',
      },
      {
          "__component": "sections.svc-capabilities",
          "pill": "Capabilities",
          "headingPrefix": "E-Commerce Solutions Designed\nAround ",
          "headingSerif": "Your Business",
          "headingSuffix": "",
          "description": "A successful online store needs more than an attractive design. It requires a smooth shopping experience, reliable functionality, secure payment processing, and a flexible platform that can grow with your business. Walstar Technologies develops customized eCommerce solutions that help businesses establish their online presence, manage products efficiently, simplify order processing, and deliver better customer experiences. Whether you're launching a new online store, migrating an existing business, or improving your current eCommerce platform, we build solutions aligned with your business goals.",
          "showCardCta": false,
          "useSection80Width": true,
          "gridColumns": "cols_4",
          "capabilityItems": [
            {
              "icon": "shopping-cart",
              "tag": "CUSTOM STORES",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "Custom ECommerce Website Development",
              "description": "Build an online store tailored to your products, business model, and customer requirements, with flexible features and a seamless shopping experience."
            },
            {
              "icon": "shopping-bag",
              "tag": "SHOPIFY SOLUTIONS",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "Shopify Store Development",
              "description": "Launch a professional Shopify store with customized themes, product pages, collections, shopping cart functionality, and essential store configurations."
            },
            {
              "icon": "palette",
              "tag": "THEME STYLING",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "Shopify Theme Customization",
              "description": "Customize Shopify themes to match your brand identity, improve store usability, and create a consistent shopping experience across devices."
            },
            {
              "icon": "plug",
              "tag": "APP INTEGRATIONS",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "Shopify App Integration & Customization",
              "description": "Extend your Shopify store's capabilities by integrating suitable apps and developing custom functionality to support your business operations."
            },
            {
              "icon": "shopping-bag",
              "tag": "STORE BUILDING",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "Woo Commerce Development",
              "description": "Build WooCommerce stores with custom catalogs, seamless checkout, payment integrations, and easy store management features."
            },
            {
              "icon": "refresh-cw",
              "tag": "ADMIN DASHBOARDS",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "ECommerce Platform Migration",
              "description": "Migrate your online store to Shopify, WooCommerce, or another platform, preserving product data, customers, orders, and SEO."
            },
            {
              "icon": "credit-card",
              "tag": "PAYMENTS & SHIPPING",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "Payment Gateway & Shipping Integration",
              "description": "Integrate suitable payment gateways, shipping providers, tax configurations, and order management features to simplify the purchasing process."
            },
            {
              "icon": "settings",
              "tag": "STORE OPTIMIZATION",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "ECommerce Maintenance & Optimization",
              "description": "Keep your online store updated, secure, and performing efficiently through ongoing maintenance, bug fixes, performance improvements."
            }
          ]
        },
      {
        __component: 'sections.svc-benefits',
        pill: 'Benefits',
        headingPrefix: 'eCommerce Solutions\n',
        headingSerif: 'We Build',
        benefitItems: [
          {
            icon: 'shopping-bag',
            title: 'B2C Online Stores:',
            description:
              'Direct-to-consumer shopping platforms for selling products online.',
            contentAlignment: 'left' as const,
            isDark: false,
          },
          {
            icon: 'building',
            title: 'B2B eCommerce Platforms:',
            description:
              'Online ordering solutions with business-specific pricing, account access, and purchasing workflows.',
            contentAlignment: 'left' as const,
            isDark: false,
          },
          {
            icon: 'layout-grid',
            title: 'Multi-Category Online Stores:',
            description:
              'Product catalogs with organized categories, filters, search, and product management.',
            contentAlignment: 'left' as const,
            isDark: false,
          },
          {
            icon: 'refresh-cw',
            title: 'Subscription-Based Stores',
            description:
              'Shopping experiences that support recurring orders and subscription-based business models.',
            contentAlignment: 'left' as const,
            isDark: false,
          },
          {
            icon: 'store',
            title: 'Brand & Retail Stores:',
            description:
              'Branded online shopping platforms designed to showcase products and strengthen customer relationships.',
            contentAlignment: 'left' as const,
            isDark: false,
          },
          {
            icon: 'settings',
            title: 'Custom eCommerce Platforms:',
            description:
              'Tailored solutions for unique product, order, and business management requirements.',
            contentAlignment: 'left' as const,
            isDark: false,
          },
        ],
      },
      {
        __component: 'sections.svc-process',
        pill: 'Process',
        headingPrefix: 'Our eCommerce\n',
        headingSerif: 'Development Process',
        steps: [
          {
            number: '01',
            title: 'Business Understanding & Requirement Analysis',
            description:
              'We understand your products, target audience, business model, and store requirements to define the right eCommerce approach.',
            contentAlignment: 'left' as const,
          },
          {
            number: '02',
            title: 'Platform Selection & Planning',
            description:
              'We recommend a suitable platform, such as Shopify, WooCommerce, or custom development, based on your business needs and future plans.',
            contentAlignment: 'left' as const,
          },
          {
            number: '03',
            title: 'UI/UX Design & Store Planning',
            description:
              'We plan and design the store experience, including homepage layouts, product pages, navigation, and checkout flow.',
            contentAlignment: 'left' as const,
          },
          {
            number: '04',
            title: 'Development & Integration',
            description:
              'We develop your online store, configure essential features, and integrate payment gateways, shipping services, and required third-party tools.',
            contentAlignment: 'left' as const,
          },
          {
            number: '05',
            title: 'Testing & Quality Assurance',
            description:
              'We test store functionality, responsiveness, checkout processes, integrations, and overall performance before launch.',
            contentAlignment: 'left' as const,
          },
          {
            number: '06',
            title: 'Launch & Ongoing Support',
            description:
              'We help deploy your store and provide ongoing technical support, maintenance, and improvements as your business evolves.',
            contentAlignment: 'left' as const,
          },
        ],
      },
      {
        __component: 'sections.svc-approach-grid' as const,
        pill: 'Our Approach',
        headingPrefix: 'Built for Seamless Shopping &\nReliable ',
        headingSerif: 'Store Management',
        description:
          'Our eCommerce solutions focus on the essential capabilities of a modern online store:',
        cards: [
          { icon: 'smartphone-tablet', title: 'Mobile-responsive storefront design' },
          { icon: 'layout-grid', title: 'User-friendly product catalogs and navigation' },
          { icon: 'package', title: 'Product, inventory, and order management' },
          { icon: 'shield-lock', title: 'Secure payment gateway integration' },
          { icon: 'shopping-bag', title: 'Shopping cart and streamlined checkout' },
          { icon: 'shopping-cart', title: 'Shipping and delivery integrations' },
          { icon: 'users-group', title: 'Customer accounts and order tracking' },
          { icon: 'search', title: 'Search engine-friendly store structure' },
          { icon: 'analytics-bars', title: 'Analytics and performance tracking' },
          { icon: 'settings', title: 'Scalable architecture and ongoing support' },
        ],
      },
      {
        __component: 'sections.svc-cta',
        pill: "Let's Talk",
        headingPrefix: 'Ready to Take Your\n',
        headingSerif: 'Business Online?',
        description1:
          "Let's Build an eCommerce Experience That Moves Your Business Forward. Whether you're starting a new online store, expanding your digital sales, or upgrading an existing eCommerce platform, Walstar Technologies can help you build a solution designed for your business growth.",
        btn1Label: 'Discuss Your Project',
        btn1Href: '#footer-consultation',
        btn2Label: 'Contact Our Team',
        btn2Href: '/contact',
      },
      {
        ...SHARED_CTA_BAND,
        buttonHref: '/contact',
      },
    ],
  },
  {
    title: 'Amazon EBC & Brand Content',
    slug: 'amazon-ebc-brand-content',
    isHomepage: false,
    pageType: 'service' as const,
    order: 10,
    summary:
      'Amazon A+ Content, Enhanced Brand Content (EBC), Brand Stories, and Amazon Brand Store design from Walstar Technologies.',
    seo: {
      metaTitle: 'Amazon EBC & Brand Content | Walstar Technologies',
      metaDescription:
        'Amazon A+ Content, Enhanced Brand Content (EBC), Brand Stories, and Amazon Brand Store design from Walstar Technologies.',
    },
    sections: [
      {
        __component: 'sections.hero',
        variant: 'compact',
        chip: 'Services',
        headlinePrefix: 'Amazon EBC &\n',
        headlineSerif: 'Brand Content',
        headlineSuffix: '',
        description: null,
      },
      {
        __component: 'sections.svc-intro',
        pill: 'Amazon EBC & Brand Content',
        headingPrefix: 'Helping Brands Build a\n',
        headingSerif: 'Stronger Presence',
        headingSuffix: ' on Amazon',
        description:
          'At Walstar Technologies, we help brands enhance their Amazon storefront presence through professionally managed catalog creation, A+ Content (Enhanced Brand Content), Brand Story development, and Amazon Brand Store design.\n\nOur focus is to help businesses present their products effectively, maintain accurate catalog information, and create engaging brand experiences that improve customer trust and product discoverability.',
        image: {
          url: '/images/case-studies/jockey-australia.jpg',
          alternativeText: 'Amazon EBC and Brand Store creative design',
        },
        ctaLabel: 'Discuss Your Project',
        ctaHref: '#footer-consultation',
      },
      {
          "__component": "sections.svc-capabilities",
          "pill": "Capabilities",
          "headingPrefix": "Amazon Marketplace Solutions\nDesigned ",
          "headingSerif": "Around Your Brand",
          "headingSuffix": "",
          "description": "We provide complete Amazon marketplace content solutions to help brands build professional product listings, engaging storefronts, and consistent brand experiences.",
          "showCardCta": false,
          "useSection80Width": true,
          "gridColumns": "cols_4",
          "capabilityItems": [
            {
              "icon": "clipboard",
              "tag": "STRUCTURED LISTINGS",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "Amazon Cataloging Services",
              "description": "Create accurate and structured product listings with essential product information, attributes, and variations."
            },
            {
              "icon": "layout",
              "tag": "PREMIUM EXPERIENCE",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "Enhanced Brand Content",
              "description": "Transform standard product descriptions into engaging visual experiences with premium layouts and brand storytelling."
            },
            {
              "icon": "layout",
              "tag": "STRATEGIC LAYOUTS",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "Custom Content Layout Planning",
              "description": "Create structured content layouts that highlight product features, benefits, and unique selling points."
            },
            {
              "icon": "sparkles",
              "tag": "VISUAL STORYTELLING",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "Product Feature Highlights",
              "description": "Showcase important product features through engaging visuals, informative graphics, and clear messaging."
            },
            {
              "icon": "git-compare",
              "tag": "SMART COMPARISONS",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "Comparison Charts",
              "description": "Help customers compare product features, specifications, and benefits through organized comparison layouts."
            },
            {
              "icon": "image",
              "tag": "REAL-LIFE EXPERIENCES",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "Lifestyle Content Sections",
              "description": "Present products in real-life settings to help customers understand their usage, benefits, and applications."
            },
            {
              "icon": "fingerprint",
              "tag": "BRAND IDENTITY",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "Brand Messaging Development",
              "description": "Communicate your brand identity, product value, and unique selling propositions through consistent messaging."
            },
            {
              "icon": "box",
              "tag": "ENGAGING MODULES",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "Content Module Design Support",
              "description": "Design structured A+ Content modules that create an informative and visually appealing shopping experience."
            }
          ]
        },
      {
        __component: 'sections.svc-benefits',
        pill: 'Benefits',
        headingPrefix: 'Amazon Brand Store\nSolutions ',
        headingSerif: 'We Build',
        benefitItems: [
          {
            icon: 'layout-grid',
            title: 'Store Structure Planning',
            description:
              'Organize your Brand Store hierarchy and page flow for effortless browsing.',
            contentAlignment: 'left' as const,
            isDark: false,
          },
          {
            icon: 'palette',
            title: 'Homepage Design',
            description:
              'Engaging homepage layouts that highlight your brand and featured products.',
            contentAlignment: 'left' as const,
            isDark: false,
          },
          {
            icon: 'layout-grid',
            title: 'Category & Collection Pages',
            description:
              'Structured product categories for easy browsing and shopping.',
            contentAlignment: 'left' as const,
            isDark: false,
          },
          {
            icon: 'map-pin',
            title: 'Product Navigation Setup',
            description:
              'User-friendly navigation to help customers explore your product range.',
            contentAlignment: 'left' as const,
            isDark: false,
          },
          {
            icon: 'palette',
            title: 'Brand-Focused Content Layouts',
            description:
              'Branded online shopping platforms designed to showcase products and strengthen customer relationships.',
            contentAlignment: 'left' as const,
            isDark: false,
          },
          {
            icon: 'refresh-cw',
            title: 'Store Updates & Enhancements',
            description:
              'Ongoing improvements to maintain an organized and updated storefront.',
            contentAlignment: 'left' as const,
            isDark: false,
          },
        ],
      },
      {
        __component: 'sections.svc-process',
        pill: 'Process',
        headingPrefix: 'Our Amazon Marketplace\n',
        headingSerif: 'Development Process',
        steps: [
          {
            number: '01',
            title: 'Discovery & Consultation',
            description:
              'Understanding your products, brand, and business goals to define the right Amazon strategy.',
            contentAlignment: 'left' as const,
          },
          {
            number: '02',
            title: 'Content Planning',
            description:
              'Defining catalog structure, A+ Content strategy, and Brand Store requirements.',
            contentAlignment: 'left' as const,
          },
          {
            number: '03',
            title: 'Design & Development',
            description:
              'Creating engaging product content, storefront layouts, and visual designs according to Amazon marketplace standards.',
            contentAlignment: 'left' as const,
          },
          {
            number: '04',
            title: 'Development & Setup',
            description:
              'Implementing and organizing product listings, catalog information, and Brand Store content.',
            contentAlignment: 'left' as const,
          },
          {
            number: '05',
            title: 'Review & Optimization',
            description:
              'Reviewing content and ensuring consistency across brand assets and listings.',
            contentAlignment: 'left' as const,
          },
          {
            number: '06',
            title: 'Ongoing Support',
            description:
              'Assisting with future updates, catalog maintenance, and content enhancements.',
            contentAlignment: 'left' as const,
          },
        ],
      },
      {
        __component: 'sections.svc-approach-grid' as const,
        pill: 'Our Approach',
        headingPrefix: 'Built for Seamless Shopping &\nReliable ',
        headingSerif: 'Store Management',
        description:
          'Our Amazon solutions focus on the essential elements of professional marketplace content and brand presentation.',
        cards: [
          { icon: 'smartphone-tablet', title: 'Accurate product listing creation' },
          { icon: 'layout-grid', title: 'Professional Amazon Brand Store design' },
          { icon: 'package', title: 'Well-structured product categories and variations' },
          { icon: 'shield-lock', title: 'Consistent brand messaging and visual identity' },
          { icon: 'shopping-bag', title: 'Product inventory and catalog management' },
          { icon: 'shopping-cart', title: 'Product image and content optimization' },
          { icon: 'users-group', title: 'Engaging A+ Content and brand storytelling' },
          { icon: 'search', title: 'Listing updates and catalog corrections' },
          { icon: 'analytics-bars', title: 'Product feature highlights and comparison charts' },
          { icon: 'settings', title: 'Scalable content management and ongoing support' },
        ],
      },
      {
        __component: 'sections.svc-cta',
        pill: "Let's Talk",
        headingPrefix: 'Ready to Strengthen Your\n',
        headingSerif: 'Amazon Brand Presence?',
        description1:
          "Whether you're launching a new product line or enhancing an existing Amazon presence, Walstar Technologies can help you create professional listings, compelling A+ Content, engaging Brand Stores, and structured brand experiences.",
        btn1Label: 'Contact Us Today',
        btn1Href: '#footer-consultation',
        btn2Label: 'Get a Free Consultation',
        btn2Href: '/contact',
      },
      {
        ...SHARED_CTA_BAND,
        buttonHref: '/contact',
      },
    ],
  },
  {
    title: 'Cloud, DevOps & Platform Engineering',
    slug: 'cloud-devops-platform-engineering',
    isHomepage: false,
    pageType: 'service' as const,
    order: 11,
    summary:
      'Cloud architecture, CI/CD automation, containerization, server management, and DevOps engineering from Walstar Technologies.',
    seo: {
      metaTitle: 'Cloud, DevOps & Platform Engineering | Walstar Technologies',
      metaDescription:
        'Cloud architecture, CI/CD automation, containerization, server management, and DevOps engineering from Walstar Technologies.',
    },
    sections: [
      {
        __component: 'sections.hero',
        variant: 'compact',
        chip: 'Services',
        headlinePrefix: 'Cloud, DevOps &\n',
        headlineSerif: 'Platform Engineering',
        headlineSuffix: '',
        description: null,
      },
      {
        __component: 'sections.svc-intro',
        pill: 'Cloud, DevOps & Platform Engineering',
        headingPrefix: 'Powering Your Applications with\nReliable ',
        headingSerif: 'Cloud Infrastructure',
        headingSuffix: '',
        description:
          'Simplify application deployment, improve infrastructure reliability, and prepare your business for growth with practical cloud and DevOps solutions.',
        image: {
          url: '/images/contact-keyboard.jpg',
          alternativeText: 'Cloud infrastructure and DevOps engineering',
        },
        ctaLabel: 'Discuss Your Cloud Project',
        ctaHref: '#',
      },
      {
        __component: 'sections.svc-capabilities',
        pill: 'Capabilities',
        headingPrefix: 'Reliable Cloud Infrastructure for\n',
        headingSerif: 'Growing Businesses',
        headingSuffix: '',
        useSection80Width: true,
        gridColumns: 'cols_3' as const,
        showCardCta: false,
        description:
          'As businesses grow, their applications need infrastructure that is reliable, scalable, and easier to manage.\nManaging servers, deployments, backups, and application environments manually can become time-\nconsuming and difficult to maintain.',
        descriptionTwo:
          'Walstar Technologies helps businesses establish and improve their cloud infrastructure and development\nworkflows. From cloud environment setup and application deployment to automation, monitoring, and\nongoing technical support, we focus on building practical solutions that make your applications easier to\ndeploy, manage, and maintain.',
        capabilityItems: [
          {
            tag: 'CLOUD DEPLOYMENT',
            bgColor: 'sky' as const,
            ctaStyle: 'none' as const,
            icon: 'cloud-gear',
            title: 'Cloud Infrastructure Setup',
            description:
              'Set up cloud environments to host your websites, applications, databases, and business systems. We help configure the essential infrastructure based on your application requirements and expected usage.',
          },
          {
            tag: 'CLOUD MIGRATION',
            bgColor: 'sky' as const,
            ctaStyle: 'none' as const,
            icon: 'cloud-upload',
            title: 'Cloud Migration & Deployment',
            description:
              'Move applications, websites, and selected business systems to suitable cloud environments. We help plan migrations and deployments to minimize disruption and support a smooth transition.',
          },
          {
            tag: 'AUTOMATED DEPLOYMENT',
            bgColor: 'sky' as const,
            ctaStyle: 'none' as const,
            icon: 'flow',
            title: 'CI/CD Pipeline Implementation',
            description:
              'Improve your software delivery process by automating key steps involved in building, testing, and deploying applications. CI/CD workflows help development teams release updates more consistently and efficiently.',
          },
          {
            tag: 'SERVER MANAGEMENT',
            bgColor: 'sky' as const,
            ctaStyle: 'none' as const,
            icon: 'db',
            title: 'Server Configuration & Management',
            description:
              'Configure and maintain application servers, hosting environments, and essential system services to support stable application operations.',
          },
          {
            tag: 'WORKFLOW AUTOMATION',
            bgColor: 'sky' as const,
            ctaStyle: 'none' as const,
            icon: 'gear',
            title: 'DevOps Automation',
            description:
              'Reduce repetitive development and deployment tasks through practical automation. We help streamline workflows that improve collaboration between development and operations activities.',
          },
          {
            tag: 'CONTAINER DEPLOYMENT',
            bgColor: 'sky' as const,
            ctaStyle: 'none' as const,
            icon: 'layers',
            title: 'Containerization & Application Deployment',
            description:
              'Package applications and their dependencies into containers to support more consistent development, testing, and deployment environments. Container technologies can be introduced where they suit the application.',
          },
          {
            tag: 'PERFORMANCE MONITORING',
            bgColor: 'sky' as const,
            ctaStyle: 'none' as const,
            icon: 'analytics-bars',
            title: 'Cloud Monitoring & Performance Management',
            description:
              'Monitor essential infrastructure and application performance indicators to identify potential issues, understand resource usage, and support reliable operations.',
          },
          {
            tag: 'DATA PROTECTION',
            bgColor: 'sky' as const,
            ctaStyle: 'none' as const,
            icon: 'shield-lock',
            title: 'Backup & Recovery Configuration',
            description:
              'Establish suitable backup processes for important application data, databases, and infrastructure configurations. We help plan recovery procedures to reduce the impact of unexpected failures.',
          },
          {
            tag: 'CLOUD SUPPORT',
            bgColor: 'sky' as const,
            ctaStyle: 'none' as const,
            icon: 'wrench',
            title: 'Cloud Maintenance & Technical Support',
            description:
              'Keep cloud environments updated and maintained through routine checks, configuration improvements, troubleshooting, and technical assistance.',
          },
        ],
      },
      {
        __component: 'sections.svc-benefits',
        pill: 'Benefits',
        headingPrefix: 'Cloud & DevOps\nSolutions We Help\n',
        headingSerif: 'Businesses Implement',
        benefitItems: [
          {
            icon: 'cloud-upload',
            title: 'Cloud Hosting Environments',
            description:
              'Infrastructure for hosting websites, web applications, APIs, and business platforms.',
            contentAlignment: 'left' as const,
            isDark: false,
          },
          {
            icon: 'rocket',
            title: 'Application Deployment Workflows',
            description:
              'Repeatable processes for releasing application updates and new versions.',
            contentAlignment: 'left' as const,
            isDark: false,
          },
          {
            icon: 'monitor-settings',
            title: 'Development & Testing Environments',
            description:
              'Separate environments for application development and testing before production.',
            contentAlignment: 'left' as const,
            isDark: false,
          },
          {
            icon: 'flow',
            title: 'Automated Build & Deployment Pipelines',
            description:
              'Workflows that reduce manual steps in software delivery.',
            contentAlignment: 'left' as const,
            isDark: false,
          },
          {
            icon: 'gauge',
            title: 'Application Monitoring Setups',
            description:
              'Basic visibility into application availability, system health, and resource usage.',
            contentAlignment: 'left' as const,
            isDark: false,
          },
          {
            icon: 'shield-lock',
            title: 'Backup & Recovery Solutions',
            description:
              'Processes for protecting important data and supporting recovery when required.',
            contentAlignment: 'left' as const,
            isDark: false,
          },
        ],
      },
      {
        __component: 'sections.svc-process',
        pill: 'Process',
        headingPrefix: 'Our Cloud & DevOps\n',
        headingSerif: 'Implementation Process',
        steps: [
          {
            number: '01',
            title: 'Requirement Analysis & Assessment',
            description:
              'We understand your existing applications, infrastructure, technology stack, deployment process, and business requirements.',
            contentAlignment: 'left' as const,
          },
          {
            number: '02',
            title: 'Infrastructure Planning',
            description:
              'We identify a suitable cloud platform and plan the required infrastructure, environments, configurations, and implementation approach.',
            contentAlignment: 'left' as const,
          },
          {
            number: '03',
            title: 'Cloud Setup & Configuration',
            description:
              'We configure the required cloud resources, servers, application environments, networking, and access permissions.',
            contentAlignment: 'left' as const,
          },
          {
            number: '04',
            title: 'Automation & Deployment Setup',
            description:
              'We implement CI/CD automation for consistent builds, testing, and deployments.',
            contentAlignment: 'left' as const,
          },
          {
            number: '05',
            title: 'Testing & Monitoring Configuration',
            description:
              'We verify deployments and configure essential monitoring and backup processes.',
            contentAlignment: 'left' as const,
          },
          {
            number: '06',
            title: 'Ongoing Maintenance & Improvements',
            description:
              'We provide ongoing support, maintenance, and troubleshooting.',
            contentAlignment: 'left' as const,
          },
        ],
      },
      {
        __component: 'sections.svc-approach-grid' as const,
        pill: 'Our Approach',
        headingPrefix: 'Technologies & Platforms\n',
        headingSerif: 'We Work With',
        description:
          'Cloud and DevOps technologies are selected based on the application, infrastructure requirements, and project scope.',
        columns: 'cols_3' as const,
        cards: [
          {
            icon: 'cloud-gear',
            title: 'Cloud Platforms',
            point1: 'Amazon Web Services (AWS)',
            point2: 'Microsoft Azure',
            point3: 'Google Cloud Platform (GCP)',
          },
          {
            icon: 'flow',
            title: 'DevOps & Automation Tools',
            point1: 'Git and GitHub',
            point2: 'GitHub Actions',
            point3: 'Docker',
            point4: 'Jenkins',
          },
          {
            icon: 'layers',
            title: 'Infrastructure & Server Technologies',
            point1: 'Linux Server Administration',
            point2: 'Nginx',
            point3: 'Apache',
            point4: 'Cloud-based Virtual Machines',
          },
        ],
      },
      {
        __component: 'sections.svc-cta',
        pill: "Let's Talk",
        headingPrefix: 'Ready to Improve Your\n',
        headingSerif: 'Cloud Infrastructure?',
        description1:
          "Let's Build a More Reliable Foundation for Your Applications.\nWhether you're planning your first cloud deployment, improving an existing infrastructure, or looking to simplify software releases, Walstar Technologies can help you take the next step with practical cloud and DevOps solutions.",
        btn1Label: 'Contact Us Today',
        btn1Href: '#footer-consultation',
        btn2Label: 'Get a Free Consultation',
        btn2Href: '/contact',
      },
      {
        ...SHARED_CTA_BAND,
        buttonHref: '/contact',
      },
    ],
  },
  {
    title: 'Cybersecurity & Managed IT Services',
    slug: 'cybersecurity-managed-it',
    isHomepage: false,
    pageType: 'service' as const,
    order: 12,
    summary:
      'Cybersecurity, remote IT support, infrastructure maintenance, and data backup & recovery services from Walstar Technologies.',
    seo: {
      metaTitle: 'Cybersecurity & Managed IT Services | Walstar Technologies',
      metaDescription:
        'Cybersecurity, remote IT support, infrastructure maintenance, and data backup & recovery services from Walstar Technologies.',
    },
    sections: [
      {
        __component: 'sections.hero',
        variant: 'compact',
        chip: 'Services',
        headlinePrefix: 'Cybersecurity &\n',
        headlineSerif: 'Managed IT Services',
        headlineSuffix: '',
        description: null,
      },
      {
        __component: 'sections.svc-intro',
        pill: 'Cybersecurity & Managed IT Services',
        headingPrefix: 'Keep Your Business Technology\nSecure, ',
        headingSerif: 'Supported & Running',
        headingSuffix: '',
        description:
          'Maintain your business systems, protect important data, and get reliable technical assistance to keep your daily operations running smoothly.',
        image: {
          url: '/images/contact-hero-building.jpg',
          alternativeText: 'Cybersecurity and managed IT operations',
        },
        ctaLabel: 'Discuss Your IT Requirements',
        ctaHref: '#footer-consultation',
      },
      {
        __component: 'sections.svc-capabilities',
        pill: 'Capabilities',
        headingPrefix: 'Our Cybersecurity &\n',
        headingSerif: 'Managed IT Services',
        headingSuffix: '',
        useSection80Width: true,
        gridColumns: 'cols_4' as const,
        showCardCta: false,
        capabilityItems: [
          {
            tag: 'TECHNICAL GUIDANCE',
            bgColor: 'sky' as const,
            ctaStyle: 'none' as const,
            icon: 'head',
            title: 'IT Consulting & Technical Assistance',
            description:
              'Get practical guidance to manage and improve your business technology. We help evaluate IT requirements, identify areas for improvement, recommend suitable solutions, and support informed technology decisions.',
          },
          {
            tag: 'REMOTE ASSISTANCE',
            bgColor: 'sky' as const,
            ctaStyle: 'none' as const,
            icon: 'wrench',
            title: 'Remote IT Support & Troubleshooting',
            description:
              'Get assistance with everyday technical issues involving computers, software, email, connectivity, and supported business applications. We help identify problems and provide technical guidance to minimize interruptions to daily work.',
          },
          {
            tag: 'SYSTEM MAINTENANCE',
            bgColor: 'sky' as const,
            ctaStyle: 'none' as const,
            icon: 'gear',
            title: 'IT Infrastructure Maintenance',
            description:
              'Keep your business IT environment running smoothly through system checks, software updates, configuration reviews, and troubleshooting. Our approach ensures supported systems stay updated and operate efficiently.',
          },
          {
            tag: 'DATA PROTECTION',
            bgColor: 'sky' as const,
            ctaStyle: 'none' as const,
            icon: 'shield-lock',
            title: 'Data Backup & Recovery Management',
            description:
              'Protect important business information through suitable backup configurations and recovery planning. We help establish processes for backing up essential files and databases and preparing for data recovery in case of accidental loss.',
          },
        ],
      },
      {
        __component: 'sections.svc-benefits',
        pill: 'Benefits',
        headingPrefix: 'Cybersecurity & IT\nSolutions We Help\n',
        headingSerif: 'Businesses Implement',
        benefitItems: [
          {
            icon: 'shield',
            title: 'Data Protection',
            description:
              'Backup configuration, important file and database backups, and recovery planning to help protect business information.',
            contentAlignment: 'left' as const,
            isDark: false,
          },
          {
            icon: 'wrench',
            title: 'IT Maintenance',
            description:
              'Routine system updates, configuration checks, troubleshooting, and maintenance of supported IT environments.',
            contentAlignment: 'left' as const,
            isDark: false,
          },
          {
            icon: 'head',
            title: 'Technical Support',
            description:
              'Assistance with everyday IT issues involving computers, software, email, connectivity, and business applications.',
            contentAlignment: 'left' as const,
            isDark: false,
          },
          {
            icon: 'users',
            title: 'IT Consulting',
            description:
              'Practical technology recommendations to help businesses improve their existing IT setup and plan future requirements.',
            contentAlignment: 'left' as const,
            isDark: false,
          },
        ],
      },
      {
        __component: 'sections.svc-process',
        pill: 'Process',
        headingPrefix: 'Our IT Security &\n',
        headingSerif: 'Support Process',
        steps: [
          {
            number: '01',
            title: 'IT Assessment & Requirement Understanding',
            description:
              'We understand your existing IT environment, business systems, devices, infrastructure, and technical support requirements.',
            contentAlignment: 'left' as const,
          },
          {
            number: '02',
            title: 'Review & Recommendations',
            description:
              'We review your setup, identify technical challenges, and highlight areas for improvement.',
            contentAlignment: 'left' as const,
          },
          {
            number: '03',
            title: 'Solution Planning & Setup',
            description:
              'Based on the agreed requirements, we plan and configure suitable IT support, maintenance, and backup solutions.',
            contentAlignment: 'left' as const,
          },
          {
            number: '04',
            title: 'Maintenance & Technical Support',
            description:
              'We assist with routine system maintenance, software updates, configuration issues, and everyday technical troubleshooting.',
            contentAlignment: 'left' as const,
          },
          {
            number: '05',
            title: 'Backup Checks & System Reviews',
            description:
              'We perform agreed checks on backup configurations and supported systems to help identify issues that may require attention.',
            contentAlignment: 'left' as const,
          },
          {
            number: '06',
            title: 'Ongoing Support & Improvement',
            description:
              'We provide continued technical assistance, maintenance, and recommendations based on your business requirements.',
            contentAlignment: 'left' as const,
          },
        ],
      },
      {
        __component: 'sections.svc-approach-grid' as const,
        pill: 'Our Approach',
        headingPrefix: 'Technologies &\n',
        headingSerif: 'IT Solutions',
        description:
          'We select appropriate tools and solutions according to your existing IT infrastructure, business requirements, and budget. The specific tools and solutions used will depend on your business environment and the scope of the engagement.',
        columns: 'cols_2' as const,
        cards: [
          {
            icon: 'db',
            title: 'Data Backup & Protection :',
            point1: 'Cloud backup solutions',
            point2: 'File and database backups',
            point3: 'Backup verification and recovery planning',
          },
          {
            icon: 'monitor-settings',
            title: 'IT Management & Support :',
            point1: 'Remote troubleshooting tools',
            point2: 'Operating system updates',
            point3: 'System maintenance utilities',
            point4: 'Technical support tools',
          },
        ],
      },
      {
        __component: 'sections.svc-cta',
        pill: "Let's Talk",
        headingPrefix: 'Give Your Business a More\n',
        headingSerif: 'Secure IT Foundation',
        description1:
          "Let's Make Your Technology Easier to Manage and Better Protected.\nWhether you need assistance with everyday IT issues, regular system maintenance, data backups, or technology planning, Walstar Technologies can help you identify practical solutions for your business.",
        btn1Label: 'Contact Us Today',
        btn1Href: '#footer-consultation',
        btn2Label: 'Get a Free Consultation',
        btn2Href: '/contact',
      },
      {
        ...SHARED_CTA_BAND,
        buttonHref: '/contact',
      },
    ],
  },
  {
    title: 'UI/UX & Product Design',
    slug: 'ui-ux-product-design',
    isHomepage: false,
    pageType: 'service' as const,
    order: 13,
    summary:
      'User interface design, user experience research, wireframing, prototyping, and design systems from Walstar Technologies.',
    seo: {
      metaTitle: 'UI/UX & Product Design | Walstar Technologies',
      metaDescription:
        'User interface design, user experience research, wireframing, prototyping, and design systems from Walstar Technologies.',
    },
    sections: [
      {
        __component: 'sections.hero',
        variant: 'compact',
        chip: 'Services',
        headlinePrefix: 'UI/UX &\n',
        headlineSerif: 'Product Design',
        headlineSuffix: '',
        description: null,
      },
      {
        __component: 'sections.svc-intro',
        pill: 'UI/UX & Product Design',
        headingPrefix: 'Great Products Begin\nwith ',
        headingSerif: 'Great Experiences.',
        headingSuffix: '',
        description:
          'Turn ideas into intuitive digital experiences through thoughtful UI/UX design, user-focused interfaces, and purposeful product design.',
        image: {
          url: '/images/case-studies/patient-financing.jpg',
          alternativeText: 'UI/UX and digital product design',
        },
        ctaLabel: 'Discuss Your Design Project',
        ctaHref: '#footer-consultation',
      },
      {
          "__component": "sections.svc-capabilities",
          "pill": "Capabilities",
          "headingPrefix": "Design Experiences That\n",
          "headingSerif": "Make a Difference",
          "headingSuffix": "",
          "description": "A successful digital product is not just about how it looks. It is about how easily people can understand, navigate, and interact with it. At Walstar Technologies, we design user-focused digital experiences that bring together creativity, usability, and functionality. From websites and mobile applications to SaaS platforms and business dashboards, we help transform ideas into clear, engaging, and practical digital experiences. Our approach focuses on understanding user needs, simplifying interactions, and creating designs that support both business objectives and customer expectations.",
          "useSection80Width": true,
          "gridColumns": "cols_3",
          "showCardCta": false,
          "capabilityItems": [
            {
              "icon": "palette",
              "tag": "UI DESIGN",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "User Interface Design",
              "description": "Create visually appealing and consistent interfaces for websites, mobile applications, and digital platforms. We focus on layouts, typography, colors, components, and visual hierarchy to create a clear and engaging user experience."
            },
            {
              "icon": "compass",
              "tag": "UX DESIGN",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "User Experience Design",
              "description": "Improve how users interact with your digital products through thoughtful user journeys, navigation structures, and interaction planning. Our goal is to make digital experiences easier to understand and use."
            },
            {
              "icon": "monitor",
              "tag": "CREATIVE WEBSITES",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "Website Design",
              "description": "Design modern, responsive, and user-friendly website experiences that communicate your brand effectively and help visitors navigate your content and services."
            },
            {
              "icon": "smartphone",
              "tag": "APP INTERFACES",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "Mobile App UI/UX Design",
              "description": "Create intuitive mobile application experiences with user-friendly navigation, clear layouts, and interactions designed for mobile devices."
            },
            {
              "icon": "layout",
              "tag": "SMART PLATFORMS",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "SaaS & Web Application Design",
              "description": "Design functional interfaces for SaaS products, web applications, and business platforms, including dashboards, user workflows, and application interfaces."
            },
            {
              "icon": "bar-chart-2",
              "tag": "SMART ANALYTICS",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "Dashboard & Admin Panel Design",
              "description": "Create organized dashboards and administration interfaces that help users understand information, manage tasks, and access important features efficiently."
            },
            {
              "icon": "layers",
              "tag": "INTERACTIVE FLOWS",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "Wireframing & Prototyping",
              "description": "Monitor essential infrastructure and application performance indicators to identify potential issues, understand resource usage, and support reliable operations."
            },
            {
              "icon": "box",
              "tag": "UI STANDARDS",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "Design Systems & UI Components",
              "description": "Create reusable design elements, component libraries, typography guidelines, and visual standards to maintain consistency across digital products."
            },
            {
              "icon": "refresh-cw",
              "tag": "PRODUCT EVOLUTION",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "Product Redesign & UX Improvement",
              "description": "Improve existing digital products by identifying usability challenges, simplifying workflows, updating interfaces, and creating a more consistent user experience."
            }
          ]
        },
      {
        __component: 'sections.svc-benefits',
        pill: 'Benefits',
        headingPrefix: 'Digital Experiences\n',
        headingSerif: 'We Design',
        benefitItems: [
          {
            icon: 'building',
            title: 'Business & Corporate Websites:',
            description:
              'Professional website experiences that communicate brand identity, services, and business value.',
            contentAlignment: 'left' as const,
            isDark: false,
          },
          {
            icon: 'smartphone-tablet',
            title: 'Mobile Applications:',
            description:
              'Intuitive interfaces for Android and iOS applications.',
            contentAlignment: 'left' as const,
            isDark: false,
          },
          {
            icon: 'cloud-gear',
            title: 'SaaS Products:',
            description:
              'User-friendly interfaces for subscription-based software and digital platforms.',
            contentAlignment: 'left' as const,
            isDark: false,
          },
          {
            icon: 'layout-grid',
            title: 'Business Dashboards:',
            description:
              'Structured interfaces for analytics, reporting, and business management.',
            contentAlignment: 'left' as const,
            isDark: false,
          },
          {
            icon: 'users-group',
            title: 'Customer Portals:',
            description:
              'Easy-to-use platforms for customers to access services, manage accounts, and interact with businesses.',
            contentAlignment: 'left' as const,
            isDark: false,
          },
          {
            icon: 'shopping-cart',
            title: 'eCommerce Experiences:',
            description:
              'Shopping interfaces designed to simplify product discovery, navigation, and checkout.',
            contentAlignment: 'left' as const,
            isDark: false,
          },
          {
            icon: 'layers',
            title: 'Enterprise Applications:',
            description:
              'Functional interfaces for internal business tools and operational systems.',
            contentAlignment: 'left' as const,
            isDark: false,
          },
        ],
      },
      {
        __component: 'sections.svc-process',
        pill: 'Process',
        headingPrefix: 'Our UI/UX &\n',
        headingSerif: 'Product Design Process',
        steps: [
          {
            number: '01',
            title: 'Discovery & Requirement Understanding',
            description:
              'We understand your business objectives, target audience, product requirements, and the challenges your users may face.',
            contentAlignment: 'left' as const,
          },
          {
            number: '02',
            title: 'Research & Experience Planning',
            description:
              'We study the expected user journeys, organize information, and plan how users will navigate and interact with the product.',
            contentAlignment: 'left' as const,
          },
          {
            number: '03',
            title: 'Wireframing & Structure',
            description:
              'We create wireframes to define page layouts, content hierarchy, navigation, and essential functionality before visual design begins.',
            contentAlignment: 'left' as const,
          },
          {
            number: '04',
            title: 'UI Design & Prototyping',
            description:
              'We develop the visual interface, including colors, typography, components, and interactive prototypes to demonstrate the intended experience.',
            contentAlignment: 'left' as const,
          },
          {
            number: '05',
            title: 'Review & Design Refinement',
            description:
              'We review the designs with stakeholders, gather feedback, and make improvements to usability, consistency, and visual presentation.',
            contentAlignment: 'left' as const,
          },
          {
            number: '06',
            title: 'Developer Handoff',
            description:
              'We prepare the approved designs, reusable components, and design specifications to help developers implement the product accurately.',
            contentAlignment: 'left' as const,
          },
        ],
      },
      {
        __component: 'sections.svc-cta',
        pill: "Let's Talk",
        headingPrefix: 'Have an Idea for a\n',
        headingSerif: 'Digital Product?',
        description1:
          "Let's Create an Experience Your Users Will Love.\nWhether you're planning a new website, mobile application, SaaS platform, or redesigning an existing product, Walstar Technologies can help turn your ideas into meaningful digital experiences.",
        btn1Label: 'Contact Us Today',
        btn1Href: '#footer-consultation',
        btn2Label: 'Get a Free Consultation',
        btn2Href: '/contact',
      },
      {
        ...SHARED_CTA_BAND,
        buttonHref: '/contact',
      },
    ],
  },
  {
    title: 'White-Label Development & Dedicated Teams',
    slug: 'white-label-development-dedicated-teams',
    isHomepage: false,
    pageType: 'service' as const,
    order: 15,
    summary:
      'Extend your agency or business capabilities with dedicated white-label engineering teams, flexible engagement models, and reliable delivery.',
    seo: {
      metaTitle: 'White-Label Development & Dedicated Teams | Walstar Technologies',
      metaDescription:
        'Extend your agency or business capabilities with dedicated white-label engineering teams, flexible engagement models, and reliable delivery.',
    },
    sections: [
      {
        __component: 'sections.hero',
        variant: 'compact',
        chip: 'Services',
        headlinePrefix: 'White-Label Development\n& ',
        headlineSerif: 'Dedicated Teams',
        headlineSuffix: '',
        description: null,
      },
      {
        __component: 'sections.svc-intro',
        pill: 'White-Label Development & Dedicated Teams',
        headingPrefix: 'Your Technology Partner Behind\nEvery ',
        headingSerif: 'Successful Project.',
        headingSuffix: '',
        description:
          'Expand your development capabilities, deliver more client projects, and grow your business with reliable white-label development services and dedicated technology teams.',
        image: {
          url: '/images/about/who-we-are.jpg',
          alternativeText: 'Dedicated development team collaborating',
        },
        ctaLabel: 'Discuss Your Partnership',
        ctaHref: '#footer-consultation',
      },
      {
          "__component": "sections.svc-capabilities",
          "pill": "Capabilities",
          "headingPrefix": "Extend Your Development Capabilities\nwith the ",
          "headingSerif": "Right Technology Partner",
          "headingSuffix": "",
          "description": "Managing multiple projects, meeting client expectations, and maintaining an in-house development team can be challenging for growing businesses.\nWalstar Technologies partners with software companies, digital agencies, startups, and businesses to provide flexible development support. Whether you need a team to deliver projects under your brand or skilled developers to strengthen your existing workforce, we help you access the technical capabilities required to move projects forward.\nFrom website and application development to custom software and ongoing technical support, we work as an extension of your business while aligning with your project requirements and delivery processes.",
          "useSection80Width": true,
          "gridColumns": "cols_4",
          "showCardCta": false,
          "capabilityItems": [
            {
              "icon": "globe",
              "tag": "WEB SOLUTIONS",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "White-Label Web Development",
              "description": "Build websites and web applications for your clients under your own company brand. We handle the development work while you manage the client relationship and present the finished solution as your own service."
            },
            {
              "icon": "smartphone",
              "tag": "MOBILE APPS",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "White-Label Mobile App Development",
              "description": "Extend your service offerings with Android, iOS, and cross-platform application development. We support the technical development while your business manages client communication and branding."
            },
            {
              "icon": "layout",
              "tag": "CUSTOM SOFTWARE",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "White-Label Custom Software Development",
              "description": "Get development support for custom business applications, management systems, portals, and software solutions that you can deliver to your clients under your brand."
            },
            {
              "icon": "shopping-cart",
              "tag": "ONLINE STORES",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "White-Label ECommerce Development",
              "description": "Extend your service offerings with Android, iOS, and cross-platform application development. We support the technical development while your business manages client communication and branding."
            },
            {
              "icon": "user-check",
              "tag": "EXPERT TALENT",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "Dedicated Developer Hiring",
              "description": "Strengthen your existing team with developers who work on your projects according to your technical requirements, preferred workflows, and delivery priorities."
            },
            {
              "icon": "users",
              "tag": "TEAM EXTENSION",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "Dedicated Development Teams",
              "description": "Access a coordinated team of developers and other agreed project roles to work on your ongoing projects, product development, or business requirements."
            },
            {
              "icon": "layers",
              "tag": "PROJECT DELIVERY",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "Project-Based Development Support",
              "description": "Get additional development capacity for specific projects, feature development, upgrades, integrations, or technical requirements without making long-term hiring commitments."
            },
            {
              "icon": "settings",
              "tag": "ONGOING SUPPORT",
              "bgColor": "sky",
              "ctaStyle": "none",
              "title": "Ongoing Development & Maintenance Support",
              "description": "Continue improving and maintaining your digital products with development assistance for bug fixes, enhancements, updates, and agreed technical support."
            }
          ]
        },
      {
        __component: 'sections.svc-flexibility',
        pill: 'Flexibility',
        headingPrefix: 'Flexible Engagement\nModels for ',
        headingSerif: 'Your Business',
        headingSuffix: '',
        cards: [
          {
            icon: 'handshake',
            title: 'White-Label Development Partnership',
            description:
              'Ideal for digital agencies, software companies, and IT service providers that want to expand their offerings without managing every development task internally.',
            point1: 'Deliver projects under your own brand',
            point2: 'Keep client relationships under your control',
            point3: 'Access development support based on project requirements',
            point4: 'Expand your service portfolio',
            point5: 'Manage multiple client projects with additional development capacity',
          },
          {
            icon: 'user',
            title: 'Dedicated Developer Model',
            description:
              'Ideal for businesses that need additional technical resources to support their internal development teams.',
            point1: 'Add developers to your existing team',
            point2: 'Work with resources aligned to your technology requirements',
            point3: 'Maintain direct project coordination',
            point4: 'Scale development capacity based on workload',
            point5: 'Support ongoing product development',
          },
          {
            icon: 'users-group',
            title: 'Dedicated Team Model',
            description:
              'Ideal for startups and businesses that need a development team to build or improve digital products.',
            point1: 'Build a team around your project requirements',
            point2: 'Coordinate development activities through agreed workflows',
            point3: 'Support continuous product development',
            point4: 'Add or adjust resources as project needs evolve',
            point5: 'Maintain consistent development collaboration',
          },
          {
            icon: 'clipboard-check',
            title: 'Project-Based Engagement',
            description:
              'Ideal for businesses that need development assistance for a defined project or specific technical requirement.',
            point1: 'Define the project scope and deliverables',
            point2: 'Agree on milestones and timelines',
            point3: 'Get development support for specific requirements',
            point4: 'Review progress against agreed project goals',
          },
        ],
      },
      {
        __component: 'sections.svc-benefits',
        pill: 'Benefits',
        headingPrefix: 'Who Can Benefit from\nOur ',
        headingSerif: 'Development Partnerships?',
        benefitItems: [
          {
            icon: 'sparkles',
            title: 'Marketing & Creative Agencies:',
            description:
              'Expand your service offerings with website, application, and software development capabilities.',
            contentAlignment: 'left' as const,
            isDark: false,
          },
          {
            icon: 'layers',
            title: 'Software Development Companies:',
            description:
              'Increase project delivery capacity and get additional development support when workloads grow.',
            contentAlignment: 'left' as const,
            isDark: false,
          },
          {
            icon: 'building',
            title: 'IT Consulting Companies:',
            description:
              'Partner with a development team to execute technical projects for your clients.',
            contentAlignment: 'left' as const,
            isDark: false,
          },
          {
            icon: 'rocket',
            title: 'Startups & Entrepreneurs:',
            description:
              'Access development resources to build, launch, and improve digital products.',
            contentAlignment: 'left' as const,
            isDark: false,
          },
          {
            icon: 'users-group',
            title: 'Growing Businesses:',
            description:
              'Strengthen your internal technology capabilities without immediately expanding your permanent workforce.',
            contentAlignment: 'left' as const,
            isDark: false,
          },
          {
            icon: 'analytics-bars',
            title: 'SaaS & Product Companies:',
            description:
              'Get additional development capacity for product features, enhancements, integrations, and ongoing improvements.',
            contentAlignment: 'left' as const,
            isDark: false,
          },
        ],
      },
      {
        __component: 'sections.svc-process',
        pill: 'Process',
        headingPrefix: 'Our Partnership &\n',
        headingSerif: 'Development Process',
        steps: [
          {
            number: '01',
            title: 'Understand Your Business & Requirements',
            description:
              'We learn about your business model, service offerings, project requirements, technology preferences, and expected development support.',
            contentAlignment: 'left' as const,
          },
          {
            number: '02',
            title: 'Define the Engagement Model',
            description:
              'We identify whether white-label development, dedicated developers, a dedicated team, or project-based support is the right approach.',
            contentAlignment: 'left' as const,
          },
          {
            number: '03',
            title: 'Finalize Scope & Team Requirements',
            description:
              'We agree on the required skills, responsibilities, project scope, communication approach, timelines, and engagement terms.',
            contentAlignment: 'left' as const,
          },
          {
            number: '04',
            title: 'Onboarding & Project Alignment',
            description:
              'We establish project access, documentation, development workflows, communication channels, and collaboration practices.',
            contentAlignment: 'left' as const,
          },
          {
            number: '05',
            title: 'Development & Progress Updates',
            description:
              'Our team works on the agreed requirements and shares progress through the defined communication and review process.',
            contentAlignment: 'left' as const,
          },
          {
            number: '06',
            title: 'Delivery & Ongoing Collaboration',
            description:
              'We deliver agreed work for review and continue with further development, enhancements, or support based on the engagement.',
            contentAlignment: 'left' as const,
          },
        ],
      },
      {
        __component: 'sections.svc-cta',
        pill: "Let's Talk",
        headingPrefix: 'Looking for a Reliable\n',
        headingSerif: 'Development Partner?',
        description1:
          "Let's Build More Opportunities Together.\nWhether you want to expand your agency's services, increase your project delivery capacity, or strengthen your internal development team, Walstar Technologies can help you find the right development partnership.",
        btn1Label: 'Discuss Your Partnership',
        btn1Href: '#footer-consultation',
        btn2Label: 'Contact Our Team',
        btn2Href: '/contact',
      },
    ],
  },
  {
    title: 'NRI Circle',
    slug: 'nri-circle',
    pageType: 'standard',
    isHomepage: false,
    order: 17,
    seo: {
      metaTitle: 'NRI Circle | Walstar Technologies',
      metaDescription:
        'Digital platform for NRI family care and India-side assistance.',
    },
    sections: [
      {
        __component: 'sections.hero',
        variant: 'compact',
        chip: 'NRI Circle',
        headlinePrefix: 'Digital Platform For',
        headlineSerif: 'NRI Family',
        headlineSuffix: 'Care & India-Side Assistance',
        description: '',
        primaryCtaLabel: '',
        primaryCtaHref: '',
        secondaryCtaLabel: '',
        secondaryCtaHref: '',
      },
      {
        __component: 'sections.svc-intro',
        pill: 'ABOUT THE PLATFORM',
        headingPrefix: 'Bringing India Closer to NRIs,\n',
        headingSerif: 'Wherever They Are',
        description:
          'Living thousands of kilometres away from home shouldnt mean being disconnected from the people and responsibilities that matter most.\nNRI Circle is a digital platform built to help Indians living abroad manage their families, properties, paperwork, emergencies and everyday needs in India, all from one convenient place.\nWith technology, verified local service providers, dedicated Relationship Managers and transparent service tracking, getting things done in India feels easy and stress-free.',
        ctaLabel: 'Discuss Your Software Project',
        ctaHref: '#footer-consultation',
      },
      {
        __component: 'sections.svc-intro',
        pill: 'OVERVIEW',
        headingPrefix: 'What Is ',
        headingSerif: 'NRI Circle?',
        description:
          'Living thousands of kilometres away from home shouldnt mean being disconnected from the people and responsibilities that matter most.\nNRI Circle is a digital platform built to help Indians living abroad manage their families, properties, paperwork, emergencies and everyday needs in India, all from one convenient place.\nWith technology, verified local service providers, dedicated Relationship Managers and transparent service tracking, getting things done in India feels easy and stress-free.',
      },
      {
        __component: 'sections.svc-capabilities',
        gridColumns: 'cols_3',
        pill: 'SERVICES',
        headingPrefix: 'One Platform. Multiple\n',
        headingSerif: 'India-Side Services',
        description:
          'Everything an NRI family needs back home, managed by one coordinated team.',
        showCardCta: false,
        capabilityItems: [
          {
            title: 'Parent Care',
            description:
              'Wellness visits, doctor escorts, medicine delivery, companionship and other support for parents.',
          },
          {
            title: 'Property Management',
            description:
              'Homes, land, tenants, maintenance, cleaning, inspections, repairs and bill payments without being present.',
          },
          {
            title: 'Documents & Government',
            description:
              'PAN, Aadhaar updates, property tax, certificates, notary work and more.',
          },
          {
            title: '24x7 Emergency Assistance',
            description:
              'Support during medical emergencies, hospital visits, ambulance needs, break-ins and urgent situations.',
          },
          {
            title: 'Gifts & Celebrations',
            description:
              'Birthdays, anniversaries and festivals made special with local gift delivery and celebration arrangements.',
          },
          {
            title: 'Additional Services',
            description:
              'Legal and financial help, insurance, travel, vehicles, pets, education, farm management, religious services and return-to-India planning.',
          },
        ],
      },
      {
        __component: 'sections.svc-process',
        pill: 'PROCESS',
        headingPrefix: 'How NRI Circle ',
        headingSerif: 'Works',
        steps: [
          {
            number: '01',
            title: 'Raise a\nRequest',
            description:
              "Book from the app, website or WhatsApp, or call your Relationship Manager and they'll do it for you.",
          },
          {
            number: '02',
            title: 'Verified Vendor\nAssigned',
            description:
              'We assign a suitable local provider based on the service, location and other relevant criteria.',
          },
          {
            number: '03',
            title: 'Done, With\nProof',
            description:
              'The job is completed with GPS check-in and geo-tagged photos and videos. No visit goes unverified.',
          },
          {
            number: '04',
            title: 'Report on\nWhatsApp',
            description:
              "Your manager reviews the report and sends it to you on the app and WhatsApp. Rate it, and you're done.",
          },
        ],
      },
      {
        __component: 'sections.svc-approach-grid',
        pill: 'WHY US',
        headingPrefix: 'Why NRI Circle\n',
        headingSerif: 'Stands Out',
        description:
          'NRI Circle goes beyond a marketplace or directory. It combines technology, verified local execution and human coordination into one complete support ecosystem. No more searching for vendors, making endless calls or depending on family members to coordinate everything.',
        cards: [
          { icon: '✓', title: 'Verified & transparent services' },
          { icon: '⚡', title: 'Faster response' },
          { icon: '⊞', title: 'Centralized service management' },
        ],
      },
      {
        __component: 'sections.svc-cta',
        pill: "LET'S TALK",
        headingPrefix: 'Ready to Care for Family ',
        headingSerif: 'From Anywhere?',
        description1:
          "Whether it's a parent's check-up or a property inspection, NRI Circle gets it done with proof.",
        btn1Label: 'Connect Us ↗',
        btn1Href: '#footer-consultation',
        btn2Label: 'Get a free consultation ↗',
        btn2Href: '/contact',
      },
    ],
  },
  {
    title: 'Talk2Site',
    slug: 'talk2site',
    pageType: 'standard',
    isHomepage: false,
    order: 18,
    seo: {
      metaTitle: 'Talk2Site | Walstar Technologies',
      metaDescription:
        'AI chatbot SaaS for website automation, lead generation, and 24/7 customer support.',
    },
    sections: [
      {
        __component: 'sections.hero',
        variant: 'compact',
        chip: 'Talk2Site  Autonomous AI Sales Agent',
        headlinePrefix: 'Turn Website Traffic Into',
        headlineSerif: 'Revenue',
        headlineSuffix: 'With an Autonomous AI Sales Agent',
        description: '',
        primaryCtaLabel: '',
        primaryCtaHref: '',
        secondaryCtaLabel: '',
        secondaryCtaHref: '',
      },
      {
        __component: 'sections.svc-intro',
        pill: 'BUILT FOR REVENUE, NOT JUST REPLIES',
        headingPrefix: 'Autonomous AI Sales Agent For\n',
        headingSerif: 'Websites & E-Commerce',
        description:
          'Talk2Site crawls your live website and product catalog, qualifies visitor intent across 5 behavioral stages, and books verified calendar demos 24/7deployed with a single embed snippet.\nEngineered by Walstar Technologies with Dual-Tier Agentic RAG (< 1.0s response SLA) and 700+ webhook integrations, it turns passive traffic into qualified pipeline.',
        ctaLabel: 'Request Custom Enterprise Setup',
        ctaHref: '#footer-consultation',
      },
      {
        __component: 'sections.svc-intro',
        pill: 'CORE ARCHITECTURE',
        headingPrefix: 'What Makes Talk2Site ',
        headingSerif: 'Different?',
        description:
          'Unlike legacy rule-based bots, Talk2Site combines Live Catalog Intelligence (Shopify & WooCommerce product cards with pricing, stock badges, and 1-click checkout) with a 5-Stage Autonomous Qualification Funnel (010 Intent Score).\nTier-1 Fast-Path answers FAQs in < 800ms, while Tier-2 Agentic Engine orchestrates vector catalog search, Google Calendar slot booking, and CRM webhooks.',
      },
      {
        __component: 'sections.svc-capabilities',
        gridColumns: 'cols_3',
        pill: 'CAPABILITIES',
        headingPrefix: 'Everything You Need to\n',
        headingSerif: 'Automate Inbound Sales',
        description:
          '9 signature features built for sub-second retrieval, live catalog sync, and autonomous conversion.',
        showCardCta: false,
        capabilityItems: [
          {
            icon: '🛍',
            title: 'Shopify & WooCommerce Live Sync',
            description:
              'Real-time product recommendations, pricing sync, stock indicators, and 1-click checkout permalinks inside the chat window.',
          },
          {
            icon: '🔗',
            title: 'Universal Webhooks (700+ Apps)',
            description:
              'Signed HMAC-SHA256 event payloads dispatched instantly to Zapier, Make, HubSpot, Salesforce, Zoho, and custom REST endpoints.',
          },
          {
            icon: '⚡',
            title: 'Proactive Behavior Triggers',
            description:
              'Engage high-intent visitors automatically using exit-intent modals, scroll-depth triggers, time-on-page rules, and branded greeting bubbles.',
          },
          {
            icon: '📅',
            title: 'Verified Google Calendar Booking',
            description:
              'Displays real-time availability and schedules demos directly inside chat with instant calendar invites.',
          },
          {
            icon: '🧠',
            title: 'Smart Lead Enrichment & AI Summaries',
            description:
              'Generates concise conversation summaries, buyer intent scores, and next-step action items for your sales reps.',
          },
          {
            icon: '🔍',
            title: 'Website Intelligence & SEO Audits',
            description:
              'Monitors page crawl latency, flags broken links, and uncovers unanswered visitor questions to improve site content.',
          },
          {
            icon: '✉',
            title: 'Automated SMTP Email Workflows',
            description:
              'Sends instant lead notifications to your team and branded follow-up confirmations to prospects via your own SMTP server.',
          },
          {
            icon: '📊',
            title: 'GA4 Analytics Integration',
            description:
              'Connects Google Analytics 4 traffic and conversion events directly to chat interactions for clear ROI tracking.',
          },
          {
            icon: '🛡',
            title: 'Enterprise Data Isolation & Security',
            description:
              'Strict tenant isolation ensures responses are grounded exclusively in your approved URLs and documentsnever public hallucinations.',
          },
        ],
      },
      {
        __component: 'sections.svc-process',
        pill: 'HOW IT WORKS',
        headingPrefix: 'Go Live in ',
        headingSerif: 'Under 5 Minutes',
        steps: [
          {
            number: '01',
            title: 'Add Website\nURL & PDFs',
            description:
              'Paste your domain (React, Laravel, WordPress, Shopify, Webflow) and upload PDF brochures or pricing sheets.',
          },
          {
            number: '02',
            title: 'AI Trains &\nAuto-Re-Scrapes',
            description:
              'Talk2Site builds an isolated knowledge base and keeps it fresh automatically via scheduled re-scraping.',
          },
          {
            number: '03',
            title: 'Embed One\nSnippet',
            description:
              'Paste a single lightweight script tag into your site headerzero coding required.',
          },
          {
            number: '04',
            title: 'Qualify &\nBook 24/7',
            description:
              'Activate proactive greeting bubbles, 010 intent scoring, lead summaries, and Google Calendar bookings.',
          },
        ],
      },
      {
        __component: 'sections.svc-approach-grid',
        pill: 'WHY US',
        headingPrefix: 'Trusted by 1,000+\n',
        headingSerif: 'Growing Businesses',
        description:
          'Delivers 3.2x higher CTR on live interactive product cards, +48% lead volume via 5-stage qualification, and < 1.0s response SLA powered by Dual-Tier Agentic RAG.',
        cards: [
          { icon: '🤖', title: 'AI-powered website chatbot' },
          { icon: '🎯', title: 'Lead generation and qualification' },
          { icon: '💬', title: 'Automated conversations' },
          { icon: '📅', title: 'Meeting booking' },
          { icon: '🕒', title: '24/7 availability' },
        ],
      },
      {
        __component: 'sections.svc-cta',
        pill: "LET'S TALK",
        headingPrefix: 'Need Custom CRM Webhooks or ',
        headingSerif: 'Done-For-You AI Setup?',
        description1:
          'As the engineering team behind Talk2Site, Walstar Technologies helps enterprises design custom agentic workflows, bespoke ERP/CRM integrations, and high-converting storefront deployments.',
        btn1Label: 'Launch Free on Talk2Site.com',
        btn1Href: 'https://talk2site.com',
        btn2Label: 'Book Enterprise Consultation',
        btn2Href: '/contact',
      },
    ],
  },
  {
    title: 'Panchayat Pro',
    slug: 'panchayat-pro',
    pageType: 'standard',
    isHomepage: false,
    order: 19,
    seo: {
      metaTitle: 'Panchayat Pro | Walstar Technologies',
      metaDescription:
        'Digital Gram Panchayat and village management platform for paperless administration.',
    },
    sections: [
      {
        __component: 'sections.hero',
        variant: 'compact',
        chip: 'PanchayatPro  Digital Panchayat & Village Operations',
        headlinePrefix: 'Smart Digital Management For',
        headlineSerif: 'Modern Village &',
        headlineSuffix: 'Panchayat Operations',
        description: '',
        primaryCtaLabel: '',
        primaryCtaHref: '',
        secondaryCtaLabel: '',
        secondaryCtaHref: '',
      },
      {
        __component: 'sections.svc-intro',
        pill: 'BUILT BY WALSTAR TECHNOLOGIES',
        headingPrefix: 'Marathi-Friendly Web & Mobile\n',
        headingSerif: 'Village Administration',
        description:
          'Streamline record-keeping, tax collection workflows, certificate/request tracking, and community coordination in a simple Marathi-friendly web and mobile platform.\nDesigned to reduce manual paperwork, save time, and bring clarity to everyday local operations.',
        ctaLabel: 'Request a Demo',
        ctaHref: '#footer-consultation',
      },
      {
        __component: 'sections.svc-intro',
        pill: 'OVERVIEW',
        headingPrefix: 'What Is ',
        headingSerif: 'PanchayatPro?',
        description:
          'PanchayatPro is a digital village and Gram Panchayat administration platform built by Walstar Technologies in Kolhapur, Maharashtra.\nWith a native Marathi interface (????? ??????? ???????), Property Tax & Namuna 8, 9, 10 registers, and online payment support (Cash, UPI, Net Banking), staff can work confidently without heavy technical training.',
      },
      {
        __component: 'sections.svc-capabilities',
        gridColumns: 'cols_3',
        pill: 'CAPABILITIES',
        headingPrefix: 'Comprehensive Tools\n',
        headingSerif: 'In One Place',
        description:
          'Designed to reduce manual paperwork, save time, and bring clarity to everyday local operations.',
        showCardCta: false,
        capabilityItems: [
          {
            icon: '🏛',
            title: 'Property Tax & Namuna 8, 9, 10',
            description:
              'Track property records, tax dues, and standard registers/forms (Namuna 8, 9, 10) in an organized digital format.',
          },
          {
            icon: '📜',
            title: 'Certificate & Record Workflows',
            description:
              'Manage birth, death, marriage, and residence record requests and documentation smoothly without scattered registers.',
          },
          {
            icon: '💳',
            title: 'Online & Offline Payment Support',
            description:
              'Support convenient payment collection including Cash, UPI, and Net Banking options.',
          },
          {
            icon: '🌐',
            title: 'Marathi-First Usability',
            description:
              'Intuitive Marathi interface built so staff and operators can work confidently without heavy technical training.',
          },
          {
            icon: '📁',
            title: 'Paperless & Time-Saving Ops',
            description:
              'Reduce physical register handling, speed up lookups, and minimize repetitive manual work.',
          },
          {
            icon: '📱',
            title: 'Web & Mobile Accessibility',
            description:
              'Access records and updates from the web portal and mobile app during working hours.',
          },
        ],
      },
      {
        __component: 'sections.svc-process',
        pill: 'HOW IT WORKS',
        headingPrefix: 'Get Started With ',
        headingSerif: 'Digital Workflows',
        steps: [
          {
            number: '01',
            title: 'Workspace &\nSetup',
            description:
              'Configure your organization/community workspace and onboard authorized staff members.',
          },
          {
            number: '02',
            title: 'Digitize Records\n& Masters',
            description:
              'Organize property/record entries, standard forms, and service requests in a central system.',
          },
          {
            number: '03',
            title: 'Collect &\nTrack Payments',
            description:
              'Process Cash, UPI, and Net Banking payments and track request statuses in real time.',
          },
          {
            number: '04',
            title: 'Generate\nCustom Reports',
            description:
              'Generate clear operational summaries and custom reports for routine administrative review.',
          },
        ],
      },
      {
        __component: 'sections.svc-approach-grid',
        pill: 'KEY BENEFITS',
        headingPrefix: 'Built for Teams &\n',
        headingSerif: 'Communities',
        description:
          'PanchayatPro is a privately developed software application by Walstar Technologies that lowers paper overhead, speeds up lookups, and keeps records access-controlled.',
        cards: [
          { icon: '🛡', title: 'Data security & privacy' },
          { icon: '💰', title: 'Cost-effective paperless solution' },
          { icon: '⚡', title: 'Faster turnaround & lookups' },
          { icon: '📊', title: 'Custom administrative reporting' },
        ],
      },
      {
        __component: 'sections.svc-cta',
        pill: "LET'S TALK",
        headingPrefix: 'Digitize Your Operations With ',
        headingSerif: 'Walstar Technologies',
        description1:
          'Connect with Walstar Technologies in Kolhapur for a live walkthrough, custom reporting requirements, and guided onboarding.',
        btn1Label: 'Visit PanchayatPro.in',
        btn1Href: 'https://panchayatpro.in/',
        btn2Label: 'Book Demo With Walstar',
        btn2Href: '/contact',
      },
    ],
  },
  {
    title: 'Smart Aptitude',
    slug: 'smart-aptitude',
    pageType: 'standard',
    isHomepage: false,
    order: 20,
    seo: {
      metaTitle: 'Smart Aptitude | Walstar Technologies',
      metaDescription:
        'Multi-tenant online assessment and aptitude examination platform.',
    },
    sections: [
      {
        __component: 'sections.hero',
        variant: 'compact',
        chip: 'SmartApti  Multi-Tenant Aptitude Assessment SaaS',
        headlinePrefix: 'Create, Manage & Analyze',
        headlineSerif: 'Aptitude Exams',
        headlineSuffix: 'In Minutes',
        description: '',
        primaryCtaLabel: '',
        primaryCtaHref: '',
        secondaryCtaLabel: '',
        secondaryCtaHref: '',
      },
      {
        __component: 'sections.svc-intro',
        pill: 'BUILT BY WALSTAR TECHNOLOGIES',
        headingPrefix: 'White-Labeled Exam Workspaces\n',
        headingSerif: 'At 50,000+ Candidate Scale',
        description:
          'SmartApti gives institutions, coaching academies, and hiring teams their own white-labeled workspace ({workspace}.smartapti.com), question bank, built-in proctoring, and instant analyticswithout managing any exam infrastructure.\nEngineered with under 80KB JS footprint and graceful 3G low-bandwidth support so candidates never drop off.',
        ctaLabel: 'Book Institutional Demo',
        ctaHref: '#footer-consultation',
      },
      {
        __component: 'sections.svc-intro',
        pill: 'CORE ARCHITECTURE',
        headingPrefix: 'Why Institutions Choose ',
        headingSerif: 'SmartApti?',
        description:
          'Every institution gets an isolated workspace, custom subdomain, logo, and accent color with row-level database isolation and audit trails.\nProctoring is native to the exam surfacecombining full-screen lockdown, copy/paste/right-click restriction, tab-switch tracking, periodic webcam snapshots, and revocable unique exam codes.',
      },
      {
        __component: 'sections.svc-capabilities',
        gridColumns: 'cols_3',
        pill: 'CAPABILITIES',
        headingPrefix: 'Built for Administrators,\n',
        headingSerif: 'Evaluators & Candidates',
        description:
          'Everything an institution needswithout stitching spreadsheets together.',
        showCardCta: false,
        capabilityItems: [
          {
            icon: '🏢',
            title: 'True Multi-Tenant Isolation',
            description:
              'Dedicated white-labeled subdomain ({workspace}.smartapti.com), custom branding, and row-level database isolation.',
          },
          {
            icon: '🧠',
            title: 'Question Bank & AI Generation',
            description:
              'Organize, tag, version, and reuse questions across drives, or generate topic- and difficulty-aligned questions with AI.',
          },
          {
            icon: '🛡',
            title: 'Anti-Cheating & Webcam Proctoring',
            description:
              'Full-screen lock, copy/paste/right-click block, tab-switch detection, periodic webcam snapshots, and unique exam codes.',
          },
          {
            icon: '⚡',
            title: 'Low-Bandwidth 3G Ready',
            description:
              'Under 80KB JS footprint with graceful 3G support, 5-minute timer warnings, keyboard navigation, and multi-device access.',
          },
          {
            icon: '📊',
            title: 'Real-Time Analytics & Exports',
            description:
              'Track completion rates, pass trends, score distributions, and item difficulty with one-click CSV, Excel, and PDF exports.',
          },
          {
            icon: '🔔',
            title: 'Custom Rules & Notifications',
            description:
              'Configure timers, negative marking, shuffling, cut-offs, and automated email/in-app alerts for invites and results.',
          },
        ],
      },
      {
        __component: 'sections.svc-process',
        pill: 'HOW IT WORKS',
        headingPrefix: 'Workspace to Ranked Results ',
        headingSerif: 'In 4 Steps',
        steps: [
          {
            number: '01',
            title: 'Create & Brand\nWorkspace',
            description:
              'Set up your institution portal ({workspace}.smartapti.com) with your logo and brand accent color.',
          },
          {
            number: '02',
            title: 'Build &\nConfigure Exams',
            description:
              'Curate from your tagged bank or AI-generate questions; set duration, negative marking, shuffling, and cut-offs.',
          },
          {
            number: '03',
            title: 'Share Codes\n& Launch',
            description:
              'Candidates join in one click using a unique exam code across desktop, tablet, or mobile browsers.',
          },
          {
            number: '04',
            title: 'Review Instant\nRanked Results',
            description:
              'Scores, rankings, item difficulty, and pass trends refresh immediately with CSV, Excel, and PDF exports.',
          },
        ],
      },
      {
        __component: 'sections.svc-approach-grid',
        pill: 'WHY US',
        headingPrefix: 'Trusted by Educators &\n',
        headingSerif: 'Hiring Teams',
        description:
          'Built to handle 50,000+ candidates with under 10-minute setup and a 4-hour paid support SLA.',
        cards: [
          { icon: '⚡', title: '50,000+ candidate scale' },
          { icon: '⏱', title: 'Under 10-minute workspace setup' },
          { icon: '🛡', title: '4-hour paid support SLA' },
        ],
      },
      {
        __component: 'sections.svc-cta',
        pill: "LET'S TALK",
        headingPrefix: 'Need Custom LMS/ERP Integration or ',
        headingSerif: 'Managed Exam Operations?',
        description1:
          'Built and supported by Walstar Technologies, SmartApti can be adopted as a ready-to-use SaaS workspace or paired with custom integrations and dedicated onboarding.',
        btn1Label: 'Start Free on SmartApti.com',
        btn1Href: 'https://smartapti.com',
        btn2Label: 'Talk to Walstar Technologies',
        btn2Href: '/contact',
      },
    ],
  },
  {
    title: 'Multispecialty Hospital',
    slug: 'multispecialty-hospital',
    pageType: 'standard',
    isHomepage: false,
    order: 21,
    seo: {
      metaTitle: 'Multispecialty Hospital | Walstar Technologies',
      metaDescription:
        'All-in-one cloud healthcare and hospital management platform.',
    },
    sections: [
      {
        __component: 'sections.hero',
        variant: 'compact',
        chip: 'Multispecialty Hospital',
        headlinePrefix: 'All-In-One Cloud',
        headlineSerif: 'Healthcare & Hospital',
        headlineSuffix: 'Management Platform',
        description: '',
        primaryCtaLabel: '',
        primaryCtaHref: '',
        secondaryCtaLabel: '',
        secondaryCtaHref: '',
      },
      {
        __component: 'sections.svc-intro',
        pill: 'ABOUT THE PLATFORM',
        headingPrefix: 'Unified Hospital Operations\n',
        headingSerif: 'For Better Patient Care',
        description:
          'Multispecialty Hospital Management System is a unified cloud-based healthcare platform for clinics and multispecialty hospitals that connects patient care, appointments, diagnostics, pharmacy, billing, and analytics.\nBy bringing every department onto a single real-time system, healthcare teams reduce manual errors and focus more time on patients.',
        ctaLabel: 'Discuss Your Software Project',
        ctaHref: '#footer-consultation',
      },
      {
        __component: 'sections.svc-intro',
        pill: 'OVERVIEW',
        headingPrefix: 'What Is ',
        headingSerif: 'Multispecialty Hospital?',
        description:
          'Designed for both growing clinics and full-scale multispecialty hospitals, the platform centralizes Electronic Medical Records (EMR), appointment scheduling, lab and pharmacy coordination, and automated billing & insurance claims.\nAuthorized staff can access real-time dashboards and patient histories securely from any location.',
      },
      {
        __component: 'sections.svc-capabilities',
        gridColumns: 'cols_3',
        pill: 'CAPABILITIES',
        headingPrefix: 'One Cloud Platform. Complete\n',
        headingSerif: 'Hospital Coordination',
        description:
          'Everything clinics and multispecialty hospitals need to connect clinical care, diagnostics, and administration.',
        showCardCta: false,
        capabilityItems: [
          {
            icon: '🩺',
            title: 'Electronic Medical Records (EMR)',
            description:
              'Maintains centralized, accurate patient records for faster, informed treatment decisions.',
          },
          {
            icon: '📅',
            title: 'Appointment & Patient Flow',
            description:
              'Simplifies scheduling, reduces waiting times, and coordinates clinic or hospital visits.',
          },
          {
            icon: '💳',
            title: 'Billing & Insurance Processing',
            description:
              'Automates billing operations and supports insurance claim workflows with higher accuracy.',
          },
          {
            icon: '🧪',
            title: 'Lab & Pharmacy Integration',
            description:
              'Connects diagnostic labs and pharmacy operations with clinical workflows for smoother coordination.',
          },
          {
            icon: '📊',
            title: 'Real-Time Analytics & Cloud Access',
            description:
              'Offers reporting dashboards and scalable cloud access from authorized locations.',
          },
        ],
      },
      {
        __component: 'sections.svc-process',
        pill: 'PROCESS',
        headingPrefix: 'How Hospital Management ',
        headingSerif: 'Works',
        steps: [
          {
            number: '01',
            title: 'Register &\nSchedule',
            description:
              'Book appointments and manage patient check-ins to minimize waiting times.',
          },
          {
            number: '02',
            title: 'Clinical Care\n& EMR',
            description:
              'Doctors access centralized EMR histories and record diagnoses and prescriptions.',
          },
          {
            number: '03',
            title: 'Lab & Pharmacy\nSync',
            description:
              'Diagnostic orders and prescriptions flow directly to lab and pharmacy teams.',
          },
          {
            number: '04',
            title: 'Billing &\nAnalytics',
            description:
              'Automate invoices, process insurance claims, and monitor hospital performance in real time.',
          },
        ],
      },
      {
        __component: 'sections.svc-approach-grid',
        pill: 'WHY US',
        headingPrefix: 'Why Multispecialty Hospital\n',
        headingSerif: 'Stands Out',
        description:
          'Reduces manual errors, improves inter-departmental coordination, and supports faster, more reliable patient care across your entire healthcare facility.',
        cards: [
          { icon: '✓', title: 'Fewer manual & billing errors' },
          { icon: '🔗', title: 'Seamless inter-department sync' },
          { icon: '☁', title: 'Scalable cloud access anywhere' },
        ],
      },
      {
        __component: 'sections.svc-cta',
        pill: "LET'S TALK",
        headingPrefix: 'Ready to Streamline Your ',
        headingSerif: 'Hospital Operations?',
        description1:
          'Unify EMR, appointments, labs, pharmacy, and billing in one cloud platform.',
        btn1Label: 'Connect Us ↗',
        btn1Href: '#footer-consultation',
        btn2Label: 'Get a free consultation ↗',
        btn2Href: '/contact',
      },
    ],
  },
  {
    title: 'Swift Reach',
    slug: 'swift-reach',
    pageType: 'standard',
    isHomepage: false,
    order: 22,
    seo: {
      metaTitle: 'Swift Reach | Walstar Technologies',
      metaDescription:
        'Smart vehicle service and car care booking app with real-time tracking and payments.',
    },
    sections: [
      {
        __component: 'sections.hero',
        variant: 'compact',
        chip: 'SwiftReach  Doorstep Vehicle Care in Kolhapur',
        headlinePrefix: 'Sparkling Clean, Every Time ',
        headlineSerif: 'Your Ride,',
        headlineSuffix: 'Our Priority',
        description: '',
        primaryCtaLabel: '',
        primaryCtaHref: '',
        secondaryCtaLabel: '',
        secondaryCtaHref: '',
      },
      {
        __component: 'sections.svc-intro',
        pill: 'MOBILE APP & MONTHLY PLANS',
        headingPrefix: 'Skip Washing Queues &\n',
        headingSerif: 'Save Weekend Hours',
        description:
          'Get reliable doorstep two-wheeler and four-wheeler washing, interior vacuuming, and care right at your home, office, or preferred spot in Kolhapur.\nBuilt and operated by Walstar Technologies / SwiftReach Services with transparent monthly subscription plans starting at ?400/month.',
        ctaLabel: 'Book Your Doorstep Wash',
        ctaHref: '#footer-consultation',
      },
      {
        __component: 'sections.svc-intro',
        pill: 'SERVING KOLHAPUR',
        headingPrefix: 'Where Does ',
        headingSerif: 'SwiftReach Serve?',
        description:
          'Serving key neighborhoods across Kolhapur including Rukmini Nagar / Shivaji Park, Shahupuri, Tarabai Park, Laxmipuri, Rajarampuri, Udyamnagar, and Gandhinagar.\nChoose from Two-Wheeler Basic (?400/mo), Two-Wheeler Premium (?600/mo), Four-Wheeler Basic (?800/mo), or Four-Wheeler Premium (?1,000/mo) plans.',
      },
      {
        __component: 'sections.svc-capabilities',
        gridColumns: 'cols_2',
        pill: 'WHAT WE DO',
        headingPrefix: 'Complete Vehicle Care\n',
        headingSerif: 'At Your Doorstep',
        description:
          'Gentle, thorough cleaning tailored for daily commuters, family cars, and local fleets.',
        showCardCta: false,
        capabilityItems: [
          {
            icon: '🧽',
            title: 'Exterior Hand Wash',
            description:
              'Careful manual washing using microfiber mitts and pH-neutral shampoos to protect paintwork and gloss without harsh abrasion.',
          },
          {
            icon: '🧹',
            title: 'Interior Vacuuming',
            description:
              'Thorough vacuuming of seats, floor mats, footwells, and hard-to-reach cabin corners for a fresh interior.',
          },
          {
            icon: '🛞',
            title: 'Tyre & Rim Detailing',
            description:
              'Focused cleaning of tyres, alloys, and wheel arches to remove road grime, mud, and brake dust.',
          },
          {
            icon: '📍',
            title: 'Doorstep Service',
            description:
              'Convenient on-location service at your home, office, or apartment complex across Kolhapurno driving to wash bays required.',
          },
        ],
      },
      {
        __component: 'sections.svc-process',
        pill: 'HOW IT WORKS',
        headingPrefix: 'How SwiftReach ',
        headingSerif: 'Works',
        steps: [
          {
            number: '01',
            title: 'Register &\nAdd Vehicles',
            description:
              'Create your account and add your two-wheeler(s) or four-wheeler(s) in minutes.',
          },
          {
            number: '02',
            title: 'Select a\nSubscription',
            description:
              'Pick a monthly plan that matches your vehicle type and care expectations.',
          },
          {
            number: '03',
            title: 'Schedule\nYour Wash',
            description:
              'Choose your vehicle, doorstep address, and convenient time slot.',
          },
          {
            number: '04',
            title: 'Get Washed\n& Reviewed',
            description:
              'Your vehicle is cleaned on schedule and paired with before/after wash photos and a service report.',
          },
        ],
      },
      {
        __component: 'sections.svc-approach-grid',
        pill: 'WHY CHOOSE SWIFTREACH',
        headingPrefix: 'Built for Convenience,\n',
        headingSerif: 'Consistency & Care',
        description:
          'Reliable, on-time doorstep slots with quality cleaning agents, flexible monthly plans, and mindful water usage.',
        cards: [
          { icon: '🕒', title: 'Scheduled on-time washes' },
          { icon: '✨', title: 'Premium pH-neutral products' },
          { icon: '💳', title: 'Flexible monthly plans' },
          { icon: '💧', title: 'Sustainable water practices' },
        ],
      },
      {
        __component: 'sections.svc-cta',
        pill: "LET'S TALK",
        headingPrefix: 'Book Your Doorstep ',
        headingSerif: 'Wash Today',
        description1:
          'Available on Google Play & App Store across Kolhapur. Call +91 96234 48771 or connect with our team.',
        btn1Label: 'Book Now / Get Started',
        btn1Href: '#footer-consultation',
        btn2Label: 'Get a free consultation ↗',
        btn2Href: '/contact',
      },
    ],
  },
  {
    title: 'Chat Walstargroup',
    slug: 'chat-walstargroup',
    pageType: 'standard',
    isHomepage: false,
    order: 23,
    seo: {
      metaTitle: 'Chat Walstargroup | Walstar Technologies',
      metaDescription:
        'AI WhatsApp automation, bulk campaigns, and business messaging SaaS.',
    },
    sections: [
      {
        __component: 'sections.hero',
        variant: 'compact',
        chip: 'Chat WalstarGroup  WhatsApp Marketing & AI Automation SaaS',
        headlinePrefix: 'Turn WhatsApp Conversations',
        headlineSerif: 'Into Business Growth',
        headlineSuffix: 'With AI Automation',
        description: '',
        primaryCtaLabel: '',
        primaryCtaHref: '',
        secondaryCtaLabel: '',
        secondaryCtaHref: '',
      },
      {
        __component: 'sections.svc-intro',
        pill: 'TRUSTED BY 2,400+ TEAMS',
        headingPrefix: 'Smarter Conversations.\n',
        headingSerif: 'Stronger Relationships.',
        description:
          'Manage customer conversations, launch targeted WhatsApp campaigns, build AI-powered bot flows, and automate follow-ups from one unified workspacetrusted by 2,400+ teams messaging smarter every day.\nEverything businesses need for WhatsApp marketing, automated support, and CRM-connected engagement in one platform.',
        ctaLabel: 'Request Custom Setup',
        ctaHref: '#footer-consultation',
      },
      {
        __component: 'sections.svc-intro',
        pill: 'AI BOT & FLOW BUILDER',
        headingPrefix: 'Build Smart Automated ',
        headingSerif: 'Chatbots Without Friction',
        description:
          'Visually design conversation flows and connect triggers between bots using interactive buttons and list row links, with Flowise AI support and scheduled bot timing restrictions.\nConfigure fallback responses and automatically enable AI bots for new contacts from incoming messages or imports.',
      },
      {
        __component: 'sections.svc-capabilities',
        gridColumns: 'cols_4',
        pill: 'CAPABILITIES',
        headingPrefix: 'Features That Make WhatsApp\n',
        headingSerif: 'Automation Effortless',
        description:
          '8 core capabilities for WhatsApp marketing, shared team inbox, AI bots, and CRM-connected workflows.',
        showCardCta: false,
        capabilityItems: [
          {
            icon: '📣',
            title: 'Campaign Management',
            description:
              'Create targeted WhatsApp campaigns that feel personal, reaching the right audience segments with timely messages.',
          },
          {
            icon: '🤖',
            title: 'AI Bot & Flowise Integration',
            description:
              'Connect AI-powered chatbot capabilities (including Flowise AI) and visual bot flows to answer queries 24/7.',
          },
          {
            icon: '💬',
            title: 'Familiar WhatsApp Team Inbox',
            description:
              'Native-style shared chat interface where multiple agents collaborate with custom contact attributes.',
          },
          {
            icon: '📝',
            title: 'In-App Template Management',
            description:
              'Create and manage WhatsApp message templates directly inside the platform without bouncing between tools.',
          },
          {
            icon: '📱',
            title: 'Multiple Phone Numbers',
            description:
              'Manage multiple phone numbers under the same WhatsApp Business Account with embedded signup.',
          },
          {
            icon: '🔗',
            title: 'API & Webhook Access',
            description:
              'Connect external CRMs, ERPs, and business tools via APIs and webhooks to sync customer data and trigger actions.',
          },
          {
            icon: '👥',
            title: 'Custom Fields & Import/Export',
            description:
              'Store custom contact attributes for personalized outreach and easily import/export segmented contact lists.',
          },
          {
            icon: '💳',
            title: 'Subscription & Billing System',
            description:
              'Streamline recurring plans and automated subscription billing (with Stripe integration) and brand color systems.',
          },
        ],
      },
      {
        __component: 'sections.svc-process',
        pill: 'HOW IT WORKS',
        headingPrefix: 'How Chat WalstarGroup ',
        headingSerif: 'Works',
        steps: [
          {
            number: '01',
            title: 'Embedded\nSignup',
            description:
              'Connect your WhatsApp Business Account and multiple phone numbers in minutes.',
          },
          {
            number: '02',
            title: 'Design AI\nBot Flows',
            description:
              'Build visual bot flows, set timing restrictions, and configure Flowise AI responses.',
          },
          {
            number: '03',
            title: 'Launch\nCampaigns',
            description:
              'Send targeted broadcasts using approved templates and custom contact fields.',
          },
          {
            number: '04',
            title: 'Collaborate &\nSync CRM',
            description:
              'Manage replies in the shared team inbox and sync data via APIs and webhooks.',
          },
        ],
      },
      {
        __component: 'sections.svc-approach-grid',
        pill: 'WHY US',
        headingPrefix: 'Powering Better Customer\n',
        headingSerif: 'Conversations at Scale',
        description:
          'Trusted by 2,400+ teams messaging smarter every day on WhatsApp with instant reach, higher conversions, and 24/7 automated support.',
        cards: [
          { icon: '⚡', title: 'Instant, personal WhatsApp reach' },
          { icon: '🎯', title: 'Higher lead & sales conversions' },
          { icon: '🤖', title: '24/7 automated customer support' },
        ],
      },
      {
        __component: 'sections.svc-cta',
        pill: "LET'S TALK",
        headingPrefix: 'Need Custom CRM Sync or ',
        headingSerif: 'Dedicated WhatsApp Setup?',
        description1:
          'Built by Walstar Technologies, Chat WalstarGroup can be launched directly as a SaaS workspace or customized with bespoke CRM integrations and tailored bot workflows.',
        btn1Label: 'Launch Chat WalstarGroup',
        btn1Href: 'https://chat.walstargroup.com/',
        btn2Label: 'Talk to Walstar Technologies',
        btn2Href: '/contact',
      },
    ],
  },
  {
    title: 'Team Trackify',
    slug: 'team-trackify',
    pageType: 'standard',
    isHomepage: false,
    order: 24,
    seo: {
      metaTitle: 'Team Trackify | Walstar Technologies',
      metaDescription:
        'Field workforce and location tracking software with live GPS, attendance, and task management.',
    },
    sections: [
      {
        __component: 'sections.hero',
        variant: 'compact',
        chip: 'Team Trackify  TrackEveryMove. ProveEveryVisit.',
        headlinePrefix: 'Manage Your Field Workforce',
        headlineSerif: 'With Real-Time Location',
        headlineSuffix: '& Verified Visit Proof',
        description: '',
        primaryCtaLabel: '',
        primaryCtaHref: '',
        secondaryCtaLabel: '',
        secondaryCtaHref: '',
      },
      {
        __component: 'sections.svc-intro',
        pill: 'TRUSTED BY 500+ BUSINESSES',
        headingPrefix: 'Move From Guesswork to\n',
        headingSerif: 'Verified Field Accountability',
        description:
          'Replace manual paper logs and unverified check-ins with live GPS tracking, timestamped photo and location visit proof, attendance insights, and mobile apps for iOS and Android.\nBuilt for teams from 10 to 10,000+ users, Team Trackify eliminates blind spots in daily field reporting and customer visits.',
        ctaLabel: 'Book a Live Demo',
        ctaHref: '#footer-consultation',
      },
      {
        __component: 'sections.svc-intro',
        pill: 'OVERVIEW',
        headingPrefix: 'What Is ',
        headingSerif: 'Team Trackify?',
        description:
          'Team Trackify is a real-time GPS field workforce tracking, visit proof, and mobile operations platform.\nEvery field visit is backed by photo + GPS location proof, geo-verified attendance logs, and clear performance metrics inside a centralized admin dashboard.',
      },
      {
        __component: 'sections.svc-capabilities',
        gridColumns: 'cols_3',
        pill: 'WHO IT IS FOR',
        headingPrefix: 'Built for Every Mobile &\n',
        headingSerif: 'On-Site Role',
        description:
          'Real-time GPS movement, territory visibility, and photo + location verified check-ins across 6 core field teams.',
        showCardCta: false,
        capabilityItems: [
          {
            icon: '💼',
            title: 'Field Sales Teams',
            description:
              'Track active field movement, monitor client meetings, and collect faster, more accurate visit reporting.',
          },
          {
            icon: '💳',
            title: 'Collection Agents',
            description:
              'Capture reliable location proof for every payment or recovery visit made in the field.',
          },
          {
            icon: '🔧',
            title: 'Service Engineers',
            description:
              'Coordinate on-site service visits, track technician progress, and streamline task execution on the go.',
          },
          {
            icon: '📣',
            title: 'Marketing Executives',
            description:
              'Map territory coverage, review field activity, and evaluate ground-level campaign execution.',
          },
          {
            icon: '📋',
            title: 'Survey & Inspection Teams',
            description:
              'Record location-tagged site checks and inspections with clear verification trails.',
          },
          {
            icon: '🚚',
            title: 'Delivery & Logistics',
            description:
              'Monitor on-ground movement and support timely, accountable local deliveries.',
          },
        ],
      },
      {
        __component: 'sections.svc-process',
        pill: 'HOW IT WORKS',
        headingPrefix: 'Start Tracking & Verifying ',
        headingSerif: 'In Simple Steps',
        steps: [
          {
            number: '01',
            title: 'Sign Up &\nInvite Team',
            description:
              'Create your organization workspace and onboard field executives, engineers, or agents quickly.',
          },
          {
            number: '02',
            title: 'Track &\nVerify Visits',
            description:
              'Team members log visits from the iOS/Android app using GPS coordinates and live photo verification.',
          },
          {
            number: '03',
            title: 'Monitor\nLive Routes',
            description:
              'Follow real-time field movement, territory coverage, and geo-verified attendance logs.',
          },
          {
            number: '04',
            title: 'Get Real-Time\nInsights',
            description:
              'Review attendance summaries and team performance inside the centralized admin dashboard.',
          },
        ],
      },
      {
        __component: 'sections.svc-approach-grid',
        pill: 'PLATFORM STRENGTHS',
        headingPrefix: 'Accuracy, Security &\n',
        headingSerif: 'Enterprise Scalability',
        description:
          'Trusted by 500+ businesses with iOS & Android mobile apps, cloud backups, and architecture built to scale from 10 to 10,000+ users.',
        cards: [
          { icon: '📍', title: 'Real-time GPS & visit accuracy' },
          { icon: '🛡', title: 'Secure & reliable cloud backups' },
          { icon: '📈', title: 'Scalable from 10 to 10,000+ users' },
        ],
      },
      {
        __component: 'sections.svc-cta',
        pill: "LET'S TALK",
        headingPrefix: 'Ready to Track Every Move & ',
        headingSerif: 'Prove Every Visit?',
        description1:
          'Launch Team Trackify on iOS and Android or connect with Walstar Technologies for custom workflows, ERP/CRM integrations, and enterprise rollout.',
        btn1Label: 'Get Started on TeamTrackify.com',
        btn1Href: 'https://www.teamtrackify.com/',
        btn2Label: 'Book a Live Demo',
        btn2Href: '/contact',
      },
    ],
  },
  {
    title: 'Rapid Recovery Clinic  Local Growth Campaign',
    slug: 'rapid-recovery-clinic',
    caseStudyLayout: 'layout_2',
    pageType: 'standard',
    isHomepage: false,
    order: 18,
    seo: {
      metaTitle: 'Rapid Recovery Clinic Case Study | Walstar Technologies',
      metaDescription:
        'Dominating Google Maps for a Physiotherapy & Recovery Clinic in Australia.',
    },
    sections: [
      {
        __component: 'sections.hero',
        variant: 'compact',
        chip: 'CASE STUDY',
        headlinePrefix: 'Rapid Recovery Clinic\n',
        headlineSerif: 'Local Growth Campaign',
        headlineSuffix: '',
        description: '',
        primaryCtaLabel: '',
        primaryCtaHref: '',
        secondaryCtaLabel: '',
        secondaryCtaHref: '',
      },
      {
        __component: 'sections.svc-intro',
        pill: 'LOCAL SEO CASE STUDY',
        headingPrefix: 'Dominating Google Maps for a\n',
        headingSerif: 'Physiotherapy & Recovery\n',
        headingSuffix: 'Clinic in Australia',
        description:
          'Most businesses lose time and leads to the same problems: slow replies, repeated manual tasks, scattered data and processes that depend on one person. AI can fix much of this, but only when it is built around how your business actually runs.',
        ctaLabel: 'Visit the website ↗',
        ctaHref: '#footer-consultation',
        metaItems: [
          { title: 'INDUSTRY', description: 'Medical  Physiotherapy & Recovery' },
          { title: 'REGION', description: 'Australia' },
          { title: 'SERVICES', description: 'SEO  Local SEO  GMB  Blog Writing' },
          { title: 'CLIENT SINCE', description: '3 Months' },
        ],
        clientOverviewPill: 'OVERVIEW',
        clientOverviewHeadingPrefix: 'Client ',
        clientOverviewHeadingSerif: 'Overview',
        clientOverviewCards: [
          {
            icon: 'heart',
            title: 'Recovery & Wellness Care',
            description:
              'Rapid Recovery Clinic is a healthcare center offering physiotherapy, recovery treatments, and wellness services across multiple Australian locations.',
          },
          {
            icon: 'globe',
            title: 'Local SEO & Google Maps Visibility',
            description:
              'Bring important business processes into organized systems and reduce the complexity of managing multiple tools.',
          },
        ],
      },
      {
        __component: 'sections.svc-capabilities',
        gridColumns: 'cols_2',
        pill: 'CHALLENGES',
        headingPrefix: 'The Problems Holding\nBack ',
        headingSerif: 'Local Visibility',
        showCardCta: false,
        capabilityItems: [
          {
            icon: 'briefcase',
            title: 'Business Challenges',
            description:
              ' Low visibility in Google Maps and local search results\n Difficulty attracting nearby patients to the clinics\n Strong competition from established local clinics\n Limited inbound leads from organic traffic',
          },
          {
            icon: 'settings',
            title: 'Technical Challenges',
            description:
              ' Poorly optimized Google Business Profile\n Inconsistent NAP (Name, Address, Phone) across the web\n Weak local SEO signals  reviews and citations\n Service pages not optimized for local search intent',
          },
        ],
      },
      {
        __component: 'sections.svc-process',
        pill: 'SOLUTION',
        headingPrefix: "Built Around Google's\nLocal ",
        headingSerif: 'Ranking Factors',
        steps: [
          {
            number: '01',
            title: 'Google Business Profile\nOptimization',
            description:
              'Complete profile audit, primary/secondary category alignment, service descriptions, and regular photo/post updates.',
          },
          {
            number: '02',
            title: 'Local Keyword\nTargeting',
            description:
              'Targeted "physiotherapy near me" and location-based service keywords across pages.',
          },
          {
            number: '03',
            title: 'Citations & NAP\nConsistency',
            description:
              'Fixed Name, Address, Phone across directories and listed the clinic on relevant local platforms.',
          },
          {
            number: '04',
            title: 'On-Page SEO\nImprovements',
            description:
              'Optimized titles, meta descriptions and headings; strengthened internal linking structure.',
          },
          {
            number: '05',
            title: 'Review\nStrategy',
            description:
              'Systematically grew customer reviews to build trust signals and lift Map Pack rankings.',
          },
          {
            number: '06',
            title: 'Content & Blog\nWriting',
            description:
              'Published locally relevant content to support service pages and local intent.',
          },
        ],
      },
      {
        __component: 'sections.svc-approach-grid',
        pill: 'KEY CAPABILITIES',
        headingPrefix: 'What the Campaign ',
        headingSerif: 'Covers',
        description:
          "Rapid Recovery Clinic's SEO strategy focuses on strengthening local search visibility, improving rankings for treatment and pain-related searches, increasing qualified organic traffic, and building a stronger digital presence across its Healesville, Seville, and Ferntree Gully clinics.",
        cards: [
          { icon: '✓', title: 'Local SEO and organic traffic growth' },
          { icon: '✓', title: 'Location-based keyword visibility improvement' },
          { icon: '✓', title: 'Keyword research and search-intent optimization' },
          { icon: '✓', title: 'Technical SEO and on-page optimization' },
          { icon: '✓', title: 'Service and treatment page optimization' },
          { icon: '✓', title: 'Educational content and blog strategy' },
          { icon: '✓', title: 'Local landing page optimization' },
          { icon: '✓', title: 'Topical authority development' },
        ],
      },
      {
        __component: 'sections.svc-cta',
        pill: "LET'S TALK",
        headingPrefix: "Let's Build Your ",
        headingSerif: 'Digital Future',
        description1:
          'Whether you need a high-performance website, a scalable mobile application, or a complete digital marketing strategy, Walstar Technologies is ready to help.',
        btn1Label: 'Connect Us ↗',
        btn1Href: '#footer-consultation',
        btn2Label: 'More case studies',
        btn2Href: '/#cases',
      },
    ],
  },
  {
    title: 'Products',
    slug: 'products',
    pageType: 'standard',
    isHomepage: false,
    order: 19,
    seo: {
      metaTitle: 'Our Products | Walstar Technologies',
      metaDescription:
        'Explore digital products and SaaS platforms built by Walstar Technologies.',
    },
    sections: [
      {
        __component: 'sections.hero',
        variant: 'compact',
        chip: 'PRODUCTS',
        headlinePrefix: 'Find The Right Digital\nSolutions ',
        headlineSerif: 'for Your Needs',
        headlineSuffix: '',
        description: '',
        primaryCtaLabel: '',
        primaryCtaHref: '',
        secondaryCtaLabel: '',
        secondaryCtaHref: '',
      },
    ],
  },
  {
    title: 'Case Studies',
    slug: 'case-studies',
    pageType: 'standard',
    isHomepage: false,
    order: 20,
    seo: {
      metaTitle: 'Case Studies | Walstar Technologies',
      metaDescription:
        'Explore how Walstar Technologies helps businesses scale through software engineering, AI automation, and digital growth.',
    },
    sections: [
      {
        __component: 'sections.hero',
        variant: 'compact',
        chip: 'CASE STUDIES',
        headlinePrefix: 'Proven Results Across\n',
        headlineSerif: 'Real Client Engagements',
        headlineSuffix: '',
        description: '',
        primaryCtaLabel: '',
        primaryCtaHref: '',
        secondaryCtaLabel: '',
        secondaryCtaHref: '',
      },
    ],
  },
  {
    title: 'Steadfast Golf',
    slug: 'steadfast-golf',
    caseStudyLayout: 'layout_2',
    pageType: 'standard',
    isHomepage: false,
    order: 19,
    seo: {
      metaTitle: 'Steadfast Golf Case Study | Walstar Technologies',
      metaDescription:
        'From zero organic and AI visibility to a cited source in Google AI Overviews and ChatGPT, Gemini, Perplexity & Copilot.',
    },
    sections: [
      {
        __component: 'sections.hero',
        variant: 'compact',
        chip: 'AIO & AEO CASE STUDY',
        headlinePrefix: 'Steadfast Golf\n',
        headlineSerif: 'AI Search Visibility Program',
        headlineSuffix: '',
        description: '',
        primaryCtaLabel: '',
        primaryCtaHref: '',
        secondaryCtaLabel: '',
        secondaryCtaHref: '',
      },
      {
        __component: 'sections.svc-intro',
        pill: 'CLIENT OVERVIEW',
        headingPrefix: 'From Zero Organic & AI Visibility to\n',
        headingSerif: 'Cited AI Search Source',
        headingSuffix: '',
        description:
          'Steadfast Golf is an eCommerce brand specializing in custom and carbon fiber golf shafts, helping golfers fit their driver, iron, and wedge shafts to their exact swing profile.\nGolf equipment shoppers research heavily before buyingcomparing shafts, flex ratings, and materials on Google and, increasingly, on AI tools like ChatGPT and Gemini before ever visiting a site.',
        ctaLabel: 'Visit the website ↗',
        ctaHref: '#footer-consultation',
        metaItems: [
          { title: 'INDUSTRY', description: 'eCommerce  Custom Golf Shafts & Equipment' },
          { title: 'REGION', description: 'United States' },
          { title: 'SERVICES', description: 'SEO  Meta Ads  Google Ads' },
          { title: 'CLIENT SINCE', description: 'January 2026  starting from zero organic & AI presence' },
        ],
        clientOverviewPill: 'OVERVIEW',
        clientOverviewHeadingPrefix: 'Client ',
        clientOverviewHeadingSerif: 'Overview',
        clientOverviewCards: [
          {
            icon: 'heart',
            title: 'Custom & Carbon Fiber Golf Shafts',
            description:
              'Steadfast Golf is an eCommerce brand specializing in custom and carbon fiber golf shafts, helping golfers fit their driver, iron, and wedge shafts to their exact swing profile.',
          },
          {
            icon: 'globe',
            title: 'AI & Search-Driven Buyer Research',
            description:
              'Golf equipment shoppers research heavily before buyingcomparing shafts, flex ratings, and materials on Google and, increasingly, on AI tools like ChatGPT and Gemini before ever visiting a site.',
          },
        ],
      },
      {
        __component: 'sections.svc-capabilities',
        gridColumns: 'cols_2',
        pill: 'CHALLENGES',
        headingPrefix: 'The Problems Holding\nBack ',
        headingSerif: 'Visibility',
        showCardCta: false,
        capabilityItems: [
          {
            icon: 'briefcase',
            title: 'Business Challenges',
            description: ' Build SEO & Organic Traffic\n Establish AI Search Presence',
          },
          {
            icon: 'settings',
            title: 'Technical Challenges',
            description:
              ' Cut Meta Ads CPA:  ? \n Stand Up a Profitable Google Ads Funnel',
          },
        ],
      },
      {
        __component: 'sections.svc-process',
        pill: 'SOLUTION & TECHNOLOGIES',
        headingPrefix: 'AIO, AEO & Paid ',
        headingSerif: 'Growth Execution',
        steps: [
          {
            number: '01',
            title: 'Content & Topical\nAuthority',
            description:
              'Built structured golf shaft and equipment content to establish topical authority.',
          },
          {
            number: '02',
            title: 'Answer Engine\nOptimization',
            description:
              'Optimized content and entity signals for Google AI Overviews, ChatGPT, Gemini, Perplexity & Copilot.',
          },
          {
            number: '03',
            title: 'Ahrefs  Site Explorer\n& Brand Radar',
            description:
              'Analyzed organic visibility, backlinks, competitors, and brand mentions across search and AI-driven platforms.',
          },
          {
            number: '04',
            title: 'Google Search\nConsole',
            description:
              'Monitored search performance, indexing, keyword visibility, and technical SEO health.',
          },
          {
            number: '05',
            title: 'Schema / Structured\nData Markup',
            description:
              'Implemented structured data to help search engines better understand and display website content.',
          },
          {
            number: '06',
            title: 'AI Overview & LLM\nCitation Tracking',
            description:
              'Tracked brand visibility and citations across AI search results and large language model responses.',
          },
        ],
      },
      {
        __component: 'sections.svc-approach-grid',
        pill: 'RESULTS & CAPABILITIES',
        headingPrefix: 'What the Campaign ',
        headingSerif: 'Delivers',
        description:
          'Steadfast Golf progressed from zero organic and AI presence in January 2026 to a cited source across Google AI Overviews and leading LLMs, while cutting Meta Ads CPA from  to .',
        cards: [
          { icon: '✦', title: 'Build SEO & Organic Traffic' },
          { icon: '✦', title: 'Establish AI Search Presence' },
          { icon: '✦', title: 'Cut Meta Ads CPA:  ? ' },
          { icon: '✦', title: 'Stand Up a Profitable Google Ads Funnel' },
          { icon: '✦', title: 'Content & Topical Authority' },
          { icon: '✦', title: 'Answer Engine Optimization' },
          { icon: '✦', title: 'Schema / Structured Data Markup' },
          { icon: '✦', title: 'AI Overview & LLM Citation Tracking' },
        ],
      },
      {
        __component: 'sections.svc-cta',
        pill: "LET'S TALK",
        headingPrefix: "Let's Build Your ",
        headingSerif: 'Digital Future',
        description1:
          'Ready to grow your organic, AI search, and paid acquisition performance? Let our team craft a tailored strategy.',
        btn1Label: 'Connect Us ↗',
        btn1Href: '#footer-consultation',
        btn2Label: 'Get a free consultation ↗',
        btn2Href: '/contact',
      },
    ],
  },
{
  title: 'Terra Bella Flowers',
  slug: 'terra-bella-flowers',
  caseStudyLayout: 'layout_2',
  pageType: 'standard',
  isHomepage: false,
  order: 20,

  seo: {
    metaTitle: 'Terra Bella Flowers Case Study | Walstar Technologies',
    metaDescription:
      'Discover how Walstar Technologies transformed Terra Bella Flowers into a scalable, high-ROAS growth engine through a full-funnel Google Ads strategy.',
  },

  sections: [
    {
      __component: 'sections.hero',
      variant: 'compact',
      chip: 'CASE STUDY',
      headlinePrefix: 'Terra Bella Flowers\n',
      headlineSerif: 'Case Study',
      headlineSuffix: '',
      description:
        'Turning a floral gifting brand into a scalable, high-ROAS growth engine',
      primaryCtaLabel: '',
      primaryCtaHref: '',
      secondaryCtaLabel: '',
      secondaryCtaHref: '',
    },

    {
      __component: 'sections.svc-intro',
      pill: 'CASE STUDY OVERVIEW',
      headingPrefix: 'Terra Bella ',
      headingSerif: 'Flowers',
      headingSuffix: '',
      description:
        'Terra Bella Flowers is an online floral brand offering premium flower arrangements for gifting occasions from birthdays and anniversaries to everyday celebrations.\n\nThe business relies heavily on paid advertising to drive demand, especially during peak gifting seasons like Valentines Day, birthdays, and anniversaries making Google Ads performance a direct driver of revenue.',
      ctaLabel: 'Visit the website ↗',
      ctaHref: '#footer-consultation',

      metaItems: [
        {
          title: 'INDUSTRY',
          description: 'eCommerce  Floral & Gifting',
        },
        {
          title: 'REGION',
          description: 'Global',
        },
        {
          title: 'SERVICES DELIVERED',
          description: 'Google Ads Strategy & Management',
        },
        {
          title: 'CLIENT SINCE',
          description: '1 Year',
        },
      ],

      clientOverviewPill: 'CLIENT OVERVIEW',
      clientOverviewHeadingPrefix: 'About ',
      clientOverviewHeadingSerif: 'Terra Bella Flowers',

      clientOverviewCards: [
        {
          icon: 'flower-2',
          title: 'A Premium Floral Gifting Brand',
          description:
            'Terra Bella Flowers is an online floral brand offering premium flower arrangements for gifting occasions from birthdays and anniversaries to everyday celebrations.',
        },
        {
          icon: 'chart-no-axes-combined',
          title: 'Advertising-Driven Business',
          description:
            'The business relies heavily on paid advertising to drive demand, especially during peak gifting seasons like Valentines Day, birthdays, and anniversaries making Google Ads performance a direct driver of revenue.',
        },
      ],
    },

    {
      __component: 'sections.svc-capabilities',
      gridColumns: 'cols_2',
      pill: 'CHALLENGES',
      headingPrefix: 'The Challenges Behind ',
      headingSerif: 'Growth',
      showCardCta: false,

      capabilityItems: [
        {
          icon: 'chart-no-axes-combined',
          title: 'Business Challenges',
          description:
            'Build a scalable ad funnel\nStructured campaigns and ad groups that could grow with demand.\n\nAlign ads with user intent\nMatched messaging and offers to each stage of the buyer journey.\n\nContinuous testing\nOngoing experimentation across creatives and audience segments.\n\nData-driven optimization\nWeekly performance reviews guided every budget and bid decision.',
        },
        {
          icon: 'triangle-alert',
          title: 'Technical Challenges',
          description:
            'Inconsistent ROAS\nReturn on ad spend fluctuated sharply from week to week, making budget planning difficult.\n\nRising Cost per Acquisition\nCPA crept upward as competition for floral & gifting keywords intensified.\n\nNo Structured Funnel\nCampaigns targeted all users the same way, with no clear path from awareness to purchase.\n\nLimited Scalability\nWithout a repeatable structure, the account couldnt scale spend without eroding efficiency.',
        },
      ],
    },

    {
      __component: 'sections.svc-process',
      pill: 'SOLUTION',
      headingPrefix: 'A Full-Funnel ',
      headingSerif: 'Growth Strategy',

      steps: [
        {
          number: '01',
          title: 'Awareness',
          description:
            'Broad-reach campaigns introducing Terra Bella Flowers to new, relevant audiences.',
        },
        {
          number: '02',
          title: 'Consideration &\nRetargeting',
          description:
            'Nurturing engaged visitors with tailored messaging and remarketing.',
        },
        {
          number: '03',
          title: 'High-Intent\nConversions',
          description:
            'Capturing ready-to-buy shoppers with strong offers and clear CTAs.',
        },
      ],
    },

    {
      __component: 'sections.svc-approach-grid',
      pill: 'TECHNOLOGIES & RESULTS',
      headingPrefix: 'Driving Growth Through ',
      headingSerif: 'Performance',
      description:
        'By implementing a full-funnel Google Ads strategy, we transformed Terra Bella Flowers campaigns into a scalable, high-ROAS growth engine reducing costs while increasing revenue.',

      cards: [
        {
          icon: 'target',
          title: 'Google Ads',
          description:
            'Creating and optimizing targeted Google Ads campaigns to drive qualified traffic, leads, and conversions.',
        },
        {
          icon: 'chart-no-axes-combined',
          title: 'Google Analytics',
          description:
            'Tracking website performance, user behavior, traffic sources, and conversions using Google Analytics.',
        },
        {
          icon: 'tags',
          title: 'Google Tag Manager',
          description:
            'Managing tracking tags, events, and conversion scripts efficiently through Google Tag Manager without frequent code changes.',
        },
        {
          icon: 'dollar-sign',
          title: '$224  Ad Spend',
          description:
            'Total advertising spend.',
        },
        {
          icon: 'trending-up',
          title: '5,378.80%  Actual ROAS',
          description:
            'Achieved actual return on ad spend.',
        },
        {
          icon: 'shopping-cart',
          title: '71  Purchases / Sales',
          description:
            'Total purchases and sales generated.',
        },
        {
          icon: 'wallet',
          title: '$12K  Conversion Value',
          description:
            'Total conversion value generated.',
        },
        {
          icon: 'trending-up',
          title: 'Significant Increase in Purchase Volume & Sales',
          description:
            'Significant increase in purchase volume and sales.',
        },
        {
          icon: 'chart-no-axes-combined',
          title: 'Improved Conversion Value',
          description:
            'Improved conversion value, last 6 months vs. previous.',
        },
        {
          icon: 'target',
          title: 'Higher ROAS',
          description:
            'Higher ROAS driven by structured funnel targeting.',
        },
        {
          icon: 'arrow-down',
          title: 'Reduced Cost per Acquisition',
          description:
            'Reduced cost per acquisition (CPA).',
        },
        {
          icon: 'activity',
          title: 'Consistent, Scalable Performance',
          description:
            'More consistent, scalable performance month over month.',
        },
      ],
    },

    {
      __component: 'sections.svc-cta',
      pill: "LET'S TALK",
      headingPrefix: "Let's Build Your ",
      headingSerif: 'Digital Future',
      description1:
        'Whether you need a high-performance website, a scalable mobile application, or a complete digital marketing strategy, Walstar Technologies is ready to help.',
      btn1Label: 'Connect Us ↗',
      btn1Href: '#footer-consultation',
      btn2Label: 'Get a free consultation ↗',
      btn2Href: '/contact',
    },
  ],
  },

  {
    title: 'Terra Bella Flowers',
    slug: 'terra-bella-flowers',
    caseStudyLayout: 'layout_2',
    pageType: 'standard',
    isHomepage: false,
    order: 20,
    seo: {
      metaTitle: 'Terra Bella Flowers Case Study | Walstar Technologies',
      metaDescription:
        'Turning a floral gifting brand into a scalable, high-ROAS growth engine with Google Ads Strategy & Management.',
    },
    sections: [
      {
        __component: 'sections.hero',
        variant: 'compact',
        chip: 'CASE STUDY',
        headlinePrefix: 'Terra Bella Flowers\n',
        headlineSerif: 'Google Ads Strategy & Management',
        headlineSuffix: '',
        description: '',
        primaryCtaLabel: '',
        primaryCtaHref: '',
        secondaryCtaLabel: '',
        secondaryCtaHref: '',
      },
      {
        __component: 'sections.svc-intro',
        pill: 'CLIENT OVERVIEW',
        headingPrefix: 'Turning a Floral Gifting Brand Into a\n',
        headingSerif: 'Scalable, High-ROAS Growth Engine',
        headingSuffix: '',
        description:
          'Terra Bella Flowers is an online floral brand offering premium flower arrangements for gifting occasions from birthdays and anniversaries to everyday celebrations.',
        ctaLabel: 'Visit the website ↗',
        ctaHref: '#footer-consultation',
        metaItems: [
          { title: 'INDUSTRY', description: 'eCommerce  Floral & Gifting' },
          { title: 'REGION', description: 'Global' },
          { title: 'SERVICES', description: 'Google Ads Strategy & Management' },
          { title: 'CLIENT SINCE', description: '1 Year' },
        ],
        clientOverviewPill: 'OVERVIEW',
        clientOverviewHeadingPrefix: 'Client ',
        clientOverviewHeadingSerif: 'Overview',
        clientOverviewCards: [
          {
            icon: 'heart',
            title: 'Online Floral Gifting Brand',
            description:
              'Terra Bella Flowers is an online floral brand offering premium flower arrangements for gifting occasions from birthdays and anniversaries to everyday celebrations.',
          },
          {
            icon: 'globe',
            title: 'Paid Advertising & Peak Season Demand',
            description:
              'The business relies heavily on paid advertising to drive demand, especially during peak gifting seasons like Valentines Day, birthdays, and anniversaries making Google Ads performance a direct driver of revenue.',
          },
        ],
      },
      {
        __component: 'sections.svc-capabilities',
        gridColumns: 'cols_2',
        pill: 'CHALLENGES',
        headingPrefix: 'Business & Technical\n',
        headingSerif: 'Challenges',
        showCardCta: false,
        capabilityItems: [
          {
            icon: 'briefcase',
            title: 'Business Challenges',
            description:
              ' Build a scalable ad funnel: Structured campaigns and ad groups that could grow with demand.\n Align ads with user intent: Matched messaging and offers to each stage of the buyer journey.\n Continuous testing: Ongoing experimentation across creatives and audience segments.\n Data-driven optimization: Weekly performance reviews guided every budget and bid decision.',
          },
          {
            icon: 'settings',
            title: 'Technical Challenges',
            description:
              ' Inconsistent ROAS: Return on ad spend fluctuated sharply from week to week, making budget planning difficult.\n Rising Cost per Acquisition: CPA crept upward as competition for floral & gifting keywords intensified.\n No Structured Funnel: Campaigns targeted all users the same way, with no clear path from awareness to purchase.\n Limited Scalability: Without a repeatable structure, the account couldnt scale spend without eroding efficiency.',
          },
        ],
      },
      {
        __component: 'sections.svc-process',
        pill: 'SOLUTION & TECHNOLOGIES',
        headingPrefix: 'Full-Funnel Google Ads & ',
        headingSerif: 'Analytics Execution',
        steps: [
          {
            number: '01',
            title: 'Awareness',
            description:
              'Built top-of-funnel campaigns to introduce Terra Bella Flowers to new floral gifting audiences.',
          },
          {
            number: '02',
            title: 'Consideration &\nRetargeting',
            description:
              'Re-engaged browsers and cart abandoners with tailored messaging across gifting occasions.',
          },
          {
            number: '03',
            title: 'High-Intent\nConversions',
            description:
              'Captured ready-to-buy shoppers searching for premium flower arrangements and occasion gifting.',
          },
          {
            number: '04',
            title: 'Google Ads',
            description:
              'Creating and optimizing targeted Google Ads campaigns to drive qualified traffic, leads, and conversions.',
          },
          {
            number: '05',
            title: 'Google Analytics',
            description:
              'Tracking website performance, user behavior, traffic sources, and conversions using Google Analytics.',
          },
          {
            number: '06',
            title: 'Google Tag Manager',
            description:
              'Managing tracking tags, events, and conversion scripts efficiently through Google Tag Manager without frequent code changes.',
          },
        ],
      },
      {
        __component: 'sections.svc-approach-grid',
        pill: 'RESULTS',
        headingPrefix: 'A Scalable, High-ROAS ',
        headingSerif: 'Growth Engine',
        description:
          'Terra Bella Flowers transitioned from fluctuating weekly ad performance to a repeatable, full-funnel Google Ads engine that scales efficiently through peak gifting seasons.',
        cards: [
          { icon: '✦', title: 'Significant increase in purchase volume & sales' },
          { icon: '✦', title: 'Improved conversion value, last 6 months vs. previous' },
          { icon: '✦', title: 'Higher ROAS driven by structured funnel targeting' },
          { icon: '✦', title: 'Reduced cost per acquisition (CPA)' },
          { icon: '✦', title: 'More consistent, scalable performance month over month' },
        ],
      },
      {
        __component: 'sections.svc-cta',
        pill: "LET'S TALK",
        headingPrefix: "Let's Build Your ",
        headingSerif: 'Digital Future',
        description1:
          'Ready to scale your paid acquisition and achieve consistent ROAS? Let our team craft a tailored strategy.',
        btn1Label: 'Connect Us ↗',
        btn1Href: '#footer-consultation',
        btn2Label: 'Get a free consultation ↗',
        btn2Href: '/contact',
      },
    ],
  },
  {
    title: 'Mirai Clinical Organic Growth',
    slug: 'mirai-clinical-organic-growth',
    caseStudyLayout: 'layout_2',
    pageType: 'standard',
    isHomepage: false,
    order: 21,
    seo: {
      metaTitle: 'Mirai Clinical Organic Growth Case Study | Walstar Technologies',
      metaDescription:
        'Mirai Clinicals SEO + AEO strategy helped strengthen organic search visibility, increase non-branded traffic, improve Google rankings, and build long-term digital authority through educational content and technical optimization.',
    },
    sections: [
      {
        __component: 'sections.hero',
        variant: 'compact',
        chip: 'CASE STUDY',
        headlinePrefix: 'Mirai Clinical Organic Growth\n',
        headlineSerif: 'Case Study',
        headlineSuffix: '',
        description: 'eCommerce  Skincare & Wellness',
        primaryCtaLabel: '',
        primaryCtaHref: '',
        secondaryCtaLabel: '',
        secondaryCtaHref: '',
      },
      {
        __component: 'sections.svc-intro',
        pill: 'CASE STUDY OVERVIEW',
        headingPrefix: 'Mirai Clinical Organic Growth',
        headingSerif: '',
        headingSuffix: '',
        description:
          'Aging is a privilege that not everyone gets to experience. Mirai Clinical (mr  ai) celebrates it by helping you feel fresh and confident.',
        ctaLabel: 'Visit the website ↗',
        ctaHref: 'https://miraiclinical.com/',
        metaItems: [
          { title: 'PROJECT NAME', description: 'Mirai Clinical Organic Growth' },
          { title: 'REGION', description: 'Global' },
          { title: 'INDUSTRY', description: 'eCommerce (Skincare & Wellness)' },
          {
            title: 'PLATFORM USED',
            description:
              'Ahrefs, Google Search Console, Google Analytics, Surfer SEO, Shopify, AEO Content Structuring',
          },
        ],
        clientOverviewPill: 'CLIENT OVERVIEW',
        clientOverviewHeadingPrefix: 'About ',
        clientOverviewHeadingSerif: 'Mirai Clinical',
        clientOverviewCards: [
          {
            icon: 'heart',
            title: 'Japanese-Inspired Skincare & Wellness',
            description:
              'Mirai Clinical is a Japanese-inspired skincare and wellness brand focused on natural solutions for aging concerns, especially body odor (nonenal).',
          },
          {
            icon: 'globe',
            title: 'Premium Products & Educational Content',
            description:
              'The brand combines premium products with educational content, making SEO and content marketing key growth channels.',
          },
        ],
      },
      {
        __component: 'sections.svc-capabilities',
        gridColumns: 'cols_2',
        pill: 'CHALLENGES',
        headingPrefix: 'The Challenges Behind ',
        headingSerif: 'Organic Growth',
        showCardCta: false,
        capabilityItems: [
          {
            icon: 'briefcase',
            title: 'Business Challenges',
            description:
              'Low visibility for non-branded skincare keywords\nHeavy reliance on paid traffic\nLow organic customer acquisition\nLimited authority in competitive skincare niches\nNeed to build customer trust through educational content\nIncrease organic visibility and qualified website traffic',
          },
          {
            icon: 'settings',
            title: 'Technical Challenges',
            description:
              'Poor rankings for relevant non-branded keywords\nLimited topical coverage across key skincare categories\nOn-page SEO optimization gaps\nWeak internal linking and website content structure\nTechnical SEO and crawlability improvements required\nLimited search-engine accessibility and indexation opportunities',
          },
        ],
      },
      {
        __component: 'sections.svc-process',
        pill: 'OUR SOLUTION',
        headingPrefix: 'A Combined ',
        headingSerif: 'SEO + AEO Strategy',
        steps: [
          { number: '01', title: 'Keyword Mapping', description: 'Keyword mapping for blogs + product pages.' },
          { number: '02', title: 'Intent Content', description: 'SEO blog content targeting search intent.' },
          { number: '03', title: 'AI Optimization', description: 'Optimization for featured snippets & AI answers.' },
          { number: '04', title: 'Conversational Content', description: 'FAQ-style and conversational content structure.' },
          { number: '05', title: 'Internal Linking', description: 'Improved internal linking for authority flow.' },
          { number: '06', title: 'Local SEO', description: 'Optimization for location-based searches and clinic visibility.' },
        ],
      },
      {
        __component: 'sections.svc-approach-grid',
        pill: 'RESULTS',
        headingPrefix: 'Driving Measurable ',
        headingSerif: 'Organic Growth',
        description:
          "The SEO + AEO strategy strengthened Mirai Clinical's organic search presence through improved keyword targeting, educational content optimization, and increased visibility across search engines.",
        cards: [
          {
            icon: 'trending-up',
            title: 'Strong Organic Traffic Growth',
            description:
              'Organic traffic showed a sustained upward trend over 12 months, helping Mirai Clinical attract more visitors through organic search.',
          },
          {
            icon: 'search',
            title: 'Page 1 Rankings',
            description:
              "Multiple educational blogs achieved Google Page 1 rankings, increasing the brand's visibility across competitive search queries.",
          },
          {
            icon: 'globe',
            title: 'Increased Non-Branded Visibility',
            description:
              "Improved keyword targeting and content optimization expanded Mirai Clinical's presence across non-branded skincare searches.",
          },
          {
            icon: 'book-open',
            title: 'Consistent Blog Traffic',
            description: 'Strategically optimized blog content continues to generate steady inbound traffic.',
          },
        ],
      },
      {
        __component: 'sections.svc-capabilities',
        gridColumns: 'cols_2',
        pill: 'PROJECT OUTCOMES',
        headingPrefix: 'Business Impact & ',
        headingSerif: 'Technical Outcomes',
        showCardCta: false,
        capabilityItems: [
          {
            icon: 'chart-no-axes-combined',
            title: 'Business Impact',
            description:
              'Strong organic traffic growth over 12 months\nIncreased visibility for non-branded skincare searches\nMore keywords achieving Google Page 1 rankings\nConsistent organic traffic from educational blog content\nImproved brand visibility across search and AI-powered answers\nReduced dependency on paid traffic through sustainable organic growth',
          },
          {
            icon: 'settings',
            title: 'Technical Outcomes',
            description:
              'Expanded keyword and topical coverage across skincare queries\nOptimized blog content for SEO and AEO\nImproved internal linking and content structure\nStrengthened on-page SEO across targeted pages\nImproved crawlability, indexing, and search visibility\nBuilt content structured for better AI search visibility',
          },
        ],
      },
      {
        __component: 'sections.svc-approach-grid',
        pill: 'KEY CAPABILITIES',
        headingPrefix: 'Organic Growth Through Search & ',
        headingSerif: 'Answer Engine Optimization',
        description:
          'Mirai Clinical is a skincare and wellness brand that partnered with Walstar Technologies to strengthen its organic search visibility, increase non-branded traffic, and build long-term digital authority through a strategic SEO + AEO approach.',
        cards: [
          { icon: 'trending-up', title: 'Organic Traffic Growth & SEO Optimization' },
          { icon: 'search', title: 'Non-Branded Keyword Visibility Improvement' },
          { icon: 'target', title: 'Keyword Research & Search-Intent Optimization' },
          { icon: 'settings', title: 'Technical SEO & On-Page Optimization' },
          { icon: 'book-open', title: 'Educational Content & Blog Strategy' },
          { icon: 'award', title: 'Topical Authority Development' },
        ],
      },
      {
        __component: 'sections.svc-cta',
        pill: "LET'S TALK",
        headingPrefix: "Let's Build Your ",
        headingSerif: 'Digital Future',
        description1:
          'Whether you need a high-performance website, a scalable mobile application, or a complete digital marketing strategy, Walstar Technologies is ready to help.',
        btn1Label: 'Connect Us ↗',
        btn1Href: '#footer-consultation',
        btn2Label: 'Get a free consultation ↗',
        btn2Href: '/contact',
      },
    ],
  },
  {
    title: 'Jockey',
    slug: 'jockey-australia-e-commerce-website-revamp-mothers-day-campaign',
    caseStudyLayout: 'layout_2',
    pageType: 'standard',
    isHomepage: false,
    order: 22,
    seo: {
      metaTitle: 'Jockey E-commerce Website Case Study | Walstar Technologies',
      metaDescription:
        "Explore how Walstar Technologies helped Jockey Australia migrate from Magento to Shopify, preserve SEO rankings, improve website performance, and deliver a mobile-first e-commerce experience for its Mother's Day campaign.",
    },
    sections: [
      {
        __component: 'sections.hero',
        variant: 'compact',
        chip: 'CASE STUDY',
        headlinePrefix: 'Jockey\n',
        headlineSerif: 'Case Study',
        headlineSuffix: '',
        description: "Jockey Australia. E-commerce Website Revamp & Mother's Day Campaign",
        primaryCtaLabel: '',
        primaryCtaHref: '',
        secondaryCtaLabel: '',
        secondaryCtaHref: '',
      },
      {
        __component: 'sections.svc-intro',
        pill: 'CASE STUDY OVERVIEW',
        headingPrefix: 'Jockey Australia ',
        headingSerif: 'E-commerce Revamp',
        headingSuffix: '',
        description:
          'Jockey Australia is a globally recognized innerwear and lifestyle apparel brand serving customers across Australia and New Zealand. The brand is known for delivering premium comfort-focused products with a strong focus on quality, comfort, and modern shopping experiences.',
        ctaLabel: 'Visit the website ↗',
        ctaHref: '',
        metaItems: [
          { title: 'PLATFORM USED', description: 'Shopify, Fix Web Issue & Website Optimization Platform' },
          { title: 'REGION', description: 'Australia & New Zealand' },
          { title: 'INDUSTRY', description: 'Fashion & Apparel / Innerwear & Lifestyle' },
          { title: 'CLIENT SINCE', description: '2024' },
        ],
        clientOverviewPill: 'CLIENT OVERVIEW',
        clientOverviewHeadingPrefix: 'About ',
        clientOverviewHeadingSerif: 'Jockey Australia',
        clientOverviewCards: [
          {
            icon: 'heart',
            title: 'Premium Innerwear & Lifestyle Brand',
            description:
              'Jockey Australia is a globally recognized innerwear and lifestyle apparel brand serving customers across Australia and New Zealand. The brand is known for delivering premium comfort-focused products with a strong focus on quality, comfort, and modern shopping experiences.',
          },
          {
            icon: 'globe',
            title: 'Magento to Shopify Migration',
            description:
              'As part of its digital transformation strategy, Jockey Australia migrated its existing Magento website to Shopify to create a faster, more scalable, and mobile-first e-commerce experience without losing existing SEO rankings and search visibility.',
          },
          {
            icon: 'settings',
            title: 'Fix Web Issue Integration',
            description:
              "To support the migration and improve website performance during the revamp and Mother's Day campaign launch, the brand utilized Fix Web Issue, a website optimization and performance platform developed by Walstar Technologies.",
          },
          {
            icon: 'target',
            title: 'Project Objective',
            description:
              'The project focused on preserving SEO rankings during the Magento-to-Shopify migration while improving website performance, responsiveness, user experience, and campaign scalability across all devices.',
          },
        ],
      },
      {
        __component: 'sections.svc-capabilities',
        gridColumns: 'cols_2',
        pill: 'CHALLENGES',
        headingPrefix: 'The Challenges Behind ',
        headingSerif: 'The Revamp',
        showCardCta: false,
        capabilityItems: [
          {
            icon: 'briefcase',
            title: 'Business Challenges',
            description:
              "Migrate from Magento to Shopify smoothly without impacting SEO rankings\nImprove customer engagement and shopping experience\nIncrease campaign visibility and seasonal conversions\nDeliver a premium mobile-first experience\nImprove product discoverability and navigation\nSupport scalable campaign launches and promotional activities\nCreate an emotionally engaging Mother's Day campaign landing experience aligned with the brand's premium identity",
          },
          {
            icon: 'settings',
            title: 'Technical Challenges',
            description:
              'Slow mobile loading speed\nInconsistent responsiveness across devices\nSEO migration and ranking preservation during Magento-to-Shopify transition\nPoor collection organization and navigation flow\nPerformance bottlenecks affecting engagement\nComplex management of campaigns and collections in the previous Magento setup\nBuild a scalable Shopify solution while maintaining existing search rankings and improving speed, usability, and digital performance',
          },
        ],
      },
      {
        __component: 'sections.svc-capabilities',
        gridColumns: 'cols_2',
        pill: 'RESULTS',
        headingPrefix: 'Delivering Measurable ',
        headingSerif: 'Results',
        showCardCta: false,
        capabilityItems: [
          {
            icon: 'trending-up',
            title: 'Business Impact',
            description:
              'Successful migration from Magento to Shopify without losing SEO rankings\nImproved mobile shopping experience\nBetter campaign engagement and visibility\nEnhanced customer browsing experience\nStronger premium digital presentation\nImproved product discoverability',
          },
          {
            icon: 'settings',
            title: 'Technical Outcomes',
            description:
              'Faster website performance\nImproved responsiveness across devices\nPreserved search engine rankings after migration\nEnhanced SEO structure and indexing\nOptimized Core Web Vitals\nBetter scalability for future campaigns\nResolution of multiple technical website issues',
          },
        ],
      },
      {
        __component: 'sections.svc-intro',
        pill: 'ABOUT THE PLATFORM',
        headingPrefix: 'About ',
        headingSerif: 'Fix Web Issue',
        headingSuffix: '',
        description:
          'Fix Web Issue is a website optimization and performance platform developed by Walstar Technologies to help businesses improve website speed, SEO performance, responsiveness, and user experience during website revamps and platform migrations, including Magento-to-Shopify migrations without affecting existing SEO rankings.',
        ctaLabel: '',
        ctaHref: '',
        metaItems: [],
        clientOverviewPill: 'PLATFORM OVERVIEW',
        clientOverviewHeadingPrefix: 'Built for ',
        clientOverviewHeadingSerif: 'Website Performance',
        clientOverviewCards: [
          {
            icon: 'activity',
            title: 'Technical Issue Identification',
            description:
              'The platform helps identify technical website issues that affect speed, performance, usability, and search visibility.',
          },
          {
            icon: 'gauge',
            title: 'Core Web Vitals Optimization',
            description:
              'Supports Core Web Vitals improvements and helps deliver faster, more responsive website experiences.',
          },
          {
            icon: 'smartphone',
            title: 'Mobile Performance',
            description: 'Improves mobile performance and responsiveness across different devices.',
          },
          {
            icon: 'search',
            title: 'SEO Visibility Preservation',
            description:
              'Helps preserve SEO visibility during website migrations and supports technical SEO improvements.',
          },
        ],
      },
      {
        __component: 'sections.svc-approach-grid',
        pill: 'KEY CAPABILITIES',
        headingPrefix: 'What Fix Web Issue ',
        headingSerif: 'Delivers',
        description:
          'Fix Web Issue helps businesses create faster, user-friendly, and high-performing websites that improve customer engagement and support long-term digital growth.',
        cards: [
          { icon: 'gauge', title: 'Website Speed Optimization' },
          { icon: 'activity', title: 'Core Web Vitals Improvement' },
          { icon: 'smartphone', title: 'Mobile Responsiveness Enhancement' },
          { icon: 'search', title: 'Technical SEO Optimization' },
          { icon: 'monitor', title: 'Frontend Performance Monitoring' },
          { icon: 'target', title: 'Landing Page and Campaign Optimization' },
          { icon: 'settings', title: 'Ongoing Website Issue Resolution' },
        ],
      },
      {
        __component: 'sections.svc-cta',
        pill: 'FIX WEB ISSUE',
        headingPrefix: 'Optimize Your Website ',
        headingSerif: 'Performance',
        description1:
          'Identify technical issues, improve Core Web Vitals, boost SEO performance, and create faster digital experiences with Fix Web Issue. Fix Web Issue helps businesses create faster, user-friendly, and high-performing websites that improve customer engagement and support long-term digital growth.',
        btn1Label: 'Start Optimizing Your Website Today',
        btn1Href: '/contact',
        btn2Label: '',
        btn2Href: '',
      },
      {
        __component: 'sections.svc-cta',
        pill: "LET'S TALK",
        headingPrefix: "Let's Build Your ",
        headingSerif: 'Digital Future',
        description1:
          'Whether you need a high-performance website, a scalable mobile application, or a complete digital marketing strategy, Walstar Technologies is ready to help.',
        btn1Label: 'Connect Us ↗',
        btn1Href: '/contact',
        btn2Label: '',
        btn2Href: '',
      },
    ],
  },
  {
    title: 'Patient Capital',
    slug: 'building-a-high-conversion-patient-financing-website-for-ophthalmology',
    caseStudyLayout: 'layout_2',
    pageType: 'standard',
    isHomepage: false,
    order: 23,
    seo: {
      metaTitle: 'Patient Capital Case Study | Walstar Technologies',
      metaDescription:
        'Explore how Walstar Technologies developed a high-conversion patient financing website for LH Patient Capital, presenting its ophthalmology-focused financing platform, business benefits, and demo-request journey.',
    },
    sections: [
      {
        __component: 'sections.hero',
        variant: 'compact',
        chip: 'CASE STUDY',
        headlinePrefix: 'Patient Capital\n',
        headlineSerif: 'Case Study',
        headlineSuffix: '',
        description:
          'Building a High-Conversion Patient Financing Website for Ophthalmology',
        primaryCtaLabel: '',
        primaryCtaHref: '',
        secondaryCtaLabel: '',
        secondaryCtaHref: '',
      },
      {
        __component: 'sections.svc-intro',
        pill: 'CLIENT OVERVIEW',
        headingPrefix: 'Digital Solution for\n',
        headingSerif: 'Patient Capital',
        headingSuffix: '',
        description:
          'LH Patient Capital is a purpose-built digital platform for improving patient access, approvals, and practice revenue. The website communicates a clear value proposition: helping ophthalmology practices convert more patients into treated patients while improving approval rates, reducing financing friction, and keeping more revenue within the practice.',
        ctaLabel: '',
        ctaHref: '',
        metaItems: [
          { title: 'CLIENT', description: 'LCG (Leon Capital Group)' },
          { title: 'REGION', description: 'United States' },
          {
            title: 'INDUSTRY',
            description: 'Healthcare / Patient Financing / Ophthalmology',
          },
          {
            title: 'PROJECT TYPE',
            description: 'B2B SaaS / Financial Services Website',
          },
        ],
        clientOverviewPill: 'CLIENT OVERVIEW',
        clientOverviewHeadingPrefix: 'About ',
        clientOverviewHeadingSerif: 'Patient Capital',
        clientOverviewCards: [
          {
            icon: 'heart',
            title: 'LH Patient Capital',
            description:
              'LH Patient Capital is a patient financing platform built specifically for ophthalmology practices. The website presents the platform, its advantages, proof points, case study content, team credibility, FAQs, and a strong demo-request journey.',
          },
        ],
      },
      {
        __component: 'sections.svc-capabilities',
        gridColumns: 'cols_2',
        pill: 'CHALLENGES',
        headingPrefix: 'The Challenges Behind ',
        headingSerif: 'Conversion',
        showCardCta: false,
        capabilityItems: [
          {
            icon: 'briefcase',
            title: 'Business Challenges',
            description:
              'The website needed to explain a specialized financial product to both ophthalmology operators and business decision-makers in a concise way.\nThe messaging had to balance patient benefits with measurable practice outcomes such as approval rates, fees, conversion, and revenue.\nThe site required a polished B2B healthcare/fintech visual experience that builds trust and credibility.\nMultiple proof points and calls-to-action needed to be organized without making the experience feel crowded.\nThe website needed to work seamlessly across desktop and mobile devices while remaining easy to update.',
          },
          {
            icon: 'settings',
            title: 'Technical Challenges',
            description:
              'Structuring complex product information into a simple, scannable user journey.\nCreating consistent responsive layouts across content sections, metrics, cards, navigation, and calls-to-action.\nMaintaining visual consistency while presenting multiple quantitative proof points such as approval rates, $0-down options, and longer payment terms.\nBuilding a flexible page structure that allows the client to update content and expand the platform story over time.',
          },
        ],
      },
      {
        __component: 'sections.svc-process',
        pill: 'OUR SOLUTION',
        headingPrefix: 'A Conversion-Focused ',
        headingSerif: 'Digital Experience',
        steps: [
          {
            number: '01',
            title: 'Design &\nCustomization',
            description:
              'The interface uses a modern B2B healthcare/fintech presentation with strong headlines, benefit-led sections, metric-driven content blocks, and clear calls-to-action. Responsive implementation ensures the same messaging hierarchy remains effective across desktop and mobile.',
          },
          {
            number: '02',
            title: 'Conversion-Focused\nExperience',
            description:
              'The website consistently reinforces the primary business outcome  converting more patients and capturing more revenue. Key proof points are surfaced early, while the platform, case study, advantage, team, and FAQ sections provide supporting information for users who need more confidence before requesting a demo.',
          },
          {
            number: '03',
            title: 'Flexibility &\nScalability',
            description:
              'The content architecture is organized into reusable sections that can support future product updates, additional case studies, testimonials, resources, and conversion campaigns without requiring a complete redesign.',
          },
        ],
      },
      {
        __component: 'sections.svc-capabilities',
        gridColumns: 'cols_3',
        pill: 'TECHNOLOGIES & TOOLS',
        headingPrefix: 'Technology ',
        headingSerif: 'Stack',
        showCardCta: false,
        capabilityItems: [
          {
            icon: 'globe',
            title: 'WordPress',
            description:
              'Flexible CMS foundation for managing and expanding the website.',
          },
          {
            icon: 'layout',
            title: 'Elementor',
            description:
              'Responsive page construction and visual content management.',
          },
          {
            icon: 'code',
            title: 'HTML / CSS / JavaScript',
            description:
              'Custom front-end enhancements and styling where required.',
          },
        ],
      },
      {
        __component: 'sections.svc-approach-grid',
        pill: 'RESULTS',
        headingPrefix: 'Creating a Stronger ',
        headingSerif: 'Conversion Journey',
        description:
          'The Patient Capital website brings together focused product positioning, strategic conversion pathways, business proof points, and responsive design to create a scalable digital experience for ophthalmology practices.',
        cards: [
          {
            icon: 'target',
            title: 'Clearer Product Positioning',
            description:
              'The website presents patient financing in a focused, ophthalmology-specific context.',
          },
          {
            icon: 'trending-up',
            title: 'Stronger Conversion Journey',
            description:
              'Strategic calls-to-action guide qualified visitors toward requesting a demo.',
          },
          {
            icon: 'award',
            title: 'Credibility Through Proof',
            description:
              'Business metrics, operator experience, case study results, and team credentials are integrated into the experience.',
          },
          {
            icon: 'smartphone',
            title: 'Responsive Experience',
            description:
              'The site is structured for consistent usability across desktop and mobile screens.',
          },
          {
            icon: 'layers',
            title: 'Scalable Foundation',
            description:
              'The modular content structure can accommodate future product, marketing, and proof-point expansion.',
          },
        ],
      },
      {
        __component: 'sections.svc-capabilities',
        gridColumns: 'cols_2',
        pill: 'KEY WEBSITE HIGHLIGHTS',
        headingPrefix: 'Patient Financing ',
        headingSerif: 'Advantages',
        showCardCta: false,
        capabilityItems: [
          {
            icon: 'check-circle',
            title: 'High Approval Rate',
            description: 'Approximately 95% approval messaging.',
          },
          {
            icon: 'wallet',
            title: '$0 Down Options',
            description: '$0 down for qualified applicants.',
          },
          {
            icon: 'percent',
            title: 'No-Interest Options',
            description: 'No-interest financing options.',
          },
          {
            icon: 'trending-down',
            title: 'Lower Merchant Fees',
            description: 'Lower merchant fees presented as a platform advantage.',
          },
          {
            icon: 'zap',
            title: 'Fast Application & Instant Decisions',
            description: 'Fast application and instant decision positioning.',
          },
          {
            icon: 'calendar-clock',
            title: 'Extended Payment Terms',
            description: 'Payment terms of up to five years.',
          },
          {
            icon: 'eye',
            title: 'Ophthalmology-Specific Positioning',
            description:
              'Patient financing positioning specifically focused on ophthalmology practices.',
          },
          {
            icon: 'mouse-pointer-click',
            title: 'Demo-Focused Conversion Path',
            description:
              'A demo-focused journey guides qualified visitors toward requesting a demo.',
          },
        ],
      },
      {
        __component: 'sections.svc-cta',
        pill: "LET'S TALK",
        headingPrefix: "Let's Build Your ",
        headingSerif: 'Digital Future',
        description1:
          'Whether you need a high-performance website, a scalable mobile application, or a complete digital marketing strategy, Walstar Technologies is ready to help.',
        btn1Label: 'Connect Us',
        btn1Href: '/contact',
        btn2Label: '',
        btn2Href: '',
      },
    ],
  },
  {
    title: 'Fred.ai',
    slug: 'fred-ai-ai-strategy-automation-website',
    caseStudyLayout: 'layout_2',
    pageType: 'standard',
    isHomepage: false,
    order: 24,
    seo: {
      metaTitle: 'Fred.ai Case Study | Walstar Technologies',
      metaDescription: 'Developed a modern, responsive website with fast performance, smooth interactions, and scalable design systems.',
    },
    sections: [
      {
        __component: 'sections.hero',
        variant: 'compact',
        chip: 'CASE STUDY',
        headlinePrefix: 'Fred.ai\n',
        headlineSerif: 'Case Study',
        headlineSuffix: '',
        description: '',
        primaryCtaLabel: '',
        primaryCtaHref: '',
        secondaryCtaLabel: '',
        secondaryCtaHref: '',
      },
      {
        __component: 'sections.svc-intro',
        pill: 'CASE STUDY OVERVIEW',
        headingPrefix: 'Digital Solution for\n',
        headingSerif: 'Fred.ai',
        headingSuffix: '',
        description: 'Developed a modern, responsive website with fast performance, smooth interactions, and scalable design systems.',
        ctaLabel: 'Visit the website ↗',
        ctaHref: '#footer-consultation',
        metaItems: [
          { title: 'INDUSTRY', description: 'AI & Automation' },
          { title: 'REGION', description: 'Global' },
          { title: 'SERVICES', description: 'Web Design  AI Strategy  Development' },
          { title: 'STATUS', description: 'Delivered' },
        ],
        clientOverviewPill: 'OVERVIEW',
        clientOverviewHeadingPrefix: 'Client ',
        clientOverviewHeadingSerif: 'Overview',
        clientOverviewCards: [
          {
            icon: 'heart',
            title: 'Fred.ai',
            description: 'Developed a modern, responsive website with fast performance, smooth interactions, and scalable design systems.',
          },
          {
            icon: 'globe',
            title: 'Web Design  AI Strategy  Development',
            description:
              'Delivered a tailored digital solution focused on performance, usability, and measurable business growth.',
          },
        ],
      },
      {
        __component: 'sections.svc-capabilities',
        gridColumns: 'cols_2',
        pill: 'CHALLENGES',
        headingPrefix: 'The Problems Holding\nBack ',
        headingSerif: 'Growth',
        showCardCta: false,
        capabilityItems: [
          {
            icon: 'briefcase',
            title: 'Business Challenges',
            description: ' Fred.ai - Walstar Technologies Skip to content We Do Things That Matters Fred.ai Artificial Intelligence & Business Consulting FRED.ai  AI Integration & Automation Platform FRED.ai is an AI strategy and automation consultancy helping small and medium-sized...\n Brand Positioning\n SEO Optimization',
          },
          {
            icon: 'settings',
            title: 'Technical Challenges',
            description: ' CMS Implementation\n Performance Optimization\n Simplify complex AI concepts for non-technical business owners.',
          },
        ],
      },
      {
        __component: 'sections.svc-process',
        pill: 'STRATEGY',
        headingPrefix: 'Built Around ',
        headingSerif: 'Measurable Results',
        steps: [
          { number: '01', title: 'Discovery &\nAudit', description: 'Implemented a flexible content management structure for services, insights, FAQs, and future case studies.' },
          { number: '02', title: 'UX & Architecture\nPlanning', description: 'Results Stronger Brand Authority Established a professional digital presence that positions FRED.ai as a trusted AI strategy partner. Improved User Engagement Created a streamlined user experience that simplifies complex topics and increases visitor interac...' },
          { number: '03', title: 'Design &\nBranding', description: 'Business Name' },
          { number: '04', title: 'Core\nDevelopment', description: 'Service Required Select Services Wordpress Shopify' },
          { number: '05', title: 'SEO & Speed\nOptimization', description: 'Project details' },
          { number: '06', title: 'QA & Launch\nSupport', description: 'Conducted thorough cross-device testing and ensured a smooth production rollout.' },
        ],
      },
      {
        __component: 'sections.svc-approach-grid',
        pill: 'KEY CAPABILITIES',
        headingPrefix: 'What the Project ',
        headingSerif: 'Delivers',
        description:
          'The Fred.ai engagement focused on delivering a high-performing, user-centric digital experience that drives measurable business outcomes.',
        cards: [
          { icon: '✦', title: 'Fred.ai - Walstar Technologies Skip to content We Do Things That Matters Fred.ai Artificial Intelligence & Business Consulting FRED.ai  AI Integration & Automation Platform FRED.ai is an AI strate...' },
          { icon: '✦', title: 'Brand Positioning' },
          { icon: '✦', title: 'SEO Optimization' },
          { icon: '✦', title: 'CMS Implementation' },
          { icon: '✦', title: 'Performance Optimization' },
          { icon: '✦', title: 'Simplify complex AI concepts for non-technical business owners.' },
          { icon: '✦', title: 'Client Overview' },
          { icon: '✦', title: 'Business Challenges' },
        ],
      },
      {
        __component: 'sections.svc-capabilities',
        gridColumns: 'cols_3',
        pill: 'SERVICES WE DELIVERED',
        headingPrefix: 'Our ',
        headingSerif: 'Services',
        showCardCta: false,
        capabilityItems: [
          {
            icon: 'layout',
            title: 'Framer Website Development',
            description: 'Development of a modern, responsive website using Framer.',
          },
          {
            icon: 'palette',
            title: 'UI/UX Design',
            description:
              'User interface and experience design focused on usability and clear navigation.',
          },
          {
            icon: 'target',
            title: 'Brand Positioning',
            description: 'Establishing a clear digital brand identity and positioning for FRED.ai.',
          },
          {
            icon: 'search',
            title: 'SEO Optimization',
            description: 'Search engine optimization to improve website visibility.',
          },
          {
            icon: 'layers',
            title: 'CMS Implementation',
            description: 'Implementation of a content management structure for website content.',
          },
          {
            icon: 'gauge',
            title: 'Performance Optimization',
            description: 'Website performance optimization for a faster browsing experience.',
          },
        ],
      },
      {
        __component: 'sections.svc-cta',
        pill: "LET'S TALK",
        headingPrefix: "Let's Build Your ",
        headingSerif: 'Digital Future',
        description1:
          'Ready to elevate your digital presence and drive real results - Let our team craft a tailored solution.',
        btn1Label: 'Connect Us ↗',
        btn1Href: '#footer-consultation',
        btn2Label: 'Get a free consultation ↗',
        btn2Href: '/contact',
      },
    ],
  },
  {
    "title": "AlcoEaze",
    "slug": "building-a-high-converting-shopify-store-for-a-fast-growing-wellness-brand",
    "caseStudyLayout": "layout_2",
    "pageType": "standard",
    "isHomepage": false,
    "order": 25,
    "seo": {
      "metaTitle": "AlcoEaze Case Study | Walstar Technologies",
      "metaDescription": "Building scalable e-commerce experiences optimized for customer acquisition and retention."
    },
    "sections": [
      {
        "__component": "sections.hero",
        "variant": "compact",
        "chip": "CASE STUDY",
        "headlinePrefix": "AlcoEaze",
        "headlineSerif": "Case Study",
        "headlineSuffix": "",
        "description": "",
        "primaryCtaLabel": "",
        "primaryCtaHref": "",
        "secondaryCtaLabel": "",
        "secondaryCtaHref": ""
      },
      {
        "__component": "sections.svc-intro",
        "pill": "CASE STUDY OVERVIEW",
        "headingPrefix": "Digital Solution for",
        "headingSerif": "AlcoEaze",
        "headingSuffix": "",
        "description": "Building scalable e-commerce experiences optimized for customer acquisition and retention.",
        "ctaLabel": "Visit the website ↗",
        "ctaHref": "#footer-consultation",
        "metaItems": [
          {
            "title": "INDUSTRY",
            "description": "Health & Wellness"
          },
          {
            "title": "REGION",
            "description": "United States"
          },
          {
            "title": "SERVICES",
            "description": "Shopify - CRO - E-Commerce"
          }
        ],
        "clientOverviewPill": "OVERVIEW",
        "clientOverviewHeadingPrefix": "Client",
        "clientOverviewHeadingSerif": "Overview",
        "clientOverviewCards": [
          {
            "icon": "heart",
            "title": "AlcoEaze",
            "description": "Building scalable e-commerce experiences optimized for customer acquisition and retention."
          },
          {
            "icon": "globe",
            "title": "Shopify - CRO - E-Commerce",
            "description": "Delivered a tailored digital solution focused on performance, usability, and measurable business growth."
          }
        ]
      },
      {
        "__component": "sections.svc-capabilities",
        "gridColumns": "cols_2",
        "pill": "CHALLENGES",
        "headingPrefix": "The Problems Holding Back",
        "headingSerif": "Growth",
        "showCardCta": false,
        "capabilityItems": [
          {
            "icon": "briefcase",
            "title": "Business Challenges",
            "description": "Many visitors were unfamiliar with recovery gummies and needed clear explanations about how the product works, its ingredients, and its benefits."
          }
        ]
      },
      {
        "__component": "sections.svc-capabilities",
        "gridColumns": "cols_3",
        "pill": "SERVICES WE DELIVERED",
        "headingPrefix": "Our",
        "headingSerif": "Services",
        "showCardCta": false,
        "capabilityItems": [
          {
            "icon": "layout",
            "title": "Custom Shopify Store Development",
            "description": ""
          },
          {
            "icon": "palette",
            "title": "Conversion Rate Optimization (CRO)",
            "description": ""
          },
          {
            "icon": "target",
            "title": "Mobile-First Responsive Development",
            "description": ""
          },
          {
            "icon": "search",
            "title": "Speed & Performance Optimization",
            "description": ""
          }
        ]
      },
      {
        "__component": "sections.svc-approach-grid",
        "pill": "RESULTS",
        "headingPrefix": "The",
        "headingSerif": "Impact",
        "description": "Project outcomes described in the published case study.",
        "cards": [
          {
            "icon": "award",
            "title": "Strong Brand Positioning",
            "description": "Established a modern wellness brand presence through product storytelling and premium visual design."
          },
          {
            "icon": "shopping-cart",
            "title": "Improved Conversion Experience",
            "description": "Optimized product pages and subscription flows to create a smoother purchasing journey."
          },
          {
            "icon": "gauge",
            "title": "High-Performance Shopify Store",
            "description": "Delivered a fast, responsive, mobile-optimized shopping experience."
          },
          {
            "icon": "layers",
            "title": "Scalable E-Commerce Foundation",
            "description": "Built a flexible Shopify platform to support future product launches and marketing campaigns."
          }
        ]
      },
      {
        "__component": "sections.svc-cta",
        "pill": "LET'S TALK",
        "headingPrefix": "Let's Build Your",
        "headingSerif": "Digital Future",
        "description1": "Ready to elevate your digital presence and drive real results - Let our team craft a tailored solution.",
        "btn1Label": "Connect Us ↗",
        "btn1Href": "#footer-consultation",
        "btn2Label": "Get a free consultation ↗",
        "btn2Href": "/contact"
      }
    ]
  },
  {
    "title": "NAMA",
    "slug": "elevating-a-premium-activewear-brand-through-modern-e-commerce-experiences",
    "caseStudyLayout": "layout_2",
    "pageType": "standard",
    "isHomepage": false,
    "order": 26,
    "seo": {
      "metaTitle": "NAMA Case Study | Walstar Technologies",
      "metaDescription": "Building scalable, high-performance websites with modern design systems and flexible content management."
    },
    "sections": [
      {
        "__component": "sections.hero",
        "variant": "compact",
        "chip": "CASE STUDY",
        "headlinePrefix": "NAMA",
        "headlineSerif": "Case Study",
        "headlineSuffix": "",
        "description": "",
        "primaryCtaLabel": "",
        "primaryCtaHref": "",
        "secondaryCtaLabel": "",
        "secondaryCtaHref": ""
      },
      {
        "__component": "sections.svc-intro",
        "pill": "CASE STUDY OVERVIEW",
        "headingPrefix": "Digital Solution for",
        "headingSerif": "NAMA",
        "headingSuffix": "",
        "description": "Building scalable, high-performance websites with modern design systems and flexible content management.",
        "ctaLabel": "Visit the website ↗",
        "ctaHref": "#footer-consultation",
        "metaItems": [
          {
            "title": "INDUSTRY",
            "description": "Activewear & Fashion"
          },
          {
            "title": "REGION",
            "description": "Global"
          },
          {
            "title": "SERVICES",
            "description": "Shopify - UI/UX - E-Commerce"
          }
        ],
        "clientOverviewPill": "OVERVIEW",
        "clientOverviewHeadingPrefix": "Client",
        "clientOverviewHeadingSerif": "Overview",
        "clientOverviewCards": [
          {
            "icon": "heart",
            "title": "NAMA",
            "description": "Building scalable, high-performance websites with modern design systems and flexible content management."
          },
          {
            "icon": "globe",
            "title": "Shopify - UI/UX - E-Commerce",
            "description": "Delivered a tailored digital solution focused on performance, usability, and measurable business growth."
          }
        ]
      },
      {
        "__component": "sections.svc-capabilities",
        "gridColumns": "cols_3",
        "pill": "SERVICES WE DELIVERED",
        "headingPrefix": "Our",
        "headingSerif": "Services",
        "showCardCta": false,
        "capabilityItems": [
          {
            "icon": "layout",
            "title": "Shopify Store Development",
            "description": ""
          },
          {
            "icon": "palette",
            "title": "UX/UI Design Optimization",
            "description": ""
          },
          {
            "icon": "target",
            "title": "E-Commerce Conversion Optimization",
            "description": ""
          },
          {
            "icon": "search",
            "title": "Product Catalog Architecture",
            "description": ""
          },
          {
            "icon": "layers",
            "title": "Mobile Experience Enhancement",
            "description": ""
          },
          {
            "icon": "gauge",
            "title": "SEO & Organic Growth Strategy",
            "description": ""
          }
        ]
      },
      {
        "__component": "sections.svc-cta",
        "pill": "LET'S TALK",
        "headingPrefix": "Let's Build Your",
        "headingSerif": "Digital Future",
        "description1": "Ready to elevate your digital presence and drive real results - Let our team craft a tailored solution.",
        "btn1Label": "Connect Us ↗",
        "btn1Href": "#footer-consultation",
        "btn2Label": "Get a free consultation ↗",
        "btn2Href": "/contact"
      }
    ]
  },
  {
    "title": "Ever by X",
    "slug": "building-a-luxury-shopify-experience-for-a-global-fashion-brand",
    "caseStudyLayout": "layout_2",
    "pageType": "standard",
    "isHomepage": false,
    "order": 27,
    "seo": {
      "metaTitle": "Ever by X Case Study | Walstar Technologies",
      "metaDescription": "Building scalable and high-performing e-commerce stores optimized for fashion brands."
    },
    "sections": [
      {
        "__component": "sections.hero",
        "variant": "compact",
        "chip": "CASE STUDY",
        "headlinePrefix": "Ever by X",
        "headlineSerif": "Case Study",
        "headlineSuffix": "",
        "description": "",
        "primaryCtaLabel": "",
        "primaryCtaHref": "",
        "secondaryCtaLabel": "",
        "secondaryCtaHref": ""
      },
      {
        "__component": "sections.svc-intro",
        "pill": "CASE STUDY OVERVIEW",
        "headingPrefix": "Digital Solution for",
        "headingSerif": "Ever by X",
        "headingSuffix": "",
        "description": "Building scalable and high-performing e-commerce stores optimized for fashion brands.",
        "ctaLabel": "Visit the website ↗",
        "ctaHref": "#footer-consultation",
        "metaItems": [
          {
            "title": "INDUSTRY",
            "description": "Luxury Fashion"
          },
          {
            "title": "REGION",
            "description": "Global"
          },
          {
            "title": "SERVICES",
            "description": "Shopify Plus - Custom Theme - UI/UX"
          }
        ],
        "clientOverviewPill": "OVERVIEW",
        "clientOverviewHeadingPrefix": "Client",
        "clientOverviewHeadingSerif": "Overview",
        "clientOverviewCards": [
          {
            "icon": "heart",
            "title": "Ever by X",
            "description": "Building scalable and high-performing e-commerce stores optimized for fashion brands."
          },
          {
            "icon": "globe",
            "title": "Shopify Plus - Custom Theme - UI/UX",
            "description": "Delivered a tailored digital solution focused on performance, usability, and measurable business growth."
          }
        ]
      },
      {
        "__component": "sections.svc-capabilities",
        "gridColumns": "cols_2",
        "pill": "CHALLENGES",
        "headingPrefix": "The Problems Holding Back",
        "headingSerif": "Growth",
        "showCardCta": false,
        "capabilityItems": [
          {
            "icon": "briefcase",
            "title": "Business Challenges",
            "description": "The brand's multiwear garments offer numerous styling possibilities. The challenge was presenting these features clearly without overwhelming visitors."
          }
        ]
      },
      {
        "__component": "sections.svc-capabilities",
        "gridColumns": "cols_3",
        "pill": "SERVICES WE DELIVERED",
        "headingPrefix": "Our",
        "headingSerif": "Services",
        "showCardCta": false,
        "capabilityItems": [
          {
            "icon": "layout",
            "title": "Shopify Store Development",
            "description": ""
          },
          {
            "icon": "palette",
            "title": "Mobile-First Responsive Design",
            "description": ""
          },
          {
            "icon": "target",
            "title": "Shopify App Integration",
            "description": ""
          },
          {
            "icon": "search",
            "title": "Speed & Performance Optimization",
            "description": ""
          }
        ]
      },
      {
        "__component": "sections.svc-cta",
        "pill": "LET'S TALK",
        "headingPrefix": "Let's Build Your",
        "headingSerif": "Digital Future",
        "description1": "Ready to elevate your digital presence and drive real results - Let our team craft a tailored solution.",
        "btn1Label": "Connect Us ↗",
        "btn1Href": "#footer-consultation",
        "btn2Label": "Get a free consultation ↗",
        "btn2Href": "/contact"
      }
    ]
  },
  {
    "title": "AGE Defy",
    "slug": "building-a-premium-e-commerce-experience-for-a-modern-wellness-brand",
    "caseStudyLayout": "layout_2",
    "pageType": "standard",
    "isHomepage": false,
    "order": 28,
    "seo": {
      "metaTitle": "AGE Defy Case Study | Walstar Technologies",
      "metaDescription": "Building scalable e-commerce stores designed to maximize sales, performance, and customer experience."
    },
    "sections": [
      {
        "__component": "sections.hero",
        "variant": "compact",
        "chip": "CASE STUDY",
        "headlinePrefix": "AGE Defy",
        "headlineSerif": "Case Study",
        "headlineSuffix": "",
        "description": "",
        "primaryCtaLabel": "",
        "primaryCtaHref": "",
        "secondaryCtaLabel": "",
        "secondaryCtaHref": ""
      },
      {
        "__component": "sections.svc-intro",
        "pill": "CASE STUDY OVERVIEW",
        "headingPrefix": "Digital Solution for",
        "headingSerif": "AGE Defy",
        "headingSuffix": "",
        "description": "Premium Shopify store development for Shop Defy, with a focus on product presentation, conversion, and a streamlined shopping experience.",
        "ctaLabel": "Visit the website ↗",
        "ctaHref": "#footer-consultation",
        "metaItems": [
          {
            "title": "INDUSTRY",
            "description": "Wellness & Longevity"
          },
          {
            "title": "REGION",
            "description": "Global"
          },
          {
            "title": "SERVICES",
            "description": "Shopify - E-Commerce - Branding"
          }
        ],
        "clientOverviewPill": "OVERVIEW",
        "clientOverviewHeadingPrefix": "Client",
        "clientOverviewHeadingSerif": "Overview",
        "clientOverviewCards": [
          {
            "icon": "heart",
            "title": "AGE Defy",
            "description": "Building scalable e-commerce stores designed to maximize sales, performance, and customer experience."
          },
          {
            "icon": "globe",
            "title": "Shopify - E-Commerce - Branding",
            "description": "Delivered a tailored digital solution focused on performance, usability, and measurable business growth."
          }
        ]
      },
      {
        "__component": "sections.svc-capabilities",
        "gridColumns": "cols_2",
        "pill": "CHALLENGES",
        "headingPrefix": "The Problems Holding Back",
        "headingSerif": "Growth",
        "showCardCta": false,
        "capabilityItems": [
          {
            "icon": "briefcase",
            "title": "Business Challenges",
            "description": "The wellness and skincare industry is highly competitive. The website needed to establish credibility and clearly communicate product benefits to convert first-time visitors into customers."
          }
        ]
      },
      {
        "__component": "sections.svc-capabilities",
        "gridColumns": "cols_3",
        "pill": "SERVICES WE DELIVERED",
        "headingPrefix": "Our",
        "headingSerif": "Services",
        "showCardCta": false,
        "capabilityItems": [
          {
            "icon": "layout",
            "title": "Shopify Store Development",
            "description": ""
          },
          {
            "icon": "palette",
            "title": "Product Page Design & Optimization",
            "description": ""
          },
          {
            "icon": "target",
            "title": "Conversion Rate Optimization",
            "description": ""
          },
          {
            "icon": "search",
            "title": "Third-Party App Integration",
            "description": ""
          }
        ]
      },
      {
        "__component": "sections.svc-cta",
        "pill": "LET'S TALK",
        "headingPrefix": "Let's Build Your",
        "headingSerif": "Digital Future",
        "description1": "Ready to elevate your digital presence and drive real results - Let our team craft a tailored solution.",
        "btn1Label": "Connect Us ↗",
        "btn1Href": "#footer-consultation",
        "btn2Label": "Get a free consultation ↗",
        "btn2Href": "/contact"
      }
    ]
  },
  {
    "title": "Macwell",
    "slug": "building-a-premium-brand-presence-for-a-global-creative-agency",
    "caseStudyLayout": "layout_2",
    "pageType": "standard",
    "isHomepage": false,
    "order": 29,
    "seo": {
      "metaTitle": "Macwell Case Study | Walstar Technologies",
      "metaDescription": "Building scalable, high-performance websites with advanced CMS functionality and responsive design."
    },
    "sections": [
      {
        "__component": "sections.hero",
        "variant": "compact",
        "chip": "CASE STUDY",
        "headlinePrefix": "Macwell",
        "headlineSerif": "Case Study",
        "headlineSuffix": "",
        "description": "",
        "primaryCtaLabel": "",
        "primaryCtaHref": "",
        "secondaryCtaLabel": "",
        "secondaryCtaHref": ""
      },
      {
        "__component": "sections.svc-intro",
        "pill": "CASE STUDY OVERVIEW",
        "headingPrefix": "Digital Solution for",
        "headingSerif": "Macwell",
        "headingSuffix": "",
        "description": "Building scalable, high-performance websites with advanced CMS functionality and responsive design.",
        "ctaLabel": "Visit the website ↗",
        "ctaHref": "#footer-consultation",
        "metaItems": [
          {
            "title": "INDUSTRY",
            "description": "Creative Agency"
          },
          {
            "title": "REGION",
            "description": "Global"
          },
          {
            "title": "SERVICES",
            "description": "Web Design - WordPress - Performance"
          }
        ],
        "clientOverviewPill": "OVERVIEW",
        "clientOverviewHeadingPrefix": "Client",
        "clientOverviewHeadingSerif": "Overview",
        "clientOverviewCards": [
          {
            "icon": "heart",
            "title": "Macwell",
            "description": "Building scalable, high-performance websites with advanced CMS functionality and responsive design."
          },
          {
            "icon": "globe",
            "title": "Web Design - WordPress - Performance",
            "description": "Delivered a tailored digital solution focused on performance, usability, and measurable business growth."
          }
        ]
      },
      {
        "__component": "sections.svc-capabilities",
        "gridColumns": "cols_3",
        "pill": "SERVICES WE DELIVERED",
        "headingPrefix": "Our",
        "headingSerif": "Services",
        "showCardCta": false,
        "capabilityItems": [
          {
            "icon": "layout",
            "title": "Website Design & Development",
            "description": ""
          },
          {
            "icon": "palette",
            "title": "Premium UI/UX Design",
            "description": ""
          },
          {
            "icon": "target",
            "title": "SEO Foundation Setup",
            "description": ""
          },
          {
            "icon": "search",
            "title": "Conversion-Focused Landing Pages",
            "description": ""
          }
        ]
      },
      {
        "__component": "sections.svc-cta",
        "pill": "LET'S TALK",
        "headingPrefix": "Let's Build Your",
        "headingSerif": "Digital Future",
        "description1": "Ready to elevate your digital presence and drive real results - Let our team craft a tailored solution.",
        "btn1Label": "Connect Us ↗",
        "btn1Href": "#footer-consultation",
        "btn2Label": "Get a free consultation ↗",
        "btn2Href": "/contact"
      }
    ]
  },
  {
    "title": "Itinerary Insiders",
    "slug": "itinerary-insiders-travel-planning-itinerary-website",
    "caseStudyLayout": "layout_2",
    "pageType": "standard",
    "isHomepage": false,
    "order": 30,
    "seo": {
      "metaTitle": "Itinerary Insiders Case Study | Walstar Technologies",
      "metaDescription": "Developed a fast, modern, and visually immersive travel website using Framer's advanced design and development capabilities."
    },
    "sections": [
      {
        "__component": "sections.hero",
        "variant": "compact",
        "chip": "CASE STUDY",
        "headlinePrefix": "Itinerary Insiders",
        "headlineSerif": "Case Study",
        "headlineSuffix": "",
        "description": "",
        "primaryCtaLabel": "",
        "primaryCtaHref": "",
        "secondaryCtaLabel": "",
        "secondaryCtaHref": ""
      },
      {
        "__component": "sections.svc-intro",
        "pill": "CASE STUDY OVERVIEW",
        "headingPrefix": "Digital Solution for",
        "headingSerif": "Itinerary Insiders",
        "headingSuffix": "",
        "description": "Developed a fast, modern, and visually immersive travel website using Framer's advanced design and development capabilities.",
        "ctaLabel": "Visit the website ↗",
        "ctaHref": "#footer-consultation",
        "metaItems": [
          {
            "title": "INDUSTRY",
            "description": "Travel & Hospitality"
          },
          {
            "title": "REGION",
            "description": "Global"
          },
          {
            "title": "SERVICES",
            "description": "Web Development - UI/UX - CMS"
          }
        ],
        "clientOverviewPill": "OVERVIEW",
        "clientOverviewHeadingPrefix": "Client",
        "clientOverviewHeadingSerif": "Overview",
        "clientOverviewCards": [
          {
            "icon": "heart",
            "title": "Itinerary Insiders",
            "description": "Developed a fast, modern, and visually immersive travel website using Framer's advanced design and development capabilities."
          },
          {
            "icon": "globe",
            "title": "Web Development - UI/UX - CMS",
            "description": "Delivered a tailored digital solution focused on performance, usability, and measurable business growth."
          }
        ]
      },
      {
        "__component": "sections.svc-capabilities",
        "gridColumns": "cols_3",
        "pill": "SERVICES WE DELIVERED",
        "headingPrefix": "Our",
        "headingSerif": "Services",
        "showCardCta": false,
        "capabilityItems": [
          {
            "icon": "layout",
            "title": "Travel Website Design",
            "description": ""
          },
          {
            "icon": "palette",
            "title": "Framer Website Development",
            "description": ""
          },
          {
            "icon": "target",
            "title": "CMS Implementation",
            "description": ""
          },
          {
            "icon": "search",
            "title": "SEO Optimization",
            "description": ""
          },
          {
            "icon": "layers",
            "title": "Performance Optimization",
            "description": ""
          },
          {
            "icon": "gauge",
            "title": "Responsive UI/UX Design",
            "description": ""
          }
        ]
      },
      {
        "__component": "sections.svc-cta",
        "pill": "LET'S TALK",
        "headingPrefix": "Let's Build Your",
        "headingSerif": "Digital Future",
        "description1": "Ready to elevate your digital presence and drive real results - Let our team craft a tailored solution.",
        "btn1Label": "Connect Us ↗",
        "btn1Href": "#footer-consultation",
        "btn2Label": "Get a free consultation ↗",
        "btn2Href": "/contact"
      }
    ]
  },
  {
    "title": "Onhand Solution",
    "slug": "onhand-solution-business-digitalization-website",
    "caseStudyLayout": "layout_2",
    "pageType": "standard",
    "isHomepage": false,
    "order": 31,
    "seo": {
      "metaTitle": "Onhand Solution Case Study | Walstar Technologies",
      "metaDescription": "Built a modern, responsive, and high-performance website using Framer with optimized layouts and interactive components."
    },
    "sections": [
      {
        "__component": "sections.hero",
        "variant": "compact",
        "chip": "CASE STUDY",
        "headlinePrefix": "Onhand Solution",
        "headlineSerif": "Case Study",
        "headlineSuffix": "",
        "description": "",
        "primaryCtaLabel": "",
        "primaryCtaHref": "",
        "secondaryCtaLabel": "",
        "secondaryCtaHref": ""
      },
      {
        "__component": "sections.svc-intro",
        "pill": "CASE STUDY OVERVIEW",
        "headingPrefix": "Digital Solution for",
        "headingSerif": "Onhand Solution",
        "headingSuffix": "",
        "description": "Built a modern, responsive, and high-performance website using Framer with optimized layouts and interactive components.",
        "ctaLabel": "Visit the website ↗",
        "ctaHref": "#footer-consultation",
        "metaItems": [
          {
            "title": "INDUSTRY",
            "description": "Business Services"
          },
          {
            "title": "REGION",
            "description": "Global"
          },
          {
            "title": "SERVICES",
            "description": "Web Development - Digitalization"
          }
        ],
        "clientOverviewPill": "OVERVIEW",
        "clientOverviewHeadingPrefix": "Client",
        "clientOverviewHeadingSerif": "Overview",
        "clientOverviewCards": [
          {
            "icon": "heart",
            "title": "Onhand Solution",
            "description": "Built a modern, responsive, and high-performance website using Framer with optimized layouts and interactive components."
          },
          {
            "icon": "globe",
            "title": "Web Development - Digitalization",
            "description": "Delivered a tailored digital solution focused on performance, usability, and measurable business growth."
          }
        ]
      },
      {
        "__component": "sections.svc-capabilities",
        "gridColumns": "cols_3",
        "pill": "SERVICES WE DELIVERED",
        "headingPrefix": "Our",
        "headingSerif": "Services",
        "showCardCta": false,
        "capabilityItems": [
          {
            "icon": "layout",
            "title": "Framer Website Development",
            "description": ""
          },
          {
            "icon": "palette",
            "title": "Responsive Website Design",
            "description": ""
          },
          {
            "icon": "target",
            "title": "SEO Optimization",
            "description": ""
          },
          {
            "icon": "search",
            "title": "CMS Implementation",
            "description": ""
          },
          {
            "icon": "layers",
            "title": "Performance Optimization",
            "description": ""
          }
        ]
      },
      {
        "__component": "sections.svc-cta",
        "pill": "LET'S TALK",
        "headingPrefix": "Let's Build Your",
        "headingSerif": "Digital Future",
        "description1": "Ready to elevate your digital presence and drive real results - Let our team craft a tailored solution.",
        "btn1Label": "Connect Us ↗",
        "btn1Href": "#footer-consultation",
        "btn2Label": "Get a free consultation ↗",
        "btn2Href": "/contact"
      }
    ]
  },
  {
    "title": "Ezyrack",
    "slug": "building-a-modern-e-commerce-experience-for-modular-storage-solutions",
    "caseStudyLayout": "layout_2",
    "pageType": "standard",
    "isHomepage": false,
    "order": 32,
    "seo": {
      "metaTitle": "Ezyrack Case Study | Walstar Technologies",
      "metaDescription": "Building scalable, high-performance websites with responsive layouts and advanced content management capabilities."
    },
    "sections": [
      {
        "__component": "sections.hero",
        "variant": "compact",
        "chip": "CASE STUDY",
        "headlinePrefix": "Ezyrack",
        "headlineSerif": "Case Study",
        "headlineSuffix": "",
        "description": "",
        "primaryCtaLabel": "",
        "primaryCtaHref": "",
        "secondaryCtaLabel": "",
        "secondaryCtaHref": ""
      },
      {
        "__component": "sections.svc-intro",
        "pill": "CASE STUDY OVERVIEW",
        "headingPrefix": "Digital Solution for",
        "headingSerif": "Ezyrack",
        "headingSuffix": "",
        "description": "Building scalable, high-performance websites with responsive layouts and advanced content management capabilities.",
        "ctaLabel": "Visit the website ↗",
        "ctaHref": "#footer-consultation",
        "metaItems": [
          {
            "title": "INDUSTRY",
            "description": "Home & Storage"
          },
          {
            "title": "REGION",
            "description": "Australia"
          },
          {
            "title": "SERVICES",
            "description": "Shopify - E-Commerce - UI/UX"
          }
        ],
        "clientOverviewPill": "OVERVIEW",
        "clientOverviewHeadingPrefix": "Client",
        "clientOverviewHeadingSerif": "Overview",
        "clientOverviewCards": [
          {
            "icon": "heart",
            "title": "Ezyrack",
            "description": "Building scalable, high-performance websites with responsive layouts and advanced content management capabilities."
          },
          {
            "icon": "globe",
            "title": "Shopify - E-Commerce - UI/UX",
            "description": "Delivered a tailored digital solution focused on performance, usability, and measurable business growth."
          }
        ]
      },
      {
        "__component": "sections.svc-capabilities",
        "gridColumns": "cols_3",
        "pill": "SERVICES WE DELIVERED",
        "headingPrefix": "Our",
        "headingSerif": "Services",
        "showCardCta": false,
        "capabilityItems": [
          {
            "icon": "layout",
            "title": "E-Commerce Website Development",
            "description": ""
          },
          {
            "icon": "palette",
            "title": "UI/UX Design & Conversion Optimization",
            "description": ""
          },
          {
            "icon": "target",
            "title": "CMS Architecture & Content Management",
            "description": ""
          },
          {
            "icon": "search",
            "title": "Analytics & Tracking Integration",
            "description": ""
          }
        ]
      },
      {
        "__component": "sections.svc-cta",
        "pill": "LET'S TALK",
        "headingPrefix": "Let's Build Your",
        "headingSerif": "Digital Future",
        "description1": "Ready to elevate your digital presence and drive real results - Let our team craft a tailored solution.",
        "btn1Label": "Connect Us ↗",
        "btn1Href": "#footer-consultation",
        "btn2Label": "Get a free consultation ↗",
        "btn2Href": "/contact"
      }
    ]
  },
  {
    "title": "SIRO",
    "slug": "siro-strategic-growth-advisory-website",
    "caseStudyLayout": "layout_2",
    "pageType": "standard",
    "isHomepage": false,
    "order": 33,
    "seo": {
      "metaTitle": "SIRO Case Study | Walstar Technologies",
      "metaDescription": "Designed and developed a modern, high-performance website using Framer, enabling rapid deployment, responsive layouts, and seamless user experiences across all devices."
    },
    "sections": [
      {
        "__component": "sections.hero",
        "variant": "compact",
        "chip": "CASE STUDY",
        "headlinePrefix": "SIRO",
        "headlineSerif": "Case Study",
        "headlineSuffix": "",
        "description": "",
        "primaryCtaLabel": "",
        "primaryCtaHref": "",
        "secondaryCtaLabel": "",
        "secondaryCtaHref": ""
      },
      {
        "__component": "sections.svc-intro",
        "pill": "CASE STUDY OVERVIEW",
        "headingPrefix": "Digital Solution for",
        "headingSerif": "SIRO",
        "headingSuffix": "",
        "description": "Designed and developed a modern, high-performance website using Framer, enabling rapid deployment, responsive layouts, and seamless user experiences across all devices.",
        "ctaLabel": "Visit the website ↗",
        "ctaHref": "#footer-consultation",
        "metaItems": [
          {
            "title": "INDUSTRY",
            "description": "Consulting & Advisory"
          },
          {
            "title": "REGION",
            "description": "Global"
          },
          {
            "title": "SERVICES",
            "description": "Web Design - Strategy - Development"
          }
        ],
        "clientOverviewPill": "OVERVIEW",
        "clientOverviewHeadingPrefix": "Client",
        "clientOverviewHeadingSerif": "Overview",
        "clientOverviewCards": [
          {
            "icon": "heart",
            "title": "SIRO",
            "description": "Designed and developed a modern, high-performance website using Framer, enabling rapid deployment, responsive layouts, and seamless user experiences across all devices."
          },
          {
            "icon": "globe",
            "title": "Web Design - Strategy - Development",
            "description": "Delivered a tailored digital solution focused on performance, usability, and measurable business growth."
          }
        ]
      },
      {
        "__component": "sections.svc-cta",
        "pill": "LET'S TALK",
        "headingPrefix": "Let's Build Your",
        "headingSerif": "Digital Future",
        "description1": "Ready to elevate your digital presence and drive real results - Let our team craft a tailored solution.",
        "btn1Label": "Connect Us ↗",
        "btn1Href": "#footer-consultation",
        "btn2Label": "Get a free consultation ↗",
        "btn2Href": "/contact"
      }
    ]
  },
  {
    "title": "AI Fitness Coaching Platform",
    "slug": "ai-fitness-coaching-platform-transforming-personal-training-with-smart-technology",
    "caseStudyLayout": "layout_2",
    "pageType": "standard",
    "isHomepage": false,
    "order": 34,
    "seo": {
      "metaTitle": "AI Fitness Coaching Platform Case Study | Walstar Technologies",
      "metaDescription": "Building scalable, high-performance websites with modern design systems and flexible content management."
    },
    "sections": [
      {
        "__component": "sections.hero",
        "variant": "compact",
        "chip": "CASE STUDY",
        "headlinePrefix": "AI Fitness Coaching Platform",
        "headlineSerif": "Case Study",
        "headlineSuffix": "",
        "description": "",
        "primaryCtaLabel": "",
        "primaryCtaHref": "",
        "secondaryCtaLabel": "",
        "secondaryCtaHref": ""
      },
      {
        "__component": "sections.svc-intro",
        "pill": "CASE STUDY OVERVIEW",
        "headingPrefix": "Digital Solution for",
        "headingSerif": "AI Fitness Coaching Platform",
        "headingSuffix": "",
        "description": "Building scalable, high-performance websites with modern design systems and flexible content management.",
        "ctaLabel": "Visit the website ↗",
        "ctaHref": "#footer-consultation",
        "metaItems": [
          {
            "title": "INDUSTRY",
            "description": "Fitness & AI"
          },
          {
            "title": "REGION",
            "description": "Global"
          },
          {
            "title": "SERVICES",
            "description": "Web Platform - AI Integration - UI/UX"
          }
        ],
        "clientOverviewPill": "OVERVIEW",
        "clientOverviewHeadingPrefix": "Client",
        "clientOverviewHeadingSerif": "Overview",
        "clientOverviewCards": [
          {
            "icon": "heart",
            "title": "AI Fitness Coaching Platform",
            "description": "Building scalable, high-performance websites with modern design systems and flexible content management."
          },
          {
            "icon": "globe",
            "title": "Web Platform - AI Integration - UI/UX",
            "description": "Delivered a tailored digital solution focused on performance, usability, and measurable business growth."
          }
        ]
      },
      {
        "__component": "sections.svc-capabilities",
        "gridColumns": "cols_3",
        "pill": "SERVICES WE DELIVERED",
        "headingPrefix": "Our",
        "headingSerif": "Services",
        "showCardCta": false,
        "capabilityItems": [
          {
            "icon": "layout",
            "title": "Website Design & Development",
            "description": ""
          },
          {
            "icon": "palette",
            "title": "UI/UX Design & User Journey Optimization",
            "description": ""
          },
          {
            "icon": "target",
            "title": "SEO Optimization (On-Page SEO Setup)",
            "description": ""
          },
          {
            "icon": "search",
            "title": "Analytics & Tracking Integration",
            "description": ""
          }
        ]
      },
      {
        "__component": "sections.svc-cta",
        "pill": "LET'S TALK",
        "headingPrefix": "Let's Build Your",
        "headingSerif": "Digital Future",
        "description1": "Ready to elevate your digital presence and drive real results - Let our team craft a tailored solution.",
        "btn1Label": "Connect Us ↗",
        "btn1Href": "#footer-consultation",
        "btn2Label": "Get a free consultation ↗",
        "btn2Href": "/contact"
      }
    ]
  },
  {
    "title": "Konduskar Kia",
    "slug": "fast-website-delivery-building-online-presence-for-family-business",
    "caseStudyLayout": "layout_2",
    "pageType": "standard",
    "isHomepage": false,
    "order": 35,
    "seo": {
      "metaTitle": "Konduskar Kia Case Study | Walstar Technologies",
      "metaDescription": "Building custom, scalable WordPress websites tailored to business needs."
    },
    "sections": [
      {
        "__component": "sections.hero",
        "variant": "compact",
        "chip": "CASE STUDY",
        "headlinePrefix": "Konduskar Kia",
        "headlineSerif": "Case Study",
        "headlineSuffix": "",
        "description": "",
        "primaryCtaLabel": "",
        "primaryCtaHref": "",
        "secondaryCtaLabel": "",
        "secondaryCtaHref": ""
      },
      {
        "__component": "sections.svc-intro",
        "pill": "CASE STUDY OVERVIEW",
        "headingPrefix": "Digital Solution for",
        "headingSerif": "Konduskar Kia",
        "headingSuffix": "",
        "description": "Building custom, scalable WordPress websites tailored to business needs.",
        "ctaLabel": "Visit the website ↗",
        "ctaHref": "#footer-consultation",
        "metaItems": [
          {
            "title": "INDUSTRY",
            "description": "Automotive"
          },
          {
            "title": "REGION",
            "description": "India"
          },
          {
            "title": "SERVICES",
            "description": "Web Development - Fast Delivery"
          }
        ],
        "clientOverviewPill": "OVERVIEW",
        "clientOverviewHeadingPrefix": "Client",
        "clientOverviewHeadingSerif": "Overview",
        "clientOverviewCards": [
          {
            "icon": "heart",
            "title": "Konduskar Kia",
            "description": "Building custom, scalable WordPress websites tailored to business needs."
          },
          {
            "icon": "globe",
            "title": "Web Development - Fast Delivery",
            "description": "Delivered a tailored digital solution focused on performance, usability, and measurable business growth."
          }
        ]
      },
      {
        "__component": "sections.svc-capabilities",
        "gridColumns": "cols_2",
        "pill": "CHALLENGES",
        "headingPrefix": "The Problems Holding Back",
        "headingSerif": "Growth",
        "showCardCta": false,
        "capabilityItems": [
          {
            "icon": "briefcase",
            "title": "Business Challenges",
            "description": "The client provided minimal content and no clear design direction or references. This made it difficult to establish a defined aesthetic and content layout upfront."
          }
        ]
      },
      {
        "__component": "sections.svc-capabilities",
        "gridColumns": "cols_3",
        "pill": "SERVICES WE DELIVERED",
        "headingPrefix": "Our",
        "headingSerif": "Services",
        "showCardCta": false,
        "capabilityItems": [
          {
            "icon": "layout",
            "title": "WordPress Website Development",
            "description": ""
          },
          {
            "icon": "palette",
            "title": "UI/UX Design using Elementor",
            "description": ""
          },
          {
            "icon": "target",
            "title": "SEO Optimization (On-page SEO setup)",
            "description": ""
          },
          {
            "icon": "search",
            "title": "Booking System Setup & Integration",
            "description": ""
          }
        ]
      },
      {
        "__component": "sections.svc-cta",
        "pill": "LET'S TALK",
        "headingPrefix": "Let's Build Your",
        "headingSerif": "Digital Future",
        "description1": "Ready to elevate your digital presence and drive real results - Let our team craft a tailored solution.",
        "btn1Label": "Connect Us ↗",
        "btn1Href": "#footer-consultation",
        "btn2Label": "Get a free consultation ↗",
        "btn2Href": "/contact"
      }
    ]
  },
  {
    "title": "Top Tutors Connect",
    "slug": "top-tutors-connect",
    "caseStudyLayout": "layout_2",
    "pageType": "standard",
    "isHomepage": false,
    "order": 36,
    "seo": {
      "metaTitle": "Top Tutors For Us Case Study | Walstar Technologies",
      "metaDescription": "The frontend delivers a responsive and interactive user experience with visually appealing designs and seamless navigation."
    },
    "sections": [
      {
        "__component": "sections.hero",
        "variant": "compact",
        "chip": "CASE STUDY",
        "headlinePrefix": "Top Tutors For Us",
        "headlineSerif": "Case Study",
        "headlineSuffix": "",
        "description": "",
        "primaryCtaLabel": "",
        "primaryCtaHref": "",
        "secondaryCtaLabel": "",
        "secondaryCtaHref": ""
      },
      {
        "__component": "sections.svc-intro",
        "pill": "CASE STUDY OVERVIEW",
        "headingPrefix": "Digital Solution for",
        "headingSerif": "Top Tutors Connect",
        "headingSuffix": "",
        "description": "A tutoring operations platform that streamlines tutor onboarding, matching, scheduling, communication, and performance tracking for schools and academic programs.",
        "ctaLabel": "Visit the website ↗",
        "ctaHref": "#footer-consultation",
        "metaItems": [
          {
            "title": "INDUSTRY",
            "description": "Education / Tutoring & Student Success"
          },
          {
            "title": "REGION",
            "description": "United States"
          },
          {
            "title": "SERVICES",
            "description": "Full-Stack Web Application | Matching | Scheduling | Analytics"
          }
        ],
        "clientOverviewPill": "OVERVIEW",
        "clientOverviewHeadingPrefix": "Client",
        "clientOverviewHeadingSerif": "Overview",
        "clientOverviewCards": [
          {
            "icon": "heart",
            "title": "Top Tutors Connect",
            "description": "The frontend delivers a responsive and interactive user experience with visually appealing designs and seamless navigation."
          },
          {
            "icon": "globe",
            "title": "Web Platform - Marketplace - UI/UX",
            "description": "Delivered a tailored digital solution focused on performance, usability, and measurable business growth."
          }
        ]
      },
      {
        "__component": "sections.svc-capabilities",
        "gridColumns": "cols_2",
        "pill": "CHALLENGES",
        "headingPrefix": "The Problems Holding Back",
        "headingSerif": "Growth",
        "showCardCta": false,
        "capabilityItems": [
          {
            "icon": "briefcase",
            "title": "Business Challenges",
            "description": "Tutoring programs often rely on spreadsheets, emails, and manual coordination to manage tutor assignments and schedules. As programs grow, managing students, tutors, and sessions becomes difficult and time-consuming."
          },
          {
            "icon": "settings",
            "title": "Technical Challenges",
            "description": "The platform required a smart matching engine based on subject expertise, availability, and program requirements. Recurring sessions, multiple time zones, notifications, and large school-program data imports also required a scalable architecture."
          }
        ]
      },
      {
        "__component": "sections.svc-capabilities",
        "gridColumns": "cols_3",
        "pill": "SERVICES WE DELIVERED",
        "headingPrefix": "Our",
        "headingSerif": "Services",
        "showCardCta": false,
        "capabilityItems": [
          {
            "icon": "layout",
            "title": "Full-stack web application development",
            "description": ""
          },
          {
            "icon": "palette",
            "title": "Intelligent tutor-student matching engine",
            "description": ""
          },
          {
            "icon": "target",
            "title": "Scheduling and availability management",
            "description": ""
          },
          {
            "icon": "search",
            "title": "Messaging and notification system",
            "description": ""
          },
          {
            "icon": "layers",
            "title": "Reporting and analytics dashboards",
            "description": ""
          },
          {
            "icon": "gauge",
            "title": "Bulk data import/export tools (CSV)",
            "description": ""
          },
          {
            "icon": "workflow",
            "title": "Cloud and AI integrations",
            "description": ""
          }
        ]
      },
      {
        "__component": "sections.svc-approach-grid",
        "pill": "TECHNOLOGIES & TOOLS",
        "headingPrefix": "Tools & ",
        "headingSerif": "Technologies",
        "description": "Technologies and working methods identified in the published case study.",
        "cards": [
          {
            "icon": "monitor",
            "title": "Frontend",
            "description": "Responsive and interactive user experience with seamless navigation."
          },
          {
            "icon": "server",
            "title": "Backend",
            "description": "Scalable server-side functionality for application workflows."
          },
          {
            "icon": "database",
            "title": "Database",
            "description": "Secure and organized storage of application data."
          },
          {
            "icon": "plug",
            "title": "Integrations",
            "description": "Connectivity for communication, automation, and external services."
          }
        ]
      },
      {
        "__component": "sections.svc-approach-grid",
        "pill": "RESULTS",
        "headingPrefix": "The",
        "headingSerif": "Impact",
        "description": "Project outcomes described in the published case study.",
        "cards": [
          {
            "icon": "workflow",
            "title": "Reduced Manual Coordination",
            "description": "Automated tutor-student matching reduced manual coordination."
          },
          {
            "icon": "calendar-check",
            "title": "Centralized Scheduling",
            "description": "Centralized scheduling and communication streamlined operations."
          },
          {
            "icon": "chart-no-axes-combined",
            "title": "Improved Program Visibility",
            "description": "Improved visibility into attendance, tutor performance, and program outcomes."
          },
          {
            "icon": "building-2",
            "title": "Scalable Platform",
            "description": "A scalable system designed to support large school and district deployments."
          }
        ]
      },
      {
        "__component": "sections.svc-cta",
        "pill": "LET'S TALK",
        "headingPrefix": "Let's Build Your",
        "headingSerif": "Digital Future",
        "description1": "Ready to elevate your digital presence and drive real results - Let our team craft a tailored solution.",
        "btn1Label": "Connect Us ↗",
        "btn1Href": "#footer-consultation",
        "btn2Label": "Get a free consultation ↗",
        "btn2Href": "/contact"
      }
    ]
  },
  {
    "title": "EcosTravel",
    "slug": "ecostravel-blog-website",
    "caseStudyLayout": "layout_2",
    "pageType": "standard",
    "isHomepage": false,
    "order": 37,
    "seo": {
      "metaTitle": "EcosTravel Case Study | Walstar Technologies",
      "metaDescription": "Building custom, scalable WordPress websites tailored to business needs."
    },
    "sections": [
      {
        "__component": "sections.hero",
        "variant": "compact",
        "chip": "CASE STUDY",
        "headlinePrefix": "EcosTravel",
        "headlineSerif": "Case Study",
        "headlineSuffix": "",
        "description": "",
        "primaryCtaLabel": "",
        "primaryCtaHref": "",
        "secondaryCtaLabel": "",
        "secondaryCtaHref": ""
      },
      {
        "__component": "sections.svc-intro",
        "pill": "CASE STUDY OVERVIEW",
        "headingPrefix": "Digital Solution for",
        "headingSerif": "EcosTravel",
        "headingSuffix": "",
        "description": "A travel blog platform designed to inspire readers with travel stories, photography, and adventure content through a modern, clean, and user-friendly website.",
        "ctaLabel": "Visit the website ↗",
        "ctaHref": "#footer-consultation",
        "metaItems": [
          {
            "title": "INDUSTRY",
            "description": "Travel"
          },
          {
            "title": "REGION",
            "description": "India"
          },
          {
            "title": "SERVICES",
            "description": "WordPress Development | Web Design | SEO | Page Speed Optimization"
          }
        ],
        "clientOverviewPill": "OVERVIEW",
        "clientOverviewHeadingPrefix": "Client",
        "clientOverviewHeadingSerif": "Overview",
        "clientOverviewCards": [
          {
            "icon": "heart",
            "title": "EcosTravel",
            "description": "Building custom, scalable WordPress websites tailored to business needs."
          },
          {
            "icon": "globe",
            "title": "WordPress - Blog - SEO",
            "description": "Delivered a tailored digital solution focused on performance, usability, and measurable business growth."
          }
        ]
      },
      {
        "__component": "sections.svc-capabilities",
        "gridColumns": "cols_2",
        "pill": "CHALLENGES",
        "headingPrefix": "The Problems Holding Back",
        "headingSerif": "Growth",
        "showCardCta": false,
        "capabilityItems": [
          {
            "icon": "briefcase",
            "title": "Business Challenges",
            "description": "The client needed a visually engaging travel blog to showcase stories and photography while keeping the reading experience clean and organized."
          },
          {
            "icon": "settings",
            "title": "Technical Challenges",
            "description": "The site needed to combine elements from three reference websites into one cohesive experience while maintaining performance, usability, and scalability."
          }
        ]
      },
      {
        "__component": "sections.svc-capabilities",
        "gridColumns": "cols_3",
        "pill": "SERVICES WE DELIVERED",
        "headingPrefix": "Our",
        "headingSerif": "Services",
        "showCardCta": false,
        "capabilityItems": [
          {
            "icon": "layout",
            "title": "WordPress Development",
            "description": ""
          },
          {
            "icon": "palette",
            "title": "Web Design",
            "description": ""
          },
          {
            "icon": "target",
            "title": "SEO Optimization",
            "description": ""
          },
          {
            "icon": "search",
            "title": "Page Speed Optimization",
            "description": ""
          }
        ]
      },
      {
        "__component": "sections.svc-approach-grid",
        "pill": "TECHNOLOGIES & TOOLS",
        "headingPrefix": "Tools & ",
        "headingSerif": "Technologies",
        "description": "Technologies and working methods identified in the published case study.",
        "cards": [
          {
            "icon": "wordpress",
            "title": "WordPress Developer",
            "description": "Building a custom, scalable WordPress website."
          },
          {
            "icon": "layout",
            "title": "Elementor",
            "description": "Creating responsive page layouts with Elementor."
          },
          {
            "icon": "database",
            "title": "ACF (Advanced Custom Fields)",
            "description": "Managing dynamic content with flexible custom fields."
          }
        ]
      },
      {
        "__component": "sections.svc-approach-grid",
        "pill": "RESULTS",
        "headingPrefix": "The",
        "headingSerif": "Impact",
        "description": "Project outcomes described in the published case study.",
        "cards": [
          {
            "icon": "clock",
            "title": "On-Time Delivery",
            "description": "The project was completed within the planned timeline."
          },
          {
            "icon": "heart",
            "title": "Client Satisfaction",
            "description": "The client was highly satisfied with the design and overall user experience."
          },
          {
            "icon": "gauge",
            "title": "Performance",
            "description": "Improved page speed and SEO readiness."
          }
        ]
      },
      {
        "__component": "sections.svc-cta",
        "pill": "LET'S TALK",
        "headingPrefix": "Let's Build Your",
        "headingSerif": "Digital Future",
        "description1": "Ready to elevate your digital presence and drive real results - Let our team craft a tailored solution.",
        "btn1Label": "Connect Us ↗",
        "btn1Href": "#footer-consultation",
        "btn2Label": "Get a free consultation ↗",
        "btn2Href": "/contact"
      }
    ]
  },
  {
    "title": "RoverDent",
    "slug": "roverdent",
    "caseStudyLayout": "layout_2",
    "pageType": "standard",
    "isHomepage": false,
    "order": 38,
    "seo": {
      "metaTitle": "RoverDent Case Study | Walstar Technologies"
    },
    "sections": [
      {
        "__component": "sections.hero",
        "variant": "compact",
        "chip": "CASE STUDY",
        "headlinePrefix": "RoverDent",
        "headlineSerif": "Case Study",
        "headlineSuffix": "",
        "description": "",
        "primaryCtaLabel": "",
        "primaryCtaHref": "",
        "secondaryCtaLabel": "",
        "secondaryCtaHref": ""
      },
      {
        "__component": "sections.svc-intro",
        "pill": "CASE STUDY OVERVIEW",
        "headingPrefix": "Digital Solution for",
        "headingSerif": "RoverDent",
        "headingSuffix": "",
        "description": "An intelligent dental practice management platform that unifies patient engagement, insurance management, billing, and communication for U.S. dental clinics, including the Zoe AI assistant.",
        "ctaLabel": "Visit the website ↗",
        "ctaHref": "#footer-consultation",
        "metaItems": [
          {
            "title": "INDUSTRY",
            "description": "Dental Practice Management"
          },
          {
            "title": "REGION",
            "description": "North America, United States"
          },
          {
            "title": "SERVICES",
            "description": "Product UX Strategy | UI/UX Design | Workflow Automation"
          }
        ],
        "clientOverviewPill": "OVERVIEW",
        "clientOverviewHeadingPrefix": "Client",
        "clientOverviewHeadingSerif": "Overview",
        "clientOverviewCards": [
          {
            "icon": "heart",
            "title": "RoverDent"
          },
          {
            "icon": "globe",
            "title": "Web Development - E-Commerce",
            "description": "Delivered a tailored digital solution focused on performance, usability, and measurable business growth."
          }
        ]
      },
      {
        "__component": "sections.svc-capabilities",
        "gridColumns": "cols_2",
        "pill": "CHALLENGES",
        "headingPrefix": "The Problems Holding Back",
        "headingSerif": "Growth",
        "showCardCta": false,
        "capabilityItems": [
          {
            "icon": "briefcase",
            "title": "Business Challenges",
            "description": "Dental clinics often face low appointment confirmations, revenue leakage, disconnected tools for scheduling and billing, and limited real-time visibility into bookings, payments, and operational performance."
          },
          {
            "icon": "settings",
            "title": "Technical Challenges",
            "description": "The platform needed to unify SMS, voice AI, email, and web chat; handle complex dental insurance rules; and support role-based workflows and flexible patient intake forms."
          }
        ]
      },
      {
        "__component": "sections.svc-capabilities",
        "gridColumns": "cols_3",
        "pill": "SERVICES WE DELIVERED",
        "headingPrefix": "Our",
        "headingSerif": "Services",
        "showCardCta": false,
        "capabilityItems": [
          {
            "icon": "layout",
            "title": "Product UX strategy",
            "description": ""
          },
          {
            "icon": "palette",
            "title": "End-to-end UI/UX design",
            "description": ""
          },
          {
            "icon": "target",
            "title": "Design system creation",
            "description": ""
          },
          {
            "icon": "search",
            "title": "Workflow optimization for front desk teams",
            "description": ""
          },
          {
            "icon": "layers",
            "title": "AI chat & voice assistant experience design",
            "description": ""
          },
          {
            "icon": "gauge",
            "title": "Insurance and billing dashboards",
            "description": ""
          },
          {
            "icon": "workflow",
            "title": "Treatment plan financial visualization",
            "description": ""
          },
          {
            "icon": "chart-no-axes-combined",
            "title": "Follow-up automation with Kanban workflow",
            "description": ""
          },
          {
            "icon": "cloud",
            "title": "Analytics and KPI dashboard design",
            "description": ""
          }
        ]
      },
      {
        "__component": "sections.svc-approach-grid",
        "pill": "TECHNOLOGIES & TOOLS",
        "headingPrefix": "Tools & ",
        "headingSerif": "Technologies",
        "description": "Technologies and working methods identified in the published case study.",
        "cards": [
          {
            "icon": "figma",
            "title": "Design",
            "description": "Figma component-based design system, scalable UI grid, design tokens, and interactive prototypes."
          },
          {
            "icon": "workflow",
            "title": "Research & Strategy",
            "description": "Workflow mapping, role-based task analysis, and usability evaluation."
          },
          {
            "icon": "chart-no-axes-combined",
            "title": "Product Patterns",
            "description": "KPI dashboards, Kanban workflow pipelines, financial data visualization, and conversational AI interface."
          }
        ]
      },
      {
        "__component": "sections.svc-approach-grid",
        "pill": "RESULTS",
        "headingPrefix": "The",
        "headingSerif": "Impact",
        "description": "Project outcomes described in the published case study.",
        "cards": [
          {
            "icon": "calendar-check",
            "title": "Appointment Confirmations",
            "description": "32% increase in appointment confirmations."
          },
          {
            "icon": "workflow",
            "title": "Follow-Up Workload",
            "description": "45% reduction in manual follow-up workload."
          },
          {
            "icon": "trending-up",
            "title": "Treatment Plan Acceptance",
            "description": "28% increase in treatment plan acceptance."
          },
          {
            "icon": "clipboard-check",
            "title": "Pre-Visit Forms",
            "description": "22% increase in pre-visit form completion."
          }
        ]
      },
      {
        "__component": "sections.svc-cta",
        "pill": "LET'S TALK",
        "headingPrefix": "Let's Build Your",
        "headingSerif": "Digital Future",
        "description1": "Ready to elevate your digital presence and drive real results - Let our team craft a tailored solution.",
        "btn1Label": "Connect Us ↗",
        "btn1Href": "#footer-consultation",
        "btn2Label": "Get a free consultation ↗",
        "btn2Href": "/contact"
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

export const INITIAL_FOOTER = {
  name: 'Primary Footer',
  slug: 'primary-footer',
  isDefault: true,
  logoAccentText: 'TECHNOLOGIES PVT. LTD.',
  aboutText:
    'Results-driven digital agency building secure, scalable solutions for global businesses.',
  consultationShow: true,
  consultationTitle: 'Have Project in mind?',
  consultationSubtitle: "Let's create something great",
  consultationButtonLabel: 'Free Consultation',
  headlinePrefix: 'Build',
  headlineSerif: 'AI Products',
  headlineSuffix: 'that actually Ships.',
  ctaLabel: 'Contact Now',
  ctaRoute: '/contact',
  ctaOpenInNewTab: false,
  linkColumns: [
    {
      title: 'Company',
      links: [
        { label: 'Home', route: '/', openInNewTab: false },
        { label: 'About', route: '/about-us', openInNewTab: false },
        { label: 'Blog', route: '/#', openInNewTab: false },
        { label: 'Portfolio', route: '/#', openInNewTab: false },
      ],
    },
    {
      title: 'Explore',
      links: [
        { label: 'Services', route: '/services', openInNewTab: false },
        { label: 'Career', route: '/#', openInNewTab: false },
        { label: 'Contact', route: '/contact', openInNewTab: false },
        { label: 'Events & Programs', route: '/#', openInNewTab: false },
      ],
    },
  ],
  officeAddress:
    '2103/47 E, Rukmini Nagar, Front of Datta Mandir Kolhapur, Maharashtra 416005',
  officePhones: 'HR: +91 7775032331\nSales: +91 9665784568 | +1 617 610 1904',
  contactEmail: 'sales@walstartechnologies.com',
  socialLinks: [
    { platform: 'X', href: '#' },
    { platform: 'Instagram', href: '#' },
    { platform: 'Facebook', href: '#' },
  ],
  copyrightText:
    'Copyright  2026 All Rights Reserved, Terms of Use and Privacy Policy',
};
