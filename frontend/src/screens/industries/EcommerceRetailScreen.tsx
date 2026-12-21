'use client';

import {
  IndustryEditorialLayout,
  type IndustryScreenContent,
} from '@/components/industries/IndustryEditorialLayout';
import type {
  FooterData,
  HeroSection,
  NavbarData,
  ProductItem,
  ServiceItem,
  SiteSetting,
} from '@/types/strapi';

const ECOMMERCE_CONTENT: IndustryScreenContent = {
  currentPath: '/ecommerce-retail',
  hero: {
    chip: 'eCommerce & Retail',
    headlinePrefix: 'Grow Your Retail Business With a',
    headlineSerif: 'High-Performance',
    headlineSuffix: 'eCommerce Website',
    description:
      'Custom-built eCommerce solutions for retail brands and online stores focused on delivering seamless shopping experiences and increasing conversions.',
    primaryCtaLabel: 'Speak With Our Team',
    secondaryCtaLabel: 'View Portfolio',
    backgroundImageUrl: '/images/contact-hero-building.jpg',
    backgroundImageAlt: 'eCommerce and Retail hero background',
  },
  heroPoints: [
    'Mobile-Friendly Shopping Experience',
    'Secure Payment Gateway Integration',
    'Fast Loading & Scalable Infrastructure',
    'Inventory Management Support',
  ],
  showcase: {
    pill: 'Powerful eCommerce & Retail Websites That Drive More Sales',
    headingPrefix: 'Grow Your',
    headingAccent: 'Retail Business',
    headingSuffix: 'With a High-Performance eCommerce Website',
    description:
      'Custom-built eCommerce solutions for retail brands and online stores focused on delivering seamless shopping experiences and increasing conversions.',
    frameLabel: 'Flagship Storefront Architecture',
    frameMeta: '01 / Commerce',
    imageUrl: 'https://walstartechnologies.com/wp-content/uploads/2026/05/Retail-Business-1024x819.webp',
    imageAlt: 'eCommerce and Retail website showcase',
    spec1Title: 'Secure Checkout',
    spec1Desc: 'Trusted global payment gateways',
    spec2Title: 'Shopify & WordPress',
    spec2Desc: 'Built for your catalog scale',
  },
  collage: {
    primaryImageUrl: 'https://walstartechnologies.com/wp-content/uploads/2026/05/full-shot-woman-looking-clothes-thrift-shop.webp',
    primaryImageAlt: 'Retail shopping experience',
    primaryLabel: 'Retail Experience',
    primaryTag: 'Omnichannel',
    secondaryImageUrl: 'https://walstartechnologies.com/wp-content/uploads/2026/05/online-shopping-cart-e-commers-concept-1024x692.webp',
    secondaryImageAlt: 'Online shopping cart e-commerce concept',
    plaqueLabel: 'End-to-End Delivery',
    plaqueText: 'Storefront to checkout, engineered as one cohesive system.',
  },
  stats: [
    { index: '01', value: '5–21', unit: 'Days', label: 'From kickoff to live launch' },
    { index: '02', value: '02', unit: 'Platforms', label: 'Shopify & WordPress ecosystems' },
    { index: '03', value: '100', unit: 'SKUs', label: 'Products uploaded in our top tier' },
    { index: '04', value: '30', unit: 'Days', label: 'Dedicated post-launch support' },
  ],
  capabilities: {
    pill: 'We offer web design services worldwide.',
    headingPrefix: 'WordPress & Shopify Websites for',
    headingAccent: 'eCommerce & Retail Businesses',
    intro:
      'We design high-converting websites for online stores, retail brands, wholesalers, and eCommerce businesses — built to attract customers, showcase products, and increase online sales globally.',
    items: [
      {
        index: '01',
        title: 'Custom Storefront UI/UX',
        desc: 'Conversion-focused product pages, intuitive navigation, and mobile-first checkout flows.',
        icon: 'layout',
      },
      {
        index: '02',
        title: 'WordPress & Shopify Builds',
        desc: 'Flexible WooCommerce or Shopify architectures tailored to your catalog size and growth goals.',
        icon: 'bag',
      },
      {
        index: '03',
        title: 'Secure Payment Gateways',
        desc: 'Seamless integration with trusted global payment providers for safe, friction-free checkout.',
        icon: 'shield',
      },
      {
        index: '04',
        title: 'Inventory & Category Setup',
        desc: 'Structured product collections, SKU management, and real-time stock tracking.',
        icon: 'boxes',
      },
    ],
  },
  challenges: {
    pill: 'Challenges & Solutions',
    headingPrefix: 'Built to solve modern',
    headingAccent: 'retail bottlenecks',
    intro:
      'The three friction points we encounter most often in growing online stores — and the architecture that resolves each one.',
    items: [
      {
        num: '01',
        tag: 'Mobile Conversion',
        problem: 'High cart abandonment on mobile',
        solution: 'Streamlined mobile-responsive checkout with fast page loads and clear CTAs.',
      },
      {
        num: '02',
        tag: 'Operations',
        problem: 'Disconnected inventory & orders',
        solution: 'Centralized catalog, SKU tracking, and order notifications built into your admin.',
      },
      {
        num: '03',
        tag: 'Buyer Confidence',
        problem: 'Low buyer trust at payment step',
        solution: 'SSL security, verified payment badges, and trusted global payment gateways.',
      },
    ],
  },
  portfolio: {
    pill: 'Selected Work',
    headingPrefix: 'Our eCommerce & Retail',
    headingAccent: 'Website Portfolio',
    intro:
      'Explore some of the high-performing eCommerce and retail websites we’ve designed and developed for online stores, retail brands, and growing businesses — built with modern UI/UX, seamless shopping experiences, mobile responsiveness, secure payment integration, and conversion-focused strategies.',
    items: [
      {
        index: '01',
        title: 'Bubly',
        subtitle: 'Retail & eCommerce',
        platform: 'Custom Storefront',
        href: 'https://bubly.co.uk/',
        image: 'https://walstartechnologies.com/wp-content/uploads/2026/05/bubly-1024x491.png',
      },
      {
        index: '02',
        title: 'UvenGames',
        subtitle: 'Retail & eCommerce',
        platform: 'Digital Catalog',
        href: 'https://uven.com/',
        image: 'https://walstartechnologies.com/wp-content/uploads/2026/05/uven-1024x491.png',
      },
      {
        index: '03',
        title: 'Tumbleweed Houses',
        subtitle: 'Retail & eCommerce',
        platform: 'Brand Commerce',
        href: 'https://tumbleweedhouses.com/',
        image: 'https://walstartechnologies.com/wp-content/uploads/2026/05/tumbleweedhouses-1024x491.png',
      },
      {
        index: '04',
        title: 'Myriam Shope Hemp',
        subtitle: 'Retail & eCommerce',
        platform: 'DTC Flagship',
        href: 'https://www.myriamshopehemp.com/',
        image: 'https://walstartechnologies.com/wp-content/uploads/2026/05/myriamshopehemp-1024x491.png',
      },
    ],
  },
  workflow: {
    pill: 'How We Work',
    headingPrefix: 'From store concept to',
    headingAccent: 'live checkout',
    intro: 'Four disciplined stages, one dedicated team, and transparent milestones from day one.',
    steps: [
      {
        step: '01',
        phase: 'Discovery',
        title: 'Strategy & Planning',
        desc: 'Define your catalog, target buyers, and growth roadmap before writing a line of code.',
      },
      {
        step: '02',
        phase: 'Architecture',
        title: 'Design & Architecture',
        desc: 'Craft high-converting product pages, intuitive category navigation, and responsive UI.',
      },
      {
        step: '03',
        phase: 'Engineering',
        title: 'Development & Testing',
        desc: 'Build on WordPress or Shopify with payment gateways, tax rules, and full QA testing.',
      },
      {
        step: '04',
        phase: 'Launch',
        title: 'Deploy & Scale',
        desc: 'Go live smoothly with speed optimization, security hardening, and ongoing support.',
      },
    ],
  },
  packages: {
    pill: 'Our Packages',
    headingPrefix: 'Our',
    headingAccent: 'Packages',
    intro: 'Transparent, fixed-scope builds with clear deliverables and zero surprise fees.',
    items: [
      {
        tier: 'Tier 01',
        name: 'Starter',
        price: '$299',
        unit: 'One-time',
        sub: '5 Pages · 20 Product Uploads · 5–7 Days',
        popular: false,
        cta: 'Start with Starter',
        features: [
          { label: '5 Pages', included: true },
          { label: 'Mobile Responsive', included: true },
          { label: 'Basic SEO', included: true },
          { label: 'SEO Optimization Plus', included: false },
          { label: '20 Product Uploads', included: true },
          { label: 'Category Setup', included: false },
          { label: 'Payment Gateway Setup', included: false },
          { label: 'WhatsApp Integration', included: false },
          { label: 'Inventory Management Setup', included: false },
          { label: 'Security & Backup', included: true },
          { label: '1 Revision Round', included: true },
          { label: '7 Days Support', included: true },
          { label: '5–7 Days Delivery Time', included: true },
        ],
      },
      {
        tier: 'Tier 02 · Recommended',
        name: 'Business',
        price: '$499',
        unit: 'One-time',
        sub: '10 Pages · 50 Product Uploads · 10–14 Days',
        popular: true,
        cta: 'Choose Business',
        features: [
          { label: '10 Pages', included: true },
          { label: 'Mobile Responsive', included: true },
          { label: 'Basic SEO', included: true },
          { label: 'SEO Optimization Plus', included: false },
          { label: '50 Product Uploads', included: true },
          { label: 'Category Setup', included: true },
          { label: 'Payment Gateway Setup', included: true },
          { label: 'WhatsApp Integration', included: true },
          { label: 'Inventory Management Setup', included: true },
          { label: 'Security & Backup', included: true },
          { label: '2 Revision Rounds', included: true },
          { label: '15 Days Support', included: true },
          { label: '10–14 Days Delivery Time', included: true },
        ],
      },
      {
        tier: 'Tier 03',
        name: 'Professional',
        price: '$699',
        unit: 'One-time',
        sub: '20 Pages · 100 Product Uploads · 14–21 Days',
        popular: false,
        cta: 'Go Professional',
        features: [
          { label: '20 Pages', included: true },
          { label: 'Mobile Responsive', included: true },
          { label: 'Basic SEO', included: true },
          { label: 'SEO Optimization Plus', included: true },
          { label: '100 Product Uploads', included: true },
          { label: 'Category Setup', included: true },
          { label: 'Payment Gateway Setup', included: true },
          { label: 'WhatsApp Integration', included: true },
          { label: 'Inventory Management Setup', included: true },
          { label: 'Security & Backup', included: true },
          { label: '3 Revision Rounds', included: true },
          { label: '30 Days Support', included: true },
          { label: '14–21 Days Delivery Time', included: true },
        ],
      },
    ],
  },
  faqs: {
    pill: 'Frequently Asked Questions',
    headingPrefix: 'Frequently Asked',
    headingAccent: 'Questions',
    intro: 'Everything retail teams ask us before kicking off their build.',
    sidebarTitle: 'Need something specific?',
    sidebarDesc:
      'Have a custom ERP integration, multi-currency catalog, or headless requirement? Ask us directly.',
    sidebarCta: 'Ask a specialist',
    items: [
      {
        q: '1. What types of eCommerce and retail websites do you build?',
        a: 'We build custom online stores for retail brands, wholesalers, D2C businesses, and multi-category eCommerce companies.',
      },
      {
        q: '2. Do you offer Shopify and WordPress eCommerce development?',
        a: 'Yes, we develop eCommerce websites using both Shopify and WordPress (WooCommerce) tailored to your catalog size and goals.',
      },
      {
        q: '3. Can you integrate secure online payment gateways?',
        a: 'Yes, we integrate trusted, SSL-secured payment gateways so customers can complete purchases smoothly and safely.',
      },
      {
        q: '4. Will my online store be mobile-friendly?',
        a: 'Yes, every eCommerce website we build is fully responsive and optimized for fast shopping on mobile, tablet, and desktop.',
      },
      {
        q: '5. Can you help with product categories and inventory management?',
        a: 'Yes. We can organize products into categories, set up inventory management systems, and create a streamlined shopping experience for your customers.',
      },
      {
        q: '6. How long does it take to launch an eCommerce website?',
        a: 'Depending on the package, Starter takes 5–7 days, Business takes 10–14 days, and Professional takes 14–21 days.',
      },
    ],
  },
  cta: {
    pill: 'Start Your Build',
    headingPrefix: 'Ready to launch or scale your',
    headingAccent: 'eCommerce store?',
    description:
      "Tell us about your products and goals, and we'll send a tailored plan within one business day.",
    primaryLabel: 'Book a Free Consultation',
    secondaryLabel: 'Compare Packages',
  },
};

export function EcommerceRetailScreen({
  siteSetting,
  navbar,
  services,
  products,
  footer,
  heroSection,
  strapiSections,
}: {
  siteSetting: SiteSetting | null;
  navbar?: NavbarData | null;
  services?: ServiceItem[] | null;
  products?: ProductItem[] | null;
  footer?: FooterData | null;
  heroSection?: HeroSection | null;
  strapiSections?: Array<Record<string, unknown> & { __component?: string }> | null;
}) {
  return (
    <IndustryEditorialLayout
      content={ECOMMERCE_CONTENT}
      strapiSections={strapiSections}
      siteSetting={siteSetting}
      navbar={navbar}
      services={services}
      products={products}
      footer={footer}
      heroSection={heroSection}
    />
  );
}
