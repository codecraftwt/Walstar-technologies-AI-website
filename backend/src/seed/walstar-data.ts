export const INITIAL_SITE_SETTING = {
  siteName: 'Walstar Technologies',
  logoAccentText: 'TECHNOLOGIES',
  footerLogoAccentText: 'TECHNOLOGIES PVT. LTD.',
  topbarEmail: 'sales@walstartechnologies.com',
  topbarPhone: '+91 9665764568',
  socialLinks: [
    { platform: 'LinkedIn', href: 'https://www.linkedin.com/company/walstar-technologies/' },
    { platform: 'X', href: 'https://x.com/Walstar_techno' },
    { platform: 'Facebook', href: 'https://www.facebook.com/walstartechnologies' },
    { platform: 'Instagram', href: 'https://www.instagram.com/walstar_technologies?srtk=NGxjcTFmNXhpeW5w' },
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
        ctaHref: '/case-studies',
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
          { icon: 'responsive-devices', title: 'Responsive experiences across supported devices' },
          { icon: 'gauge', title: 'Performance-focused application development' },
          { icon: 'shield-lock', title: 'Secure authentication and data handling' },
          { icon: 'api-plug', title: 'API and third-party service integrations' },
          { icon: 'layers', title: 'Scalable application architecture' },
          { icon: 'clipboard-check', title: 'Testing and quality assurance' },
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
          { icon: 'package', title: 'Product, inventory, and order management' },
          { icon: 'shopping-bag', title: 'Shopping cart and streamlined checkout' },
          { icon: 'users-group', title: 'Customer accounts and order tracking' },
          { icon: 'analytics-bars', title: 'Analytics and performance tracking' },
          { icon: 'layout-grid', title: 'User-friendly product catalogs and navigation' },
          { icon: 'shield-lock', title: 'Secure payment gateway integration' },
          { icon: 'shopping-cart', title: 'Shipping and delivery integrations' },
          { icon: 'search', title: 'Search engine-friendly store structure' },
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
          { icon: 'package', title: 'Well-structured product categories and variations' },
          { icon: 'shopping-bag', title: 'Product inventory and catalog management' },
          { icon: 'users-group', title: 'Engaging A+ Content and brand storytelling' },
          { icon: 'analytics-bars', title: 'Product feature highlights and comparison charts' },
          { icon: 'layout-grid', title: 'Professional Amazon Brand Store design' },
          { icon: 'shield-lock', title: 'Consistent brand messaging and visual identity' },
          { icon: 'shopping-cart', title: 'Product image and content optimization' },
          { icon: 'search', title: 'Listing updates and catalog corrections' },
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
    "title": "Rapid Recovery Clinic  Local Growth Campaign",
    "slug": "rapid-recovery-clinic",
    "caseStudyLayout": "layout_2",
    "pageType": "standard",
    "isHomepage": false,
    "order": 18,
    "seo": {
      "metaTitle": "Rapid Recovery Clinic Case Study | Walstar Technologies",
      "metaDescription": "Dominating Google Maps for a Physiotherapy & Recovery Clinic in Australia."
    },
    "sections": [
      {
        "__component": "sections.hero",
        "variant": "compact",
        "chip": "CASE STUDY",
        "headlinePrefix": "Rapid Recovery Clinic\n",
        "headlineSerif": "Local Growth Campaign",
        "headlineSuffix": "",
        "description": "",
        "primaryCtaLabel": "",
        "primaryCtaHref": "",
        "secondaryCtaLabel": "",
        "secondaryCtaHref": ""
      },
      {
        "__component": "sections.cs-overview",
        "pill": "LOCAL SEO CASE STUDY",
        "headingPrefix": "Dominating Google Maps for a\n",
        "headingSerif": "Physiotherapy & Recovery\n",
        "headingSuffix": "Clinic in Australia",
        "description": "Most businesses lose time and leads to the same problems: slow replies, repeated manual tasks, scattered data and processes that depend on one person. AI can fix much of this, but only when it is built around how your business actually runs.",
        "ctaLabel": "Visit the website ↗",
        "ctaHref": "#footer-consultation",
        "metaItems": [
          {
            "label": "INDUSTRY",
            "value": "Medical  Physiotherapy & Recovery"
          },
          {
            "label": "REGION",
            "value": "Australia"
          },
          {
            "label": "SERVICES",
            "value": "SEO  Local SEO  GMB  Blog Writing"
          },
          {
            "label": "CLIENT SINCE",
            "value": "3 Months"
          }
        ],
        "clientOverviewCards": [
          {
            "title": "Recovery & Wellness Care",
            "description": "Rapid Recovery Clinic is a healthcare center offering physiotherapy, recovery treatments, and wellness services across multiple Australian locations."
          },
          {
            "title": "Local SEO & Google Maps Visibility",
            "description": "Their growth depends heavily on local search visibility especially rankings in the Google Maps Local Pack to attract nearby patients searching for treatment."
          }
        ]
      },
      {
        "__component": "sections.cs-challenges",
        "pill": "CHALLENGES",
        "headingPrefix": "The Problems Holding\nBack ",
        "headingSerif": "Local Visibility",
        "businessChallenges": [
          {
            "title": "Low visibility in Google Maps and local search results",
            "description": ""
          },
          {
            "title": "Difficulty attracting nearby patients to the clinics",
            "description": ""
          },
          {
            "title": "Strong competition from established local clinics",
            "description": ""
          },
          {
            "title": "Limited inbound leads from organic traffic",
            "description": ""
          }
        ],
        "technicalChallenges": [
          {
            "title": "Poorly optimized Google Business Profile",
            "description": ""
          },
          {
            "title": "Inconsistent NAP (Name, Address, Phone) across the web",
            "description": ""
          },
          {
            "title": "Weak local SEO signals  reviews and citations",
            "description": ""
          },
          {
            "title": "Service pages not optimized for local search intent",
            "description": ""
          }
        ]
      },
      {
        "__component": "sections.cs-solution",
        "pill": "SOLUTION",
        "headingPrefix": "Built Around Google's\nLocal ",
        "headingSerif": "Ranking Factors",
        "steps": [
          {
            "number": "01",
            "title": "Google Business Profile\nOptimization",
            "description": "Updated services, categories & descriptions; regular posts and updates to keep the profile active."
          },
          {
            "number": "02",
            "title": "Local Keyword\nTargeting",
            "description": "Targeted \"physiotherapy near me\" and location-based service keywords across pages."
          },
          {
            "number": "03",
            "title": "Citations & NAP\nConsistency",
            "description": "Fixed Name, Address, Phone across directories and listed the clinic on relevant local platforms."
          },
          {
            "number": "04",
            "title": "On-Page SEO\nImprovements",
            "description": "Optimized titles, meta descriptions and headings; strengthened internal linking structure."
          },
          {
            "number": "05",
            "title": "Review\nStrategy",
            "description": "Systematically grew customer reviews to build trust signals and lift Map Pack rankings."
          },
          {
            "number": "06",
            "title": "Content & Blog\nWriting",
            "description": "Published locally relevant content to support service pages and local intent."
          }
        ]
      },
      {
        "__component": "sections.cs-capabilities",
        "pill": "KEY CAPABILITIES",
        "headingPrefix": "What the Campaign ",
        "headingSerif": "Covers",
        "description": "Rapid Recovery Clinic's SEO strategy focuses on strengthening local search visibility, improving rankings for treatment and pain-related searches, increasing qualified organic traffic, and building a stronger digital presence across its Healesville, Seville, and Ferntree Gully clinics.",
        "items": [
          {
            "title": "Local SEO and organic traffic growth",
            "description": ""
          },
          {
            "title": "Location-based keyword visibility improvement",
            "description": ""
          },
          {
            "title": "Keyword research and search-intent optimization",
            "description": ""
          },
          {
            "title": "Technical SEO and on-page optimization",
            "description": ""
          },
          {
            "title": "Service and treatment page optimization",
            "description": ""
          },
          {
            "title": "Educational content and blog strategy",
            "description": ""
          },
          {
            "title": "Local landing page optimization",
            "description": ""
          },
          {
            "title": "Topical authority development",
            "description": ""
          }
        ]
      },
      {
        "__component": "sections.svc-cta",
        "pill": "LET'S TALK",
        "headingPrefix": "Let's Build Your ",
        "headingSerif": "Digital Future",
        "description1": "Whether you need a high-performance website, a scalable mobile application, or a complete digital marketing strategy, Walstar Technologies is ready to help.",
        "btn1Label": "Connect Us ↗",
        "btn1Href": "#footer-consultation",
        "btn2Label": "More case studies",
        "btn2Href": "/#cases"
      }
    ]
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
    "title": "Steadfast Golf",
    "slug": "steadfast-golf",
    "caseStudyLayout": "layout_2",
    "pageType": "standard",
    "isHomepage": false,
    "order": 19,
    "seo": {
      "metaTitle": "Steadfast Golf Case Study | Walstar Technologies",
      "metaDescription": "From zero organic and AI visibility to a cited source in Google AI Overviews and ChatGPT, Gemini, Perplexity & Copilot."
    },
    "sections": [
      {
        "__component": "sections.hero",
        "variant": "compact",
        "chip": "AIO & AEO CASE STUDY",
        "headlinePrefix": "Steadfast Golf\n",
        "headlineSerif": "AI Search Visibility Program",
        "headlineSuffix": "",
        "description": "",
        "primaryCtaLabel": "",
        "primaryCtaHref": "",
        "secondaryCtaLabel": "",
        "secondaryCtaHref": ""
      },
      {
        "__component": "sections.cs-overview",
        "pill": "CLIENT OVERVIEW",
        "headingPrefix": "From Zero Organic & AI Visibility to\n",
        "headingSerif": "Cited AI Search Source",
        "headingSuffix": "",
        "description": "Steadfast Golf is an eCommerce brand focused on premium custom and carbon fiber golf shafts, enabling golfers to find the ideal driver, iron, and wedge shafts based on their individual swing characteristics.\nBefore making a purchase, golf enthusiasts conduct extensive research, comparing shaft materials, flex options, and performance specifications through Google and increasingly through AI-powered platforms such as ChatGPT and Gemini, often before visiting a brands website.",
        "ctaLabel": "Visit the website ↗",
        "ctaHref": "#footer-consultation",
        "metaItems": [
          {
            "label": "INDUSTRY",
            "value": "eCommerce  Custom Golf Shafts & Equipment"
          },
          {
            "label": "REGION",
            "value": "United States"
          },
          {
            "label": "SERVICES",
            "value": "SEO  Meta Ads  Google Ads"
          },
          {
            "label": "CLIENT SINCE",
            "value": "January 2026  starting from zero organic & AI presence"
          }
        ],
        "clientOverviewCards": [
          {
            "title": "Custom & Carbon Fiber Golf Shafts",
            "description": "Steadfast Golf is an eCommerce brand specializing in custom and carbon fiber golf shafts, helping golfers fit their driver, iron, and wedge shafts to their exact swing profile."
          },
          {
            "title": "AI & Search-Driven Buyer Research",
            "description": "Golf equipment shoppers research heavily before buyingcomparing shafts, flex ratings, and materials on Google and, increasingly, on AI tools like ChatGPT and Gemini before ever visiting a site."
          }
        ]
      },
      {
        "__component": "sections.cs-challenges",
        "pill": "CHALLENGES",
        "headingPrefix": "The Problems Holding\nBack ",
        "headingSerif": "Visibility",
        "businessChallenges": [
          {
            "title": "Build SEO & Organic Traffic",
            "description": ""
          },
          {
            "title": "Establish AI Search Presence",
            "description": ""
          }
        ],
        "technicalChallenges": [
          {
            "title": "Cut Meta Ads CPA",
            "description": "?"
          },
          {
            "title": "Stand Up a Profitable Google Ads Funnel",
            "description": ""
          }
        ]
      },
      {
        "__component": "sections.cs-solution",
        "pill": "SOLUTION & TECHNOLOGIES",
        "headingPrefix": "AIO, AEO & Paid ",
        "headingSerif": "Growth Execution",
        "steps": [
          {
            "number": "01",
            "title": "Content & Topical\nAuthority",
            "description": "A dedicated blog strategy built around real buyer questions carbon fiber shafts, flex, custom fitting — to earn rankings and establish Steadfast Golf as a trusted voice in the category."
          },
          {
            "number": "02",
            "title": "Answer Engine\nOptimization",
            "description": "Structuring that content answer-first writing, schema markup, and clear fact blocks so Google AI Overviews and AI chat tools can find it, trust it, and cite it directly."
          },
          {
            "number": "03",
            "title": "Ahrefs  Site Explorer\n& Brand Radar",
            "description": "Analyzed organic visibility, backlinks, competitors, and brand mentions across search and AI-driven platforms."
          },
          {
            "number": "04",
            "title": "Google Search\nConsole",
            "description": "Monitored search performance, indexing, keyword visibility, and technical SEO health."
          },
          {
            "number": "05",
            "title": "Schema / Structured\nData Markup",
            "description": "Implemented structured data to help search engines better understand and display website content."
          },
          {
            "number": "06",
            "title": "AI Overview & LLM\nCitation Tracking",
            "description": "Tracked brand visibility and citations across AI search results and large language model responses."
          }
        ]
      },
      {
        "__component": "sections.cs-results",
        "pill": "RESULTS",
        "headingPrefix": "Measurable Impact & ",
        "headingSerif": "Performance",
        "description": "Steadfast Golf progressed from zero organic and AI presence in January 2026 to a cited source across Google AI Overviews and leading LLMs.",
        "items": [
          {
            "value": "171",
            "label": "AI Overview Appearances",
            "description": "Steadfast Golf is now appearing across AI-powered search experiences, increasing the brand's visibility."
          },
          {
            "value": "815",
            "label": "Organic Traffic",
            "description": "A growing stream of organic visitors is discovering Steadfast Golf through relevant search queries."
          },
          {
            "value": "361",
            "label": "Organic Keywords",
            "description": "The website now ranks for hundreds of search terms related to golf shafts and custom fitting."
          },
          {
            "value": "455",
            "label": "Referring Domains",
            "description": "A strong backlink profile from hundreds of referring domains has helped strengthen Steadfast Golf's online authority."
          }
        ]
      },
      {
        "__component": "sections.cs-capabilities",
        "pill": "KEY CAPABILITIES",
        "headingPrefix": "What the Campaign ",
        "headingSerif": "Delivers",
        "description": "Steadfast Golf progressed from zero organic and AI presence in January 2026 to a cited source across Google AI Overviews and leading LLMs.",
        "items": [
          {
            "title": "Improve organic search visibility and keyword rankings.",
            "description": ""
          },
          {
            "title": "Create SEO-optimized blog content.",
            "description": ""
          },
          {
            "title": "Optimize content for AI-driven search platforms.",
            "description": ""
          },
          {
            "title": "Drive targeted traffic through Meta Ads.",
            "description": ""
          },
          {
            "title": "Generate leads and conversions through Google Ads.",
            "description": ""
          }
        ]
      },
      {
        "__component": "sections.svc-cta",
        "pill": "LET'S TALK",
        "headingPrefix": "Let's Build Your ",
        "headingSerif": "Digital Future",
        "description1": "Ready to grow your organic, AI search, and paid acquisition performance? Let our team craft a tailored strategy.",
        "btn1Label": "Connect Us ↗",
        "btn1Href": "#footer-consultation",
        "btn2Label": "Get a free consultation ↗",
        "btn2Href": "/contact"
      }
    ]
  },
{
    "title": "Terra Bella Flowers",
    "slug": "terra-bella-flowers",
    "caseStudyLayout": "layout_2",
    "pageType": "standard",
    "isHomepage": false,
    "order": 20,
    "seo": {
      "metaTitle": "Terra Bella Flowers Case Study | Walstar Technologies",
      "metaDescription": "Discover how Walstar Technologies transformed Terra Bella Flowers into a scalable, high-ROAS growth engine through a full-funnel Google Ads strategy."
    },
    "sections": [
      {
        "__component": "sections.hero",
        "variant": "compact",
        "chip": "CASE STUDY",
        "headlinePrefix": "Terra Bella Flowers\n",
        "headlineSerif": "Case Study",
        "headlineSuffix": "",
        "description": "Turning a floral gifting brand into a scalable, high-ROAS growth engine",
        "primaryCtaLabel": "",
        "primaryCtaHref": "",
        "secondaryCtaLabel": "",
        "secondaryCtaHref": ""
      },
      {
        "__component": "sections.cs-overview",
        "pill": "CASE STUDY OVERVIEW",
        "headingPrefix": "Terra Bella ",
        "headingSerif": "Flowers",
        "headingSuffix": "",
        "description": "  Terra Bella Flowers is an online floral brand offering premium flower arrangements for special occasions, including birthdays, anniversaries, and everyday gifting.\nThe Business primarily relies on paid advertising to attract customers and drive sales, particularly during seasonal and high-demand gifting periods such as Valentine's Day, birthdays, and anniversaries. Consequently, Google Ads serves as a key channel for generating website traffic, increasing purchases, and driving revenue.",
        "ctaLabel": "Visit the website ↗",
        "ctaHref": "#footer-consultation",
        "metaItems": [
          {
            "label": "INDUSTRY",
            "value": "eCommerce  Floral & Gifting"
          },
          {
            "label": "REGION",
            "value": "Global"
          },
          {
            "label": "SERVICES DELIVERED",
            "value": "Google Ads Strategy & Management"
          },
          {
            "label": "CLIENT SINCE",
            "value": "1 Year"
          }
        ],
        "clientOverviewCards": [
          {
            "title": "A Premium Floral Gifting Brand",
            "description": "Terra Bella Flowers is an online floral brand offering premium flower arrangements for gifting occasions from birthdays and anniversaries to everyday celebrations."
          },
          {
            "title": "Advertising-Driven Business",
            "description": "The business relies heavily on paid advertising to drive demand, especially during peak gifting seasons like Valentines Day, birthdays, and anniversaries making Google Ads performance a direct driver of revenue."
          }
        ]
      },
      {
        "__component": "sections.cs-challenges",
        "pill": "CHALLENGES",
        "headingPrefix": "The Challenges Behind ",
        "headingSerif": "Growth",
        "businessChallenges": [
          {
            "title": "Build a scalable ad funnel",
            "description": "Structured campaigns and ad groups that could grow with demand."
          },
          {
            "title": "Align ads with user intent",
            "description": "Matched messaging and offers to each stage of the buyer journey."
          },
          {
            "title": "Continuous testing",
            "description": "Ongoing experimentation across creatives and audience segments."
          },
          {
            "title": "Data-driven optimization",
            "description": "Weekly performance reviews guided every budget and bid decision."
          }
        ],
        "technicalChallenges": [
          {
            "title": "Inconsistent ROAS",
            "description": "Return on ad spend fluctuated sharply from week to week, making budget planning difficult."
          },
          {
            "title": "Rising Cost per Acquisition",
            "description": "CPA crept upward as competition for floral & gifting keywords intensified."
          },
          {
            "title": "No Structured Funnel",
            "description": "Campaigns targeted all users the same way, with no clear path from awareness to purchase."
          },
          {
            "title": "Limited Scalability",
            "description": "Without a repeatable structure, the account couldnt scale spend without eroding efficiency."
          }
        ]
      },
      {
        "__component": "sections.cs-solution",
        "pill": "SOLUTION & TECHNOLOGIES",
        "headingPrefix": "Full-Funnel Google Ads & ",
        "headingSerif": "Analytics Execution",
        "steps": [
          {
            "number": "01",
            "title": "Awareness",
            "description": "Built top-of-funnel campaigns to introduce Terra Bella Flowers to new floral gifting audiences."
          },
          {
            "number": "02",
            "title": "Consideration & Retargeting",
            "description": "Re-engaged browsers and cart abandoners with tailored messaging across gifting occasions."
          },
          {
            "number": "03",
            "title": "High-Intent Conversions",
            "description": "Captured ready-to-buy shoppers searching for premium flower arrangements and occasion gifting."
          },
          {
            "number": "04",
            "title": "Google Ads",
            "description": "Creating and optimizing targeted Google Ads campaigns to drive qualified traffic, leads, and conversions."
          },
          {
            "number": "05",
            "title": "Google Analytics",
            "description": "Tracking website performance, user behavior, traffic sources, and conversions using Google Analytics."
          },
          {
            "number": "06",
            "title": "Google Tag Manager",
            "description": "Managing tracking tags, events, and conversion scripts efficiently through Google Tag Manager without frequent code changes."
          }
        ]
      },
      {
        "__component": "sections.cs-results",
        "pill": "RESULTS",
        "headingPrefix": "Measurable Impact & ",
        "headingSerif": "Performance",
        "description": "By implementing a full-funnel Google Ads strategy, we transformed Terra Bella Flowers campaigns into a scalable, high-ROAS growth engine reducing costs while increasing revenue.",
        "items": [
          {
            "value": "$224",
            "label": "AD Spend",
            "description": "A highly optimized campaign structure allowed the brand to generate meaningful sales."
          },
          {
            "value": "5,378.80%",
            "label": "Actual ROAS",
            "description": "The campaigns produced an outstanding return on advertising investment, demonstrating the impact of stronger targeting."
          },
          {
            "value": "71",
            "label": "Purchases / Sales",
            "description": "The strategy successfully converted high-intent shoppers into paying customers, generating consistent purchase activity."
          },
          {
            "value": "$12K",
            "label": "Conversion Value",
            "description": "Optimized campaigns generated approximately $12,000 in attributed conversion value, turning a small advertising investment."
          }
        ]
      },
      {
        "__component": "sections.cs-capabilities",
        "pill": "KEY CAPABILITIES",
        "headingPrefix": "A Scalable, ",
        "headingSerif": "High-ROAS Growth Engine.",
        "description": "By implementing a full-funnel Google Ads strategy, we transformed Terra Bella Flowers' campaigns into a scalable, high-ROAS growth engine reducing costs while increasing revenue.",
        "items": [
          { "title": "Significant increase in purchase volume & sales", "description": "" },
          { "title": "Improved conversion value, last 6 months vs. previous", "description": "" },
          { "title": "Higher ROAS driven by structured funnel targeting", "description": "" },
          { "title": "Reduced Cost per Acquisition (CPA)", "description": "" },
          { "title": "More consistent, scalable performance month over month", "description": "" }
        ]
      },      {
        "__component": "sections.svc-cta",
        "pill": "LET'S TALK",
        "headingPrefix": "Let's Build Your ",
        "headingSerif": "Digital Future",
        "description1": "Whether you need a high-performance website, a scalable mobile application, or a complete digital marketing strategy, Walstar Technologies is ready to help.",
        "btn1Label": "Connect Us ↗",
        "btn1Href": "#footer-consultation",
        "btn2Label": "Get a free consultation ↗",
        "btn2Href": "/contact"
      }
    ]
  },

{
    "title": "Mirai Clinical Organic Growth",
    "slug": "mirai-clinical-organic-growth",
    "caseStudyLayout": "layout_2",
    "pageType": "standard",
    "isHomepage": false,
    "order": 21,
    "seo": {
      "metaTitle": "Mirai Clinical Organic Growth Case Study | Walstar Technologies",
      "metaDescription": "Mirai Clinicals SEO + AEO strategy helped strengthen organic search visibility, increase non-branded traffic, improve Google rankings, and build long-term digital authority through educational content and technical optimization."
    },
    "sections": [
      {
        "__component": "sections.hero",
        "variant": "compact",
        "chip": "CASE STUDY",
        "headlinePrefix": "Mirai Clinical Organic Growth\n",
        "headlineSerif": "Case Study",
        "headlineSuffix": "",
        "description": "eCommerce  Skincare & Wellness",
        "primaryCtaLabel": "",
        "primaryCtaHref": "",
        "secondaryCtaLabel": "",
        "secondaryCtaHref": ""
      },
      {
        "__component": "sections.cs-overview",
        "pill": "CASE STUDY OVERVIEW",
        "headingPrefix": "Mirai Clinical Organic Growth",
        "headingSerif": "",
        "headingSuffix": "",
        "description": "Aging is a privilege that not everyone gets to experience. Mirai Clinical (mr  ai) celebrates it by helping you feel fresh and confident.",
        "ctaLabel": "Visit the website ↗",
        "ctaHref": "https://miraiclinical.com/",
        "metaItems": [
          {
            "label": "PROJECT NAME",
            "value": "Mirai Clinical Organic Growth"
          },
          {
            "label": "REGION",
            "value": "Global"
          },
          {
            "label": "INDUSTRY",
            "value": "eCommerce (Skincare & Wellness)"
          },
          {
            "label": "PLATFORM USED",
            "value": "Ahrefs, Google Search Console, Google Analytics, Surfer SEO, Shopify, AEO Content Structuring"
          }
        ],
        "clientOverviewCards": [
          {
            "title": "Japanese-Inspired Skincare & Wellness",
            "description": "Mirai Clinical is a Japanese-inspired skincare and wellness brand focused on natural solutions for aging concerns, especially body odor (nonenal)."
          },
          {
            "title": "Premium Products & Educational Content",
            "description": "The brand combines premium products with educational content, making SEO and content marketing key growth channels."
          }
        ]
      },
      {
        "__component": "sections.cs-challenges",
        "pill": "CHALLENGES",
        "headingPrefix": "The Challenges Behind ",
        "headingSerif": "Organic Growth",
        "businessChallenges": [
          {
            "title": "Low visibility for non-branded skincare keywords",
            "description": ""
          },
          {
            "title": "Heavy reliance on paid traffic",
            "description": ""
          },
          {
            "title": "Low organic customer acquisition",
            "description": ""
          },
          {
            "title": "Limited authority in competitive skincare niches",
            "description": ""
          },
          {
            "title": "Need to build customer trust through educational content",
            "description": ""
          },
          {
            "title": "Increase organic visibility and qualified website traffic",
            "description": ""
          }
        ],
        "technicalChallenges": [
          {
            "title": "Poor rankings for relevant non-branded keywords",
            "description": ""
          },
          {
            "title": "Limited topical coverage across key skincare categories",
            "description": ""
          },
          {
            "title": "On-page SEO optimization gaps",
            "description": ""
          },
          {
            "title": "Weak internal linking and website content structure",
            "description": ""
          },
          {
            "title": "Technical SEO and crawlability improvements required",
            "description": ""
          },
          {
            "title": "Limited search-engine accessibility and indexation opportunities",
            "description": ""
          }
        ]
      },
      {
        "__component": "sections.cs-solution",
        "pill": "OUR SOLUTION",
        "headingPrefix": "A Combined ",
        "headingSerif": "SEO + AEO Strategy",
        "steps": [
          {
            "number": "01",
            "title": "Keyword Mapping",
            "description": "Keyword mapping for blogs + product pages."
          },
          {
            "number": "02",
            "title": "Intent Content",
            "description": "SEO blog content targeting search intent."
          },
          {
            "number": "03",
            "title": "AI Optimization",
            "description": "Optimization for featured snippets & AI answers."
          },
          {
            "number": "04",
            "title": "Conversational Content",
            "description": "FAQ-style and conversational content structure."
          },
          {
            "number": "05",
            "title": "Internal Linking",
            "description": "Improved internal linking for authority flow."
          },
          {
            "number": "06",
            "title": "Local SEO",
            "description": "Optimization for location-based searches and clinic visibility."
          }
        ]
      },
      {
        "__component": "sections.cs-results",
        "pill": "RESULTS",
        "headingPrefix": "Driving Measurable ",
        "headingSerif": "Organic Growth",
        "description": "The SEO + AEO strategy strengthened Mirai Clinical's organic search presence through improved keyword targeting, educational content optimization, and increased visibility across search engines.",
        "items": [
          {
            "value": "01",
            "label": "Strong Organic Traffic Growth",
            "description": "Organic traffic showed a sustained upward trend over 12 months, helping Mirai Clinical attract more visitors through organic search."
          },
          {
            "value": "02",
            "label": "Page 1 Rankings",
            "description": "Multiple educational blogs achieved Google Page 1 rankings, increasing the brand's visibility across competitive search queries."
          },
          {
            "value": "03",
            "label": "Increased Non-Branded Visibility",
            "description": "Improved keyword targeting and content optimization expanded Mirai Clinical's presence across non-branded skincare searches."
          },
          {
            "value": "04",
            "label": "Consistent Blog Traffic",
            "description": "Strategically optimized blog content continues to generate steady inbound traffic."
          }
        ]
      },
      {
        "__component": "sections.cs-outcomes",
        "pill": "PROJECT OUTCOMES",
        "headingPrefix": "Business Impact & ",
        "headingSerif": "Technical Outcomes",
        "businessImpact": [
          {
            "title": "Strong organic traffic growth over 12 months",
            "description": ""
          },
          {
            "title": "Increased visibility for non-branded skincare searches",
            "description": ""
          },
          {
            "title": "More keywords achieving Google Page 1 rankings",
            "description": ""
          },
          {
            "title": "Consistent organic traffic from educational blog content",
            "description": ""
          },
          {
            "title": "Improved brand visibility across search and AI-powered answers",
            "description": ""
          },
          {
            "title": "Reduced dependency on paid traffic through sustainable organic growth",
            "description": ""
          }
        ],
        "technicalOutcomes": [
          {
            "title": "Expanded keyword and topical coverage across skincare queries",
            "description": ""
          },
          {
            "title": "Optimized blog content for SEO and AEO",
            "description": ""
          },
          {
            "title": "Improved internal linking and content structure",
            "description": ""
          },
          {
            "title": "Strengthened on-page SEO across targeted pages",
            "description": ""
          },
          {
            "title": "Improved crawlability, indexing, and search visibility",
            "description": ""
          },
          {
            "title": "Built content structured for better AI search visibility",
            "description": ""
          }
        ]
      },
      {
        "__component": "sections.cs-capabilities",
        "pill": "KEY CAPABILITIES",
        "headingPrefix": "Organic Growth Through Search & ",
        "headingSerif": "Answer Engine Optimization",
        "description": "Mirai Clinical is a skincare and wellness brand that partnered with Walstar Technologies to strengthen its organic search visibility, increase non-branded traffic, and build long-term digital authority through a strategic SEO + AEO approach.",
        "items": [
          {
            "title": "Organic Traffic Growth & SEO Optimization",
            "description": ""
          },
          {
            "title": "Non-Branded Keyword Visibility Improvement",
            "description": ""
          },
          {
            "title": "Keyword Research & Search-Intent Optimization",
            "description": ""
          },
          {
            "title": "Technical SEO & On-Page Optimization",
            "description": ""
          },
          {
            "title": "Educational Content & Blog Strategy",
            "description": ""
          },
          {
            "title": "Topical Authority Development",
            "description": ""
          }
        ]
      },
      {
        "__component": "sections.svc-cta",
        "pill": "LET'S TALK",
        "headingPrefix": "Let's Build Your ",
        "headingSerif": "Digital Future",
        "description1": "Whether you need a high-performance website, a scalable mobile application, or a complete digital marketing strategy, Walstar Technologies is ready to help.",
        "btn1Label": "Connect Us ↗",
        "btn1Href": "#footer-consultation",
        "btn2Label": "Get a free consultation ↗",
        "btn2Href": "/contact"
      }
    ]
  },
{
    "title": "Jockey",
    "slug": "jockey-australia-e-commerce-website-revamp-mothers-day-campaign",
    "caseStudyLayout": "layout_2",
    "pageType": "standard",
    "isHomepage": false,
    "order": 22,
    "seo": {
      "metaTitle": "Jockey E-commerce Website Case Study | Walstar Technologies",
      "metaDescription": "Explore how Walstar Technologies helped Jockey Australia migrate from Magento to Shopify, preserve SEO rankings, improve website performance, and deliver a mobile-first e-commerce experience for its Mother's Day campaign."
    },
    "sections": [
      {
        "__component": "sections.hero",
        "variant": "compact",
        "chip": "CASE STUDY",
        "headlinePrefix": "Jockey\n",
        "headlineSerif": "Case Study",
        "headlineSuffix": "",
        "description": "Jockey Australia. E-commerce Website Revamp & Mother's Day Campaign",
        "primaryCtaLabel": "",
        "primaryCtaHref": "",
        "secondaryCtaLabel": "",
        "secondaryCtaHref": ""
      },
      {
        "__component": "sections.cs-overview",
        "pill": "CASE STUDY OVERVIEW",
        "headingPrefix": "Jockey Australia ",
        "headingSerif": "E-commerce Revamp & Mother’s Day Campaign",
        "headingSuffix": "",
        "description": "Jockey Australia is a well-established innerwear and lifestyle apparel brand catering to customers throughout Australia and New Zealand. It offers high-quality, comfort-driven products while prioritizing product excellence, everyday comfort, and a seamless, modern online shopping experience.",
        "ctaLabel": "Visit the website ↗",
        "ctaHref": "",
        "metaItems": [
          {
            "label": "PLATFORM USED",
            "value": "Shopify, Fix Web Issue & Website Optimization Platform"
          },
          {
            "label": "REGION",
            "value": "Australia & New Zealand"
          },
          {
            "label": "INDUSTRY",
            "value": "Fashion & Apparel / Innerwear & Lifestyle"
          },
          {
            "label": "CLIENT SINCE",
            "value": "2024"
          }
        ],
        "clientOverviewCards": [
          {
            "title": "Premium Innerwear & Lifestyle Brand",
            "description": "Jockey Australia is a globally recognized innerwear and lifestyle apparel brand serving customers across Australia and New Zealand. The brand is known for delivering premium comfort-focused products with a strong focus on quality, comfort, and modern shopping experiences."
          },
          {
            "title": "Magento to Shopify Migration",
            "description": "As part of its digital transformation strategy, Jockey Australia migrated its existing Magento website to Shopify to create a faster, more scalable, and mobile-first e-commerce experience without losing existing SEO rankings and search visibility."
          },
          {
            "title": "Fix Web Issue Integration",
            "description": "To support the migration and improve website performance during the revamp and Mother's Day campaign launch, the brand utilized Fix Web Issue, a website optimization and performance platform developed by Walstar Technologies."
          },
          {
            "title": "Project Objective",
            "description": "The project focused on preserving SEO rankings during the Magento-to-Shopify migration while improving website performance, responsiveness, user experience, and campaign scalability across all devices."
          }
        ]
      },
      {
        "__component": "sections.cs-challenges",
        "pill": "CHALLENGES",
        "headingPrefix": "The Challenges Behind ",
        "headingSerif": "The Revamp",
        "businessChallenges": [
          {
            "title": "Migrate from Magento to Shopify smoothly without impacting SEO rankings",
            "description": ""
          },
          {
            "title": "Improve customer engagement and shopping experience",
            "description": ""
          },
          {
            "title": "Increase campaign visibility and seasonal conversions",
            "description": ""
          },
          {
            "title": "Deliver a premium mobile-first experience",
            "description": ""
          },
          {
            "title": "Improve product discoverability and navigation",
            "description": ""
          },
          {
            "title": "Support scalable campaign launches and promotional activities",
            "description": ""
          },
          {
            "title": "The Mother’s Day campaign also required an emotionally engaging landing experience aligned with the brand’s premium identity.",
            "description": ""
          }
        ],
        "technicalChallenges": [
          {
            "title": "Slow mobile loading speed",
            "description": ""
          },
          {
            "title": "Inconsistent responsiveness across devices",
            "description": ""
          },
          {
            "title": "SEO migration and ranking preservation during Magento-to-Shopify transition",
            "description": ""
          },
          {
            "title": "Poor collection organization and navigation flow",
            "description": ""
          },
          {
            "title": "Performance bottlenecks affecting engagement",
            "description": ""
          },
          {
            "title": "Complex management of campaigns and collections in the previous Magento setup",
            "description": ""
          },
          {
            "title": "The business required a scalable Shopify solution capable of maintaining existing search rankings while improving website speed, usability, scalability, and overall digital performance.",
            "description": ""
          }
        ]
      },
      {
        "__component": "sections.cs-outcomes",
        "pill": "RESULTS",
        "headingPrefix": "Delivering Measurable ",
        "headingSerif": "Results",
        "businessImpact": [
          {
            "title": "Successful migration from Magento to Shopify without losing SEO rankings",
            "description": ""
          },
          {
            "title": "Improved mobile shopping experience",
            "description": ""
          },
          {
            "title": "Better campaign engagement and visibility",
            "description": ""
          },
          {
            "title": "Enhanced customer browsing experience",
            "description": ""
          },
          {
            "title": "Stronger premium digital presentation",
            "description": ""
          },
          {
            "title": "Improved product discoverability",
            "description": ""
          }
        ],
        "technicalOutcomes": [
          {
            "title": "Faster website performance",
            "description": ""
          },
          {
            "title": "Improved responsiveness across devices",
            "description": ""
          },
          {
            "title": "Preserved search engine rankings after migration",
            "description": ""
          },
          {
            "title": "Enhanced SEO structure and indexing",
            "description": ""
          },
          {
            "title": "Optimized Core Web Vitals",
            "description": ""
          },
          {
            "title": "Better scalability for future campaigns",
            "description": ""
          },
          {
            "title": "Resolution of multiple technical website issues",
            "description": ""
          }
        ]
      },
      {
        "__component": "sections.cs-platform",
        "pill": "ABOUT THE PLATFORM",
        "headingPrefix": "About ",
        "headingSerif": "Fix Web Issue",
        "description": "Fix Web Issue is a website optimization and performance platform developed by Walstar Technologies to help businesses improve website speed, SEO performance, responsiveness, and user experience during website revamps and platform migrations, including Magento-to-Shopify migrations without affecting existing SEO rankings.",
        "cards": [
          {
            "title": "Technical Issue Identification",
            "description": "The platform helps identify technical website issues that affect speed, performance, usability, and search visibility."
          },
          {
            "title": "Core Web Vitals Optimization",
            "description": "Supports Core Web Vitals improvements and helps deliver faster, more responsive website experiences."
          },
          {
            "title": "Mobile Performance",
            "description": "Improves mobile performance and responsiveness across different devices."
          },
          {
            "title": "SEO Visibility Preservation",
            "description": "Helps preserve SEO visibility during website migrations and supports technical SEO improvements."
          }
        ],
        "ctaHeadingPrefix": "Optimize Your Website ",
        "ctaHeadingSerif": "Performance",
        "ctaDescription": "Identify technical issues, improve Core Web Vitals, boost SEO performance, and create faster digital experiences with Fix Web Issue. Fix Web Issue helps businesses create faster, user-friendly, and high-performing websites that improve customer engagement and support long-term digital growth.",
        "ctaLabel": "Start Optimizing Your Website Today",
        "ctaHref": "/contact"
      },
      {
        "__component": "sections.cs-capabilities",
        "pill": "KEY CAPABILITIES",
        "headingPrefix": "What Fix Web Issue ",
        "headingSerif": "Delivers",
        "description": "Fix Web Issue is a website optimization and performance platform developed by Walstar Technologies to help businesses improve website speed, SEO performance, responsiveness, and user experience during website revamps and platform migrations, including Magento-to-Shopify migrations without affecting existing SEO rankings.",
        "items": [
          {
            "title": "Website Speed Optimization",
            "description": ""
          },
          {
            "title": "Core Web Vitals Improvement",
            "description": ""
          },
          {
            "title": "Mobile Responsiveness Enhancement",
            "description": ""
          },
          {
            "title": "Technical SEO Optimization",
            "description": ""
          },
          {
            "title": "Frontend Performance Monitoring",
            "description": ""
          },
          {
            "title": "Landing Page and Campaign Optimization",
            "description": ""
          },
          {
            "title": "Ongoing Website Issue Resolution",
            "description": ""
          }
        ]
      },
      {
        "__component": "sections.svc-cta",
        "pill": "LET'S TALK",
        "headingPrefix": "Let's Build Your ",
        "headingSerif": "Digital Future",
        "description1": "Whether you need a high-performance website, a scalable mobile application, or a complete digital marketing strategy, Walstar Technologies is ready to help.",
        "btn1Label": "Connect Us ↗",
        "btn1Href": "/contact",
        "btn2Label": "",
        "btn2Href": ""
      }
    ]
  },
{
    "title": "Patient Capital",
    "slug": "building-a-high-conversion-patient-financing-website-for-ophthalmology",
    "caseStudyLayout": "layout_2",
    "pageType": "standard",
    "isHomepage": false,
    "order": 23,
    "seo": {
      "metaTitle": "Patient Capital Case Study | Walstar Technologies",
      "metaDescription": "Explore how Walstar Technologies developed a high-conversion patient financing website for LH Patient Capital, presenting its ophthalmology-focused financing platform, business benefits, and demo-request journey."
    },
    "sections": [
      {
        "__component": "sections.hero",
        "variant": "compact",
        "chip": "CASE STUDY",
        "headlinePrefix": "Patient Capital\n",
        "headlineSerif": "Case Study",
        "headlineSuffix": "",
        "description": "Building a High-Conversion Patient Financing Website for Ophthalmology",
        "primaryCtaLabel": "",
        "primaryCtaHref": "",
        "secondaryCtaLabel": "",
        "secondaryCtaHref": ""
      },
      {
        "__component": "sections.cs-overview",
        "pill": "CLIENT OVERVIEW",
        "headingPrefix": "Digital Solution for\n",
        "headingSerif": "Patient Capital",
        "headingSuffix": "",
        "description": "LH Patient Capital is a purpose-built digital platform for improving patient access, approvals, and practice revenue. The website communicates a clear value proposition: helping ophthalmology practices convert more patients into treated patients while improving approval rates, reducing financing friction, and keeping more revenue within the practice.",
        "ctaLabel": "",
        "ctaHref": "",
        "metaItems": [
          {
            "label": "CLIENT",
            "value": "LCG (Leon Capital Group)"
          },
          {
            "label": "REGION",
            "value": "United States"
          },
          {
            "label": "INDUSTRY",
            "value": "Healthcare / Patient Financing / Ophthalmology"
          },
          {
            "label": "PROJECT TYPE",
            "value": "B2B SaaS / Financial Services Website"
          }
        ],
        "clientOverviewCards": [
          {
            "title": "LH Patient Capital",
            "description": "LH Patient Capital is a patient financing platform built specifically for ophthalmology practices. The website presents the platform, its advantages, proof points, case study content, team credibility, FAQs, and a strong demo-request journey."
          }
        ]
      },
      {
        "__component": "sections.cs-challenges",
        "pill": "CHALLENGES",
        "headingPrefix": "The Challenges Behind ",
        "headingSerif": "Conversion",
        "businessChallenges": [
          {
            "title": "The website needed to explain a specialized financial product to both ophthalmology operators and business decision-makers in a concise way.",
            "description": ""
          },
          {
            "title": "The messaging had to balance patient benefits with measurable practice outcomes such as approval rates, fees, conversion, and revenue.",
            "description": ""
          },
          {
            "title": "The site required a polished B2B healthcare/fintech visual experience that builds trust and credibility.",
            "description": ""
          },
          {
            "title": "Multiple proof points and calls-to-action needed to be organized without making the experience feel crowded.",
            "description": ""
          },
          {
            "title": "The website needed to work seamlessly across desktop and mobile devices while remaining easy to update.",
            "description": ""
          }
        ],
        "technicalChallenges": [
          {
            "title": "Structuring complex product information into a simple, scannable user journey.",
            "description": ""
          },
          {
            "title": "Creating consistent responsive layouts across content sections, metrics, cards, navigation, and calls-to-action.",
            "description": ""
          },
          {
            "title": "Maintaining visual consistency while presenting multiple quantitative proof points such as approval rates, $0-down options, and longer payment terms.",
            "description": ""
          },
          {
            "title": "Building a flexible page structure that allows the client to update content and expand the platform story over time.",
            "description": ""
          }
        ]
      },
      {
        "__component": "sections.cs-solution",
        "pill": "OUR SOLUTION",
        "headingPrefix": "A Conversion-Focused ",
        "headingSerif": "Digital Experience",
        "steps": [
          {
            "number": "01",
            "title": "Design &\nCustomization",
            "description": "The interface uses a modern B2B healthcare/fintech presentation with strong headlines, benefit-led sections, metric-driven content blocks, and clear calls-to-action. Responsive implementation ensures the same messaging hierarchy remains effective across desktop and mobile."
          },
          {
            "number": "02",
            "title": "Conversion-Focused\nExperience",
            "description": "The website consistently reinforces the primary business outcome  converting more patients and capturing more revenue. Key proof points are surfaced early, while the platform, case study, advantage, team, and FAQ sections provide supporting information for users who need more confidence before requesting a demo."
          },
          {
            "number": "03",
            "title": "Flexibility &\nScalability",
            "description": "The content architecture is organized into reusable sections that can support future product updates, additional case studies, testimonials, resources, and conversion campaigns without requiring a complete redesign."
          }
        ]
      },
      {
        "__component": "sections.cs-capabilities",
        "pill": "KEY WEBSITE HIGHLIGHTS",
        "headingPrefix": "Patient Financing ",
        "headingSerif": "Advantages",
        "description": "",
        "items": [
          { "title": "~95% approval messaging", "description": "" },
          { "title": "$0 down for qualified applicants", "description": "" },
          { "title": "No-interest options", "description": "" },
          { "title": "Lower merchant fees", "description": "" },
          { "title": "Fast application and instant decision positioning", "description": "" },
          { "title": "Payment terms up to five years", "description": "" },
          { "title": "Ophthalmology-specific positioning", "description": "" },
          { "title": "Demo-focused conversion path", "description": "" }
        ]
      },
      {
        "__component": "sections.cs-results",
        "pill": "RESULTS",
        "headingPrefix": "Creating a Stronger ",
        "headingSerif": "Conversion Journey",
        "description": "The Patient Capital website brings together focused product positioning, strategic conversion pathways, business proof points, and responsive design to create a scalable digital experience for ophthalmology practices.",
        "items": [
          {
            "value": "01",
            "label": "Clearer Product Positioning",
            "description": "The website presents patient financing in a focused, ophthalmology-specific context."
          },
          {
            "value": "02",
            "label": "Stronger Conversion Journey",
            "description": "Strategic calls-to-action guide qualified visitors toward requesting a demo."
          },
          {
            "value": "03",
            "label": "Credibility Through Proof",
            "description": "Business metrics, operator experience, case study results, and team credentials are integrated into the experience."
          },
          {
            "value": "04",
            "label": "Responsive Experience",
            "description": "The site is structured for consistent usability across desktop and mobile screens."
          },
          {
            "value": "05",
            "label": "Scalable Foundation",
            "description": "The modular content structure can accommodate future product, marketing, and proof-point expansion."
          }
        ]
      },
      {
        "__component": "sections.cs-capabilities",
        "pill": "KEY WEBSITE HIGHLIGHTS",
        "headingPrefix": "Patient Financing ",
        "headingSerif": "Advantages",
        "description": "",
        "items": [
          {
            "title": "High Approval Rate",
            "description": "Approximately 95% approval messaging."
          },
          {
            "title": "$0 Down Options",
            "description": "$0 down for qualified applicants."
          },
          {
            "title": "No-Interest Options",
            "description": "No-interest financing options."
          },
          {
            "title": "Lower Merchant Fees",
            "description": "Lower merchant fees presented as a platform advantage."
          },
          {
            "title": "Fast Application & Instant Decisions",
            "description": "Fast application and instant decision positioning."
          },
          {
            "title": "Extended Payment Terms",
            "description": "Payment terms of up to five years."
          },
          {
            "title": "Ophthalmology-Specific Positioning",
            "description": "Patient financing positioning specifically focused on ophthalmology practices."
          },
          {
            "title": "Demo-Focused Conversion Path",
            "description": "A demo-focused journey guides qualified visitors toward requesting a demo."
          }
        ]
      },
      {
        "__component": "sections.svc-cta",
        "pill": "LET'S TALK",
        "headingPrefix": "Let's Build Your ",
        "headingSerif": "Digital Future",
        "description1": "Whether you need a high-performance website, a scalable mobile application, or a complete digital marketing strategy, Walstar Technologies is ready to help.",
        "btn1Label": "Connect Us",
        "btn1Href": "/contact",
        "btn2Label": "",
        "btn2Href": ""
      }
    ]
  },
  {
    "title": "Fred.ai",
    "slug": "fred-ai-ai-strategy-automation-website",
    "caseStudyLayout": "layout_2",
    "pageType": "standard",
    "isHomepage": false,
    "order": 24,
    "seo": {
      "metaTitle": "Fred.ai Case Study | Walstar Technologies",
      "metaDescription": "FRED.ai is an AI strategy and automation consultancy helping small and medium-sized businesses identify, implement, and scale practical AI solutions. The platform was designed to communicate expertise, simplify complex AI concepts, and generate qualified consultations from business owners looking to improve efficiency, reduce operational costs, and prepare for future growth."
    },
    "sections": [
      {
        "__component": "sections.hero",
        "variant": "compact",
        "chip": "CASE STUDY",
        "headlinePrefix": "Fred.ai\n",
        "headlineSerif": "Case Study",
        "headlineSuffix": "",
        "description": "",
        "primaryCtaLabel": "",
        "primaryCtaHref": "",
        "secondaryCtaLabel": "",
        "secondaryCtaHref": ""
      },
      {
        "__component": "sections.cs-overview",
        "pill": "CASE STUDY OVERVIEW",
        "headingPrefix": "Digital Solution for\n",
        "headingSerif": "Fred.ai",
        "headingSuffix": "",
        "description": "FRED.ai is an AI strategy and automation consultancy helping small and medium-sized businesses identify, implement, and scale practical AI solutions. The platform was designed to communicate expertise, simplify complex AI concepts, and generate qualified consultations from business owners looking to improve efficiency, reduce operational costs, and prepare for future growth.",
        "ctaLabel": "Visit the website ↗",
        "ctaHref": "#footer-consultation",
        "metaItems": [
          {
            "label": "INDUSTRY",
            "value": "AI & Automation"
          },
          {
            "label": "REGION",
            "value": "Global"
          },
          {
            "label": "SERVICES",
            "value": "Web Design  AI Strategy  Development"
          },
          {
            "label": "STATUS",
            "value": "Delivered"
          }
        ],
        "clientOverviewCards": [
          {
            "title": "Fred.ai",
            "description": "FRED.ai helps small businesses understand where AI can create measurable business value through strategic audits, AI roadmaps, workflow automation, and ongoing support. The company focuses on practical implementation rather than technology hype, enabling businesses to make informed decisions about AI adoption.."
          },
          {
            "title": "Web Design  AI Strategy  Development",
            "description": "The objective was to create a modern digital platform that clearly communicates AI consulting services, builds trust with business owners, and converts visitors into consultation bookings through a clear, professional, and conversion-focused user experience."
          }
        ]
      },
      {
        "__component": "sections.cs-challenges",
        "pill": "CHALLENGES",
        "headingPrefix": "The Problems Holding\nBack ",
        "headingSerif": "Growth",
        "businessChallenges": [
          {
            "title": "Simplify complex AI concepts for non-technical business owners.",
            "description": ""
          },
          {
            "title": "Simplify complex AI concepts for non-technical business owners.",
            "description": ""
          },
          {
            "title": "Clearly communicate the value of AI strategy before implementation.",
            "description": ""
          },
          {
            "title": "Create trust through transparent messaging and clear service offerings.",
            "description": ""
          }
        ],
        "technicalChallenges": [
          {
            "title": "Build a fast and modern website that reflects innovation.",
            "description": ""
          },
          {
            "title": "Structure multiple AI services into an easy-to-navigate experience.",
            "description": ""
          },
          {
            "title": "Create scalable content management for future insights and case studies.",
            "description": ""
          },
          {
            "title": "Optimize performance while maintaining engaging visual design.",
            "description": ""
          }
        ]
      },
      {
        "__component": "sections.cs-solution",
        "pill": "STRATEGY",
        "headingPrefix": "Built Around ",
        "headingSerif": "Measurable Results",
        "steps": [
          {
            "number": "01",
            "title": "Strategic Website Architecture",
            "description": "Designed a content structure that guides visitors through AI opportunities, implementation processes, and business outcomes."
          },
          {
            "number": "02",
            "title": "Modern Framer Development",
            "description": "Developed a high-performance website in Framer with responsive layouts, smooth interactions, and optimized loading speeds."
          },
          {
            "number": "03",
            "title": "Conversion-Focused User Experience",
            "description": "Created clear consultation pathways, trust-building content sections, and compelling calls-to-action to encourage lead generation."
          },
          {
            "number": "04",
            "title": "Scalable CMS Structure",
            "description": "Implemented a flexible content framework to support future articles, insights, client success stories, and service updates."
          },
          {
            "number": "05",
            "title": "SEO & Performance Optimization",
            "description": "Optimized technical SEO, metadata, and page performance to improve visibility and user engagement."
          },
          {
            "number": "06",
            "title": "Framer Development",
            "description": "Developed a modern, responsive website with fast performance, smooth interactions, and scalable design systems."
          },
          {
            "number": "07",
            "title": "Framer CMS",
            "description": "Implemented a flexible content management structure for services, insights, FAQs, and future case studies."
          }
        ]
      },
      {
        "__component": "sections.cs-results",
        "pill": "RESULTS",
        "headingPrefix": "Results & ",
        "headingSerif": "Impact",
        "description": "",
        "items": [
          {
            "value": "01",
            "label": "Stronger Brand Authority",
            "description": "Established a professional digital presence that positions FRED.ai as a trusted AI strategy partner."
          },
          {
            "value": "02",
            "label": "Improved User Engagement",
            "description": "Created a streamlined user experience that simplifies complex topics and increases visitor interaction."
          },
          {
            "value": "03",
            "label": "Enhanced Lead Generation",
            "description": "Implemented clear consultation booking flows that support business inquiry growth."
          },
          {
            "value": "04",
            "label": "Scalable Digital Foundation",
            "description": "Delivered a future-ready website capable of supporting ongoing content, service expansion, and business growth."
          }
        ]
      },
      {
        "__component": "sections.svc-cta",
        "pill": "LET'S TALK",
        "headingPrefix": "Let's Build Your ",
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
        "__component": "sections.cs-overview",
        "pill": "CASE STUDY OVERVIEW",
        "headingPrefix": "Digital Solution for",
        "headingSerif": "AlcoEaze",
        "headingSuffix": "",
        "description": "We partnered with AlcoEaze to build a conversion-focused Shopify store that effectively communicates the brand’s unique value proposition while creating a seamless customer experience. The goal was to showcase AlcoEaze’s hangover recovery gummies, educate customers on the science-backed ingredients, and establish a scalable e-commerce platform designed for long-term growth.",
        "ctaLabel": "Visit the website ↗",
        "ctaHref": "#footer-consultation",
        "metaItems": [
          {
            "label": "Client",
            "value": "AlcoEaze"
          },
          {
            "label": "INDUSTRY",
            "value": "Health & Wellness Supplements"
          },
          {
            "label": "REGION",
            "value": "United States"
          },
          {
            "label": "SERVICES",
            "value": "Shopify - CRO - E-Commerce"
          },
        ],
        "clientOverviewCards": [
          {
            "title": "AlcoEaze",
            "description": "AlcoEaze is a wellness supplement brand focused on helping consumers recover faster and feel better after social events through science-backed recovery gummies."
          }        ]
      },
      {
        "__component": "sections.cs-challenges",
        "pill": "CHALLENGES",
        "headingPrefix": "The Problems Holding Back",
        "headingSerif": "Growth",
        "businessChallenges": [
          {
            "title": "Many visitors were unfamiliar with recovery gummies and needed clear explanations about how the product works, its ingredients, and its benefits.",
            "description": ""
          },
          {
            "title": "As a health and wellness product, the website needed to establish credibility through ingredient transparency, scientific positioning, and customer-focused messaging.",
            "description": ""
          },
          {
            "title": "The client wanted to encourage recurring purchases through subscription offerings while maintaining a frictionless shopping experience.",
            "description": ""
          }
        ],
        "technicalChallenges": [
          {
            "title": "The website required engaging visuals, animations, and product-focused content while maintaining fast loading speeds and excellent user experience.",
            "description": ""
          },
          {
            "title": "A majority of wellness consumers browse and purchase through mobile devices, making responsive design and usability critical.",
            "description": ""
          },
          {
            "title": "The platform needed to support one-time purchases, bundle offers, and recurring subscription plans through an intuitive shopping flow.",
            "description": ""
          }
        ]
      },
      {
        "__component": "sections.cs-solution",
        "pill": "STRATEGY",
        "headingPrefix": "Built Around ",
        "headingSerif": "Measurable Results",
        "steps": [
          {
            "number": "01",
            "title": "Design & Customization",
            "description": "We created a bold and modern design that reflects the energetic personality of the AlcoEaze brand while keeping the shopping experience simple and intuitive."
          },
          {
            "number": "02",
            "title": "Conversion & Performance Optimization",
            "description": "We optimized the customer journey to increase engagement and purchase intent through high-converting product pages."
          },
          {
            "number": "03",
            "title": "Scalability & Growth",
            "description": "The Shopify store was built to support future growth and marketing initiatives."
          },
          {
            "number": "04",
            "title": "Shopify",
            "description": "Building scalable e-commerce experiences optimized for customer acquisition and retention."
          },
          {
            "number": "05",
            "title": "UI/UX Design",
            "description": "Designing intuitive customer journeys that improve engagement and increase sales."
          },
          {
            "number": "06",
            "title": "SEO & Performance Optimization",
            "description": "Implementing technical SEO and speed improvements to support long-term growth."
          }
        ]
      },
      {
        "__component": "sections.cs-results",
        "pill": "RESULTS",
        "headingPrefix": "The",
        "headingSerif": "Impact",
        "description": "Project outcomes described in the published case study.",
        "items": [
          {
            "value": "01",
            "label": "Strong Brand Positioning",
            "description": "Established a modern wellness brand presence through product storytelling and premium visual design."
          },
          {
            "value": "02",
            "label": "Improved Conversion Experience",
            "description": "Optimized product pages and subscription flows to create a smoother purchasing journey."
          },
          {
            "value": "03",
            "label": "High-Performance Shopify Store",
            "description": "Delivered a fast, responsive, mobile-optimized shopping experience."
          },
          {
            "value": "04",
            "label": "Scalable E-Commerce Foundation",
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
        "__component": "sections.cs-overview",
        "pill": "CASE STUDY OVERVIEW",
        "headingPrefix": "Digital Solution for",
        "headingSerif": "NAMA",
        "headingSuffix": "",
        "description": "NAMA is a premium activewear and lifestyle apparel brand focused on delivering elevated essentials that seamlessly transition from studio to street. The brand emphasizes thoughtful design, comfort, quality fabrics, and versatile silhouettes that empower women to feel confident in every aspect of their daily lives.",
        "ctaLabel": "Visit the website ↗",
        "ctaHref": "#footer-consultation",
        "metaItems": [
          {
            "label": "CLIENT",
            "value": "NAMA"
          },
          {
            "label": "INDUSTRY",
            "value": "Activewear & Fashion"
          },
          {
            "label": "REGION",
            "value": "North America"
          },
          {
            "label": "Client Since",
            "value": "2025"
          }
        ],
        "clientOverviewCards": [
          {
            "title": "NAMA",
            "description": "NAMA was founded with a vision to bridge the gap between highly technical activewear and trend-driven fashion. The brand focuses on creating premium essentials with flattering fits, quality materials, and timeless designs that support an active lifestyle while maintaining a sophisticated aesthetic. Their collections are designed to provide comfort, confidence, and versatility for modern women."
          },
          {
            "title": "Shopify - UI/UX - E-Commerce",
            "description": "NAMA is more than an activewear brand—it’s a lifestyle movement centered around confidence, wellness, and intentional living. The company designs premium apparel that supports active lifestyles while maintaining a refined and contemporary look. Through a combination of innovative design, quality construction, and customer-centric experiences, NAMA continues to inspire women to move comfortably and confidently every day."
          }
        ]
      },
      {
        "__component": "sections.cs-challenges",
        "pill": "CHALLENGES",
        "headingPrefix": "The Problems Holding Back ",
        "headingSerif": "Growth",
        "businessChallenges": [
          {
            "title": "Establishing a strong digital presence within the highly competitive activewear market.",
            "description": ""
          },
          {
            "title": "Communicating the brand’s premium positioning and product quality effectively.",
            "description": ""
          },
          {
            "title": "Creating a seamless shopping experience that reflects the brand’s elevated identity.",
            "description": ""
          },
          {
            "title": "Increasing customer trust and purchase confidence through improved product storytelling.  .",
            "description": ""
          },
          {
            "title": "Supporting business growth while maintaining a consistent and premium customer experience.",
            "description": ""
          }
        ],
        "technicalChallenges": [
          {
            "title": "Managing a growing product catalog with multiple collections and variants.",
            "description": ""
          },
          {
            "title": "Ensuring fast-loading pages and smooth mobile shopping experiences.",
            "description": ""
          },
          {
            "title": "Creating scalable e-commerce architecture for future product launches.",
            "description": ""
          },
          {
            "title": "Optimizing navigation and product discovery to improve conversion rates.",
            "description": ""
          },
          {
            "title": "Implementing analytics systems for data-driven business decisions.",
            "description": ""
          }
        ]
      },
      {
        "__component": "sections.cs-solution",
        "pill": "STRATEGY",
        "headingPrefix": "Built Around ",
        "headingSerif": "Measurable Results",
        "steps": [
          {
            "number": "01",
            "title": "Premium Brand Experience",
            "description": "Developed a visually refined storefront that reflects NAMA's commitment to quality, elegance, and modern activewear culture."
          },
          {
            "number": "02",
            "title": "Conversion-Focused User Journey",
            "description": "Created intuitive navigation structures, streamlined shopping flows, and optimized product pages that guide users from discovery to checkout."
          },
          {
            "number": "03",
            "title": "Mobile-First Commerce",
            "description": "Implemented responsive design principles to ensure a seamless experience across smartphones, tablets, and desktop devices."
          },
          {
            "number": "04",
            "title": "Product Storytelling & Merchandising",
            "description": "Enhanced product presentation through engaging layouts, detailed product information, and collection-focused merchandising strategies."
          },
          {
            "number": "05",
            "title": "Performance & Scalability",
            "description": "Built a scalable e-commerce foundation capable of supporting new collections, seasonal campaigns, and long-term business growth."
          },
          {
            "number": "06",
            "title": "Shopify",
            "description": "Building scalable, high-performance websites with modern design systems and flexible content management."
          },
          {
            "number": "07",
            "title": "Figma",
            "description": "Designing user-centered interfaces and creating interactive design prototypes."
          },
          {
            "number": "08",
            "title": "SEO & Analytics",
            "description": "Implementing technical SEO and performance tracking for continuous optimization and growth."
          }
        ]
      },
      {
        "__component": "sections.cs-results",
        "pill": "RESULTS",
        "headingPrefix": "The ",
        "headingSerif": "Impact",
        "description": "",
        "items": [
          {
            "value": "01",
            "label": "Enhanced Brand Positioning",
            "description": "Successfully transformed a complex AI fitness product into a clear, engaging, and professional digital experience."
          },
          {
            "value": "02",
            "label": "Improved User Experience",
            "description": "Created an intuitive user journey that simplifies advanced AI coaching features and helps users quickly understand platform."
          },
          {
            "value": "03",
            "label": "High Performance",
            "description": "Delivered a fast-loading, responsive website optimized for mobile and desktop users while maintaining strong performance standards."
          },
          {
            "value": "04",
            "label": "Increased Conversion Opportunities",
            "description": "Implemented strategic call-to-actions, content hierarchy, and user flows designed to increase app downloads."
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
        "__component": "sections.cs-overview",
        "pill": "CASE STUDY OVERVIEW",
        "headingPrefix": "Digital Solution for",
        "headingSerif": "Ever by X",
        "headingSuffix": "",
        "description": "Ever by X approached us with the goal of elevating their online shopping experience while showcasing their signature multiwear fashion collection. The objective was to create a premium Shopify storefront that communicates the brand’s luxury positioning, highlights product versatility, and delivers a seamless shopping experience for customers worldwide.",
        "ctaLabel": "Visit the website ↗",
        "ctaHref": "#footer-consultation",
        "metaItems": [
          {
            "label": "CLIENT",
            "value": "Ever by X"
          },
          {
            "label": "INDUSTRY",
            "value": "Fashion & Apparel"
          },
          {
            "label": "REGION",
            "value": "Australia & Global"
          },
          {
            "label": "SERVICES",
            "value": "Shopify Plus - Custom Theme - UI/UX"
          }
        ],
        "clientOverviewCards": [
          {
            "title": "Ever by X",
            "description": "Ever by X is an Australian fashion brand specializing in luxury multiwear clothing designed for versatility, comfort, and timeless style. Their signature collection features garments that can be styled in multiple ways while adapting to different body shapes and occasions."
          }
        ]
      },
      {
        "__component": "sections.cs-challenges",
        "pill": "CHALLENGES",
        "headingPrefix": "The Problems Holding Back",
        "headingSerif": "Growth",
        "businessChallenges": [
          {
            "title": "The brand's multiwear garments offer numerous styling possibilities. The challenge was presenting these features clearly without overwhelming visitors.",
            "description": ""
          },
          {
            "title": "The website needed to reflect the premium quality of the products while maintaining a clean and sophisticated shopping experience.",
            "description": ""
          },
          {
            "title": "Customers needed detailed product information, styling inspiration, and trust-building elements before making a purchase decision.",
            "description": ""
          }
        ],
        "technicalChallenges": [
          {
            "title": "High-quality fashion imagery and lifestyle content had to be balanced with fast page loading speeds and excellent performance.",
            "description": ""
          },
          {
            "title": "A significant portion of fashion shoppers browse and purchase through mobile devices, requiring a highly optimized mobile experience.",
            "description": ""
          },
          {
            "title": "The store needed dynamic layouts capable of showcasing product versatility, styling options, and customer inspiration.",
            "description": ""
          }
        ]
      },
      {
        "__component": "sections.cs-solution",
        "pill": "STRATEGY",
        "headingPrefix": "Built Around ",
        "headingSerif": "Measurable Results",
        "steps": [
          {
            "number": "01",
            "title": "Design & Customization",
            "description": "We created a modern and elegant design that reflects Ever by X’s premium fashion identity. The user experience was carefully structured to guide customers through product discovery, styling inspiration, and purchase decisions.."
          },
          {
            "number": "02",
            "title": "Conversion & Performance Optimization",
            "description": "We implemented best practices to improve user engagement and sales performance"
          },
          {
            "number": "03",
            "title": "Flexibility & Future Growth",
            "description": "The Shopify store was built to support ongoing growth and expansion."
          },
          {
            "number": "04",
            "title": "Shopify",
            "description": "Building scalable and high-performing e-commerce stores optimized for fashion brands."
          },
          {
            "number": "05",
            "title": "UI/UX Design",
            "description": "Designing elegant customer journeys focused on engagement and conversions."
          },
          {
            "number": "06",
            "title": "SEO & Performance Optimization",
            "description": "Improving search visibility, user experience, and store performance."
          }
        ]
      },
      {
        "__component": "sections.cs-results",
        "pill": "RESULTS",
        "headingPrefix": "The ",
        "headingSerif": "Impact",
        "description": "",
        "items": [
          {
            "value": "01",
            "label": "Luxury Brand Experience",
            "description": "Created a premium Shopify storefront that reflects Ever by X’s luxury positioning and product quality."
          },
          {
            "value": "02",
            "label": "Improved Product Discovery",
            "description": "Enhanced navigation and product presentation to help customers explore collections more effectively."
          },
          {
            "value": "03",
            "label": "High-Performance Store",
            "description": "Delivered a fast, responsive, and mobile-optimized shopping experience for global customers."
          },
          {
            "value": "04",
            "label": "Scalable E-Commerce Platform",
            "description": "Built a future-ready Shopify solution capable of supporting new collections, campaigns."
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
        "__component": "sections.cs-overview",
        "pill": "CASE STUDY OVERVIEW",
        "headingPrefix": "Premium Shopify Store",
        "headingSerif": "Development for Shop Defy",
        "headingSuffix": "",
        "description": "We partnered with Shop Defy to create a modern Shopify store that delivers a seamless shopping experience while effectively showcasing their wellness and skincare products. \nThe goal was to establish a strong digital presence, improve customer trust, optimize conversions, and create a scalable foundation for future growth.",
        "ctaLabel": "Visit the website ↗",
        "ctaHref": "#footer-consultation",
        "metaItems": [
          {
            "label": "CLIENT",
            "value": "Shop Defy"
          },
          {
            "label": "INDUSTRY",
            "value": "Beauty, Wellness & Skincare"
          },
          {
            "label": "REGION",
            "value": "Global"
          },
          {
            "label": "Client Since",
            "value": "2025"
          }
        ],
        "clientOverviewCards": [
          {
            "title": "AGE Defy",
            "description": "Shop Defy is a wellness and skincare brand focused on delivering innovative products that help customers achieve healthier and younger-looking skin."
          }
        ]
      },
      {
        "__component": "sections.cs-challenges",
        "pill": "CHALLENGES",
        "headingPrefix": "The Problems Holding Back",
        "headingSerif": "Growth",
        "businessChallenges": [
          {
            "title": "The wellness and skincare industry is highly competitive. The website needed to establish credibility and clearly communicate product benefits to convert first-time visitors into customers.",
            "description": ""
          },
          {
            "title": "The client wanted a clean and premium design that would highlight product quality while simplifying the customer decision-making process.",
            "description": ""
          },
          {
            "title": "The shopping experience needed to reduce friction throughout the customer journey and encourage visitors to complete purchases.",
            "description": ""
          }
        ],
        "technicalChallenges": [
          {
            "title": "The store required high-quality product imagery and engaging content while maintaining fast loading speeds and excellent performance.",
            "description": ""
          },
          {
            "title": "With the majority of users shopping via mobile devices, ensuring a smooth and responsive experience across all screen sizes was essential.",
            "description": ""
          },
          {
            "title": "The client needed an easy-to-manage Shopify backend for updating products, collections, offers, and promotional content.",
            "description": ""
          }
        ]
      },
      {
        "__component": "sections.cs-solution",
        "pill": "STRATEGY",
        "headingPrefix": "Built Around ",
        "headingSerif": "Measurable Results",
        "steps": [
          {
            "number": "01",
            "title": "Design & Customization",
            "description": "The website features intuitive navigation, engaging product layouts, and a mobile-first experience that makes shopping effortless across all devices."
          },
          {
            "number": "02",
            "title": "SEO & Store Performance Optimization",
            "description": "We implemented comprehensive on-page SEO practices, including optimized metadata, product structure, image optimization, and technical SEO enhancements."
          },
          {
            "number": "03",
            "title": "Flexibility & Scalability",
            "description": "The Shopify store was built to support future business growth. The client can easily add new products and collections."
          },
          {
            "number": "04",
            "title": "Shopify",
            "description": "Building scalable e-commerce stores designed to maximize sales, performance, and customer experience."
          },
          {
            "number": "05",
            "title": "UI/UX Design",
            "description": "Designing intuitive user experiences that improve customer engagement and purchasing behavior."
          },
          {
            "number": "06",
            "title": "SEO & Performance Optimization",
            "description": "Improving visibility, loading speeds, and overall store performance to support long-term growth."
          }
        ]
      },
      {
        "__component": "sections.cs-results",
        "pill": "RESULTS",
        "headingPrefix": "The ",
        "headingSerif": "Impact",
        "description": "",
        "items": [
          {
            "value": "01",
            "label": "Improved Online Store Experience",
            "description": "Delivered a modern Shopify storefront that enhances customer trust and provides a seamless shopping journey."
          },
          {
            "value": "02",
            "label": "Increased Conversion Potential",
            "description": "Optimized product pages, navigation, and user flows to encourage higher engagement and purchase completion."
          },
          {
            "value": "03",
            "label": "High-Performance Store",
            "description": "Created a fast, responsive, and mobile-friendly shopping experience optimized for all devices."
          },
          {
            "value": "04",
            "label": "Scalable Growth Platform",
            "description": "Built a flexible Shopify foundation that supports future product launches, marketing campaigns, and business expansion."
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
        "__component": "sections.cs-overview",
        "pill": "CASE STUDY OVERVIEW",
        "headingPrefix": "Macwell:Creating a Digital Experience That Reflects ",
        "headingSerif": "Ambition and Growth",
        "headingSuffix": "",
        "description": "Building scalable, high-performance websites with advanced CMS functionality and responsive design.",
        "ctaLabel": "Visit the website ↗",
        "ctaHref": "#footer-consultation",
        "metaItems": [
          {
            "label": "Client",
            "value": "Macwell"
          },
          {
            "label": "INDUSTRY",
            "value": "Creative Agency & Brand Strategy"
          },
          {
            "label": "REGION",
            "value": "Global"
          },
          {
            "label": "SERVICES",
            "value": "Web Design - WordPress - Performance"
          }
        ],
        "clientOverviewCards": [
          {
            "title": "Macwell",
            "description": "Macwell is a creative collective of strategists, storytellers, designers, and producers that partners with ambitious brands seeking growth and market impact. Their approach combines brand strategy, storytelling, creative production, and collaboration to create meaningful brand experiences that build momentum across global markets. \nFounded in 2006 and headquartered in Helsinki, Macwell serves international clients across technology, innovation, and enterprise sectors."
          }
        ]
      },
      {
        "__component": "sections.cs-challenges",
        "pill": "CHALLENGES",
        "headingPrefix": "The Problems Holding Back ",
        "headingSerif": "Growth",
        "businessChallenges": [
          {
            "title": "Macwell offers a combination of strategy, storytelling, creative production, and growth consulting. Presenting these interconnected services in a clear and compelling way required a carefully structured content strategy.",
            "description": ""
          },
          {
            "title": "The website needed to demonstrate Macwell's experience working with globally recognized brands while maintaining a modern and approachable brand personality.",
            "description": ""
          },
          {
            "title": "As a creative agency, the site needed to feel visually inspiring without sacrificing usability, navigation, or conversion opportunities.",
            "description": ""
          }
        ],
        "technicalChallenges": [
          {
            "title": "The website required premium visuals, smooth interactions, and immersive storytelling while maintaining fast loading speeds and optimal performance.",
            "description": ""
          },
          {
            "title": "A flexible CMS structure was necessary to manage client work, success stories, and future case studies without requiring ongoing development support.",
            "description": ""
          },
          {
            "title": "The site needed to deliver a consistent premium experience across desktop, tablet, and mobile devices.",
            "description": ""
          }
        ]
      },
      {
        "__component": "sections.cs-solution",
        "pill": "STRATEGY",
        "headingPrefix": "Built Around ",
        "headingSerif": "Measurable Results",
        "steps": [
          {
            "number": "01",
            "title": "Design & User Experience",
            "description": "We created a sophisticated visual identity that reflects Macwell's positioning as an agency where ambition meets growth."
          },
          {
            "number": "02",
            "title": "Brand Storytelling Architecture",
            "description": "To communicate Macwell's expertise effectively, we developed a content structure that guides visitors."
          },
          {
            "number": "03",
            "title": "Performance & Scalability",
            "description": "We built the platform using Webflow's scalable infrastructure, ensuring fast page loading speeds."
          },
          {
            "number": "04",
            "title": "Webflow",
            "description": "Building scalable, high-performance websites with advanced CMS functionality and responsive design."
          },
          {
            "number": "05",
            "title": "Figma",
            "description": "Creating premium UI/UX designs and interactive prototypes aligned with brand strategy."
          },
          {
            "number": "06",
            "title": "SEO & Performance Optimization",
            "description": "Implementing technical SEO best practices and performance enhancements for long-term visibility and growth."
          }
        ]
      },
      {
        "__component": "sections.cs-results",
        "pill": "RESULTS",
        "headingPrefix": "The ",
        "headingSerif": "Impact",
        "description": "",
        "items": [
          {
            "value": "01",
            "label": "Premium Brand Positioning",
            "description": "Established a sophisticated digital presence that reflects Macwell's expertise in strategy, storytelling, and creative production."
          },
          {
            "value": "02",
            "label": "Enhanced Portfolio Presentation",
            "description": "Created an engaging showcase for client success stories and enterprise-level creative work."
          },
          {
            "value": "03",
            "label": "High-Performance User Experience",
            "description": "Delivered a fast, responsive website that maintains a premium feel across all devices."
          },
          {
            "value": "04",
            "label": "Scalable Growth Platform",
            "description": "Built a future-ready Webflow solution that supports ongoing content expansion."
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
        "__component": "sections.cs-overview",
        "pill": "CASE STUDY OVERVIEW",
        "headingPrefix": "Itinerary Insiders- ",
        "headingSerif": "Personalized Travel Planning Platform",
        "headingSuffix": "",
        "description": "Itinerary Insiders is a travel-focused platform dedicated to helping travelers discover destinations, create customized itineraries, and plan memorable journeys with expert insights, travel tips, and destination guides.\nThe website was designed to provide travelers with an intuitive planning experience while showcasing curated travel content and personalized trip recommendations.",
        "ctaLabel": "Visit the website ↗",
        "ctaHref": "#footer-consultation",
        "metaItems": [
          {
            "label": "CLIENT",
            "value": "Itinerary Insiders"
          },
          {
            "label": "INDUSTRY",
            "value": "Travel & Tourism"
          },
          {
            "label": "REGION",
            "value": "Global"
          },
          {
            "label": "CLIENT SINCE",
            "value": "2025"
          }
        ],
        "clientOverviewCards": [
          {
            "title": "Itinerary Insiders",
            "description": "Itinerary Insiders aims to simplify travel planning by providing travelers with destination insights, curated itineraries, travel recommendations, and practical guidance for creating seamless travel experiences. The platform focuses on helping users explore destinations more efficiently while reducing the complexity of trip planning."
          },
          {
            "title": "Web Development - UI/UX - CMS",
            "description": "The goal was to create a modern travel platform that inspires users to discover new destinations, access valuable travel information, and engage with personalized itinerary content through an intuitive and visually engaging website experience. Travel planning platforms increasingly focus on personalized experiences and organized itinerary management, making usability and content accessibility critical factors."
          }
        ]
      },
      {
        "__component": "sections.cs-challenges",
        "pill": "CHALLENGES",
        "headingPrefix": "The Problems Holding Back ",
        "headingSerif": "Growth",
        "businessChallenges": [
          {
            "title": "Establish a trustworthy travel brand in a highly competitive market.",
            "description": ""
          },
          {
            "title": "Present travel itineraries and destination content in an engaging manner.",
            "description": ""
          },
          {
            "title": "Increase visitor engagement through compelling travel experiences.",
            "description": ""
          },
          {
            "title": "Create a scalable platform capable of supporting future destination content.",
            "description": ""
          }
        ],
        "technicalChallenges": [
          {
            "title": "Build a high-performance website with rich visual travel content.",
            "description": ""
          },
          {
            "title": "Design a responsive experience across desktop, tablet, and mobile devices.",
            "description": ""
          },
          {
            "title": "Organize large volumes of destination and itinerary information effectively.",
            "description": ""
          },
          {
            "title": "Optimize website speed while maintaining an immersive user experience.",
            "description": ""
          }
        ]
      },
      {
        "__component": "sections.cs-solution",
        "pill": "STRATEGY",
        "headingPrefix": "Built Around ",
        "headingSerif": "Measurable Results",
        "steps": [
          {
            "number": "01",
            "title": "Modern Travel-Focused Design",
            "description": "Created a visually engaging interface that captures the excitement of travel while maintaining clarity and usability."
          },
          {
            "number": "02",
            "title": "Framer-Powered Development",
            "description": "Built the entire website in Framer, leveraging modern animations, responsive layouts, and optimized performance."
          },
          {
            "number": "03",
            "title": "Structured Content Architecture",
            "description": "Developed a scalable content framework for destinations, travel guides, itineraries, and future content expansion."
          },
          {
            "number": "04",
            "title": "SEO & Discoverability",
            "description": "Implemented search-engine-friendly structures to improve visibility for destination and travel-related searches."
          },
          {
            "number": "05",
            "title": "Mobile-First Experience",
            "description": "Designed seamless browsing experiences across all devices, enabling travelers to access information anytime, anywhere."
          },
          {
            "number": "06",
            "title": "Framer Development",
            "description": "Developed a fast, modern, and visually immersive travel website using Framer's advanced design and development capabilities."
          },
          {
            "number": "07",
            "title": "Framer CMS",
            "description": "Implemented a scalable CMS structure for managing destinations, travel blogs, itineraries, and travel resources."
          },
          {
            "number": "08",
            "title": "SEO Optimization",
            "description": "Configured technical SEO best practices, metadata management, and content structures for improved organic visibility."
          },
          {
            "number": "09",
            "title": "Analytics & User Insights",
            "description": "Integrated analytics tools to track user engagement, popular destinations, and traveler behavior patterns."
          }
        ]
      },
      {
        "__component": "sections.cs-results",
        "pill": "RESULTS",
        "headingPrefix": "The ",
        "headingSerif": "Impact",
        "description": "",
        "items": [
          {
            "value": "01",
            "label": "Enhanced Brand Presence",
            "description": "Established a professional digital platform that strengthens trust among travelers and travel enthusiasts."
          },
          {
            "value": "02",
            "label": "Improved User Engagement",
            "description": "Created an intuitive user journey that encourages exploration of destinations and itinerary content."
          },
          {
            "value": "03",
            "label": "Faster Website Performance",
            "description": "Delivered a highly optimized browsing experience with improved loading speed and responsiveness."
          },
          {
            "value": "04",
            "label": "Scalable Growth Foundation",
            "description": "Built a future-ready platform capable of supporting new destinations, travel guides, and itinerary collections."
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
        "__component": "sections.cs-overview",
        "pill": "CASE STUDY OVERVIEW",
        "headingPrefix": "OnHand Solution- ",
        "headingSerif": "Digital Business Platform",
        "headingSuffix": "",
        "description": "OnHand Solution is a technology-driven company providing modern software products and digital solutions that help businesses streamline operations, improve productivity, and accelerate growth. \nThe website was designed to establish credibility, showcase the company’s expertise, and create a strong digital presence for businesses seeking technology transformation solutions.",
        "ctaLabel": "Visit the website ↗",
        "ctaHref": "#footer-consultation",
        "metaItems": [
          {
            "label": "CLIENT",
            "value": "Business Services"
          },
          {
            "label": "INDUSTRY",
            "value": "Technology & Software Solutions"
          },
          {
            "label": "REGION",
            "value": "India"
          },
          {
            "label": "SERVICES",
            "value": "Web Development - Digitalization"
          }
        ],
        "clientOverviewCards": [
          {
            "title": "Onhand Solution",
            "description": "BOnHand Solution provides software products and digital solutions designed to help businesses modernize their operations through digital transformation, automation, and technology-driven innovation. The company focuses on delivering scalable solutions that improve business efficiency and support long-term growth."
          },
          {
            "title": "Web Development - Digitalization",
            "description": "The objective was to create a modern Framer website that communicates the company’s expertise, showcases its business solutions, highlights its journey and achievements, and generates qualified inquiries from potential clients seeking digital transformation services"
          }
        ]
      },
      {
        "__component": "sections.cs-challenges",
        "pill": "CHALLENGES",
        "headingPrefix": "The Problems Holding Back ",
        "headingSerif": "Growth",
        "businessChallenges": [
          {
            "title": "Establish a professional online presence that builds trust with prospective clients.",
            "description": ""
          },
          {
            "title": "Clearly communicate multiple software products and business solutions.",
            "description": ""
          },
          {
            "title": "Differentiate the company in a competitive technology market.",
            "description": ""
          },
          {
            "title": "Showcase company achievements, experience, and business value proposition.",
            "description": ""
          }
        ],
        "technicalChallenges": [
          {
            "title": "Create a modern, responsive design experience across all devices.",
            "description": ""
          },
          {
            "title": "Maintain fast loading performance while presenting rich business content.",
            "description": ""
          },
          {
            "title": "Build a scalable content structure for future growth.",
            "description": ""
          },
          {
            "title": "Optimize website architecture for search engines and lead generation.",
            "description": ""
          }
        ]
      },
      {
        "__component": "sections.cs-solution",
        "pill": "STRATEGY",
        "headingPrefix": "Built Around ",
        "headingSerif": "Measurable Results",
        "steps": [
          {
            "number": "01",
            "title": "Strategic Website Architecture",
            "description": "Designed a clear content hierarchy to showcase company services, solutions, and business value effectively."
          },
          {
            "number": "02",
            "title": "Modern Framer Development",
            "description": "Developed a high-performance website using Framer with responsive layouts and smooth interactions across all devices."
          },
          {
            "number": "03",
            "title": "Conversion-Focused User Experience",
            "description": "Implemented strategic call-to-actions and user journeys to increase inquiry submissions and engagement."
          },
          {
            "number": "04",
            "title": "SEO & Performance Optimization",
            "description": "Optimized website structure, metadata, and performance to improve search visibility and user experience."
          },
          {
            "number": "05",
            "title": "Scalable Content Management",
            "description": "Created flexible content sections that allow future updates, service additions, and business expansion."
          },
          {
            "number": "06",
            "title": "Framer Development",
            "description": "Built a modern, responsive, and high-performance website using Framer with optimized layouts and interactive components."
          },
          {
            "number": "07",
            "title": "Framer CMS",
            "description": "Implemented scalable content management capabilities for services, company updates, and future business growth."
          },
          {
            "number": "08",
            "title": "SEO Optimization",
            "description": "Applied technical SEO best practices, metadata optimization, and search-friendly website architecture."
          }
        ]
      },
      {
        "__component": "sections.cs-results",
        "pill": "RESULTS",
        "headingPrefix": "The ",
        "headingSerif": "Impact",
        "description": "",
        "items": [
          {
            "value": "01",
            "label": "Enhanced Brand Credibility",
            "description": "Established a professional digital presence that strengthens trust and authority."
          },
          {
            "value": "02",
            "label": "Improved User Experience",
            "description": "Delivered a seamless browsing experience across desktop, tablet, and mobile devices."
          },
          {
            "value": "03",
            "label": "Higher Engagement",
            "description": "Created clear navigation and content structure that increases visitor interaction."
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
        "__component": "sections.cs-overview",
        "pill": "CASE STUDY OVERVIEW",
        "headingPrefix": "EzyRack: Creating a High-Converting Digital Storefront for a ",
        "headingSerif": "Revolutionary Storage System",
        "headingSuffix": "",
        "description": "EzyRack approached us with the goal of launching a premium modular storage brand through a modern Webflow website that would showcase its innovative storage solutions, educate customers, and drive product sales.",
        "ctaLabel": "Visit the website ↗",
        "ctaHref": "#footer-consultation",
        "metaItems": [
          {
            "label": "Client",
            "value": "EzyRack"
          },
          {
            "label": "INDUSTRY",
            "value": "Storage Solutions & Home Organization"
          },
          {
            "label": "REGION",
            "value": "Global"
          },
          {
            "label": "Client Since",
            "value": "2025"
          }
        ],
        "clientOverviewCards": [
          {
            "title": "Ezyrack",
            "description": "EzyRack is a modular storage brand focused on helping homeowners, DIY enthusiasts, garage owners, and professionals create organized spaces through customizable wall-mounted storage systems. Their flagship storage solutions are designed to be durable, expandable, and adaptable to changing storage needs, offering users long-term flexibility rather than fixed shelving systems."
          }
        ]
      },
       {
        "__component": "sections.cs-challenges",
        "pill": "CHALLENGES",
        "headingPrefix": "The Problems Holding Back ",
        "headingSerif": "Growth",
        "businessChallenges": [
          {
            "title": "As a new storage solution entering the market, EzyRack needed a website that could educate visitors about the benefits of modular storage while differentiating itself from traditional shelving products.",
            "description": ""
          },
          {
            "title": "The storage system offers multiple configurations and customization options. Presenting these possibilities in a simple, user-friendly format was critical to helping customers understand the product's value.",
            "description": ""
          },
          {
            "title": "Visitors needed a clear path from product discovery to purchase, with compelling messaging and strategic calls-to-action throughout the website.",
            "description": ""
          }
        ],
        "technicalChallenges": [
          {
            "title": "The website required visually engaging sections that clearly demonstrated how the modular storage system could be configured and expanded for different environments.",
            "description": ""
          },
          {
            "title": "High-quality product imagery, interactive sections, and conversion-focused animations needed to be balanced with fast loading speeds and excellent performance.",
            "description": ""
          },
          {
            "title": "The platform needed to support future product launches, accessories, content marketing initiatives, and ongoing business growth without requiring major redevelopment.",
            "description": ""
          }
        ]
      },
      {
        "__component": "sections.cs-solution",
        "pill": "STRATEGY",
        "headingPrefix": "Built Around ",
        "headingSerif": "Measurable Results",
        "steps": [
          {
            "number": "01",
            "title": "Design & User Experience",
            "description": "The design emphasizes clarity, functionality, and trust while maintaining a clean and professional appearance."
          },
          {
            "number": "02",
            "title": "Product Showcase & Storytelling",
            "description": "To help visitors understand the versatility of the storage system, we developed engaging product sections."
          },
          {
            "number": "03",
            "title": "SEO & Performance Optimization",
            "description": "A website that delivers excellent user experience while supporting long-term organic growth."
          },
          {
            "number": "04",
            "title": "Webflow",
            "description": "Building scalable, high-performance websites with responsive layouts and advanced content management capabilities."
          },
          {
            "number": "05",
            "title": "Figma",
            "description": "Creating modern user experiences and interactive design prototypes."
          },
          {
            "number": "06",
            "title": "SEO & Analytics",
            "description": "Implementing data-driven optimization strategies to improve visibility and conversion performance."
          }
        ]
      },
      {
        "__component": "sections.cs-results",
        "pill": "RESULTS",
        "headingPrefix": "The ",
        "headingSerif": "Impact",
        "description": "",
        "items": [
          {
            "value": "01",
            "label": "Improved Product Understanding",
            "description": "Simplified complex storage solutions with clear product messaging and intuitive user journeys."
          },
          {
            "value": "02",
            "label": "High-Performance Website",
            "description": "Delivered a fast, responsive, and mobile-optimized website for seamless browsing across all devices."
          },
          {
            "value": "03",
            "label": "Scalable E-Commerce Foundation",
            "description": "Built a flexible Webflow platform designed to support future product growth and marketing initiatives."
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
        "__component": "sections.cs-overview",
        "pill": "CASE STUDY OVERVIEW",
        "headingPrefix": "Siro - Strategic Growth ",
        "headingSerif": "Advisory Platform",
        "headingSuffix": "",
        "description": "Siro is a premium strategic growth advisory firm helping enterprise leaders and growth-stage companies build institutional-grade revenue systems, private acquisition infrastructure, and scalable go-to-market strategies. The website was designed to communicate authority, showcase engagement outcomes, and generate qualified executive consultations.",
        "ctaLabel": "Visit the website ↗",
        "ctaHref": "#footer-consultation",
        "metaItems": [
          {
            "label": "CLIENT",
            "value": "Siro Holdings"
          },
          {
            "label": "INDUSTRY",
            "value": "Business Consulting & Strategic Advisory"
          },
          {
            "label": "REGION",
            "value": "United States"
          },
          {
            "label": "SERVICES",
            "value": "Web Design - Strategy - Development"
          }
        ],
        "clientOverviewCards": [
          {
            "title": "SIRO",
            "description": "Siro required a sophisticated digital presence that reflected its position as a strategic growth advisory firm serving enterprise institutions, growth-stage companies, and premium operators."
          },
          {
            "title": "Web Design - Strategy - Development",
            "description": "The objective was to create a high-authority website capable of communicating expertise in revenue systems, market expansion, strategic partnerships, and corporate development while driving executive consultation requests."
          }
        ]
      },
      {
        "__component": "sections.cs-challenges",
        "pill": "CHALLENGES",
        "headingPrefix": "The Problems Holding Back ",
        "headingSerif": "Growth",
        "businessChallenges": [
          {
            "title": "Establish credibility with enterprise decision-makers.",
            "description": ""
          },
          {
            "title": "Present complex advisory services in a clear and compelling format.",
            "description": ""
          },
          {
            "title": "Differentiate the firm from traditional consulting agencies.",
            "description": ""
          },
          {
            "title": "Communicate measurable business outcomes without publishing detailed client case studies.",
            "description": ""
          }
        ],
        "technicalChallenges": [
          {
            "title": "Create a premium executive-level design experience.",
            "description": ""
          },
          {
            "title": "Optimize performance despite rich visual content.",
            "description": ""
          },
          {
            "title": "Build a scalable CMS for future engagement additions.",
            "description": ""
          },
          {
            "title": "Maintain excellent SEO foundations for organic visibility.",
            "description": ""
          }
        ]
      },
      {
        "__component": "sections.cs-solution",
        "pill": "STRATEGY",
        "headingPrefix": "Built Around ",
        "headingSerif": "Measurable Results",
        "steps": [
          {
            "number": "01",
            "title": "Premium Executive-Level Website Design",
            "description": "Created a sophisticated visual identity that reflects trust, authority, and strategic expertise."
          },
          {
            "number": "02",
            "title": "Service Architecture & Content Strategy",
            "description": "Structured service offerings into clear advisory categories for improved user navigation."
          },
          {
            "number": "03",
            "title": "Lead Generation Infrastructure",
            "description": "Implemented consultation-focused conversion paths throughout the website."
          },
          {
            "number": "04",
            "title": "Performance Optimization",
            "description": "Optimized assets and page architecture for fast loading speeds and improved user experience."
          },
          {
            "number": "05",
            "title": "SEO Foundation",
            "description": "Developed a search-engine-friendly framework to support long-term organic growth."
          },
          {
            "number": "06",
            "title": "Framer Development",
            "description": "Designed and developed a modern, high-performance website using Framer, enabling rapid deployment, responsive layouts, and seamless user experiences across all devices."
          }
        ]
      },
      {
        "__component": "sections.cs-results",
        "pill": "RESULTS",
        "headingPrefix": "The ",
        "headingSerif": "Impact",
        "description": "",
        "items": [
          {
            "value": "01",
            "label": "Increased Executive Inquiries",
            "description": "Improved quality and volume of consultation requests."
          },
          {
            "value": "02",
            "label": "Stronger Market Positioning",
            "description": "Enhanced perception as a premium strategic growth advisory firm."
          },
          {
            "value": "03",
            "label": "Improved User Engagement",
            "description": "Higher engagement through clearer service architecture and authority-driven messaging."
          },
          {
            "value": "04",
            "label": "Scalable Digital Infrastructure",
            "description": "Flexible platform ready for future service expansion and content growth."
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
        "headlinePrefix": "AI Fitness Coaching Platform: Transforming Personal ",
        "headlineSerif": "Training with Smart Technology",
        "headlineSuffix": "",
        "description": "",
        "primaryCtaLabel": "",
        "primaryCtaHref": "",
        "secondaryCtaLabel": "",
        "secondaryCtaHref": ""
      },
      {
        "__component": "sections.cs-overview",
        "pill": "CASE STUDY OVERVIEW",
        "headingPrefix": "Digital Solution for",
        "headingSerif": "AI Fitness Coaching Platform",
        "headingSuffix": "",
        "description": "Chairon approached us with a vision to revolutionize personal fitness training through AI-powered coaching. The goal was to create a high-performance digital platform that delivers personalized workouts, real-time form analysis, adaptive training plans, and advanced athlete insights—all within a seamless user experience.",
        "ctaLabel": "Visit the website ↗",
        "ctaHref": "#footer-consultation",
        "metaItems": [
           {
            "label": "CLIENT",
            "value": "Chairon"
          },
          {
            "label": "INDUSTRY",
            "value": "Health & Fitness Technology"
          },
          {
            "label": "REGION",
            "value": "Global"
          },
          {
            "label": "Client Since",
            "value": "2025"
          }
        ],
        "clientOverviewCards": [
          {
            "title": "AI Fitness Coaching Platform",
            "description": "Chairon is redefining personal fitness training through AI-powered coaching. The platform provides users with adaptive workout programs, movement analysis, performance tracking, and personalized recommendations to improve results and reduce injury risks."
          }
        ]
      },
      {
        "__component": "sections.cs-challenges",
        "pill": "CHALLENGES",
        "headingPrefix": "The Problems Holding Back ",
        "headingSerif": "Growth",
        "businessChallenges": [
          {
            "title": "Chairon combines AI, computer vision, coaching, analytics, and adaptive training into one platform. Communicating this complex value proposition in a simple and engaging way was a significant challenge.",
            "description": ""
          },
          {
            "title": "Fitness users needed confidence that AI-generated coaching could provide meaningful guidance comparable to traditional personal trainers.",
            "description": ""
          },
          {
            "title": "The website had to educate visitors while encouraging app downloads and trial signups through a clear customer journey.",
            "description": ""
          }
        ],
        "technicalChallenges": [
          {
            "title": "The platform required rich visuals, animations, feature demonstrations, and program showcases while maintaining fast loading speeds.",
            "description": ""
          },
          {
            "title": "Most users discover fitness platforms through mobile devices, making responsiveness and usability critical.",
            "description": ""
          },
          {
            "title": "Multiple training programs, AI features, educational content, and athlete-focused resources needed organized navigation and discoverability.",
            "description": ""
          }
        ]
      },
      {
        "__component": "sections.cs-solution",
        "pill": "STRATEGY",
        "headingPrefix": "Built Around ",
        "headingSerif": "Measurable Results",
        "steps": [
          {
            "number": "01",
            "title": "Design & User Experience",
            "description": "We created a modern, fitness-focused design that immediately communicates Chairon's mission of helping users achieve better fitness results through AI-powered coaching."
          },
          {
            "number": "02",
            "title": "SEO & Performance Optimization",
            "description": "The result is a highly optimized website that delivers excellent user experience while supporting organic search visibility."
          },
          {
            "number": "03",
            "title": "Scalability & Content Management",
            "description": "We developed a flexible CMS architecture that enables the Chairon team to easily manage and expand content."
          },
          {
            "number": "04",
            "title": "Webflow",
            "description": "Building scalable, high-performance websites with modern design systems and flexible content management."
          },
          {
            "number": "05",
            "title": "Figma",
            "description": "Designing user-centered interfaces and creating interactive design prototypes."
          },
          {
            "number": "06",
            "title": "SEO & Analytics",
            "description": "Implementing technical SEO and performance tracking for continuous optimization and growth."
          }
        ]
      },
      {
        "__component": "sections.cs-results",
        "pill": "RESULTS",
        "headingPrefix": "The ",
        "headingSerif": "Impact",
        "description": "",
        "items": [
          {
            "value": "01",
            "label": "Enhanced Brand Positioning",
            "description": "Successfully transformed a complex AI fitness product into a clear, engaging, and professional digital experience."
          },
          {
            "value": "02",
            "label": "Improved User Experience",
            "description": "Created an intuitive user journey that simplifies advanced AI coaching features and helps users quickly understand platform."
          },
          {
            "value": "03",
            "label": "High Performance",
            "description": "Delivered a fast-loading, responsive website optimized for mobile and desktop users while maintaining strong performance standards."
          },
          {
            "value": "04",
            "label": "Increased Conversion Opportunities",
            "description": "Implemented strategic call-to-actions, content hierarchy, and user flows designed to increase app downloads, sign-ups, and overall engagement."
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
        "__component": "sections.cs-overview",
        "pill": "CASE STUDY OVERVIEW",
        "headingPrefix": "Fast Website Delivery: Building Online Presence ",
        "headingSerif": "for Family Business",
        "headingSuffix": "",
        "description": "In just two days, we successfully delivered a fully functional website for a family-run business, enabling them to establish a strong online presence, optimize their booking system, and enhance their digital visibility.",
        "ctaLabel": "Visit the website ↗",
        "ctaHref": "#footer-consultation",
        "metaItems": [
          {
            "label": "Client",
            "value": "Rapid Business Digitization"
          },
          {
            "label": "INDUSTRY",
            "value": "Family Business (General Industry)"
          },
          {
            "label": "REGION",
            "value": "India"
          },
          {
            "label": "SERVICES",
            "value": "Web Development - Fast Delivery"
          }
        ],
        "clientOverviewCards": [
          {
            "title": "Konduskar Kia",
            "description": "In just two days, we successfully delivered a fully functional website for a family-run business, enabling them to establish a strong online presence, optimize their booking system, and enhance their digital visibility."
          }
         ]
      },
      {
        "__component": "sections.cs-challenges",
        "pill": "CHALLENGES",
        "headingPrefix": "The Problems Holding Back",
        "headingSerif": "Growth",
        "businessChallenges": [
          {
            "title": "The client provided minimal content and no clear design direction or references. This made it difficult to establish a defined aesthetic and content layout upfront.",
            "description": ""
          }
        ],
        "technicalChallenges": []
      },
      {
        "__component": "sections.cs-challenges",
        "pill": "CHALLENGES",
        "headingPrefix": "The Problems Holding Back ",
        "headingSerif": "Growth",
        "businessChallenges": [
          {
            "title": "The client provided minimal content and no clear design direction or references. This made it difficult to establish a defined aesthetic and content layout upfront.",
            "description": ""
          },
          {
            "title": "The tight 2-day deadline demanded rapid delivery, and the client expected a fully functional, modern, and optimized website within this limited timeframe.",
            "description": ""
          },
          {
            "title": "The client needed the website to be SEO-optimized and high-performing, ensuring they would achieve visibility in search results and maintain a professional image for their business.",
            "description": ""
          }
        ],
        "technicalChallenges": [
          {
            "title": "The website had to be built using WordPress with Elementor, while still incorporating custom CSS, HTML, and JavaScript for unique cards and animations. This required careful balancing of performance and design flexibility.",
            "description": ""
          },
          {
            "title": "Page speed optimization was crucial, as the site had to load quickly, with the goal of achieving a 95+ Page Speed score, which required extensive performance tweaks and optimization of resources.",
            "description": ""
          },
          {
            "title": "Ensuring the website was fully responsive, performing well on both desktop and mobile devices, added an extra layer of complexity to the design and development process.",
            "description": ""
          }
        ]
      },
      {
        "__component": "sections.cs-solution",
        "pill": "STRATEGY",
        "headingPrefix": "Built Around ",
        "headingSerif": "Measurable Results",
        "steps": [
          {
            "number": "01",
            "title": "Design & Customization",
            "description": "We created a modern design featuring custom cards, animations, and a clean layout. The design was responsive, ensuring it looked great on both desktop and mobile devices. We focused on creating a user-friendly experience that would make future updates easy."
          },
          {
            "number": "02",
            "title": "SEO & Page Speed Optimization",
            "description": "We implemented on-page SEO techniques, such as meta tags, header optimization, and image compression, while also optimizing the site's performance. The end result was a website with a Page Speed score of 95+ on Google PageSpeed Insights."
          },
          {
            "number": "03",
            "title": "Flexibility & Scalability",
            "description": "The website is designed to be easily updated with new images, testimonials, and blog content. It can also grow with the business, adding new sections or features as needed."
          },
          {
            "number": "04",
            "title": "Wordpress",
            "description": "Building custom, scalable WordPress websites tailored to business needs."
          },
          {
            "number": "05",
            "title": "Elementor",
            "description": "Designing responsive, pixel-perfect layouts using Elementor."
          },
          {
            "number": "06",
            "title": "SQL, PHP",
            "description": "Building dynamic backend functionality using PHP with efficient database handling through SQL."
          }
        ]
      },
      {
        "__component": "sections.cs-results",
        "pill": "RESULTS",
        "headingPrefix": "The ",
        "headingSerif": "Impact",
        "description": "",
        "items": [
          {
            "value": "01",
            "label": "On-Time Delivery",
            "description": "Despite the short timeline, the project was delivered in two days, including SEO and Page Speed optimizations."
          },
          {
            "value": "02",
            "label": "Client Satisfaction",
            "description": "The client was thrilled with the design and performance of the site. They appreciated the fast turnaround and immediate payment."
          },
          {
            "value": "03",
            "label": "Performance",
            "description": "The website now performs with a Page Speed score of 95+ and has been optimized for both SEO and user experience."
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
        "headlinePrefix": "Top Tutors Connect",
        "headlineSerif": "Case Study",
        "headlineSuffix": "",
        "description": "",
        "primaryCtaLabel": "",
        "primaryCtaHref": "",
        "secondaryCtaLabel": "",
        "secondaryCtaHref": ""
      },
      {
        "__component": "sections.cs-overview",
        "pill": "CASE STUDY OVERVIEW",
        "headingPrefix": "Top Tutors Connect — ",
        "headingSerif": "Intelligent Tutoring Platform",
        "headingSuffix": "",
        "description": "Top Tutors Connect is a platform that streamlines tutoring by managing onboarding, matching, scheduling, and performance tracking, giving schools clear insights into student and tutor progress.",
        "ctaLabel": "Visit the website ↗",
        "ctaHref": "#footer-consultation",
        "metaItems": [
          {
            "label": "CLIENT",
            "value": "Top Tutors Connect"
          },
          {
            "label": "INDUSTRY",
            "value": "Education / Tutoring & Student Success"
          },
          {
            "label": "REGION",
            "value": "United States"
          },
          {
            "label": "SERVICES",
            "value": "Full-Stack Web Application | Matching | Scheduling | Analytics"
          }
        ],
        "clientOverviewCards": [
          {
            "title": "Top Tutors Connect",
            "description": "Top Tutors Connect is a tutoring operations platform designed to help schools, districts, and academic programs efficiently connect students with qualified tutors."
          },
          {
            "title": "Web Platform - Marketplace - UI/UX",
            "description": "The platform manages the entire tutoring workflow, including onboarding tutors and students, matching, scheduling sessions, tracking attendance, and generating performance reports."
          },
           {
            "title": "Top Tutors Connect",
            "description": "It supports multiple stakeholders including administrators, coordinators, tutors, students, and parents, all working within one centralized system."
          },
          {
            "title": "Web Platform - Marketplace - UI/UX",
            "description": "The goal was to create a scalable and intelligent platform that simplifies tutoring program management while improving visibility into student progress and tutor performance."
          }
        ]
      },
      {
        "__component": "sections.cs-challenges",
        "pill": "CHALLENGES",
        "headingPrefix": "The Problems Holding Back",
        "headingSerif": "Growth",
        "businessChallenges": [
          {
            "title": "Tutoring programs often rely on spreadsheets, emails, and manual coordination to manage tutor assignments and schedules. As programs grow, managing students, tutors, and sessions becomes difficult and time-consuming.",
            "description": ""
          },
          {
            "title": "Program administrators also need better visibility into attendance, tutor utilization, and student engagement to evaluate program success.",
            "description": ""
          }
        ],
        "technicalChallenges": [
          {
            "title": "The system required a smart matching engine capable of pairing students with tutors based on subject expertise, availability, and program requirements.",
            "description": ""
          },
          {
            "title": "Handling recurring sessions, multiple time zones, notifications, and large data imports for school programs also required a scalable technical architecture.",
            "description": ""
          }
        ]
      },
      {
        "__component": "sections.cs-solution",
        "pill": "STRATEGY",
        "headingPrefix": "Built Around ",
        "headingSerif": "Measurable Results",
        "steps": [
          {
            "number": "01",
            "title": "Intelligent Tutor Matching",
            "description": "A rules-based engine automatically connects students with tutors based on subjects, grade levels, and availability."
          },
          {
            "number": "02",
            "title": "Scheduling & Session Management",
            "description": "The platform allows coordinators to manage tutor availability, schedule sessions, and track attendance."
          },
          {
            "number": "03",
            "title": "Communication & Notifications",
            "description": "Automated reminders and notifications keep tutors, students, and coordinators informed through email and SMS."
          },
          {
            "number": "04",
            "title": "Dashboards & Reporting",
            "description": "Interactive dashboards provide insights into tutor utilization, attendance rates, and overall program performance."
          },
          {
            "number": "05",
            "title": "Frontend",
            "description": "The frontend delivers a responsive and interactive user experience with visually appealing designs and seamless navigation."
          },
          {
            "number": "06",
            "title": "Backend",
            "description": "The backend powers the application with scalable, efficient, and real-time server-side functionality."
          },
          {
            "number": "07",
            "title": "Database",
            "description": "The database ensures secure, reliable, and organized storage of all application data."
          },
          {
            "number": "08",
            "title": "Integrations",
            "description": "Integrations enable smooth communication, automated workflows, and connectivity with external services."
          }
        ]
      },
      {
        "__component": "sections.cs-results",
        "pill": "RESULTS",
        "headingPrefix": "The",
        "headingSerif": "Impact",
        "description": "Project outcomes described in the published case study.",
        "items": [
          {
            "value": "01",
            "label": "Reduced Manual Coordination",
            "description": "Automated tutor-student matching reduced manual coordination."
          },
          {
            "value": "02",
            "label": "Centralized Scheduling",
            "description": "Centralized scheduling and communication streamlined operations."
          },
          {
            "value": "03",
            "label": "Improved Program Visibility",
            "description": "Improved visibility into attendance, tutor performance, and program outcomes."
          },
          {
            "value": "04",
            "label": "Scalable Platform",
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
        "__component": "sections.cs-overview",
        "pill": "CASE STUDY OVERVIEW",
        "headingPrefix": "Ecos Travel - ",
        "headingSerif": "Travel Blog Website",
        "headingSuffix": "",
        "description": "Ecos Travel is a travel blog platform designed to inspire readers with engaging travel stories, photography, and adventure content, built with a modern, clean, and user-friendly design based on client references.",
        "ctaLabel": "Visit the website ↗",
        "ctaHref": "#footer-consultation",
        "metaItems": [
            {
            "label": "CLIENT",
            "value": "Ecos Travel"
          },
          {
            "label": "INDUSTRY",
            "value": "Travel"
          },
          {
            "label": "REGION",
            "value": "India"
          },
          {
            "label": "SERVICES",
            "value": "WordPress Development | Web Design | SEO | Page Speed Optimization"
          }
        ],
        "clientOverviewCards": [
          {
            "title": "EcosTravel",
            "description": "Ecos Travel is a travel blog platform created to inspire readers with travel experiences, adventure stories, photography, and motivational travel content."
          },
          {
            "title": "WordPress - Blog - SEO",
            "description": "The client provided three reference websites and wanted a new platform combining their best elements; our team designed and developed a modern, clean, and visually engaging site that is attractive and easy to navigate."
          }
        ]
      },
      {
        "__component": "sections.cs-challenges",
        "pill": "CHALLENGES",
        "headingPrefix": "The Problems Holding Back",
        "headingSerif": "Growth",
        "businessChallenges": [
          {
            "title": "TThe client wanted a visually appealing travel blog that could showcase inspiring stories and photography while maintaining a clean and organized structure for readers.",
            "description": ""
          }
        ],
        "technicalChallenges": [
          {
            "title": "The main challenge was combining design elements from multiple reference sites into a single cohesive design while maintaining performance, usability, and scalability.",
            "description": ""
          }
        ]
      },
      {
        "__component": "sections.cs-solution",
        "pill": "STRATEGY",
        "headingPrefix": "Built Around ",
        "headingSerif": "Measurable Results",
        "steps": [
          {
            "number": "01",
            "title": "Custom Design And Layout Tailored To Travel Content",
            "description": ""
          },
          {
            "number": "02",
            "title": "Dynamic Blog Post Structure For Easy Content Publishing",
            "description": ""
          },
          {
            "number": "03",
            "title": "SEO Optimization For Better Search Visibility",
            "description": ""
          },
          {
            "number": "04",
            "title": "Page Speed Improvements For Smooth Browsing Experience",
            "description": ""
          },
          {
            "number": "05",
            "title": "Visually Engaging Design Elements For Storytelling",
            "description": ""
          },
          {
            "number": "06",
            "title": "WordPress Developer",
            "description": "Building custom, scalable WordPress websites tailored to business needs."
          },
          {
            "number": "07",
            "title": "Elementor",
            "description": "Designing responsive, pixel-perfect layouts using Elementor."
          },
          {
            "number": "08",
            "title": "ACF (Advanced Custom Fields) / Manual Testing",
            "description": "Using ACF to manage dynamic content efficiently and flexibly."
          }
        ]
      },
      {
        "__component": "sections.cs-capabilities",
        "pill": "TECHNOLOGIES & TOOLS",
        "headingPrefix": "Tools & ",
        "headingSerif": "Technologies",
        "description": "Technologies and working methods identified in the published case study.",
        "items": [
          {
            "title": "WordPress Developer",
            "description": "Building a custom, scalable WordPress website."
          },
          {
            "title": "Elementor",
            "description": "Creating responsive page layouts with Elementor."
          },
          {
            "title": "ACF (Advanced Custom Fields)",
            "description": "Managing dynamic content with flexible custom fields."
          }
        ]
      },
      {
        "__component": "sections.cs-results",
        "pill": "RESULTS",
        "headingPrefix": "The",
        "headingSerif": "Impact",
        "description": "Project outcomes described in the published case study.",
        "items": [
          {
            "value": "01",
            "label": "On-Time Delivery",
            "description": "The project was completed within the planned timeline."
          },
          {
            "value": "02",
            "label": "Client Satisfaction",
            "description": "The client was highly satisfied with the design and overall user experience."
          },
          {
            "value": "03",
            "label": "Performance",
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
        "__component": "sections.cs-overview",
        "pill": "CASE STUDY OVERVIEW",
        "headingPrefix": "RoverDent — AI-Powered Dental ",
        "headingSerif": "Practice Management",
        "headingSuffix": "",
        "description": "Walstar Technologies designed an intelligent platform unifying patient engagement, insurance management, billing, and communication for U.S. dental clinics , featuring Zoe, the AI assistant that never sleeps.",
        "ctaLabel": "Visit the website ↗",
        "ctaHref": "#footer-consultation",
        "metaItems": [ {
            "label": "CLIENT",
            "value": "RoverDent"
          },
          {
            "label": "INDUSTRY",
            "value": "Dental Practice Management"
          },
          {
            "label": "REGION",
            "value": "North America, United States"
          },
          {
            "label": "CLIENT SINCE",
            "value": "2024"
          }
        ],
        "clientOverviewCards": [
          {
            "title": "Web Development - E-Commerce",
            "description": "RoverDent is a modern dental practice management platform designed to streamline clinic operations through automation and centralized workflows."
          },
          {
            "title": "Web Development - E-Commerce",
            "description": "Many dental clinics rely on multiple systems to manage appointments, insurance verification, billing, treatment planning, and patient communication. This fragmented setup often leads to missed follow-ups, delayed payments, and increased administrative workload."
          },{
            "title": "Web Development - E-Commerce",
            "description": "RoverDent solves this by bringing patient engagement, insurance management, billing, and communication into one unified platform."
          },
          {
            "title": "Web Development - E-Commerce",
            "description": "The system supports multiple roles within a clinic including front desk staff, dentists, billing teams, and practice owners. A key feature of the platform is Zoe, an AI-powered assistant that automates patient interactions across voice, SMS, email, and web chat."
          }

        ]
      },
      {
        "__component": "sections.cs-challenges",
        "pill": "CHALLENGES",
        "headingPrefix": "The Problems Holding Back",
        "headingSerif": "Growth",
        "businessChallenges": [
          {
            "title": "Dental clinics often face low appointment confirmations, revenue leakage, disconnected tools for scheduling and billing, and limited real-time visibility into bookings, payments, and operational performance.",
            "description": ""
          }
        ],
        "technicalChallenges": [
          {
            "title": "The platform needed to unify SMS, voice AI, email, and web chat; handle complex dental insurance rules; and support role-based workflows and flexible patient intake forms.",
            "description": ""
          }
        ]
      },
      {
        "__component": "sections.cs-challenges",
        "pill": "CHALLENGES",
        "headingPrefix": "The Problems Holding Back ",
        "headingSerif": "Growth",
        "businessChallenges": [
          {
            "title": "Dental clinics often struggled with low appointment confirmations due to missed reminders and delayed follow-ups.",
            "description": ""
          },
          {
            "title": "Revenue leakage was another issue caused by uncollected balances and limited visibility into insurance claims and payments.",
            "description": ""
          },
          {
            "title": "Clinics were also working with multiple disconnected tools for scheduling, billing, forms, and communication, which created inefficient workflows and increased workload for front desk teams.",
            "description": ""
          },
          {
            "title": "Practice owners lacked clear real-time insights into bookings, payments, and operational performance.",
            "description": ""
          }
        ],
        "technicalChallenges": [
          {
            "title": "The platform needed to integrate multiple communication channels including SMS, Voice AI, Email, and Web Chat into one interface.",
            "description": ""
          },
          {
            "title": "Handling dental insurance data was also complex due to deductibles, coverage percentages, eligibility rules, and annual limits.",
            "description": ""
          },
          {
            "title": "The system required role-based workflows for different clinic teams as well as a flexible forms builder for patient intake and documentation.",
            "description": ""
          }
        ]
      },
      {
        "__component": "sections.cs-solution",
        "pill": "STRATEGY",
        "headingPrefix": "Built Around ",
        "headingSerif": "Measurable Results",
        "steps": [
          {
            "number": "01",
            "title": "Action-Driven Dashboard",
            "description": "A centralized dashboard provides visibility into daily KPIs such as appointment confirmations, follow-ups, billing tasks, and form completions."
          },
          {
            "number": "02",
            "title": "Patient 360 View",
            "description": "The platform introduced a unified patient profile where staff can quickly access appointment history, insurance details, treatment plans, financial balances, and communication records."
          },
          {
            "number": "03",
            "title": "AI Assistant - Zoe",
            "description": "Zoe automates patient communication including appointment booking, reminders, insurance inquiries, and follow-ups across Voice, SMS, Email, and Web Chat."
          },
          {
            "number": "04",
            "title": "Follow-Up Automation",
            "description": "A Kanban-style workflow tracks patient interactions across stages like appointment requests, follow-ups, treatment planning, and payments."
          },
          {
            "number": "05",
            "title": "Forms & Billing Management",
            "description": "Digital intake forms simplify patient documentation while financial dashboards clearly display insurance coverage, deductibles, treatment costs, and patient responsibility."
          },
          {
            "number": "06",
            "title": "Design",
            "description": "Figma component-based design system, scalable UI grid and design tokens, and interactive prototypes."
          },
          {
            "number": "07",
            "title": "Research & Strategy",
            "description": "Workflow mapping, role-based task analysis, and usability evaluation."
          },
          {
            "number": "08",
            "title": "Product Patterns",
            "description": "KPI dashboards & Kanban workflow pipelines, financial data visualization, and conversational AI interface."
          }
        ]
      },
      {
        "__component": "sections.cs-capabilities",
        "pill": "TECHNOLOGIES & TOOLS",
        "headingPrefix": "Tools & ",
        "headingSerif": "Technologies",
        "description": "Technologies and working methods identified in the published case study.",
        "items": [
          {
            "title": "Design",
            "description": "Figma component-based design system, scalable UI grid, design tokens, and interactive prototypes."
          },
          {
            "title": "Research & Strategy",
            "description": "Workflow mapping, role-based task analysis, and usability evaluation."
          },
          {
            "title": "Product Patterns",
            "description": "KPI dashboards, Kanban workflow pipelines, financial data visualization, and conversational AI interface."
          }
        ]
      },
      {
        "__component": "sections.cs-results",
        "pill": "RESULTS",
        "headingPrefix": "The",
        "headingSerif": "Impact",
        "description": "Project outcomes described in the published case study.",
        "items": [
          {
            "value": "32%",
            "label": "Increase In Appointment Confirmations",
            "description": ""
          },
          {
            "value": "45%",
            "label": "Reduction In Manual Follow-Up Workload",
            "description": ""
          },
          {
            "value": "28%",
            "label": "Increase In Treatment Plan Acceptance",
            "description": ""
          },
          {
            "value": "22%",
            "label": "Increase In Pre-Visit Form Completion",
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
    "title": "Drupal to WordPress Migration",
    "slug": "drupal-to-wordpress",
    "pageType": "service",
    "seoTitle": "Drupal to WordPress Migration | Walstar Technologies",
    "seoDescription": "Get a Secure, SEO-Safe, and Zero-Downtime Drupal to WordPress Migration Handled by Experienced WordPress Experts.",
    "sections": [
      {
        "__component": "sections.hero",
        "variant": "compact",
        "chip": "Migration Services",
        "headlinePrefix": "Drupal to WordPress Migration",
        "description": "Seamless, SEO-safe, and zero-downtime migration from Drupal to WordPress handled by experienced engineers."
      },
      {
        "__component": "sections.migration-intro",
        "badgeText": "Drupal to WordPress Migration Service",
        "headingPrefix": "Migrate from Drupal Website to WordPress",
        "headingSerif": "without Losing SEO, Data, or Rankings",
        "description": "Get a Secure, SEO-Safe, and Zero-Downtime Drupal to WordPress Migration Handled by Experienced WordPress Experts.",
        "features": [
          { "label": "Zero Downtime", "iconName": "clock" },
          { "label": "SEO-Safe Migration", "iconName": "target" },
          { "label": "100% Data Security", "iconName": "shield" },
          { "label": "Faster Website Performance", "iconName": "zap" }
        ],
        "formTitle": "Drupal To WordPress Migration",
        "formSubmitLabel": "Get free migration estimate"
      },
      {
        "__component": "sections.partner-strip",
        "logos": [
          { "name": "BigCommerce" },
          { "name": "Shopify" },
          { "name": "Blacksmith" },
          { "name": "Razorpay" },
          { "name": "Certified" },
          { "name": "Clutch" }
        ]
      },
      {
        "__component": "sections.migration-audit",
        "badgeText": "Free Drupal Migration Audit",
        "headingPrefix": "Let’s Get Started With a",
        "headingSerif": "Free Consultation",
        "description": "Share your project details with us, and our experts will contact you to discuss the best migration strategy for your business.",
        "subtitle": "Why Businesses Trust Walstar for Website Migration :",
        "items": [
          { "text": "500+ Projects Delivered" },
          { "text": "8+ Years Web Development Experience" },
          { "text": "SEO-Safe Migration Process" },
          { "text": "Dedicated Migration Expert" },
          { "text": "Post-Migration Support Included" }
        ],
        "ctaLabel": "Request Free Drupal Migration Audit",
        "ctaHref": "#migration-enquiry"
      },
      {
              "__component": "sections.svc-capabilities",
              "pill": "CHALLENGES",
              "headingPrefix": "Why Businesses",
              "headingSerif": "Leave Drupal",
              "description": "Helping businesses migrate with minimal downtime and complete Data Security.",
              "gridColumns": "cols_3",
              "showCardCta": false,
              "capabilityItems": [
                      {
                              "title": "Complex Website Management",
                              "description": "Managing content structures, modules, permissions, and backend workflows in Drupal can become difficult for non-technical teams and growing businesses.",
                              "icon": "settings"
                      },
                      {
                              "title": "Expensive Maintenance & Development",
                              "description": "Drupal websites often require ongoing developer support, custom maintenance, and technical expertise, increasing long-term operational costs.",
                              "icon": "wallet"
                      },
                      {
                              "title": "SEO & Performance Optimization Limitations",
                              "description": "While Drupal supports SEO functionality, businesses often move to WordPress for easier SEO management, plugin flexibility, and streamlined optimization workflows.",
                              "icon": "search"
                      },
                      {
                              "title": "Scalability & Upgrade Challenges",
                              "description": "Major Drupal version upgrades and custom module compatibility can create complexity, redevelopment costs, and scalability challenges over time.",
                              "icon": "layers"
                      },
                      {
                              "title": "Limited Flexibility For Marketing Teams",
                              "description": "Marketing and content teams may find Drupal less intuitive for managing landing pages, publishing workflows, and day-to-day website updates.",
                              "icon": "megaphone"
                      },
                      {
                              "title": "Ongoing Support & Maintenance",
                              "description": "Managing content structures, modules, permissions, and backend workflows in Drupal can become difficult for non-technical teams and growing businesses.",
                              "icon": "headphones"
                      }
              ]
      },
      {
        "__component": "sections.svc-benefits",
        "pill": "OUR PROCESS",
        "headingPrefix": "Migrate from",
        "headingSerif": "Drupal to WordPress",
        "benefitItems": [
          {
            "title": "Discovery & migration assessment",
            "description": "We thoroughly audit your Drupal website's structure, content, integrations, functionality, and SEO performance to create a clear WordPress migration strategy with risk assessment, timeline, and cost estimation.",
            "icon": "search"
          },
          {
            "title": "WordPress architecture planning",
            "description": "We plan and structure your WordPress website by mapping Drupal content, rebuilding custom post types and taxonomies, defining Gutenberg blocks, and establishing a scalable theme and hosting strategy.",
            "icon": "layers"
          },
          {
            "title": "Structured content migration",
            "description": "We migrate all Drupal content, media, and relationships to WordPress using automated scripts, detailed validation, URL redirects, and staged quality checks to ensure data accuracy.",
            "icon": "database"
          },
          {
            "title": "Integration rebuild & quality assurance",
            "description": "We rebuild and thoroughly test all third-party integrations while validating performance, editorial workflows, security, compliance, and accessibility to ensure a smooth WordPress launch.",
            "icon": "shield"
          },
          {
            "title": "Launch & post-migration support",
            "description": "We launch your WordPress website with zero downtime, rollback protection, continuous monitoring, 30 days of dedicated support, technical documentation, and team training.",
            "icon": "rocket"
          }
        ]
      },
      {
        "__component": "sections.migration-comparison",
        "badgeText": "Don’t let a failed migration undermine it.",
        "headingPrefix": "Moving away from Drupal is",
        "headingSerif": "the smart move.",
        "intro": "In nearly every Drupal migration, the same three problems surface repeatedly. Here’s how we solve each one.",
        "cards": [
          {
            "problemTitle": "Scalability & Upgrade Challenges",
            "problemDescription": "Major Drupal version upgrades and custom module compatibility can create complexity, redevelopment costs, and scalability challenges over time.",
            "solutionTitle": "How We Protect SEO Performance",
            "solutionDescription": "We review every URL before migration starts, verify redirect behavior, and perform a full crawl test before the DNS cutover happens."
          },
          {
            "problemTitle": "Content Consistency",
            "problemDescription": "Drupal’s node architecture, framework, and Views don’t translate directly into WordPress. Without detailed planning, content arrives disorganized.",
            "solutionTitle": "How We Protect Content Accuracy",
            "solutionDescription": "We document every content type, taxonomy structure, field, and View during discovery. Everything is checked and validated against the original source."
          },
          {
            "problemTitle": "Team Efficiency",
            "problemDescription": "Your team already struggled to publish independently in Drupal without developer support. A poor migration simply recreates the same dependency in WordPress.",
            "solutionTitle": "How We Prevent Adoption Issues",
            "solutionDescription": "We design the platform around your team’s real publishing workflows. Live onboarding sessions and 30 days of Hypercare support are included by default."
          }
        ]
      },
      {
        "__component": "sections.migration-results",
        "badgeText": "Enterprise logistics platform migrates from",
        "headingPrefix": "Drupal to WordPress with",
        "headingSerif": "major performance improvements",
        "quote": "“We design the platform around your team’s real publishing workflows. Live onboarding sessions and 30 days of Hypercare support are included by default.”",
        "authorName": "Brian Stark",
        "authorRole": "Client",
        "highlights": [
          { "text": "500+ Projects Delivered" },
          { "text": "8+ Years Web Development Experience" },
          { "text": "SEO-Safe Migration Process" },
          { "text": "Dedicated Migration Expert" },
          { "text": "Post-Migration Support Included" }
        ],
        "metrics": [
          { "label": "Performance Score", "source": "PageSpeed Insights" },
          { "label": "Core Web Vitals", "source": "PageSpeed Insights" }
        ],
        "beforeLabel": "Before",
        "beforePlatform": "Drupal",
        "beforeScore": "48",
        "beforeStatus": "✕ Failed",
        "afterLabel": "After",
        "afterPlatform": "Wordpress",
        "afterScore": "93",
        "afterStatus": "✓ Passed"
      },
      {
        "__component": "sections.comparison-table",
        "badgeText": "Comparison",
        "headingPrefix": "Rebuilding on Drupal Again?",
        "headingSerif": "There’s a Better Alternative.",
        "intro": "Compare the long-term value of staying on Drupal vs moving to WordPress.",
        "leftColumnLabel": "Continue with Drupal",
        "rightColumnLabel": "Migrate to WordPress",
        "rows": [
          {
            "feature": "Upgrade Process",
            "leftValue": "Major Drupal upgrades often require rebuilding custom modules, themes, and integrations every few years.",
            "rightValue": "WordPress offers smoother updates with long-term backward compatibility and fewer disruptions."
          },
          {
            "feature": "Maintenance Cost",
            "leftValue": "Ongoing development, module updates, and support costs can become expensive over time.",
            "rightValue": "Lower maintenance costs allow you to focus more on growth and business improvements."
          },
          {
            "feature": "Content Management",
            "leftValue": "Many layout and structure changes still depend on developer assistance.",
            "rightValue": "WordPress gives your team full control with an easy visual editor and flexible page builder tools."
          },
          {
            "feature": "Plugin & Extension Ecosystem",
            "leftValue": "Some Drupal modules become outdated or unsupported, creating compatibility challenges.",
            "rightValue": "A large and active WordPress plugin ecosystem makes adding features simple and scalable."
          },
          {
            "feature": "Scalability & Flexibility",
            "leftValue": "Frequent upgrades and technical complexity can slow down future expansion.",
            "rightValue": "WordPress provides a flexible platform that scales easily with your business needs."
          },
          {
            "feature": "Ownership & Control",
            "leftValue": "Major Drupal version changes may require significant redevelopment efforts.",
            "rightValue": "With WordPress, you maintain full ownership and can evolve your website at your own pace."
          }
        ]
      },
      {
        "__component": "sections.migration-stats",
        "headingPrefix": "Why Businesses Trust us for",
        "headingSerif": "Website Migration",
        "stats": [
          { "value": "500+", "label": "Projects Delivered" },
          { "value": "8+", "label": "Years Of Web Development Experience" },
          { "value": "460+", "label": "Happy Clients Worldwide" },
          { "value": "140+", "label": "IT Network" }
        ]
      },
      {
        "__component": "sections.svc-approach-grid",
        "pill": "BENEFITS",
        "headingPrefix": "The Enterprise",
        "headingSerif": "Benefits of WordPress",
        "description": "Own the platform, shape the roadmap, and publish content without relying on developers.",
        "cards": [
          {
            "title": "Fully Owned Platform",
            "description": "No platform licensing costs. Your website and code belong to you. Extend it, customize it, or switch partners whenever needed.",
            "icon": "key"
          },
          {
            "title": "Publishing Autonomy",
            "description": "Gutenberg blocks give marketing teams a flexible visual builder. Create, edit, and launch pages without submitting developer requests",
            "icon": "edit"
          },
          {
            "title": "Flexible Plugin & Integration Ecosystem",
            "description": "Access thousands of WordPress plugins and integrations to extend website functionality without complex custom development or platform limitations.",
            "icon": "plug"
          },
          {
            "title": "Improved Performance & Scalability",
            "description": "WordPress allows businesses to scale websites efficiently with better performance optimization, responsive design, flexible hosting options.",
            "icon": "gauge"
          }
        ]
      },
      {
        "__component": "sections.what-we-migrate",
        "badgeText": "What we migrate",
        "headingPrefix": "What We Safely Migrate From",
        "headingSerif": "Drupal to WordPress",
        "intro": "Own the platform, shape the roadmap, and publish content without relying on developers.",
        "items": [
          { "label": "Pages & Posts", "background": "#f6f7fd", "iconName": "pages" },
          { "label": "Images & Media Files", "background": "#fdfeff", "iconName": "media" },
          { "label": "Menus & Navigation", "background": "#ffefec", "iconName": "menus" },
          { "label": "SEO Titles", "background": "#eef7f3", "iconName": "seo" },
          { "label": "URLs & Redirects", "background": "#f9f6ef", "iconName": "urls" },
          { "label": "Blog Content", "background": "#f9f6ef", "iconName": "blog" },
          { "label": "Contact Forms", "background": "#eef7f3", "iconName": "forms" },
          { "label": "User Data", "background": "#ffefec", "iconName": "users" },
          { "label": "Design Layout", "background": "#f6f7fd", "iconName": "layout" },
          { "label": "Custom Features", "background": "#fdfeff", "iconName": "custom" }
        ]
      },
      {
        "__component": "sections.faq-section",
        "items": [
          {
            "question": "How long does Drupal to WordPress migration take?",
            "answer": "The migration timeline depends on your website size and complexity. Small websites usually take 1–2 weeks, while enterprise-level websites may require additional time."
          },
          {
            "question": "Will there be any downtime during migration?",
            "answer": "We use staging environments and planned deployment strategies to ensure minimal downtime during the migration process."
          },
          {
            "question": "Is my data safe during migration?",
            "answer": "Yes, we follow secure migration practices, including complete backups and testing, to ensure zero data loss."
          },
          {
            "question": "Will my SEO rankings be affected after migration?",
            "answer": "No, we preserve URL structures, redirects, metadata, and SEO settings to maintain your search engine rankings."
          },
          {
            "question": "Can you migrate custom Drupal functionalities?",
            "answer": "Yes, we can migrate or rebuild custom modules, APIs, integrations, and advanced functionalities in WordPress."
          }
        ]
      }
    ]
  },
  {
    "title": "Joomla to WordPress Migration",
    "slug": "joomla-to-wordpress",
    "pageType": "service",
    "seoTitle": "Joomla to WordPress Migration | Walstar Technologies",
    "seoDescription": "Get a Secure, SEO-Safe, and Zero-Downtime Joomla to WordPress Migration Handled by Experienced WordPress Experts.",
    "sections": [
      {
        "__component": "sections.hero",
        "variant": "compact",
        "chip": "Migration Services",
        "headlinePrefix": "Joomla to WordPress Migration",
        "description": "Seamless, SEO-safe, and zero-downtime migration from Joomla to WordPress handled by experienced engineers."
      },
      {
        "__component": "sections.migration-intro",
        "badgeText": "Joomla to WordPress Migration Service",
        "headingPrefix": "Upgrade Joomla Website to WordPress",
        "headingSerif": "for Better Performance and Security",
        "description": "Get a Secure, SEO-Safe, and Zero-Downtime Joomla-to-WordPress Migration Handled by Experienced WordPress Experts.",
        "features": [
          { "label": "Zero Downtime", "iconName": "clock" },
          { "label": "SEO-Safe Migration", "iconName": "target" },
          { "label": "100% Data Security", "iconName": "shield" },
          { "label": "Faster Website Performance", "iconName": "zap" }
        ],
        "formTitle": "Joomla to WordPress Migration",
        "formSubmitLabel": "Get Free Migration Estimate"
      },
      {
        "__component": "sections.partner-strip",
        "logos": [
          { "name": "BigCommerce" },
          { "name": "Shopify" },
          { "name": "Blacksmith" },
          { "name": "Razorpay" },
          { "name": "Certified" },
          { "name": "Clutch" }
        ]
      },
      {
        "__component": "sections.migration-audit",
        "badgeText": "Free Joomla Migration Audit",
        "headingPrefix": "Let’s Get Started With a",
        "headingSerif": "Free Consultation",
        "description": "Share your project details with us, and our experts will contact you to discuss the best migration strategy for your business.",
        "subtitle": "Why Businesses Trust Walstar for Website Migration :",
        "items": [
          { "text": "500+ Projects Delivered" },
          { "text": "8+ Years Web Development Experience" },
          { "text": "SEO-Safe Migration Process" },
          { "text": "Dedicated Migration Expert" },
          { "text": "Post-Migration Support Included" }
        ],
        "ctaLabel": "Request Free Joomla Migration Audit",
        "ctaHref": "#migration-enquiry"
      },
      {
              "__component": "sections.svc-capabilities",
              "pill": "CHALLENGES",
              "headingPrefix": "Why Businesses",
              "headingSerif": "Leave Joomla",
              "description": "Helping businesses migrate from Joomla to WordPress with minimal downtime and complete Data Security.",
              "gridColumns": "cols_3",
              "showCardCta": false,
              "capabilityItems": [
                      {
                              "title": "Outdated Joomla Websites Are More Vulnerable to Security Attacks",
                              "description": "Older Joomla installations and outdated extensions can create security vulnerabilities, making websites harder to protect and maintain over time.",
                              "icon": "shield"
                      },
                      {
                              "title": "Limited Updates & Extensions",
                              "description": "Many Joomla extensions receive limited support or compatibility updates, restricting functionality and future scalability.",
                              "icon": "layers"
                      },
                      {
                              "title": "Difficult Backend Management",
                              "description": "Managing content, users, and website settings in Joomla can feel complex, especially for non-technical teams.",
                              "icon": "settings"
                      },
                      {
                              "title": "Expensive Maintenance",
                              "description": "Custom fixes, extension conflicts, and ongoing technical support often increase long-term maintenance costs.",
                              "icon": "wallet"
                      },
                      {
                              "title": "SEO Limitations",
                              "description": "Joomla websites may require additional configuration and extensions to achieve the same SEO flexibility that WordPress offers more naturally.",
                              "icon": "search"
                      },
                      {
                              "title": "Mobile Responsiveness Issues",
                              "description": "Older Joomla themes may not deliver a fully responsive experience across modern devices, affecting usability and engagement.",
                              "icon": "smartphone"
                      }
              ]
      },
      {
        "__component": "sections.svc-benefits",
        "pill": "Our Process",
        "headingPrefix": "Migrate from",
        "headingSerif": "Joomla to WordPress",
        "benefitItems": [
          {
            "title": "1. Website Analysis & Planning",
            "description": "We begin by reviewing your existing Joomla website structure, content, extensions, and functionalities. Our migration experts create a customized migration strategy to ensure a smooth and risk-free transition to WordPress.",
            "icon": "search"
          },
          {
            "title": "2. Secure Backup & Data Preparation",
            "description": "Before starting the migration, we create a complete backup of your Joomla website to protect all important files, databases, and media assets during the migration process.",
            "icon": "layers"
          },
          {
            "title": "3. Content & Media Migration",
            "description": "Our team carefully transfers all website content from Joomla to WordPress, including pages, blogs, images, videos, categories, menus, and other essential website data.",
            "icon": "database"
          },
          {
            "title": "4. Theme & Functionality Setup",
            "description": "We recreate or customize your website design in WordPress and replace Joomla extensions with suitable WordPress plugins to maintain functionality and improve user experience.",
            "icon": "shield"
          },
          {
            "title": "5. Website Launch & Ongoing Support",
            "description": "After successful testing, we launch your new WordPress website with minimal downtime and provide ongoing support to ensure smooth performance and long-term stability.",
            "icon": "rocket"
          }
        ]
      },
      {
        "__component": "sections.migration-comparison",
        "badgeText": "Don’t Let a Poor Migration Affect Your Business",
        "headingPrefix": "Move from Joomla to WordPress",
        "headingSerif": "with Confidence",
        "intro": "We don’t just migrate Joomla websites we modernize them with AI-ready architecture, faster performance, better SEO, and scalable WordPress systems.",
        "cards": [
          {
            "problemTitle": "SEO Preservation",
            "problemDescription": "Your website rankings and organic traffic are valuable. Without proper URL mapping and SEO migration, search visibility can drop after migration.",
            "solutionTitle": "How We Protect SEO Performance",
            "solutionDescription": "We preserve metadata, maintain URL structures, implement 301 redirects, and perform detailed SEO testing before the website goes live."
          },
          {
            "problemTitle": "Content Accuracy",
            "problemDescription": "Joomla websites often contain complex content structures, categories, menus, and media files that require careful migration to WordPress.",
            "solutionTitle": "How We Maintain Content Structure",
            "solutionDescription": "We accurately migrate pages, blogs, images, menus, categories, and media while preserving formatting and overall website organization."
          },
          {
            "problemTitle": "Website Functionality",
            "problemDescription": "Joomla extensions and custom features may not directly work in WordPress without proper replacement and configuration.",
            "solutionTitle": "How We Rebuild Functionality",
            "solutionDescription": "We replace Joomla extensions with suitable WordPress plugins and recreate custom functionalities for smooth website performance."
          }
        ]
      },
      {
        "__component": "sections.migration-results",
        "badgeText": "Enterprise Joomla Website Successfully Migrated to WordPress",
        "headingPrefix": "Joomla to WordPress Migration with",
        "headingSerif": "Better Speed, SEO & Scalability",
        "quote": "“Migrating from Joomla to WordPress gave us a faster, more flexible, and easier-to-manage website while preserving the user experience and SEO performance we had already built.”",
        "authorName": "Pat Dolan",
        "authorRole": "CEO",
        "highlights": [
          { "text": "Website Performance Score Improved Significantly" },
          { "text": "SEO Rankings & Search Visibility Successfully Preserved" },
          { "text": "Faster Website Speed & Better Core Web Vitals" },
          { "text": "Existing Website Design Maintained During Migration" },
          { "text": "Improved Content Management & Publishing Workflow" },
          { "text": "Scalable WordPress Architecture for Future Growth" }
        ],
        "metrics": [
          { "label": "Performance Score", "source": "PageSpeed Insights" },
          { "label": "Core Web Vitals", "source": "PageSpeed Insights" }
        ],
        "beforeLabel": "Before",
        "beforePlatform": "Joomla",
        "beforeScore": "45",
        "beforeStatus": "✕ Failed",
        "afterLabel": "After",
        "afterPlatform": "WordPress",
        "afterScore": "95",
        "afterStatus": "✓ Passed"
      },
      {
        "__component": "sections.comparison-table",
        "badgeText": "Comparison",
        "headingPrefix": "Rebuilding your Website on",
        "headingSerif": "Joomla again?",
        "intro": "Switch from Joomla to WordPress for Better Flexibility & Growth",
        "leftColumnLabel": "Continue with Joomla",
        "rightColumnLabel": "Migrate to WordPress",
        "rows": [
          {
            "feature": "Website Management",
            "leftValue": "Managing content and layouts often requires technical knowledge or developer support.",
            "rightValue": "WordPress offers an intuitive dashboard with easy content management and visual editing tools."
          },
          {
            "feature": "Maintenance & Updates",
            "leftValue": "Joomla updates and extension compatibility can become complex over time.",
            "rightValue": "WordPress provides smoother updates with a large ecosystem of regularly maintained plugins."
          },
          {
            "feature": "SEO Flexibility",
            "leftValue": "SEO optimization may require additional configuration and technical setup.",
            "rightValue": "WordPress offers powerful SEO tools and plugins for better search engine visibility."
          },
          {
            "feature": "Design & Customization",
            "leftValue": "Custom design changes can take more development effort and time.",
            "rightValue": "WordPress allows faster customization with flexible themes and page builders."
          },
          {
            "feature": "Plugin & Extension Support",
            "leftValue": "Some Joomla extensions may become outdated or difficult to maintain.",
            "rightValue": "WordPress has a vast plugin marketplace for scalable website functionality."
          },
          {
            "feature": "Business Scalability",
            "leftValue": "Expanding website features may require complex redevelopment.",
            "rightValue": "WordPress makes scaling your website easier with flexible integrations and tools."
          },
          {
            "feature": "Cost Efficiency",
            "leftValue": "Ongoing maintenance and development costs can increase over time.",
            "rightValue": "Lower development and maintenance costs help businesses grow more efficiently."
          }
        ]
      },
      {
        "__component": "sections.migration-stats",
        "headingPrefix": "Why Businesses Trust Us for",
        "headingSerif": "Website Migration",
        "stats": [
          { "value": "500+", "label": "Website Delivered" },
          { "value": "8+", "label": "Years Of Web Development Experience" },
          { "value": "450+", "label": "Global Clients" },
          { "value": "140+", "label": "IT Network" }
        ]
      },
      {
        "__component": "sections.svc-approach-grid",
        "pill": "BENEFITS",
        "headingPrefix": "The Business Benefits of Moving from",
        "headingSerif": "Joomla to WordPress",
        "description": "Own your website, simplify content management, and scale your digital presence with a flexible, future-ready WordPress platform.",
        "cards": [
          {
            "title": "Easy Website Management",
            "description": "WordPress offers a user-friendly dashboard that makes managing pages, blogs, media, and updates simple, even for non-technical teams.",
            "icon": "edit"
          },
          {
            "title": "Better SEO & Marketing Flexibility",
            "description": "WordPress provides powerful SEO tools and marketing integrations to help improve search rankings, traffic, and lead generation.",
            "icon": "search"
          },
          {
            "title": "Flexible Plugin Ecosystem",
            "description": "Access thousands of WordPress plugins to extend website functionality without complex development or platform limitations.",
            "icon": "plug"
          },
          {
            "title": "Improved Performance & Scalability",
            "description": "WordPress allows businesses to scale websites efficiently with better speed optimization, responsive design, and flexible hosting options.",
            "icon": "gauge"
          }
        ]
      },
      {
        "__component": "sections.what-we-migrate",
        "badgeText": "What We Migrate",
        "headingPrefix": "What we Safely Migrate from",
        "headingSerif": "Joomla to WordPress",
        "intro": "We preserve your content, design structure, and SEO elements to make your migration stress-free and reliable.",
        "items": [
          { "label": "Pages & Posts", "background": "#f6f7fd", "iconName": "pages" },
          { "label": "Images & Media Files", "background": "#fdfeff", "iconName": "media" },
          { "label": "Menus & Navigation", "background": "#ffefec", "iconName": "menus" },
          { "label": "SEO Titles", "background": "#eef7f3", "iconName": "seo" },
          { "label": "URLs & Redirects", "background": "#f9f6ef", "iconName": "urls" },
          { "label": "Blog Content", "background": "#f9f6ef", "iconName": "blog" },
          { "label": "Contact Forms", "background": "#eef7f3", "iconName": "forms" },
          { "label": "User Data", "background": "#ffefec", "iconName": "users" },
          { "label": "Design Layout", "background": "#f6f7fd", "iconName": "layout" },
          { "label": "Custom Features", "background": "#fdfeff", "iconName": "custom" }
        ]
      },
      {
        "__component": "sections.faq-section",
        "items": [
          {
            "question": "1. Will my Google rankings drop after migration?",
            "answer": "No. We follow an SEO-safe migration process that preserves your URLs, metadata, redirects, and search engine rankings to minimize any SEO impact."
          },
          {
            "question": "2. Will all my blog posts and content migrate?",
            "answer": "Yes. We migrate blog posts, pages, images, categories, tags, and other important website content without data loss."
          },
          {
            "question": "3. Can you redesign my website during migration?",
            "answer": "Absolutely. We can migrate your existing website as-is or redesign it with a modern WordPress layout for better performance and conversions."
          },
          {
            "question": "4. How long does Joomla to WordPress migration take?",
            "answer": "The timeline depends on the website size and complexity. Most standard business websites are completed within 1–3 weeks."
          },
          {
            "question": "5. Will my website URLs remain the same?",
            "answer": "Yes. We try to preserve your existing URL structure to maintain SEO rankings and avoid broken links."
          },
          {
            "question": "6. What happens if something breaks after migration?",
            "answer": "We provide post-migration support and testing to quickly fix any issues after launch and ensure your website runs smoothly."
          }
        ]
      }
    ]
  },
  {
    "title": "HubSpot to WordPress Migration",
    "slug": "hubspot-to-wordpress",
    "pageType": "service",
    "seoTitle": "HubSpot to WordPress Migration | Walstar Technologies",
    "seoDescription": "Get a Secure, SEO-Safe, and Zero-Downtime HubSpot-to-WordPress Migration Handled by Experienced WordPress Experts.",
    "sections": [
      {
        "__component": "sections.hero",
        "variant": "compact",
        "chip": "Migration Services",
        "headlinePrefix": "HubSpot to WordPress Migration",
        "description": "Get a Secure, SEO-Safe, and Zero-Downtime HubSpot-to-WordPress Migration Handled by Experienced WordPress Experts."
      },
      {
        "__component": "sections.migration-intro",
        "badgeText": "Upgrade Your HubSpot to WordPress",
        "headingPrefix": "Upgrade your HubSpot Website to WordPress",
        "headingSerif": "for Better Flexibility and Control",
        "description": "Get a Secure, SEO-Safe, and Zero-Downtime HubSpot-to-WordPress Migration Handled by Experienced WordPress Experts.",
        "features": [
          { "label": "SEO-Safe Website Transfer", "iconName": "target" },
          { "label": "Secure Content And Data Migration", "iconName": "shield" },
          { "label": "Faster Website Performance", "iconName": "zap" },
          { "label": "Better Customization And Flexibility", "iconName": "clock" }
        ],
        "formTitle": "HubSpot to WordPress Migration",
        "formSubmitLabel": "Get Free Migration Estimate"
      },
      {
        "__component": "sections.partner-strip",
        "logos": [
          { "name": "Shopify" },
          { "name": "BigCommerce" },
          { "name": "Blacksmith" },
          { "name": "Zoho Partners" },
          { "name": "Certified" },
          { "name": "Razorpay" }
        ]
      },
      {
        "__component": "sections.migration-audit",
        "badgeText": "Free HubSpot to WordPress Migration Audit",
        "headingPrefix": "Let’s Get Started with a",
        "headingSerif": "Free Consultation",
        "description": "Share your project details with us, and our experts will contact you to discuss the best migration strategy for your business.",
        "subtitle": "Why Businesses Trust Walstar for Website Migration",
        "items": [
          { "text": "500+ Projects Delivered" },
          { "text": "8+ Years Web Development Experience" },
          { "text": "SEO-Safe Migration Process" },
          { "text": "Dedicated Migration Expert" },
          { "text": "Post-Migration Support Included" }
        ],
        "ctaLabel": "Request Free HubSpot Migration Audit",
        "ctaHref": "#migration-enquiry"
      },
      {
        "__component": "sections.svc-capabilities",
        "pill": "CHALLENGES",
        "headingPrefix": "Why Businesses",
        "headingSerif": "Leave HubSpot",
        "description": "Helping businesses migrate from HubSpot to WordPress with better flexibility, scalability, and long-term website control.",
        "gridColumns": "cols_3",
        "showCardCta": false,
        "capabilityItems": [
          {
            "title": "Higher Platform Costs",
            "description": "HubSpot websites can become expensive as businesses grow and require additional features, users, or marketing tools.",
            "icon": "wallet"
          },
          {
            "title": "Limited Customization",
            "description": "Many businesses move to WordPress for greater design flexibility, custom functionality, and complete control over their website experience.",
            "icon": "settings"
          },
          {
            "title": "Restricted Scalability",
            "description": "Scaling advanced website features and integrations in HubSpot can be limiting for growing businesses and complex websites.",
            "icon": "layers"
          },
          {
            "title": "Content Management Limitations",
            "description": "Growing teams may need more flexible content workflows, publishing control, and customization options than HubSpot’s CMS structure allows.",
            "icon": "megaphone"
          },
          {
            "title": "Restricted SEO Flexibility",
            "description": "While HubSpot offers built-in SEO features, businesses often require deeper technical SEO customization and optimization capabilities available in WordPress.",
            "icon": "search"
          },
          {
            "title": "Platform Dependency",
            "description": "HubSpot websites rely heavily on the platform’s ecosystem, which can limit hosting flexibility, customization freedom, and long-term ownership compared to WordPress.",
            "icon": "headphones"
          }
        ]
      },
      {
        "__component": "sections.svc-benefits",
        "pill": "Our Process",
        "headingPrefix": "Migrate from",
        "headingSerif": "HubSpot to WordPress",
        "benefitItems": [
          {
            "title": "1. Website Analysis & Planning",
            "description": "We begin by reviewing your existing HubSpot website structure, content, pages, forms, and integrations. Our migration experts create a customized migration strategy to ensure a smooth, secure, and SEO-friendly transition to WordPress.\n\n• HubSpot Website Audit\n• Migration Strategy Planning\n• Content & Page Analysis\n• SEO & URL Structure Review",
            "icon": "search"
          },
          {
            "title": "2. Secure Content & Design Migration",
            "description": "Our team carefully migrates your website content, blogs, media files, and design elements while maintaining brand consistency and minimizing downtime during the migration process.\n\n• Content & Media Migration\n• Design Recreation In WordPress\n• Blog & Landing Page Transfer\n• Mobile Responsiveness Optimization",
            "icon": "layers"
          },
          {
            "title": "3. WordPress Development & Optimization",
            "description": "We build and optimize your new WordPress website for speed, flexibility, scalability, and better content management.\n\n• Custom WordPress Setup\n• Performance Optimization\n• Plugin & Feature Integration\n• Security Configuration",
            "icon": "database"
          },
          {
            "title": "4. SEO Preservation & Testing",
            "description": "Before launch, we thoroughly test your new WordPress website to ensure all pages, redirects, SEO settings, and functionality work properly without affecting search rankings.\n\n• SEO-Safe Redirect Setup\n• Functional & Speed Testing\n• Cross-Device Compatibility Check\n• Final Quality Assurance",
            "icon": "shield"
          },
          {
            "title": "5. Launch & Post-Migration Support",
            "description": "Once everything is verified, we launch your WordPress website with ongoing support and guidance to ensure a successful transition from HubSpot.\n\n• Smooth Website Launch\n• Post-Migration Support\n• WordPress Training Assistance\n• Ongoing Maintenance Support",
            "icon": "rocket"
          }
        ]
      },
      {
        "__component": "sections.migration-comparison",
        "badgeText": "Don’t Let a Poor Migration Affect Your Business",
        "headingPrefix": "Move from HubSpot to WordPress",
        "headingSerif": "with Confidence",
        "intro": "We don’t just migrate HubSpot websites — we help businesses move to a more flexible, scalable, and SEO-friendly WordPress platform built for long-term growth and better website control.",
        "cards": [
          {
            "problemTitle": "SEO Preservation",
            "problemDescription": "Your website rankings and organic traffic are important. We carefully manage URL structures, metadata, and redirects to help maintain SEO performance after migration.",
            "solutionTitle": "How We Protect SEO Performance",
            "solutionDescription": "We implement SEO-safe migration practices including 301 redirects, metadata preservation, structured URL mapping, and detailed pre-launch testing."
          },
          {
            "problemTitle": "Content Accuracy",
            "problemDescription": "HubSpot websites often include landing pages, blog structures, forms, and marketing content that require careful migration into WordPress without data loss.",
            "solutionTitle": "How We Maintain Content Structure",
            "solutionDescription": "We accurately migrate pages, blogs, images, forms, and media content while preserving layout, organization, and user experience across the new WordPress website."
          },
          {
            "problemTitle": "Improved Website Flexibility",
            "problemDescription": "WordPress provides greater customization, plugin support, and development flexibility compared to restrictive platform limitations.",
            "solutionTitle": "Better Performance & Scalability",
            "solutionDescription": "We optimize your new WordPress website for faster loading speed, scalability, mobile responsiveness, and easier content management."
          }
        ]
      },
      {
        "__component": "sections.migration-results",
        "badgeText": "Enterprise HubSpot Website Successfully Migrated to WordPress",
        "headingPrefix": "HubSpot to WordPress Migration with",
        "headingSerif": "Better Speed, SEO & Flexibility",
        "quote": "“Migrating from HubSpot to WordPress gave us greater flexibility, better website control, and improved performance while maintaining our SEO rankings and user experience.”",
        "authorName": "Brent Suen",
        "authorRole": "Client",
        "highlights": [
          { "text": "Website Performance Improved Significantly" },
          { "text": "SEO Rankings & Search Visibility Successfully Preserved" },
          { "text": "Faster Website Speed & Better Core Web Vitals" },
          { "text": "Existing Website Design Maintained During Migration" },
          { "text": "Easier Content Management & Publishing Workflow" },
          { "text": "Scalable WordPress Architecture for Future Growth" }
        ],
        "metrics": [
          { "label": "Performance Score", "source": "PageSpeed Insights" },
          { "label": "Core Web Vitals", "source": "PageSpeed Insights" }
        ],
        "beforeLabel": "Before",
        "beforePlatform": "HubSpot",
        "beforeScore": "52",
        "beforeStatus": "✕ Failed",
        "afterLabel": "After",
        "afterPlatform": "WordPress",
        "afterScore": "96",
        "afterStatus": "✓ Passed"
      },
      {
        "__component": "sections.comparison-table",
        "badgeText": "Comparison",
        "headingPrefix": "Still Building Your Website",
        "headingSerif": "on HubSpot?",
        "intro": "Move from HubSpot to WordPress for Better Flexibility & Scalability",
        "leftColumnLabel": "Continue with HubSpot",
        "rightColumnLabel": "Migrate to WordPress",
        "rows": [
          {
            "feature": "Website Management",
            "leftValue": "Managing pages and content can become restrictive as your website grows.",
            "rightValue": "WordPress offers flexible content management with easier customization and control."
          },
          {
            "feature": "Platform Costs",
            "leftValue": "Monthly subscription and feature costs can increase significantly over time.",
            "rightValue": "WordPress provides a more cost-effective and scalable website solution."
          },
          {
            "feature": "SEO Flexibility",
            "leftValue": "Advanced SEO customization may involve platform limitations or require workarounds.",
            "rightValue": "WordPress supports powerful SEO plugins and complete optimization flexibility."
          },
          {
            "feature": "Design & Customization",
            "leftValue": "Custom design changes can be limited by platform structure and templates.",
            "rightValue": "WordPress allows complete design freedom with custom themes and builders."
          },
          {
            "feature": "Integrations & Features",
            "leftValue": "Some advanced integrations may require higher-tier plans or custom setup.",
            "rightValue": "WordPress supports thousands of plugins and third-party integrations."
          },
          {
            "feature": "Business Scalability",
            "leftValue": "Scaling complex website features can become expensive and restrictive.",
            "rightValue": "WordPress makes scaling easier with flexible architecture and development options."
          },
          {
            "feature": "Content Ownership",
            "leftValue": "Platform dependency can limit long-term flexibility and migration freedom.",
            "rightValue": "WordPress gives full ownership and control over your website and content."
          },
          {
            "feature": "Performance Optimization",
            "leftValue": "Performance improvements can be limited by platform restrictions.",
            "rightValue": "WordPress allows advanced speed optimization and hosting flexibility."
          }
        ]
      },
      {
        "__component": "sections.migration-stats",
        "headingPrefix": "Why Businesses Trust Us for",
        "headingSerif": "Website Migration",
        "stats": [
          { "value": "500+", "label": "Websites Delivered" },
          { "value": "8+", "label": "Years Of Web Development Experience" },
          { "value": "450+", "label": "Global Clients" },
          { "value": "140+", "label": "IT Network" }
        ]
      },
      {
        "__component": "sections.svc-approach-grid",
        "pill": "BENEFITS",
        "headingPrefix": "The Business Benefits of Moving from",
        "headingSerif": "HubSpot to WordPress",
        "description": "Take full control of your website, improve flexibility, and build a scalable digital presence with a powerful WordPress platform.",
        "cards": [
          {
            "title": "Easier Website Management",
            "description": "WordPress offers a flexible and user-friendly dashboard that makes managing pages, blogs, media, and website updates simple for teams of all sizes.",
            "icon": "key"
          },
          {
            "title": "Better SEO & Marketing Flexibility",
            "description": "WordPress supports advanced SEO tools, custom optimization, and marketing integrations to help improve search rankings, traffic, and lead generation.",
            "icon": "edit"
          },
          {
            "title": "Greater Design & Customization Freedom",
            "description": "Build fully customized website experiences without the design and functionality limitations often found in closed platforms.",
            "icon": "plug"
          },
          {
            "title": "Improved Performance & Scalability",
            "description": "WordPress allows businesses to scale websites more efficiently with better speed optimization, flexible hosting, and advanced functionality support.",
            "icon": "gauge"
          }
        ]
      },
      {
        "__component": "sections.what-we-migrate",
        "badgeText": "What We Migrate",
        "headingPrefix": "What we Safely Migrate from",
        "headingSerif": "HubSpot to WordPress",
        "intro": "We preserve your content, design structure, and SEO elements to make your migration stress-free and reliable.",
        "items": [
          { "label": "Pages & Posts", "background": "#f6f7fd", "iconName": "pages" },
          { "label": "Images & Media Files", "background": "#fdfeff", "iconName": "media" },
          { "label": "Menus & Navigation", "background": "#ffefec", "iconName": "menus" },
          { "label": "SEO Titles", "background": "#eef7f3", "iconName": "seo" },
          { "label": "URLs & Redirects", "background": "#f9f6ef", "iconName": "urls" },
          { "label": "Blog Content", "background": "#f9f6ef", "iconName": "blog" },
          { "label": "Contact Forms", "background": "#eef7f3", "iconName": "forms" },
          { "label": "User Data", "background": "#ffefec", "iconName": "users" },
          { "label": "Design Layout", "background": "#f6f7fd", "iconName": "layout" },
          { "label": "Custom Features", "background": "#fdfeff", "iconName": "custom" }
        ]
      },
      {
        "__component": "sections.faq-section",
        "items": [
          {
            "question": "1. Why should I move from HubSpot to WordPress?",
            "answer": "WordPress offers greater flexibility, better customization, advanced SEO capabilities, and lower long-term website management costs compared to platform-restricted solutions."
          },
          {
            "question": "2. Will my SEO rankings be affected during migration?",
            "answer": "Our migration process follows SEO-safe practices including URL mapping, metadata preservation, and 301 redirects to help protect your rankings and organic traffic."
          },
          {
            "question": "3. Can all my HubSpot content be migrated to WordPress?",
            "answer": "Yes, we can migrate pages, blogs, images, forms, media files, and important website content while maintaining structure and design consistency."
          },
          {
            "question": "4. Will my new WordPress website be mobile-friendly?",
            "answer": "Absolutely. Your WordPress website will be fully responsive and optimized for seamless performance across mobile, tablet, and desktop devices."
          },
          {
            "question": "5. Is WordPress easier to manage after migration?",
            "answer": "Yes. WordPress provides a user-friendly dashboard that makes managing pages, blogs, content, and website updates much easier for non-technical teams."
          },
          {
            "question": "6. Can I customize my website more with WordPress?",
            "answer": "WordPress offers complete customization flexibility with thousands of plugins, themes, and custom development options to support business growth."
          }
        ]
      }
    ]
  },
  {
    "title": "Squarespace to WordPress Migration",
    "slug": "squarespace-to-wordpress",
    "pageType": "service",
    "seoTitle": "Squarespace to WordPress Migration | Walstar Technologies",
    "seoDescription": "Get a Secure, SEO-Safe, and Zero-Downtime Squarespace-to-WordPress Migration Handled by Experienced WordPress Experts.",
    "sections": [
      {
        "__component": "sections.hero",
        "variant": "compact",
        "chip": "Migration Services",
        "headlinePrefix": "Squarespace to WordPress Migration",
        "description": "Get a Secure, SEO-Safe, and Zero-Downtime Squarespace-to-WordPress Migration Handled by Experienced WordPress Experts."
      },
      {
        "__component": "sections.migration-intro",
        "badgeText": "Migrate from Squarespace to WordPress Without Losing SEO or Data",
        "headingPrefix": "Upgrade",
        "headingSerif": "Squarespace Website to WordPress for Better Performance and Security",
        "description": "Get a Secure, SEO-Safe, and Zero-Downtime Squarespace-to-WordPress Migration Handled by Experienced WordPress Experts.",
        "features": [
          { "label": "Zero Downtime", "iconName": "clock" },
          { "label": "SEO-Safe Migration", "iconName": "target" },
          { "label": "100% Data Security", "iconName": "shield" },
          { "label": "Faster Website Performance", "iconName": "zap" }
        ],
        "formTitle": "Squarespace To WordPress Migration",
        "formSubmitLabel": "Get Free Migration Estimate"
      },
      {
        "__component": "sections.partner-strip",
        "logos": [
          { "name": "Shopify" },
          { "name": "BigCommerce" },
          { "name": "Blacksmith" },
          { "name": "Zoho Partners" },
          { "name": "Certified" },
          { "name": "Razorpay" }
        ]
      },
      {
        "__component": "sections.migration-audit",
        "badgeText": "Free Squarespace Migration Audit",
        "headingPrefix": "Let’s Get Started with a",
        "headingSerif": "Free Consultation",
        "description": "Share your project details with us, and our experts will contact you to discuss the best migration strategy for your business.",
        "subtitle": "Why Businesses Trust Walstar for Website Migration",
        "items": [
          { "text": "500+ Projects Delivered" },
          { "text": "8+ Years Web Development Experience" },
          { "text": "SEO-Safe Migration Process" },
          { "text": "Dedicated Migration Expert" },
          { "text": "Post-Migration Support Included" }
        ],
        "ctaLabel": "Request Free Squarespace Migration Audit",
        "ctaHref": "#migration-enquiry"
      },
      {
        "__component": "sections.svc-capabilities",
        "pill": "CHALLENGES",
        "headingPrefix": "Why Businesses",
        "headingSerif": "Leave Squarespace",
        "description": "Helping businesses migrate from Squarespace to WordPress with minimal downtime and complete Data Security.",
        "gridColumns": "cols_3",
        "showCardCta": false,
        "capabilityItems": [
          {
            "title": "Limited Customization Flexibility",
            "description": "Squarespace works well for simple websites, but businesses often outgrow its customization limits when they need advanced functionality or unique user experiences.",
            "icon": "settings"
          },
          {
            "title": "Scalability Challenges",
            "description": "As content, traffic, and feature requirements grow, managing a large or complex website inside Squarespace can become restrictive.",
            "icon": "layers"
          },
          {
            "title": "Limited Plugin & Integration Options",
            "description": "Squarespace offers fewer third-party integrations and customization opportunities compared to WordPress’s extensive plugin ecosystem.",
            "icon": "wallet"
          },
          {
            "title": "Content Management Limitations",
            "description": "Growing teams may find Squarespace less flexible for managing dynamic content, multi-author workflows, and large-scale publishing needs.",
            "icon": "megaphone"
          },
          {
            "title": "Restricted SEO Control",
            "description": "While Squarespace includes basic SEO features, businesses may require deeper technical SEO customization and optimization capabilities available in WordPress.",
            "icon": "search"
          },
          {
            "title": "Platform Dependency",
            "description": "Squarespace websites rely heavily on the platform’s ecosystem, limiting flexibility, hosting control, and long-term ownership compared to WordPress.",
            "icon": "headphones"
          }
        ]
      },
      {
        "__component": "sections.svc-benefits",
        "pill": "Our Process",
        "headingPrefix": "Migrate from",
        "headingSerif": "Squarespace to WordPress",
        "benefitItems": [
          {
            "title": "1. Website Analysis & Planning",
            "description": "We begin by reviewing your existing Squarespace website structure, content, pages, and functionality. Our migration experts create a customized migration strategy to ensure a smooth and risk-free transition to WordPress.\n\n• Squarespace Website Audit\n• Migration Strategy Planning\n• Feature & Functionality Analysis\n• SEO & URL Structure Review",
            "icon": "search"
          },
          {
            "title": "2. Secure Backup & Data Preparation",
            "description": "Before starting the migration, we create a complete backup of your Squarespace website to protect all important content, media assets, and website data throughout the migration process.\n\n• Full Website Backup\n• Content & Data Protection\n• Media Asset Security\n• Safe Migration Environment Setup",
            "icon": "shield"
          },
          {
            "title": "3. Content & Media Migration",
            "description": "Our team carefully transfers all website content from Squarespace to WordPress, including pages, blogs, images, videos, galleries, navigation menus, and other essential website data.\n\n• Pages & Blog Migration\n• Images & Media Transfer\n• Navigation & URL Mapping\n• Content Formatting Preservation",
            "icon": "database"
          },
          {
            "title": "4. Theme & Functionality Setup",
            "description": "We recreate or customize your website design in WordPress and rebuild Squarespace functionality using scalable WordPress plugins, integrations, and custom features to improve flexibility and user experience.\n\n• Responsive WordPress Design\n• Plugin & Integration Setup\n• Custom Functionality Development\n• Performance Optimization",
            "icon": "layers"
          }
        ]
      },
      {
        "__component": "sections.migration-comparison",
        "badgeText": "Don’t Let a Poor Migration Affect Your Business",
        "headingPrefix": "Move from Squarespace to WordPress",
        "headingSerif": "with Confidence",
        "intro": "We don’t just migrate Squarespace websites; we modernize them with AI-ready architecture, faster performance, better SEO, and scalable WordPress systems.",
        "cards": [
          {
            "problemTitle": "SEO Preservation",
            "problemDescription": "Your website rankings and organic traffic are valuable. Without proper URL mapping and SEO migration, search visibility can decline after moving from Squarespace to WordPress.",
            "solutionTitle": "How We Protect SEO Performance",
            "solutionDescription": "We preserve metadata, maintain URL structures, implement 301 redirects, and perform detailed SEO testing before launch to help protect your existing rankings and traffic."
          },
          {
            "problemTitle": "Content Accuracy",
            "problemDescription": "Squarespace websites often contain structured pages, blogs, galleries, media assets, and custom layouts that require careful migration into WordPress.",
            "solutionTitle": "How We Maintain Content Structure",
            "solutionDescription": "We accurately migrate pages, blog content, images, navigation, galleries, and media while preserving formatting, structure, and overall user experience."
          },
          {
            "problemTitle": "Website Functionality",
            "problemDescription": "Squarespace’s built-in features and integrations may need to be rebuilt inside WordPress for greater flexibility and scalability.",
            "solutionTitle": "How We Rebuild Functionality",
            "solutionDescription": "We recreate important website functionality using scalable WordPress plugins, custom development, and flexible integrations tailored to your business needs."
          }
        ]
      },
      {
        "__component": "sections.migration-results",
        "badgeText": "Enterprise Squarespace Website Successfully Migrated to WordPress",
        "headingPrefix": "Squarespace to WordPress Migration with",
        "headingSerif": "Better Speed, SEO & Scalability",
        "quote": "“Migrating from Squarespace to WordPress gave us more control over our website, improved content management flexibility, and a scalable platform that better supports our long-term growth.”",
        "authorName": "Kit Sadgrove",
        "authorRole": "Client",
        "highlights": [
          { "text": "Website Performance Score Improved Significantly" },
          { "text": "SEO Rankings & Search Visibility Successfully Preserved" },
          { "text": "Faster Website Speed & Better Core Web Vitals" },
          { "text": "Existing Website Design Maintained During Migration" },
          { "text": "Improved Content Management & Publishing Workflow" },
          { "text": "Scalable WordPress Architecture for Future Growth" }
        ],
        "metrics": [
          { "label": "Performance Score", "source": "PageSpeed Insights" },
          { "label": "Core Web Vitals", "source": "PageSpeed Insights" }
        ],
        "beforeLabel": "Before",
        "beforePlatform": "Squarespace",
        "beforeScore": "46",
        "beforeStatus": "✕ Failed",
        "afterLabel": "After",
        "afterPlatform": "WordPress",
        "afterScore": "96",
        "afterStatus": "✓ Passed"
      },
      {
        "__component": "sections.comparison-table",
        "badgeText": "Comparison",
        "headingPrefix": "Rebuilding your Website",
        "headingSerif": "on Squarespace again?",
        "intro": "Switch from Squarespace to WordPress for Better Flexibility & Growth",
        "leftColumnLabel": "Continue with Squarespace",
        "rightColumnLabel": "Migrate to WordPress",
        "rows": [
          {
            "feature": "Website Management",
            "leftValue": "Managing advanced content structures and scaling functionality can become restrictive over time.",
            "rightValue": "WordPress offers flexible content management with scalable publishing workflows and easier editing experiences."
          },
          {
            "feature": "Maintenance & Updates",
            "leftValue": "Platform limitations may restrict customization and advanced feature development.",
            "rightValue": "WordPress provides greater flexibility with thousands of plugins, integrations, and custom development options."
          },
          {
            "feature": "SEO Flexibility",
            "leftValue": "Advanced technical SEO customization may be limited for growing businesses.",
            "rightValue": "WordPress offers powerful SEO plugins and deeper technical SEO control for better search visibility."
          },
          {
            "feature": "Design & Customization",
            "leftValue": "Custom design flexibility may become limited as website requirements grow.",
            "rightValue": "WordPress enables faster customization with flexible themes, builders, and scalable design systems."
          },
          {
            "feature": "Plugin & Extension Support",
            "leftValue": "Third-party integrations and advanced business tools may be more limited.",
            "rightValue": "WordPress supports thousands of plugins and integrations for scalable website functionality."
          },
          {
            "feature": "Business Scalability",
            "leftValue": "Scaling content, workflows, and advanced functionality can become difficult over time.",
            "rightValue": "WordPress makes scaling easier with flexible hosting, architecture, and enterprise-ready capabilities."
          },
          {
            "feature": "Cost Efficiency",
            "leftValue": "Platform and scaling costs can increase as your website and business grow.",
            "rightValue": "WordPress provides greater ownership and lower long-term operational costs."
          }
        ]
      },
      {
        "__component": "sections.migration-stats",
        "headingPrefix": "Why Businesses Trust Us for",
        "headingSerif": "Website Migration",
        "stats": [
          { "value": "500+", "label": "Websites Delivered" },
          { "value": "8+", "label": "Years Of Web Development Experience" },
          { "value": "450+", "label": "Global Clients" },
          { "value": "140+", "label": "IT Network" }
        ]
      },
      {
        "__component": "sections.svc-approach-grid",
        "pill": "BENEFITS",
        "headingPrefix": "The Business Benefits of Moving from",
        "headingSerif": "Squarespace to WordPress",
        "description": "Own your website, simplify content management, and scale your digital presence with a flexible, future-ready WordPress platform.",
        "cards": [
          {
            "title": "Flexible Content Management",
            "description": "WordPress offers a user-friendly dashboard and scalable content workflows that make managing pages, blogs, media, and dynamic content easier for growing teams.",
            "icon": "key"
          },
          {
            "title": "Better SEO & Marketing Control",
            "description": "WordPress provides advanced SEO tools, marketing integrations, and deeper technical customization to help improve rankings, traffic, and lead generation.",
            "icon": "edit"
          },
          {
            "title": "Unlimited Plugin & Integration Flexibility",
            "description": "Access thousands of WordPress plugins and integrations to extend website functionality without platform limitations or expensive workarounds.",
            "icon": "plug"
          },
          {
            "title": "Improved Scalability & Ownership",
            "description": "WordPress gives businesses greater control over hosting, performance optimization, scalability, and long-term website ownership compared to closed website platforms.",
            "icon": "gauge"
          }
        ]
      },
      {
        "__component": "sections.what-we-migrate",
        "badgeText": "What We Migrate",
        "headingPrefix": "What we Safely Migrate from",
        "headingSerif": "Squarespace to WordPress",
        "intro": "We preserve your content, design structure, and SEO elements to make your migration stress-free and reliable.",
        "items": [
          { "label": "Pages & Posts", "background": "#f6f7fd", "iconName": "pages" },
          { "label": "Images & Media Files", "background": "#fdfeff", "iconName": "media" },
          { "label": "Navigation Menus", "background": "#ffefec", "iconName": "menus" },
          { "label": "SEO Metadata", "background": "#eef7f3", "iconName": "seo" },
          { "label": "URLs & Redirects", "background": "#f9f6ef", "iconName": "urls" },
          { "label": "Blog Content", "background": "#f9f6ef", "iconName": "blog" },
          { "label": "Contact Forms", "background": "#eef7f3", "iconName": "forms" },
          { "label": "User Data", "background": "#ffefec", "iconName": "users" },
          { "label": "Design Layout", "background": "#f6f7fd", "iconName": "layout" },
          { "label": "Custom Features", "background": "#fdfeff", "iconName": "custom" }
        ]
      },
      {
        "__component": "sections.faq-section",
        "items": [
          {
            "question": "1. Why should I migrate from Squarespace to WordPress?",
            "answer": "WordPress offers greater flexibility, scalability, SEO control, and customization compared to Squarespace. It’s ideal for businesses that need advanced functionality, better integrations, and full website ownership."
          },
          {
            "question": "2. Will my existing Squarespace design be preserved?",
            "answer": "Yes. We carefully recreate your existing Squarespace design in WordPress while maintaining your branding, layouts, responsiveness, and overall user experience."
          },
          {
            "question": "3. Will my SEO rankings be affected during migration?",
            "answer": "Our migration process is SEO-safe. We preserve metadata, URL structures, redirects, and important SEO elements to help maintain your existing rankings and organic traffic."
          },
          {
            "question": "4. Can I manage my WordPress website after migration?",
            "answer": "Absolutely. WordPress provides a flexible and user-friendly dashboard that makes it easy for your team to manage pages, blogs, media, and website updates without technical expertise."
          },
          {
            "question": "5. Will my website be secure after migrating to WordPress?",
            "answer": "Yes. We follow WordPress security best practices, including secure hosting configurations, plugin management, regular updates, and performance optimization to keep your website protected."
          }
        ]
      }
    ]
  },
  {
    "title": "Magento to Shopify Migration",
    "slug": "magento-to-shopify",
    "pageType": "service",
    "seoTitle": "Magento to Shopify Migration | Walstar Technologies",
    "seoDescription": "Get a Secure, SEO-Safe, and Zero-Downtime Magento-to-Shopify Migration Handled by Experienced Shopify Experts.",
    "sections": [
      {
        "__component": "sections.hero",
        "variant": "compact",
        "chip": "Migration Services",
        "headlinePrefix": "Magento to Shopify Migration",
        "description": "Get a Secure, SEO-Safe, and Zero-Downtime Magento-to-Shopify Migration Handled by Experienced Shopify Experts."
      },
      {
        "__component": "sections.migration-intro",
        "badgeText": "Magento to Shopify Migration Service",
        "headingPrefix": "Migrate your",
        "headingSerif": "Magento Store to Shopify without Data Loss. Scale Faster with Shopify.",
        "description": "Get a Secure, SEO-Safe, and Zero-Downtime Magento-to-Shopify Migration Handled by Experienced Shopify Experts.",
        "features": [
          { "label": "Zero Downtime", "iconName": "clock" },
          { "label": "SEO-Safe Migration", "iconName": "target" },
          { "label": "100% Data Security", "iconName": "shield" },
          { "label": "Faster Store Performance", "iconName": "zap" }
        ],
        "formTitle": "Magento To Shopify Migration",
        "formSubmitLabel": "Get Free Migration Estimate"
      },
      {
        "__component": "sections.partner-strip",
        "logos": [
          { "name": "Shopify" },
          { "name": "BigCommerce" },
          { "name": "Blacksmith" },
          { "name": "Zoho Partners" },
          { "name": "Certified" },
          { "name": "Razorpay" }
        ]
      },
      {
        "__component": "sections.migration-audit",
        "badgeText": "Free Magento Migration Audit",
        "headingPrefix": "Let’s Plan Your",
        "headingSerif": "Shopify Migration",
        "description": "Share your Magento store details with our migration experts. We’ll analyze your current setup and recommend the safest, most scalable migration strategy for your business.",
        "subtitle": "Why Businesses Trust Walstar for Website Migration",
        "items": [
          { "text": "500+ Ecommerce Projects Delivered" },
          { "text": "8+ Years Ecommerce Development Experience" },
          { "text": "SEO-Safe Migration Process" },
          { "text": "Dedicated Shopify Migration Experts" },
          { "text": "Post-Migration Support Included" }
        ],
        "ctaLabel": "Request Free Magento Migration Audit",
        "ctaHref": "#migration-enquiry"
      },
      {
        "__component": "sections.svc-capabilities",
        "pill": "CHALLENGES",
        "headingPrefix": "Why Businesses",
        "headingSerif": "Leave Magento",
        "description": "Helping businesses migrate from Magento to Shopify with minimal downtime and complete Data Security.",
        "gridColumns": "cols_3",
        "showCardCta": false,
        "capabilityItems": [
          {
            "title": "Performance & Speed Challenges",
            "description": "Large Magento stores may require extensive optimization and infrastructure management to maintain fast loading speeds and stable performance.",
            "icon": "search"
          },
          {
            "title": "Expensive Maintenance Costs",
            "description": "Magento development, hosting, security updates, and extension maintenance can significantly increase long-term ecommerce operational costs.",
            "icon": "wallet"
          },
          {
            "title": "Complicated Upgrade Process",
            "description": "Magento version upgrades and extension compatibility issues can create redevelopment challenges, downtime risks, and additional maintenance overhead.",
            "icon": "settings"
          },
          {
            "title": "Complex Store Management",
            "description": "Managing Magento stores often requires ongoing technical expertise, server management, and developer support, making daily operations more complex for growing businesses.",
            "icon": "megaphone"
          },
          {
            "title": "Scalability & Operational Complexity",
            "description": "As product catalogs, integrations, and traffic grow, Magento stores can become more resource-intensive to manage and scale efficiently.",
            "icon": "layers"
          },
          {
            "title": "Limited Operational Simplicity",
            "description": "Magento’s technical complexity can slow down everyday store management tasks for marketing, sales, and operations teams.",
            "icon": "headphones"
          }
        ]
      },
      {
        "__component": "sections.svc-benefits",
        "pill": "Our Process",
        "headingPrefix": "Migrate from",
        "headingSerif": "Magento to Shopify",
        "benefitItems": [
          {
            "title": "1. Discovery & Migration Assessment",
            "description": "We analyze your existing Magento store architecture including products, customer data, integrations, custom features, SEO structure, and operational workflows.\n\n• Complete Magento store audit\n• Product catalog & category structure review\n• Customer and order database assessment\n• Third-party integrations evaluation\n• SEO & URL mapping audit\n• Migration risk assessment & planning\n• Delivery roadmap with timeline estimation",
            "icon": "search"
          },
          {
            "title": "2. Shopify Store Architecture Planning",
            "description": "We structure your Shopify store around your ecommerce workflows, customer experience, and operational goals. Magento product structures, categories, attributes, and customer data are carefully rebuilt within Shopify’s ecosystem to create a scalable and easy-to-manage storefront.\n\n• Product catalog and collection architecture planning\n• Shopify product variants and attribute mapping\n• Navigation structure and customer journey optimization\n• Shopify theme architecture and storefront strategy\n• Shopify hosting, scalability, and performance recommendations",
            "icon": "layers"
          },
          {
            "title": "3. Structured Ecommerce Data Migration",
            "description": "Every product, customer record, order, and media asset is migrated with precision — not through unreliable bulk imports. Automated migration scripts handle scale efficiently, while every product detail, image, customer account, and SEO element is validated against the original Magento store before launch.\n\n• Product-level data verification and validation reports\n• Product image migration with duplicate asset cleanup\n• Customer, order, and collection relationship mapping\n• Complete redirect mapping for existing Magento URLs\n• SEO metadata preservation and structured data migration",
            "icon": "database"
          },
          {
            "title": "4. Shopify Integration Setup & Quality Assurance",
            "description": "Every ecommerce integration — payment gateways, shipping providers, CRM systems, analytics tools, marketing automation, and third-party apps — is carefully rebuilt and tested inside Shopify. Your internal team validates real operational workflows before the new store goes live.\n\n• End-to-end Shopify integration testing reports\n• Store performance benchmarking against your current Magento setup\n• Checkout, cart, and customer workflow validation\n• App compatibility and third-party service testing\n• Security, compliance, and mobile responsiveness review",
            "icon": "shield"
          },
          {
            "title": "5. Shopify Store Launch & Post-Migration Support",
            "description": "Your new Shopify store is launched alongside your live Magento environment to minimize disruption and ensure a smooth transition. Launch includes rollback protection, active monitoring, and dedicated post-launch support to keep your ecommerce operations running without interruption.\n\n• Zero-downtime Shopify deployment with rollback readiness\n• Post-launch monitoring and store performance optimization\n• Checkout, payment, and order workflow validation\n• Complete Shopify store documentation handoff\n• Dedicated post-migration support",
            "icon": "rocket"
          }
        ]
      },
      {
        "__component": "sections.migration-comparison",
        "badgeText": "Don’t Let a Failed Migration Undermine It.",
        "headingPrefix": "Moving Away from Magento is",
        "headingSerif": "the Smart Move.",
        "intro": "In Most Magento Migrations, The Same Three Problems Appear Repeatedly. Here’s How We Solve Them.",
        "cards": [
          {
            "problemTitle": "SEO Stability",
            "problemDescription": "Years of organic rankings can disappear without proper redirect planning and URL mapping.",
            "solutionTitle": "How We Protect SEO Performance",
            "solutionDescription": "We map every important URL, preserve metadata, test redirects, and perform full SEO validation before the final launch."
          },
          {
            "problemTitle": "Product & Data Accuracy",
            "problemDescription": "Magento stores often contain complex product structures, attributes, and customer records that can break during migration.",
            "solutionTitle": "How We Protect Data Integrity",
            "solutionDescription": "We validate products, variants, collections, customer records, and order history against the original Magento source before launch."
          },
          {
            "problemTitle": "Operational Simplicity",
            "problemDescription": "Magento often requires ongoing developer support for updates and management.",
            "solutionTitle": "How We Simplify Store Management",
            "solutionDescription": "Shopify provides an easy-to-manage admin interface that allows your team to manage products, orders, and content without technical dependency."
          }
        ]
      },
      {
        "__component": "sections.migration-results",
        "badgeText": "Enterprise Logistics Platform Migrates From",
        "headingPrefix": "Magento to Shopify with",
        "headingSerif": "Major Performance Improvements",
        "quote": "“Moving from Magento to Shopify Plus helped us Simplify operations, Improve Performance, and Scale our Ecommerce Business Faster.”",
        "authorName": "Walter M.",
        "authorRole": "Client",
        "highlights": [
          { "text": "Performance score improved from 52 to 95" },
          { "text": "Faster mobile shopping experience" },
          { "text": "Reduced maintenance and hosting costs" },
          { "text": "Improved checkout conversion rate" },
          { "text": "Existing SEO rankings successfully retained" },
          { "text": "Migration completed with zero order disruption" }
        ],
        "metrics": [
          { "label": "Performance Score", "source": "PageSpeed Insights" },
          { "label": "Core Web Vitals", "source": "PageSpeed Insights" }
        ],
        "beforeLabel": "Before",
        "beforePlatform": "Magento",
        "beforeScore": "52",
        "beforeStatus": "✕ Failed",
        "afterLabel": "After",
        "afterPlatform": "Shopify",
        "afterScore": "95",
        "afterStatus": "✓ Passed"
      },
      {
        "__component": "sections.comparison-table",
        "badgeText": "Comparison",
        "headingPrefix": "Rebuilding on Magento again?",
        "headingSerif": "There’s a Better Alternative.",
        "intro": "Compare the long-term value of staying on Magento vs moving to Shopify.",
        "leftColumnLabel": "Continue with Magento",
        "rightColumnLabel": "Migrate to Shopify",
        "rows": [
          {
            "feature": "Store Management",
            "leftValue": "Managing products, updates, and configurations often requires technical expertise.",
            "rightValue": "Shopify provides a simple and user-friendly dashboard for easy store management."
          },
          {
            "feature": "Maintenance & Hosting",
            "leftValue": "Magento requires ongoing server management, maintenance, and security monitoring.",
            "rightValue": "Shopify offers fully managed hosting, security, and automatic updates."
          },
          {
            "feature": "Performance & Speed",
            "leftValue": "Website speed optimization can require additional development and server resources.",
            "rightValue": "Shopify delivers fast-loading storefronts with optimized cloud infrastructure."
          },
          {
            "feature": "Design & Customization",
            "leftValue": "Theme customization may involve complex coding and higher development costs.",
            "rightValue": "Shopify offers flexible themes and drag-and-drop customization options."
          },
          {
            "feature": "App & Integration Ecosystem",
            "leftValue": "Integrations and extensions can become expensive and difficult to maintain.",
            "rightValue": "Shopify has a large app marketplace for seamless business integrations."
          },
          {
            "feature": "Scalability & Growth",
            "leftValue": "Scaling Magento stores may require advanced infrastructure upgrades.",
            "rightValue": "Shopify scales easily with growing business needs and traffic demands."
          },
          {
            "feature": "Security & Compliance",
            "leftValue": "Security patches and PCI compliance require manual management.",
            "rightValue": "Shopify includes built-in security and PCI compliance support."
          },
          {
            "feature": "Cost Efficiency",
            "leftValue": "Development, hosting, and maintenance costs can increase significantly over time.",
            "rightValue": "Shopify reduces operational costs with simplified management and support."
          }
        ]
      },
      {
        "__component": "sections.migration-stats",
        "headingPrefix": "Why Businesses Trust Us for",
        "headingSerif": "Website Migration",
        "stats": [
          { "value": "500+", "label": "Websites Delivered" },
          { "value": "8+", "label": "Years Of Web Development Experience" },
          { "value": "450+", "label": "Global Clients" },
          { "value": "140+", "label": "IT Network" }
        ]
      },
      {
        "__component": "sections.svc-approach-grid",
        "pill": "BENEFITS",
        "headingPrefix": "The Business Benefits of",
        "headingSerif": "Shopify",
        "description": "Own the Platform, Shape the Roadmap, and Publish Content Without Relying on Developers.",
        "cards": [
          {
            "title": "Fully Managed Ecommerce Platform",
            "description": "No server management or hosting headaches. Shopify handles security, uptime, and platform reliability.",
            "icon": "key"
          },
          {
            "title": "Easier Store Management",
            "description": "Manage products, orders, discounts, pages, and inventory from one simple dashboard.",
            "icon": "edit"
          },
          {
            "title": "Flexible App Ecosystem",
            "description": "Integrate marketing, CRM, shipping, analytics, and automation tools using Shopify’s extensive app marketplace.",
            "icon": "plug"
          },
          {
            "title": "Better Conversion Experience",
            "description": "Optimized checkout experience, fast mobile performance, and modern storefront capabilities help increase revenue.",
            "icon": "gauge"
          }
        ]
      },
      {
        "__component": "sections.what-we-migrate",
        "badgeText": "What We Migrate",
        "headingPrefix": "What We Safely Migrate from",
        "headingSerif": "Magento to Shopify",
        "intro": "We preserve your content, design structure, and SEO elements to make your migration stress-free and reliable.",
        "items": [
          { "label": "Products & Categories", "background": "#f6f7fd", "iconName": "pages" },
          { "label": "Product Images & Media", "background": "#fdfeff", "iconName": "media" },
          { "label": "Menus & Navigation", "background": "#ffefec", "iconName": "menus" },
          { "label": "SEO Titles", "background": "#eef7f3", "iconName": "seo" },
          { "label": "URLs & Redirects", "background": "#f9f6ef", "iconName": "urls" },
          { "label": "Blog Content", "background": "#f9f6ef", "iconName": "blog" },
          { "label": "Contact Forms", "background": "#eef7f3", "iconName": "forms" },
          { "label": "Customer Accounts", "background": "#ffefec", "iconName": "users" },
          { "label": "Order History", "background": "#f6f7fd", "iconName": "layout" },
          { "label": "Custom Store Features", "background": "#fdfeff", "iconName": "custom" }
        ]
      },
      {
        "__component": "sections.faq-section",
        "items": [
          {
            "question": "1. Do you provide custom Shopify development?",
            "answer": "Yes, we develop fully customized Shopify stores based on your business requirements."
          },
          {
            "question": "2. Can you redesign my existing Shopify store?",
            "answer": "Absolutely. We provide complete Shopify redesign and optimization services."
          },
          {
            "question": "3. Do you support Shopify app integrations?",
            "answer": "Yes, we integrate third-party apps, APIs, CRM systems, ERP platforms, and marketing tools."
          },
          {
            "question": "4. Is Shopify good for SEO?",
            "answer": "Yes. Shopify provides a strong SEO foundation, and we further optimize stores for better rankings and visibility."
          },
          {
            "question": "5. Do you provide ongoing Shopify support?",
            "answer": "Yes, we offer maintenance, updates, troubleshooting, and long-term Shopify support services."
          }
        ]
      }
    ]
  },
  {
    "title": "BigCommerce to Shopify Migration",
    "slug": "bigcommerce-to-shopify",
    "pageType": "service",
    "seoTitle": "BigCommerce to Shopify Migration | Walstar Technologies",
    "seoDescription": "Get a Secure, SEO-Safe, and Zero-Downtime BigCommerce to Shopify Migration Handled by Experienced eCommerce Experts.",
    "sections": [
      {
        "__component": "sections.hero",
        "variant": "compact",
        "chip": "Migration Services",
        "headlinePrefix": "BigCommerce to Shopify Migration",
        "description": "Get a Secure, SEO-Safe, and Zero-Downtime BigCommerce to Shopify Migration Handled by Experienced Shopify Migration Experts."
      },
      {
        "__component": "sections.migration-intro",
        "badgeText": "Migrate From BigCommerce to Shopify With Zero Downtime & SEO Protection",
        "headingPrefix": "Upgrade your BigCommerce Website to Shopify",
        "headingSerif": "for Better Performance and Security",
        "description": "Get a Secure, SEO-Safe, and Zero-Downtime BigCommerce to Shopify Migration Handled by Experienced Shopify Migration Experts.",
        "features": [
          { "label": "Zero Downtime", "iconName": "clock" },
          { "label": "SEO-Safe Migration", "iconName": "target" },
          { "label": "100% Data Security", "iconName": "shield" },
          { "label": "Faster Website Performance", "iconName": "zap" }
        ],
        "formTitle": "BigCommerce To Shopify Migration",
        "formSubmitLabel": "Get Free Migration Estimate"
      },
      {
        "__component": "sections.partner-strip",
        "logos": [
          { "name": "BigCommerce" },
          { "name": "Shopify" },
          { "name": "Blacksmith" },
          { "name": "Razorpay" },
          { "name": "Certified" },
          { "name": "Clutch" }
        ]
      },
      {
        "__component": "sections.migration-audit",
        "badgeText": "Free Shopify Migration Audit",
        "headingPrefix": "Let’s Get Started with a",
        "headingSerif": "Free Consultation",
        "description": "Share your project details with us, and our experts will contact you to discuss the best migration strategy for your business.",
        "subtitle": "Why Businesses Trust Walstar for Website Migration",
        "items": [
          { "text": "500+ Projects Delivered" },
          { "text": "8+ Years Web Development Experience" },
          { "text": "SEO-Safe Migration Process" },
          { "text": "Dedicated Migration Expert" },
          { "text": "Post-Migration Support Included" }
        ],
        "ctaLabel": "Request Free Shopify Migration Audit",
        "ctaHref": "#migration-enquiry"
      },
      {
        "__component": "sections.svc-capabilities",
        "pill": "CHALLENGES",
        "headingPrefix": "Why Businesses",
        "headingSerif": "Leave BigCommerce",
        "description": "Helping businesses migrate from BigCommerce to Shopify with minimal downtime and complete Data Security.",
        "gridColumns": "cols_3",
        "showCardCta": false,
        "capabilityItems": [
          {
            "title": "Complex Store Management",
            "description": "BigCommerce offers strong built-in functionality, but managing advanced customizations and configurations can become complex as stores grow.",
            "icon": "settings"
          },
          {
            "title": "Scalability Challenges",
            "description": "Growing ecommerce brands often need a platform that can scale more efficiently with expanding product catalogs, traffic, and operational workflows.",
            "icon": "wallet"
          },
          {
            "title": "SEO & Performance Optimization Needs",
            "description": "Businesses often move to Shopify for faster storefront performance, streamlined checkout experiences, and easier optimization for conversions and SEO.",
            "icon": "search"
          },
          {
            "title": "Limited App Ecosystem",
            "description": "Compared to Shopify, BigCommerce offers a smaller app marketplace and fewer plug-and-play integrations for marketing, automation, and growth.",
            "icon": "megaphone"
          },
          {
            "title": "Customization Limitations",
            "description": "Advanced design changes and custom ecommerce experiences may require additional development effort and technical maintenance.",
            "icon": "layers"
          },
          {
            "title": "Ongoing Maintenance & Operational Complexity",
            "description": "Managing integrations, custom features, and long-term maintenance often becomes resource-intensive without a streamlined commerce ecosystem.",
            "icon": "headphones"
          }
        ]
      },
      {
        "__component": "sections.svc-benefits",
        "pill": "Our Process",
        "headingPrefix": "Migrate from",
        "headingSerif": "BigCommerce to Shopify",
        "benefitItems": [
          {
            "title": "1. Discovery & Migration Assessment",
            "description": "We analyze your existing BigCommerce store structure including products, catalogs, customer data, integrations, SEO setup, and business workflows.\n• Full BigCommerce store architecture audit\n• Product catalog, variants & category analysis\n• Customer database and order history review\n• Theme, customization & storefront assessment\n• App ecosystem and integration mapping\n• SEO structure, URLs & ranking analysis",
            "icon": "search"
          },
          {
            "title": "2. Shopify Store Architecture Planning",
            "description": "We design your Shopify store structure based on your BigCommerce workflows, customer journey, and scalable ecommerce operations.\n• Product catalog and collection architecture planning\n• Product options, variants & attribute mapping\n• Store navigation and customer journey optimization\n• Shopify theme structure and storefront planning\n• Hosting, scalability & performance recommendations",
            "icon": "layers"
          },
          {
            "title": "3. Structured Ecommerce Data Migration",
            "description": "We securely transfer your BigCommerce store data to Shopify with precision, ensuring accuracy, consistency, and zero data loss.\n• Product data audit and validation checks\n• Catalog and media (images) migration with optimization\n• Customer profiles and order history transfer\n• URL redirection setup for all key pages\n• SEO metadata and structured data preservation",
            "icon": "database"
          },
          {
            "title": "4. Shopify Integration Setup & Quality Assurance",
            "description": "We configure and validate all Shopify integrations while ensuring smooth performance, secure operations, and flawless user experience before launch.\n• End-to-end Shopify integration testing\n• Performance benchmarking and optimization checks\n• Checkout flow and customer journey validation\n• App and third-party tool compatibility testing\n• Security checks and mobile responsiveness review",
            "icon": "shield"
          },
          {
            "title": "5. Shopify Store Launch & Post-Migration Support",
            "description": "We ensure a smooth Shopify launch with careful monitoring, validation, and ongoing support to maintain uninterrupted business operations.\n• Seamless zero-downtime store deployment\n• Post-launch performance monitoring and fixes\n• Checkout, payment & order flow validation\n• Complete Shopify documentation handover\n• Dedicated post-migration support and assistance",
            "icon": "rocket"
          }
        ]
      },
      {
        "__component": "sections.migration-comparison",
        "badgeText": "Don’t Let a Poor Migration Affect Your Business",
        "headingPrefix": "Moving from BigCommerce to Shopify",
        "headingSerif": "is a Smarter Growth Decision.",
        "intro": "We don’t just migrate BigCommerce websites we modernize them with AI-ready ecommerce architecture, faster performance, better SEO, and scalable Shopify systems.",
        "cards": [
          {
            "problemTitle": "SEO Stability",
            "problemDescription": "Years of organic rankings can be impacted if redirects and SEO elements are not properly handled during migration.",
            "solutionTitle": "How We Protect SEO Performance",
            "solutionDescription": "We carefully preserve URLs, implement 301 redirects, migrate metadata, and validate search visibility to ensure strong SEO continuity after moving to Shopify."
          },
          {
            "problemTitle": "Product & Data Accuracy",
            "problemDescription": "BigCommerce stores often include complex catalogs, customer records, integrations, and order histories that require precise handling during migration.",
            "solutionTitle": "How We Protect Data Integrity",
            "solutionDescription": "We accurately transfer products, variants, customers, orders, and store data while validating everything against the original BigCommerce setup before launch."
          },
          {
            "problemTitle": "Operational Simplicity",
            "problemDescription": "BigCommerce can involve layered configurations, app dependencies, and technical maintenance for ongoing store operations.",
            "solutionTitle": "How We Simplify Store Management",
            "solutionDescription": "Shopify provides a clean, intuitive dashboard that simplifies product management, order handling, and store operations without technical complexity."
          }
        ]
      },
      {
        "__component": "sections.migration-results",
        "badgeText": "Growing Ecommerce Brand Migrates from",
        "headingPrefix": "BigCommerce to Shopify with",
        "headingSerif": "Improved Store Performance",
        "quote": "“Switching from BigCommerce to Shopify made our store easier to manage, improved overall performance, and gave us a more flexible platform to scale our online business.”",
        "authorName": "Michael R.",
        "authorRole": "Client",
        "highlights": [
          { "text": "Performance score improved from 51 to 96" },
          { "text": "Noticeably faster mobile shopping experience" },
          { "text": "Simplified store management and reduced complexity" },
          { "text": "Higher checkout completion rate" },
          { "text": "SEO rankings preserved after migration" },
          { "text": "Smooth migration with zero order disruption" }
        ],
        "metrics": [
          { "label": "Performance Score", "source": "PageSpeed Insights" },
          { "label": "Core Web Vitals", "source": "PageSpeed Insights" }
        ],
        "beforeLabel": "Before",
        "beforePlatform": "BigCommerce",
        "beforeScore": "51",
        "beforeStatus": "✕ Failed",
        "afterLabel": "After",
        "afterPlatform": "Shopify",
        "afterScore": "96",
        "afterStatus": "✓ Passed"
      },
      {
        "__component": "sections.comparison-table",
        "badgeText": "Comparison",
        "headingPrefix": "Rebuilding your Website on BigCommerce again?",
        "headingSerif": "",
        "intro": "Switch from BigCommerce to Shopify for Better Flexibility & Growth",
        "leftColumnLabel": "Continue with BigCommerce",
        "rightColumnLabel": "Migrate to Shopify",
        "rows": [
          {
            "feature": "Store Management",
            "leftValue": "BigCommerce offers strong built-in tools, but advanced customization often requires technical configuration.",
            "rightValue": "Shopify provides an intuitive interface that simplifies product, order, and content management for all users."
          },
          {
            "feature": "Maintenance & Hosting",
            "leftValue": "BigCommerce includes managed hosting, but updates and configurations may still require platform-level adjustments.",
            "rightValue": "It delivers fully managed hosting with automatic updates, security patches, and zero server maintenance."
          },
          {
            "feature": "Performance & Speed",
            "leftValue": "Performance depends on theme optimization and app usage.",
            "rightValue": "Shopify ensures consistently fast performance with globally optimized infrastructure."
          },
          {
            "feature": "Design & Customization",
            "leftValue": "BigCommerce offers flexible themes but deeper customization can require developer involvement.",
            "rightValue": "Shopify provides highly customizable themes with easy drag-and-drop editing options."
          },
          {
            "feature": "App & Integration Ecosystem",
            "leftValue": "BigCommerce has a smaller app ecosystem with some integrations requiring custom setup.",
            "rightValue": "Shopify offers a vast app marketplace with easy plug-and-play integrations."
          },
          {
            "feature": "Scalability & Growth",
            "leftValue": "BigCommerce scales well but may require technical tuning for high-growth stores.",
            "rightValue": "Shopify scales effortlessly with traffic growth and expanding product catalogs."
          },
          {
            "feature": "Security & Compliance",
            "leftValue": "BigCommerce provides built-in security and PCI compliance with platform controls.",
            "rightValue": "Shopify includes enterprise-grade security, SSL, and PCI-compliant infrastructure by default."
          },
          {
            "feature": "Cost Efficiency",
            "leftValue": "BigCommerce may involve additional costs for apps, custom development, and scaling needs.",
            "rightValue": "Shopify reduces overall operational costs with an all-in-one managed solution."
          }
        ]
      },
      {
        "__component": "sections.migration-stats",
        "headingPrefix": "Why Businesses Trust Walstar Technologies for",
        "headingSerif": "Website Migration",
        "stats": [
          { "value": "500+", "label": "Websites Delivered" },
          { "value": "8+", "label": "Years Web Of Development Experience" },
          { "value": "450+", "label": "Global Clients" },
          { "value": "140+", "label": "IT Network" }
        ]
      },
      {
        "__component": "sections.svc-approach-grid",
        "pill": "BENEFITS",
        "headingPrefix": "The Business Benefits of Moving from",
        "headingSerif": "BigCommerce to Shopify",
        "description": "Own the Platform, Shape the Roadmap, and Publish Content Without Relying on Developers.",
        "cards": [
          {
            "title": "Fully Managed Ecommerce Platform",
            "description": "Shopify takes care of hosting, security and uptime so you can focus entirely on growing your business.",
            "icon": "gauge"
          },
          {
            "title": "Easier Store Management",
            "description": "Easily manage products, orders, pricing, content & inventory from a clean & intuitive admin panel.",
            "icon": "edit"
          },
          {
            "title": "Flexible App Ecosystem",
            "description": "Extend your store functionality with thousands of apps for marketing, shipping, analytics, CRM, and automation.",
            "icon": "plug"
          },
          {
            "title": "Better Conversion Experience",
            "description": "Fast-loading pages, mobile-first design & streamlined checkout experience help improve conversions & boost sales.",
            "icon": "key"
          }
        ]
      },
      {
        "__component": "sections.what-we-migrate",
        "badgeText": "What We Migrate",
        "headingPrefix": "What We Safely Migrate from",
        "headingSerif": "BigCommerce to Shopify",
        "intro": "We preserve your content, design structure, and SEO elements to make your migration stress-free and reliable.",
        "items": [
          { "label": "Products & Categories", "background": "#f6f7fd", "iconName": "pages" },
          { "label": "Product Images & Media", "background": "#fdfeff", "iconName": "media" },
          { "label": "Menus & Navigation", "background": "#ffefec", "iconName": "menus" },
          { "label": "SEO Titles", "background": "#eef7f3", "iconName": "seo" },
          { "label": "URLs & Redirects", "background": "#f9f6ef", "iconName": "urls" },
          { "label": "Blog Content", "background": "#f9f6ef", "iconName": "blog" },
          { "label": "Contact Forms", "background": "#eef7f3", "iconName": "forms" },
          { "label": "Customer Accounts", "background": "#ffefec", "iconName": "users" },
          { "label": "Order History", "background": "#f6f7fd", "iconName": "layout" },
          { "label": "Custom Store Features", "background": "#fdfeff", "iconName": "custom" }
        ]
      },
      {
        "__component": "sections.faq-section",
        "items": [
          {
            "question": "1. Do you provide custom Shopify development?",
            "answer": "Yes, we develop fully customized Shopify stores based on your business requirements."
          },
          {
            "question": "2. Can you redesign my existing Shopify store?",
            "answer": "Absolutely. We provide complete Shopify redesign and optimization services."
          },
          {
            "question": "3. Do you support Shopify app integrations?",
            "answer": "Yes, we integrate third-party apps, APIs, CRM systems, ERP platforms, and marketing tools."
          },
          {
            "question": "4. Is Shopify good for SEO?",
            "answer": "Yes. Shopify provides a strong SEO foundation, and we further optimize stores for better rankings and visibility."
          },
          {
            "question": "5. Do you provide ongoing Shopify support?",
            "answer": "Yes, we offer maintenance, updates, troubleshooting, and long-term Shopify support services."
          }
        ]
      }
    ]
  },
  {
    "title": "eCommerce & Retail Website Development",
    "slug": "ecommerce-retail",
    "pageType": "service",
    "seoTitle": "Walstar Technologies | eCommerce & Retail Website Development",
    "seoDescription": "Custom-built eCommerce solutions for retail brands and online stores focused on delivering seamless shopping experiences and increasing conversions.",
    "sections": [
      {
        "__component": "sections.hero",
        "variant": "compact",
        "chip": "eCommerce & Retail",
        "headlinePrefix": "Grow Your Retail Business With a",
        "headlineSerif": "High-Performance",
        "headlineSuffix": "eCommerce Website",
        "description": "Custom-built eCommerce solutions for retail brands and online stores focused on delivering seamless shopping experiences and increasing conversions.",
        "primaryCtaLabel": "Speak With Our Team",
        "primaryCtaHref": "#contact",
        "secondaryCtaLabel": "View Portfolio",
        "secondaryCtaHref": "#work"
      },
      {
        "__component": "sections.industry-highlights",
        "heroPoints": [
          { "text": "Mobile-Friendly Shopping Experience" },
          { "text": "Secure Payment Gateway Integration" },
          { "text": "Fast Loading & Scalable Infrastructure" },
          { "text": "Inventory Management Support" }
        ],
        "stats": [
          { "index": "01", "value": "5–21", "unit": "Days", "label": "From kickoff to live launch" },
          { "index": "02", "value": "02", "unit": "Platforms", "label": "Shopify & WordPress ecosystems" },
          { "index": "03", "value": "100", "unit": "SKUs", "label": "Products uploaded in our top tier" },
          { "index": "04", "value": "30", "unit": "Days", "label": "Dedicated post-launch support" }
        ],
        "showcasePill": "Powerful eCommerce & Retail Websites That Drive More Sales",
        "showcaseHeadingPrefix": "Grow Your",
        "showcaseHeadingAccent": "Retail Business",
        "showcaseHeadingSuffix": "With a High-Performance eCommerce Website",
        "showcaseDescription": "Custom-built eCommerce solutions for retail brands and online stores focused on delivering seamless shopping experiences and increasing conversions.",
        "showcaseFrameLabel": "Flagship Storefront Architecture",
        "showcaseFrameMeta": "01 / Commerce",
        "showcaseImageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/Retail-Business-1024x819.webp",
        "showcaseSpec1Title": "Secure Checkout",
        "showcaseSpec1Desc": "Trusted global payment gateways",
        "showcaseSpec2Title": "Shopify & WordPress",
        "showcaseSpec2Desc": "Built for your catalog scale"
      },
      {
        "__component": "sections.svc-capabilities",
        "pill": "We offer web design services worldwide.",
        "headingPrefix": "WordPress & Shopify Websites for",
        "headingSerif": "eCommerce & Retail Businesses",
        "description": "We design high-converting websites for online stores, retail brands, wholesalers, and eCommerce businesses — built to attract customers, showcase products, and increase online sales globally.",
        "gridColumns": "cols_4",
        "showCardCta": false,
        "collagePrimaryImageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/full-shot-woman-looking-clothes-thrift-shop.webp",
        "collagePrimaryLabel": "Retail Experience",
        "collagePrimaryTag": "Omnichannel",
        "collageSecondaryImageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/online-shopping-cart-e-commers-concept-1024x692.webp",
        "collagePlaqueLabel": "End-to-End Delivery",
        "collagePlaqueText": "Storefront to checkout, engineered as one cohesive system.",
        "capabilityItems": [
          {
            "title": "Custom Storefront UI/UX",
            "description": "Conversion-focused product pages, intuitive navigation, and mobile-first checkout flows.",
            "icon": "layout"
          },
          {
            "title": "WordPress & Shopify Builds",
            "description": "Flexible WooCommerce or Shopify architectures tailored to your catalog size and growth goals.",
            "icon": "bag"
          },
          {
            "title": "Secure Payment Gateways",
            "description": "Seamless integration with trusted global payment providers for safe, friction-free checkout.",
            "icon": "shield"
          },
          {
            "title": "Inventory & Category Setup",
            "description": "Structured product collections, SKU management, and real-time stock tracking.",
            "icon": "boxes"
          }
        ]
      },
      {
        "__component": "sections.svc-challenges",
        "pill": "Challenges & Solutions",
        "headingPrefix": "Built to solve modern",
        "headingSerif": "retail bottlenecks",
        "description1": "The three friction points we encounter most often in growing online stores — and the architecture that resolves each one.",
        "challengeItems": [
          {
            "title": "High cart abandonment on mobile",
            "description": "Streamlined mobile-responsive checkout with fast page loads and clear CTAs.",
            "icon": "Mobile Conversion"
          },
          {
            "title": "Disconnected inventory & orders",
            "description": "Centralized catalog, SKU tracking, and order notifications built into your admin.",
            "icon": "Operations"
          },
          {
            "title": "Low buyer trust at payment step",
            "description": "SSL security, verified payment badges, and trusted global payment gateways.",
            "icon": "Buyer Confidence"
          }
        ]
      },
      {
        "__component": "sections.industry-portfolio",
        "pill": "Selected Work",
        "headingPrefix": "Our eCommerce & Retail",
        "headingAccent": "Website Portfolio",
        "intro": "Explore some of the high-performing eCommerce and retail websites we’ve designed and developed for online stores, retail brands, and growing businesses — built with modern UI/UX, seamless shopping experiences, mobile responsiveness, secure payment integration, and conversion-focused strategies.",
        "items": [
          {
            "index": "01",
            "title": "Bubly",
            "subtitle": "Retail & eCommerce",
            "platform": "Custom Storefront",
            "href": "https://bubly.co.uk/",
            "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/bubly-1024x491.png"
          },
          {
            "index": "02",
            "title": "UvenGames",
            "subtitle": "Retail & eCommerce",
            "platform": "Digital Catalog",
            "href": "https://uven.com/",
            "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/uven-1024x491.png"
          },
          {
            "index": "03",
            "title": "Tumbleweed Houses",
            "subtitle": "Retail & eCommerce",
            "platform": "Brand Commerce",
            "href": "https://tumbleweedhouses.com/",
            "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/tumbleweedhouses-1024x491.png"
          },
          {
            "index": "04",
            "title": "Myriam Shope Hemp",
            "subtitle": "Retail & eCommerce",
            "platform": "DTC Flagship",
            "href": "https://www.myriamshopehemp.com/",
            "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/myriamshopehemp-1024x491.png"
          }
        ]
      },
      {
        "__component": "sections.svc-process",
        "pill": "How We Work",
        "headingPrefix": "From store concept to",
        "headingSerif": "live checkout",
        "description": "Four disciplined stages, one dedicated team, and transparent milestones from day one.",
        "steps": [
          {
            "number": "01",
            "title": "Strategy & Planning",
            "description": "Define your catalog, target buyers, and growth roadmap before writing a line of code."
          },
          {
            "number": "02",
            "title": "Design & Architecture",
            "description": "Craft high-converting product pages, intuitive category navigation, and responsive UI."
          },
          {
            "number": "03",
            "title": "Development & Testing",
            "description": "Build on WordPress or Shopify with payment gateways, tax rules, and full QA testing."
          },
          {
            "number": "04",
            "title": "Deploy & Scale",
            "description": "Go live smoothly with speed optimization, security hardening, and ongoing support."
          }
        ]
      },
      {
        "__component": "sections.industry-packages",
        "pill": "Our Packages",
        "headingPrefix": "Healthcare Website",
        "headingAccent": "Packages",
        "intro": "Features",
        "items": [
          {
            "tier": "Tier 01",
            "name": "Starter",
            "price": "$299",
            "unit": "One-time",
            "sub": "5 Pages · 20 Product Uploads · 5–7 Days",
            "popular": false,
            "cta": "Start with Starter",
            "features": [
              { "label": "5 Pages", "included": true },
              { "label": "Mobile Responsive", "included": true },
              { "label": "Basic SEO", "included": true },
              { "label": "SEO Optimization Plus", "included": false },
              { "label": "20 Product Uploads", "included": true },
              { "label": "Category Setup", "included": false },
              { "label": "Payment Gateway Setup", "included": false },
              { "label": "WhatsApp Integration", "included": false },
              { "label": "Inventory Management Setup", "included": false },
              { "label": "Security & Backup", "included": true },
              { "label": "1 Revision Round", "included": true },
              { "label": "7 Days Support", "included": true },
              { "label": "5–7 Days Delivery Time", "included": true }
            ]
          },
          {
            "tier": "Tier 02 · Recommended",
            "name": "Business",
            "price": "$499",
            "unit": "One-time",
            "sub": "10 Pages · 50 Product Uploads · 10–14 Days",
            "popular": true,
            "cta": "Choose Business",
            "features": [
              { "label": "10 Pages", "included": true },
              { "label": "Mobile Responsive", "included": true },
              { "label": "Basic SEO", "included": true },
              { "label": "SEO Optimization Plus", "included": false },
              { "label": "50 Product Uploads", "included": true },
              { "label": "Category Setup", "included": true },
              { "label": "Payment Gateway Setup", "included": true },
              { "label": "WhatsApp Integration", "included": true },
              { "label": "Inventory Management Setup", "included": true },
              { "label": "Security & Backup", "included": true },
              { "label": "2 Revision Rounds", "included": true },
              { "label": "15 Days Support", "included": true },
              { "label": "10–14 Days Delivery Time", "included": true }
            ]
          },
          {
            "tier": "Tier 03",
            "name": "Professional",
            "price": "$699",
            "unit": "One-time",
            "sub": "20 Pages · 100 Product Uploads · 14–21 Days",
            "popular": false,
            "cta": "Go Professional",
            "features": [
              { "label": "20 Pages", "included": true },
              { "label": "Mobile Responsive", "included": true },
              { "label": "Basic SEO", "included": true },
              { "label": "SEO Optimization Plus", "included": true },
              { "label": "100 Product Uploads", "included": true },
              { "label": "Category Setup", "included": true },
              { "label": "Payment Gateway Setup", "included": true },
              { "label": "WhatsApp Integration", "included": true },
              { "label": "Inventory Management Setup", "included": true },
              { "label": "Security & Backup", "included": true },
              { "label": "3 Revision Rounds", "included": true },
              { "label": "30 Days Support", "included": true },
              { "label": "14–21 Days Delivery Time", "included": true }
            ]
          }
        ]
      },
      {
        "__component": "sections.faq-section",
        "badgeText": "Frequently Asked Questions",
        "heading": "Frequently Asked",
        "headingAccent": "Questions",
        "items": [
          {
            "question": "1. What types of eCommerce and retail websites do you build?",
            "answer": "We build custom online stores for retail brands, wholesalers, D2C businesses, and multi-category eCommerce companies."
          },
          {
            "question": "2. Do you offer Shopify and WordPress eCommerce development?",
            "answer": "Yes, we develop eCommerce websites using both Shopify and WordPress (WooCommerce) tailored to your catalog size and goals."
          },
          {
            "question": "3. Can you integrate secure online payment gateways?",
            "answer": "Yes, we integrate trusted, SSL-secured payment gateways so customers can complete purchases smoothly and safely."
          },
          {
            "question": "4. Will my online store be mobile-friendly?",
            "answer": "Yes, every eCommerce website we build is fully responsive and optimized for fast shopping on mobile, tablet, and desktop."
          },
          {
            "question": "5. Can you help with product categories and inventory management?",
            "answer": "Yes. We can organize products into categories, set up inventory management systems, and create a streamlined shopping experience for your customers."
          },
          {
            "question": "6. How long does it take to launch an eCommerce website?",
            "answer": "Depending on the package, Starter takes 5–7 days, Business takes 10–14 days, and Professional takes 14–21 days."
          }
        ]
      },
      {
        "__component": "sections.svc-cta",
        "pill": "Start Your Build",
        "headingPrefix": "Ready to launch or scale your",
        "headingSerif": "eCommerce store?",
        "description1": "Tell us about your products and goals, and we'll send a tailored plan within one business day.",
        "btn1Label": "Book a Free Consultation",
        "btn1Href": "mailto:sales@walstartechnologies.com",
        "btn2Label": "Compare Packages",
        "btn2Href": "#plans"
      }
    ]
  },
  {
    "title": "Healthcare Websites for Doctors & Hospitals",
    "slug": "doctors-and-hospitals-websites",
    "pageType": "service",
    "seoTitle": "Professional Hospital & Clinic Website Solutions",
    "seoDescription": "Walstar Technologies provides professional doctors and hospitals website development services with appointment booking, responsive design, SEO, and healthcare digital solutions.",
    "sections": [
      {
        "__component": "sections.hero",
        "variant": "compact",
        "chip": "Growth Engine",
        "headlinePrefix": "Professional Websites for",
        "headlineSerif": "Doctors, Clinics",
        "headlineSuffix": "& Hospitals",
        "description": "Healthcare Websites Designed to Build Patient Trust & Increase Appointments",
        "primaryCtaLabel": "Speak With Our Team",
        "primaryCtaHref": "#contact",
        "secondaryCtaLabel": "View Portfolio",
        "secondaryCtaHref": "#work"
      },
      {
        "__component": "sections.industry-highlights",
        "heroPoints": [
          { "text": "Mobile Responsive Design" },
          { "text": "Online Appointment Integration" },
          { "text": "SEO Optimized Healthcare Websites" },
          { "text": "Fast & Secure Hosting Support" }
        ],
        "stats": [
          { "index": "01", "value": "5–21", "unit": "Days", "label": "Website delivery timeline" },
          { "index": "02", "value": "3", "unit": "Plans", "label": "Healthcare website packages" },
          { "index": "03", "value": "24/7", "unit": "Access", "label": "Patients can find your practice online" },
          { "index": "04", "value": "100%", "unit": "Responsive", "label": "Designed for mobile, tablet, and desktop" }
        ],
        "showcasePill": "Hospital Websites with WordPress",
        "showcaseHeadingPrefix": "Reliable, Secure & Patient-Friendly",
        "showcaseHeadingAccent": "Healthcare Website Solutions",
        "showcaseDescription": "Healthcare Websites Designed to Build Patient Trust & Increase Appointments",
        "showcaseFrameLabel": "Healthcare Website Solutions",
        "showcaseFrameMeta": "01 / Healthcare",
        "showcaseImageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/Healthcare-11.png",
        "showcaseSpec1Title": "Online Appointments",
        "showcaseSpec1Desc": "Make it easier for patients to request a visit",
        "showcaseSpec2Title": "Patient-Friendly",
        "showcaseSpec2Desc": "Responsive access to healthcare information"
      },
      {
        "__component": "sections.svc-capabilities",
        "pill": "Healthcare Website Solutions",
        "headingPrefix": "Reliable, Secure & Patient-Friendly",
        "headingSerif": "Healthcare Websites",
        "description": "Professional websites for doctors, clinics, and hospitals designed to build patient trust and increase appointments.",
        "gridColumns": "cols_4",
        "showCardCta": false,
        "collagePrimaryImageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/Healthcare-11.png",
        "collagePrimaryLabel": "Patient Experience",
        "collagePrimaryTag": "Healthcare",
        "collageSecondaryImageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/Healthcare-11.png",
        "collagePlaqueLabel": "Healthcare Website Solutions",
        "collagePlaqueText": "Clear information and convenient appointment access for patients.",
        "capabilityItems": [
          { "title": "Doctor & Staff Profile Pages", "description": "Help patients learn about your doctors, staff, services, and healthcare practice.", "icon": "layout" },
          { "title": "Appointment Booking System", "description": "Let patients request appointments and consultations through your website.", "icon": "bag" },
          { "title": "Patient Inquiry Forms", "description": "Give patients a direct way to ask questions and contact your practice.", "icon": "shield" },
          { "title": "SEO & Responsive Design", "description": "Make your healthcare website easier to find and use across mobile, tablet, and desktop.", "icon": "boxes" }
        ]
      },
      {
        "__component": "sections.svc-challenges",
        "pill": "Built for Healthcare",
        "headingPrefix": "A better online experience for",
        "headingSerif": "patients and providers",
        "description1": "Reliable, secure, and patient-friendly healthcare website solutions help practices share essential information and make appointments easier to request.",
        "challengeItems": [
          { "title": "Patients need a simple way to request appointments", "description": "Add online appointment booking and patient inquiry forms to your website.", "icon": "Appointments" },
          { "title": "Patients need to find the right doctor or service", "description": "Present doctor and staff profiles alongside clear information about your practice.", "icon": "Patient Information" },
          { "title": "Visitors need a usable website on every device", "description": "Use responsive design and SEO foundations to support patient access and discovery.", "icon": "Responsive Access" }
        ]
      },
      {
        "__component": "sections.industry-portfolio",
        "pill": "Our Healthcare Website Portfolio",
        "headingPrefix": "Our Healthcare Website",
        "headingAccent": "Portfolio",
        "intro": "Our Healthcare Website Portfolio",
        "items": [
          { "index": "01", "title": "Nuvo Health", "subtitle": "Doctors & Hospitals", "platform": "Healthcare Website", "href": "https://nuvohealth.com.au/", "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/Healthcare-11.png" },
          { "index": "02", "title": "West Coast Spine Center", "subtitle": "Doctors & Hospitals", "platform": "Healthcare Website", "href": "https://www.westcoastspinecenter.com/", "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/Healthcare-11.png" },
          { "index": "03", "title": "Atlantis Health Care Group", "subtitle": "Doctors & Hospitals", "platform": "Healthcare Website", "href": "https://atlantishgi.com/", "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/Healthcare-11.png" },
          { "index": "04", "title": "A2A MedNet", "subtitle": "Doctors & Hospitals", "platform": "Healthcare Website", "href": "https://a2a-mednet.com/", "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/Healthcare-11.png" },
          { "index": "05", "title": "New Beginnings", "subtitle": "Doctors & Hospitals", "platform": "Healthcare Website", "href": "https://newbeginningsmh.com/", "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/Healthcare-11.png" },
          { "index": "06", "title": "Physiotherapie Benjamin Schulze", "subtitle": "Doctors & Hospitals", "platform": "Healthcare Website", "href": "https://schulze.physio/", "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/Healthcare-11.png" }
        ]
      },
      {
        "__component": "sections.svc-process",
        "pill": "Our Process",
        "headingPrefix": "From practice brief to",
        "headingSerif": "patient-ready website",
        "description": "A clear process keeps your healthcare website focused on patient trust, useful information, and appointment access.",
        "steps": [
          { "number": "01", "title": "Understand Your Practice", "description": "Gather your services, practice details, patient needs, and website requirements." },
          { "number": "02", "title": "Design the Patient Experience", "description": "Plan responsive pages that make healthcare information clear and easy to access." },
          { "number": "03", "title": "Build Website Features", "description": "Develop your pages with doctor profiles, appointment booking, and patient inquiry forms." },
          { "number": "04", "title": "Launch Your Website", "description": "Prepare your responsive healthcare website for patients across devices." }
        ]
      },
      {
        "__component": "sections.industry-packages",
        "pill": "Our Packages",
        "headingPrefix": "Our",
        "headingAccent": "Packages",
        "intro": "Features",
        "items": [
          { "tier": "Tier 01", "name": "Starter", "price": "$299", "unit": "One-time", "sub": "5 Pages · 5–7 Days", "popular": false, "cta": "Start with Starter", "features": [{ "label": "Mobile Responsive", "included": true }, { "label": "5 Pages", "included": true }, { "label": "Basic SEO", "included": true }, { "label": "SEO Optimization Plus", "included": false }, { "label": "Doctor/Staff Profile Pages", "included": true }, { "label": "Appointment Booking System", "included": true }, { "label": "Patient Inquiry Form", "included": true }, { "label": "WhatsApp Integration", "included": false }, { "label": "Fee Payment Setup", "included": false }, { "label": "Security & Backup", "included": true }, { "label": "1 Revision Round", "included": true }, { "label": "7 Days Support", "included": true }, { "label": "5–7 Days", "included": true }] },
          { "tier": "Tier 02 · Recommended", "name": "Business", "price": "$499", "unit": "One-time", "sub": "10 Pages · 10–14 Days", "popular": true, "cta": "Choose Business", "features": [{ "label": "Mobile Responsive", "included": true }, { "label": "10 Pages", "included": true }, { "label": "Basic SEO", "included": true }, { "label": "SEO Optimization Plus", "included": true }, { "label": "Doctor/Staff Profile Pages", "included": true }, { "label": "Appointment Booking System", "included": true }, { "label": "Patient Inquiry Form", "included": true }, { "label": "Fee Payment Setup", "included": true }, { "label": "WhatsApp Integration", "included": true }, { "label": "Security & Backup", "included": true }, { "label": "2 Revision Rounds", "included": true }, { "label": "15 Days Support", "included": true }, { "label": "10–14 Days", "included": true }] },
          { "tier": "Tier 03", "name": "Professional", "price": "$699", "unit": "One-time", "sub": "20 Pages · 14–21 Days", "popular": false, "cta": "Go Professional", "features": [{ "label": "20 Pages", "included": true }, { "label": "Mobile Responsive", "included": true }, { "label": "Basic SEO", "included": true }, { "label": "SEO Optimization Plus", "included": true }, { "label": "Doctor/Staff Profile Pages", "included": true }, { "label": "Appointment Booking System", "included": true }, { "label": "Patient Inquiry Form", "included": true }, { "label": "WhatsApp Integration", "included": true }, { "label": "Fee Payment Setup", "included": true }, { "label": "Security & Backup", "included": true }, { "label": "3 Revision Rounds", "included": true }, { "label": "30 Days Support", "included": true }, { "label": "14–21 Days", "included": true }] }
        ]
      },
      {
        "__component": "sections.faq-section",
        "badgeText": "Frequently Asked Questions",
        "heading": "Frequently Asked",
        "headingAccent": "Questions",
        "items": [
          { "question": "1. Why does a healthcare business need a professional website?", "answer": "A professional healthcare website helps build patient trust, improve online visibility, provide important information, and make it easier for patients to book appointments online." },
          { "question": "2. Can you create websites for doctors, clinics, and hospitals?", "answer": "Yes. We design websites for individual doctors, medical clinics, dental practices, healthcare centers, and hospitals of all sizes." },
          { "question": "3. Do you offer online appointment booking integration?", "answer": "Yes. We can integrate appointment booking systems that allow patients to schedule consultations directly through your website." },
          { "question": "4. Will my healthcare website be mobile-friendly and SEO optimized?", "answer": "Absolutely. Every website we build is fully responsive and optimized for search engines to help patients find your practice online." },
          { "question": "5. Can you add doctor profiles and patient inquiry forms?", "answer": "Yes. We can create dedicated doctor profile pages, patient inquiry forms, contact forms, and other features to improve patient engagement." },
          { "question": "6. How long does it take to build a healthcare website?", "answer": "Depending on the package and project requirements, healthcare websites are typically completed within 5–21 days." }
        ]
      },
      {
        "__component": "sections.svc-cta",
        "pill": "Get Started",
        "headingPrefix": "Need a Website That Brings More",
        "headingSerif": "Patient Appointments?",
        "description1": "We create high-converting websites for doctors, clinics, and hospitals designed to improve visibility, patient engagement, and online bookings.",
        "btn1Label": "Speak With Our Team",
        "btn1Href": "#contact",
        "btn2Label": "View Our Packages",
        "btn2Href": "#plans"
      }
    ]
  },
  {
      "title":  "Fashion \u0026 Clothing Shopify Website Development",
      "slug":  "shopify-websites-for-fashion-and-clothing-brands",
      "pageType":  "service",
      "seoTitle":  "Walstar Technologies | Fashion \u0026 Clothing Shopify Website Development",
      "seoDescription":  "Shopify stores for fashion and apparel brands, designed to showcase collections, simplify shopping and grow online sales.",
      "sections":  [
                       {
                           "__component":  "sections.hero",
                           "variant":  "compact",
                           "chip":  "Fashion \u0026 Clothing",
                           "headlinePrefix":  "Grow Your Fashion Label With a",
                           "headlineSerif":  "Style-Led",
                           "headlineSuffix":  "Shopify Store",
                           "description":  "Shopify stores for fashion and apparel brands, designed to showcase collections, simplify shopping and grow online sales.",
                           "primaryCtaLabel":  "Speak With Our Team",
                           "primaryCtaHref":  "#contact",
                           "secondaryCtaLabel":  "View Portfolio",
                           "secondaryCtaHref":  "#work"
                       },
                       {
                           "__component":  "sections.industry-highlights",
                           "heroPoints":  [
                                              {
                                                  "text":  "Phone-First Store Design"
                                              },
                                              {
                                                  "text":  "Online Appointment Booking"
                                              },
                                              {
                                                  "text":  "Search-Friendly Store Setup"
                                              },
                                              {
                                                  "text":  "Fast \u0026 Secure Hosting Support"
                                              }
                                          ],
                           "stats":  [
                                         {
                                             "index":  "01",
                                             "value":  "5–21",
                                             "unit":  "Days",
                                             "label":  "Typical time to launch"
                                         },
                                         {
                                             "index":  "02",
                                             "value":  "20",
                                             "unit":  "Pages",
                                             "label":  "Pages in our top tier"
                                         },
                                         {
                                             "index":  "03",
                                             "value":  "100",
                                             "unit":  "SKUs",
                                             "label":  "Product uploads in our top tier"
                                         },
                                         {
                                             "index":  "04",
                                             "value":  "30",
                                             "unit":  "Days",
                                             "label":  "Support in our top tier"
                                         }
                                     ],
                           "showcasePill":  "Fashion Commerce Studio",
                           "showcaseHeadingPrefix":  "Launch Your",
                           "showcaseHeadingAccent":  "Fashion Brand",
                           "showcaseHeadingSuffix":  "With a Premium Shopify Store",
                           "showcaseDescription":  "We design and build Shopify stores that put your clothing first and make buying feel effortless.",
                           "showcaseFrameLabel":  "Signature Lookbook Storefront",
                           "showcaseFrameMeta":  "01 / Fashion",
                           "showcaseImageUrl":  "https://walstartechnologies.com/wp-content/uploads/2026/05/fashion-beauty-clothing-costume-designer-model-concept-scaled.webp",
                           "showcaseSpec1Title":  "Easy Size Selection",
                           "showcaseSpec1Desc":  "Clear guides for confident buying",
                           "showcaseSpec2Title":  "Built on Shopify",
                           "showcaseSpec2Desc":  "Ready to grow with your collections",
                       },
                       {
                           "__component":  "sections.svc-capabilities",
                           "pill":  "Capabilities",
                           "headingPrefix":  "Everything your fashion store needs to",
                           "headingSerif":  "stand out",
                           "description":  "Storefronts designed around your brand, your collections and your shoppers.",
                           "gridColumns":  "cols_4",
                           "showCardCta":  false,
                           "collagePrimaryImageUrl":  "https://walstartechnologies.com/wp-content/uploads/2026/05/shopify-1-1024x683.webp",
                           "collagePrimaryLabel":  "Shopping Experience",
                           "collagePrimaryTag":  "Mobile First",
                           "collageSecondaryImageUrl":  "https://walstartechnologies.com/wp-content/uploads/2026/05/Kusuma-1024x632.png",
                           "collagePlaqueLabel":  "Design to Launch",
                           "collagePlaqueText":  "Branding, collections and checkout planned as one experience.",
                           "capabilityItems":  [
                                                   {
                                                       "title":  "Custom Brand Design",
                                                       "description":  "Layouts, colours and product pages shaped around your label\u0027s identity.",
                                                       "icon":  "layout"
                                                   },
                                                   {
                                                       "title":  "Collections \u0026 Product Uploads",
                                                       "description":  "Organised categories and listings that help shoppers find their style.",
                                                       "icon":  "bag"
                                                   },
                                                   {
                                                       "title":  "Size Guide Setup",
                                                       "description":  "Simple sizing information placed where buyers need it.",
                                                       "icon":  "boxes"
                                                   },
                                                   {
                                                       "title":  "Social Selling Integrations",
                                                       "description":  "Connect Instagram Shop and WhatsApp to reach more customers.",
                                                       "icon":  "shield"
                                                   }
                                               ]
                       },
                       {
                           "__component":  "sections.svc-challenges",
                           "pill":  "Challenges \u0026 Solutions",
                           "headingPrefix":  "Built to solve common",
                           "headingSerif":  "fashion store hurdles",
                           "description1":  "Three problems that hold apparel stores back, and how we address each one.",
                           "challengeItems":  [
                                                  {
                                                      "title":  "Visitors browse but don\u0027t buy",
                                                      "description":  "Clearer product pages, stronger calls to action and a simpler path to checkout.",
                                                      "icon":  "Mobile Conversion"
                                                  },
                                                  {
                                                      "title":  "Slow, awkward mobile shopping",
                                                      "description":  "Lighter pages and thumb-friendly layouts for smoother browsing.",
                                                      "icon":  "Operations"
                                                  },
                                                  {
                                                      "title":  "Shoppers unsure about sizing",
                                                      "description":  "Easy-to-read size guides that reduce hesitation before purchase.",
                                                      "icon":  "Buyer Confidence"
                                                  }
                                              ]
                       },
                       {
                           "__component":  "sections.industry-portfolio",
                           "pill":  "Selected Work",
                           "headingPrefix":  "Our Fashion \u0026 Clothing",
                           "headingAccent":  "Website Portfolio",
                           "intro":  "A look at Shopify and eCommerce projects for fashion, clothing and lifestyle brands.",
                           "items":  [
                                         {
                                             "index":  "01",
                                             "title":  "SIGNET",
                                             "subtitle":  "Fashion \u0026 Clothing",
                                             "platform":  "Menswear Storefront",
                                             "href":  "https://signetsunday.com/",
                                             "imageUrl":  "https://walstartechnologies.com/wp-content/uploads/2026/05/signet-1024x543.png"
                                         },
                                         {
                                             "index":  "02",
                                             "title":  "XO, Tina",
                                             "subtitle":  "Fashion \u0026 Clothing",
                                             "platform":  "Boutique Store",
                                             "href":  "https://www.xotina.co/",
                                             "imageUrl":  "https://walstartechnologies.com/wp-content/uploads/2026/05/Screenshot_1-1024x726.png"
                                         },
                                         {
                                             "index":  "03",
                                             "title":  "ODD Bird",
                                             "subtitle":  "Fashion \u0026 Clothing",
                                             "platform":  "Sustainable Label",
                                             "href":  "https://www.oddbirdco.com/",
                                             "imageUrl":  "https://walstartechnologies.com/wp-content/uploads/2026/05/odd-1024x615.png"
                                         },
                                         {
                                             "index":  "04",
                                             "title":  "KUSUMA",
                                             "subtitle":  "Fashion \u0026 Clothing",
                                             "platform":  "Ethnic Fashion",
                                             "href":  "https://kusumacollection.com/",
                                             "imageUrl":  "https://walstartechnologies.com/wp-content/uploads/2026/05/Kusuma-1024x632.png"
                                         },
                                         {
                                             "index":  "05",
                                             "title":  "Lola the Boys",
                                             "subtitle":  "Fashion \u0026 Clothing",
                                             "platform":  "Kidswear Store",
                                             "href":  "https://lolaandtheboys.com/",
                                             "imageUrl":  "https://walstartechnologies.com/wp-content/uploads/2026/05/barbie-1024x662.png"
                                         },
                                         {
                                             "index":  "06",
                                             "title":  "Gloverall",
                                             "subtitle":  "Fashion \u0026 Clothing",
                                             "platform":  "Heritage Outerwear",
                                             "href":  "https://www.gloverall.com/",
                                             "imageUrl":  "https://walstartechnologies.com/wp-content/uploads/2026/05/Gloverall-1-1024x733.png"
                                         }
                                     ]
                       },
                       {
                           "__component":  "sections.svc-process",
                           "pill":  "How We Work",
                           "headingPrefix":  "From brand idea to",
                           "headingSerif":  "live store",
                           "description":  "Four clear stages that keep your launch organised.",
                           "steps":  [
                                         {
                                             "number":  "01",
                                             "title":  "Discovery \u0026 Planning",
                                             "description":  "Understand your brand, audience and collections."
                                         },
                                         {
                                             "number":  "02",
                                             "title":  "Design \u0026 Layout",
                                             "description":  "Shape the look, navigation and product pages."
                                         },
                                         {
                                             "number":  "03",
                                             "title":  "Build \u0026 Testing",
                                             "description":  "Set up Shopify, add products and check every device."
                                         },
                                         {
                                             "number":  "04",
                                             "title":  "Launch \u0026 Support",
                                             "description":  "Go live and get help during your support period."
                                         }
                                     ]
                       },
                       {
                           "__component":  "sections.industry-packages",
                           "pill":  "Pricing \u0026 Packages",
                           "headingPrefix":  "Packages sized for",
                           "headingAccent":  "every fashion brand",
                           "intro":  "Choose a plan that matches your catalogue and goals.",
                           "items":  [
                                         {
                                             "tier":  "Tier 01",
                                             "name":  "Starter",
                                             "price":  "$299",
                                             "unit":  "One-time",
                                             "sub":  "5 pages, 20 products, delivered in 5–7 days",
                                             "popular":  false,
                                             "cta":  "Start with Starter",
                                             "features":  [
                                                              {
                                                                  "label":  "Mobile Responsive",
                                                                  "included":  true
                                                              },
                                                              {
                                                                  "label":  "Basic SEO",
                                                                  "included":  true
                                                              },
                                                              {
                                                                  "label":  "20 Products Upload",
                                                                  "included":  true
                                                              },
                                                              {
                                                                  "label":  "Collection Setup",
                                                                  "included":  true
                                                              },
                                                              {
                                                                  "label":  "Size Guide Setup",
                                                                  "included":  false
                                                              },
                                                              {
                                                                  "label":  "WhatsApp Integration",
                                                                  "included":  false
                                                              },
                                                              {
                                                                  "label":  "Instagram Shop Integration",
                                                                  "included":  false
                                                              },
                                                              {
                                                                  "label":  "SEO Optimization Plus",
                                                                  "included":  false
                                                              },
                                                              {
                                                                  "label":  "Security \u0026 Backup",
                                                                  "included":  true
                                                              },
                                                              {
                                                                  "label":  "1 Revision Round, 7 Days Support",
                                                                  "included":  true
                                                              }
                                                          ]
                                         },
                                         {
                                             "tier":  "Tier 02 · Recommended",
                                             "name":  "Business",
                                             "price":  "$499",
                                             "unit":  "One-time",
                                             "sub":  "10 pages, 50 products, delivered in 10–14 days",
                                             "popular":  true,
                                             "cta":  "Choose Business",
                                             "features":  [
                                                              {
                                                                  "label":  "Mobile Responsive",
                                                                  "included":  true
                                                              },
                                                              {
                                                                  "label":  "Basic SEO",
                                                                  "included":  true
                                                              },
                                                              {
                                                                  "label":  "50 Products Upload",
                                                                  "included":  true
                                                              },
                                                              {
                                                                  "label":  "Collection Setup",
                                                                  "included":  true
                                                              },
                                                              {
                                                                  "label":  "Size Guide Setup",
                                                                  "included":  true
                                                              },
                                                              {
                                                                  "label":  "WhatsApp Integration",
                                                                  "included":  true
                                                              },
                                                              {
                                                                  "label":  "Instagram Shop Integration",
                                                                  "included":  true
                                                              },
                                                              {
                                                                  "label":  "SEO Optimization Plus",
                                                                  "included":  false
                                                              },
                                                              {
                                                                  "label":  "Security \u0026 Backup",
                                                                  "included":  true
                                                              },
                                                              {
                                                                  "label":  "2 Revision Rounds, 15 Days Support",
                                                                  "included":  true
                                                              }
                                                          ]
                                         },
                                         {
                                             "tier":  "Tier 03",
                                             "name":  "Professional",
                                             "price":  "$699",
                                             "unit":  "One-time",
                                             "sub":  "20 pages, 100 products, delivered in 14–21 days",
                                             "popular":  false,
                                             "cta":  "Go Professional",
                                             "features":  [
                                                              {
                                                                  "label":  "Mobile Responsive",
                                                                  "included":  true
                                                              },
                                                              {
                                                                  "label":  "SEO Optimization Plus",
                                                                  "included":  true
                                                              },
                                                              {
                                                                  "label":  "100 Products Upload",
                                                                  "included":  true
                                                              },
                                                              {
                                                                  "label":  "Collection Setup",
                                                                  "included":  true
                                                              },
                                                              {
                                                                  "label":  "Size Guide Setup",
                                                                  "included":  true
                                                              },
                                                              {
                                                                  "label":  "WhatsApp Integration",
                                                                  "included":  true
                                                              },
                                                              {
                                                                  "label":  "Instagram Shop Integration",
                                                                  "included":  true
                                                              },
                                                              {
                                                                  "label":  "Security \u0026 Backup",
                                                                  "included":  true
                                                              },
                                                              {
                                                                  "label":  "3 Revision Rounds, 30 Days Support",
                                                                  "included":  true
                                                              }
                                                          ]
                                         }
                                     ]
                       },
                       {
                           "__component":  "sections.faq-section",
                           "badgeText":  "FAQ",
                           "heading":  "Frequently asked",
                           "headingAccent":  "questions",
                           "items":  [
                                         {
                                             "question":  "Why choose Shopify for a clothing brand?",
                                             "answer":  "It makes managing products and taking payments simple, and it can grow with you."
                                         },
                                         {
                                             "question":  "Can the store match my brand?",
                                             "answer":  "Yes, we tailor the design to your identity, collections and sales goals."
                                         },
                                         {
                                             "question":  "Will it work well on phones?",
                                             "answer":  "Yes, the store is responsive across mobiles, tablets and desktops."
                                         },
                                         {
                                             "question":  "Can you add products and size guides?",
                                             "answer":  "Yes, we help with uploads, collections and size guides based on your package."
                                         },
                                         {
                                             "question":  "How long does a fashion store take?",
                                             "answer":  "Most projects take 5 to 21 days, depending on the plan and requirements."
                                         }
                                     ]
                       },
                       {
                           "__component":  "sections.svc-cta",
                           "pill":  "Start Your Build",
                           "headingPrefix":  "Ready to take your",
                           "headingSerif":  "fashion brand online?",
                           "description1":  "Share your collection and goals, and we\u0027ll suggest the right plan.",
                           "btn1Label":  "Book a Free Consultation",
                           "btn1Href":  "mailto:sales@walstartechnologies.com",
                           "btn2Label":  "Compare Packages",
                           "btn2Href":  "#plans"
                       }
                   ]
  },
  {
    "title": "Hospitality & Travel Web Solutions",
    "slug": "hospitality-and-travel-web-solution",
    "pageType": "service",
    "seoTitle": "Walstar Technologies | Hospitality & Travel Web Solutions",
    "seoDescription": "Attract more travelers, showcase your destinations, and grow your travel business with modern, fast, and conversion-focused travel websites.",
    "sections": [
      {
        "__component": "sections.hero",
        "variant": "compact",
        "chip": "Hospitality & Travel",
        "headlinePrefix": "Increase Bookings & Build",
        "headlineSerif": "Traveler Trust",
        "headlineSuffix": "With a Modern Travel Website",
        "description": "Attract more travelers, showcase your destinations, and grow your travel business with modern, fast, and conversion-focused travel websites.",
        "primaryCtaLabel": "Speak With Our Team",
        "primaryCtaHref": "#contact",
        "secondaryCtaLabel": "View Portfolio",
        "secondaryCtaHref": "#work"
      },
      {
        "__component": "sections.industry-highlights",
        "heroPoints": [
          { "text": "Rich Destination & Itinerary Pages" },
          { "text": "Custom Booking & Inquiry Forms" },
          { "text": "One-Tap WhatsApp Traveler Chat" },
          { "text": "Fast, Mobile-First & SEO-Ready" }
        ],
        "stats": [
          { "index": "01", "value": "5–21", "unit": "Days", "label": "From kickoff to live launch" },
          { "index": "02", "value": "30", "unit": "Pages", "label": "Destination pages in our top tier" },
          { "index": "03", "value": "25+", "unit": "Tours", "label": "Tour packages structured for booking" },
          { "index": "04", "value": "30", "unit": "Days", "label": "Dedicated post-launch support" }
        ],
        "showcasePill": "Selected Work",
        "showcaseHeadingPrefix": "Our Hospitality & Travel",
        "showcaseHeadingAccent": "Website Portfolio",
        "showcaseDescription": "Explore flagship hotel, resort, and tour operator websites we've designed and engineered for growing travel brands.",
        "showcaseFrameLabel": "Destination Portfolio",
        "showcaseFrameMeta": "01 / Travel",
        "showcaseImageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/bloomfieldbali-1024x491.png",
        "showcaseSpec1Title": "Tour Package Pages",
        "showcaseSpec1Desc": "Itineraries, galleries, inclusions, and pricing laid out so travelers can compare and book with confidence.",
        "showcaseSpec2Title": "Destination Pages",
        "showcaseSpec2Desc": "Editorial-quality destination pages that rank on search and move visitors toward a package."
      },
      {
        "__component": "sections.svc-capabilities",
        "pill": "Capabilities",
        "headingPrefix": "Everything your travel brand needs to",
        "headingSerif": "inspire & convert",
        "description": "Purpose-built hospitality and tourism websites engineered for itinerary discovery, direct inquiries, and search visibility.",
        "gridColumns": "cols_4",
        "showCardCta": false,
        "collagePrimaryImageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/bloomfieldbali-1024x491.png",
        "collagePrimaryLabel": "Traveler Experience",
        "collagePrimaryTag": "Hospitality",
        "collageSecondaryImageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/rockypointownerdirect-1024x491.png",
        "collagePlaqueLabel": "Destination Portfolio",
        "collagePlaqueText": "Hotel, resort, and tour operator websites built to convert travelers.",
        "capabilityItems": [
          { "title": "Tour Package Pages", "description": "Itineraries, galleries, inclusions, and pricing laid out so travelers can compare and book with confidence.", "icon": "layout" },
          { "title": "Destination Pages", "description": "Editorial-quality destination pages that rank on search and move visitors toward a package.", "icon": "bag" },
          { "title": "Booking & Inquiry Forms", "description": "Custom booking, inquiry, and lead-capture forms that turn visits into real conversations.", "icon": "shield" },
          { "title": "WhatsApp & Reviews", "description": "One-tap WhatsApp chat and verified traveler testimonials placed right where booking decisions happen.", "icon": "boxes" }
        ]
      },
      {
        "__component": "sections.svc-challenges",
        "pill": "Challenges & Solutions",
        "headingPrefix": "Built to solve modern",
        "headingSerif": "travel booking bottlenecks",
        "description1": "The three friction points we encounter most often on hospitality and tour websites — and the architecture that resolves each one.",
        "challengeItems": [
          { "title": "Low inquiry conversion on mobile", "description": "Mobile-first itinerary layouts with sticky booking CTAs and one-tap WhatsApp chat.", "icon": "Direct Bookings" },
          { "title": "Destinations buried in search results", "description": "Structured destination and tour package pages built for organic travel search intent.", "icon": "Discovery & SEO" },
          { "title": "Visitors hesitate before booking", "description": "Verified traveler reviews, transparent inclusions, and fast-loading visual galleries.", "icon": "Traveler Trust" }
        ]
      },
      {
        "__component": "sections.industry-portfolio",
        "pill": "Selected Work",
        "headingPrefix": "Our Hospitality & Travel",
        "headingAccent": "Website Portfolio",
        "intro": "Explore flagship hotel, resort, and tour operator websites we've designed and engineered for growing travel brands.",
        "items": [
          { "index": "01", "title": "Bloom Field Bali", "subtitle": "Travel & Hospitality", "platform": "Tour Packages", "href": "https://bloomfieldbali.com/", "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/bloomfieldbali-1024x491.png" },
          { "index": "02", "title": "Rocky Point Owner Direct", "subtitle": "Vacation Rentals", "platform": "Direct Bookings", "href": "https://rockypointownerdirect.com/", "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/rockypointownerdirect-1024x491.png" },
          { "index": "03", "title": "Clemonte Hotel", "subtitle": "Hotel & Hospitality", "platform": "Resort Flagship", "href": "https://clemonte-hotel.com/", "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/clemonte-1024x491.png" },
          { "index": "04", "title": "Ecos Travel", "subtitle": "Travel Agency, WordPress", "platform": "Destination Portal", "href": "https://ecostravel.com/", "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/travel-trip-vacation-holiday-journey-tourism-1024x646.webp" },
          { "index": "05", "title": "Etched By Travel", "subtitle": "Travel & Tourism, WordPress", "platform": "Boutique Travel", "href": "https://etchedbytravel.com/", "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/two-women-are-holding-map-while-waiting-train-tourism-concept-1024x683.webp" }
        ]
      },
      {
        "__component": "sections.svc-process",
        "pill": "How We Work",
        "headingPrefix": "From destination concept to",
        "headingSerif": "live bookings",
        "description": "Four disciplined stages, one dedicated team, and transparent milestones from day one.",
        "steps": [
          { "number": "01", "title": "Strategy & Planning", "description": "Define your destinations, audience, and booking goals, then map a roadmap for measurable growth." },
          { "number": "02", "title": "Design & Architecture", "description": "Create user flows, wireframes, and a responsive, brand-aligned travel experience." },
          { "number": "03", "title": "Development & Testing", "description": "Build with clean code and continuous feedback, tested across devices and browsers." },
          { "number": "04", "title": "Deploy & Scale", "description": "Launch securely, optimize performance, and keep improving to grow bookings." }
        ]
      },
      {
        "__component": "sections.industry-packages",
        "pill": "Pricing & Packages",
        "headingPrefix": "Packages sized for",
        "headingAccent": "every travel brand",
        "intro": "Transparent, fixed-scope builds with clear deliverables and zero surprise fees.",
        "items": [
          {
            "tier": "Tier 01",
            "name": "Starter",
            "price": "$299",
            "unit": "One-time",
            "sub": "10 tour packages, delivered in 5–7 days",
            "popular": false,
            "cta": "Start with Starter",
            "features": [
              { "label": "Mobile Responsive", "included": true },
              { "label": "Basic SEO", "included": true },
              { "label": "10 Tour Packages Upload", "included": true },
              { "label": "5 Destination Pages Setup", "included": true },
              { "label": "Basic Testimonials & Reviews", "included": true },
              { "label": "1 Booking / Inquiry Form", "included": true },
              { "label": "Security & Backup", "included": true },
              { "label": "WhatsApp Integration", "included": false },
              { "label": "SEO Optimization Plus", "included": false },
              { "label": "1 Revision Round, 7 Days Support", "included": true }
            ]
          },
          {
            "tier": "Tier 02 · Recommended",
            "name": "Business",
            "price": "$499",
            "unit": "One-time",
            "sub": "25 tour packages, delivered in 10–14 days",
            "popular": true,
            "cta": "Choose Business",
            "features": [
              { "label": "Mobile Responsive", "included": true },
              { "label": "Basic SEO", "included": true },
              { "label": "25 Tour Packages Upload", "included": true },
              { "label": "15 Destination Pages Setup", "included": true },
              { "label": "Advanced Testimonials & Reviews", "included": true },
              { "label": "5 Booking / Inquiry Forms", "included": true },
              { "label": "WhatsApp Integration", "included": true },
              { "label": "Security & Backup", "included": true },
              { "label": "SEO Optimization Plus", "included": false },
              { "label": "2 Revision Rounds, 15 Days Support", "included": true }
            ]
          },
          {
            "tier": "Tier 03",
            "name": "Professional",
            "price": "$699",
            "unit": "One-time",
            "sub": "20+ tour packages, delivered in 14–21 days",
            "popular": false,
            "cta": "Go Professional",
            "features": [
              { "label": "Mobile Responsive", "included": true },
              { "label": "SEO Optimization Plus", "included": true },
              { "label": "20+ Tour Packages Upload", "included": true },
              { "label": "30 Destination Pages Setup", "included": true },
              { "label": "Premium Testimonials & Reviews", "included": true },
              { "label": "Unlimited Booking / Inquiry Forms", "included": true },
              { "label": "WhatsApp Integration", "included": true },
              { "label": "Security & Backup", "included": true },
              { "label": "3 Revision Rounds, 30 Days Support", "included": true }
            ]
          }
        ]
      },
      {
        "__component": "sections.faq-section",
        "badgeText": "FAQ",
        "heading": "Frequently asked",
        "headingAccent": "questions",
        "items": [
          { "question": "What types of travel and hospitality businesses do you build websites for?", "answer": "We create websites for travel agencies, tour operators, hotels, resorts, vacation rental businesses, tourism companies, and hospitality brands." },
          { "question": "Can you showcase tour packages and travel destinations on the website?", "answer": "Yes. We can create dedicated tour package pages and destination pages with detailed itineraries, images, pricing information, and booking options." },
          { "question": "Do you provide booking and inquiry form integration?", "answer": "Absolutely. We can integrate custom booking forms, inquiry forms, and lead capture forms to help convert website visitors into customers." },
          { "question": "Will my travel website be mobile-friendly and SEO optimized?", "answer": "Yes. Every website we build is fully responsive and optimized for search engines to help attract more travelers and improve online visibility." },
          { "question": "Can you add customer reviews and WhatsApp integration?", "answer": "Yes. We can include testimonial and review sections, along with WhatsApp integration, to build trust and make it easier for travelers to contact your team." }
        ]
      },
      {
        "__component": "sections.svc-cta",
        "pill": "Start Your Build",
        "headingPrefix": "Ready to launch or scale your",
        "headingSerif": "travel website?",
        "description1": "Tell us about your destinations, packages, and booking goals, and we'll send a tailored plan within one business day.",
        "btn1Label": "Book a Free Consultation",
        "btn1Href": "#contact",
        "btn2Label": "Compare Packages",
        "btn2Href": "#plans"
      }
    ]
  }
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
