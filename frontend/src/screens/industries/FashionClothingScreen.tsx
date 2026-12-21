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

const FASHION_CONTENT: IndustryScreenContent = {
  currentPath: '/shopify-websites-for-fashion-and-clothing-brands',
  hero: {
    chip: 'Fashion & Clothing',
    headlinePrefix: 'Grow Your Fashion Label With a',
    headlineSerif: 'Style-Led',
    headlineSuffix: 'Shopify Store',
    description: 'Shopify stores for fashion and apparel brands, designed to showcase collections, simplify shopping and grow online sales.',
    primaryCtaLabel: 'Speak With Our Team',
    secondaryCtaLabel: 'View Portfolio',
    backgroundImageUrl: '/images/contact-hero-building.jpg',
    backgroundImageAlt: 'Fashion and clothing Shopify website hero background',
  },
  heroPoints: [
    'Phone-First Store Design',
    'Online Appointment Booking',
    'Search-Friendly Store Setup',
    'Fast & Secure Hosting Support',
  ],
  showcase: {
    pill: 'Fashion Commerce Studio',
    headingPrefix: 'Launch Your',
    headingAccent: 'Fashion Brand',
    headingSuffix: 'With a Premium Shopify Store',
    description: 'We design and build Shopify stores that put your clothing first and make buying feel effortless.',
    frameLabel: 'Signature Lookbook Storefront',
    frameMeta: '01 / Fashion',
    imageUrl: 'https://walstartechnologies.com/wp-content/uploads/2026/05/fashion-beauty-clothing-costume-designer-model-concept-scaled.webp',
    imageAlt: 'Fashion storefront and clothing collection',
    spec1Title: 'Easy Size Selection',
    spec1Desc: 'Clear guides for confident buying',
    spec2Title: 'Built on Shopify',
    spec2Desc: 'Ready to grow with your collections',
  },
  collage: {
    primaryImageUrl: 'https://walstartechnologies.com/wp-content/uploads/2026/05/shopify-1-1024x683.webp',
    primaryImageAlt: 'Fashion shopping experience',
    primaryLabel: 'Shopping Experience',
    primaryTag: 'Mobile First',
    secondaryImageUrl: 'https://walstartechnologies.com/wp-content/uploads/2026/05/Kusuma-1024x632.png',
    secondaryImageAlt: 'Kusuma fashion collection storefront',
    plaqueLabel: 'Design to Launch',
    plaqueText: 'Branding, collections and checkout planned as one experience.',
  },
  stats: [
    { index: '01', value: '5–21', unit: 'Days', label: 'Typical time to launch' },
    { index: '02', value: '20', unit: 'Pages', label: 'Pages in our top tier' },
    { index: '03', value: '100', unit: 'SKUs', label: 'Product uploads in our top tier' },
    { index: '04', value: '30', unit: 'Days', label: 'Support in our top tier' },
  ],
  capabilities: {
    pill: 'Capabilities',
    headingPrefix: 'Everything your fashion store needs to',
    headingAccent: 'stand out',
    intro: 'Storefronts designed around your brand, your collections and your shoppers.',
    items: [
      { index: '01', title: 'Custom Brand Design', desc: "Layouts, colours and product pages shaped around your label's identity.", icon: 'layout' },
      { index: '02', title: 'Collections & Product Uploads', desc: 'Organised categories and listings that help shoppers find their style.', icon: 'bag' },
      { index: '03', title: 'Size Guide Setup', desc: 'Simple sizing information placed where buyers need it.', icon: 'boxes' },
      { index: '04', title: 'Social Selling Integrations', desc: 'Connect Instagram Shop and WhatsApp to reach more customers.', icon: 'shield' },
    ],
  },
  challenges: {
    pill: 'Challenges & Solutions',
    headingPrefix: 'Built to solve common',
    headingAccent: 'fashion store hurdles',
    intro: 'Three problems that hold apparel stores back, and how we address each one.',
    items: [
      { num: '01', tag: 'Mobile Conversion', problem: "Visitors browse but don't buy", solution: 'Clearer product pages, stronger calls to action and a simpler path to checkout.' },
      { num: '02', tag: 'Operations', problem: 'Slow, awkward mobile shopping', solution: 'Lighter pages and thumb-friendly layouts for smoother browsing.' },
      { num: '03', tag: 'Buyer Confidence', problem: 'Shoppers unsure about sizing', solution: 'Easy-to-read size guides that reduce hesitation before purchase.' },
    ],
  },
  portfolio: {
    pill: 'Selected Work',
    headingPrefix: 'Our Fashion & Clothing',
    headingAccent: 'Website Portfolio',
    intro: 'A look at Shopify and eCommerce projects for fashion, clothing and lifestyle brands.',
    items: [
      { index: '01', title: 'SIGNET', subtitle: 'Fashion & Clothing', platform: 'Menswear Storefront', href: 'https://signetsunday.com/', image: 'https://walstartechnologies.com/wp-content/uploads/2026/05/signet-1024x543.png' },
      { index: '02', title: 'XO, Tina', subtitle: 'Fashion & Clothing', platform: 'Boutique Store', href: 'https://www.xotina.co/', image: 'https://walstartechnologies.com/wp-content/uploads/2026/05/Screenshot_1-1024x726.png' },
      { index: '03', title: 'ODD Bird', subtitle: 'Fashion & Clothing', platform: 'Sustainable Label', href: 'https://www.oddbirdco.com/', image: 'https://walstartechnologies.com/wp-content/uploads/2026/05/odd-1024x615.png' },
      { index: '04', title: 'KUSUMA', subtitle: 'Fashion & Clothing', platform: 'Ethnic Fashion', href: 'https://kusumacollection.com/', image: 'https://walstartechnologies.com/wp-content/uploads/2026/05/Kusuma-1024x632.png' },
      { index: '05', title: 'Lola the Boys', subtitle: 'Fashion & Clothing', platform: 'Kidswear Store', href: 'https://lolaandtheboys.com/', image: 'https://walstartechnologies.com/wp-content/uploads/2026/05/barbie-1024x662.png' },
      { index: '06', title: 'Gloverall', subtitle: 'Fashion & Clothing', platform: 'Heritage Outerwear', href: 'https://www.gloverall.com/', image: 'https://walstartechnologies.com/wp-content/uploads/2026/05/Gloverall-1-1024x733.png' },
    ],
  },
  workflow: {
    pill: 'How We Work',
    headingPrefix: 'From brand idea to',
    headingAccent: 'live store',
    intro: 'Four clear stages that keep your launch organised.',
    steps: [
      { step: '01', phase: 'Discovery', title: 'Discovery & Planning', desc: 'Understand your brand, audience and collections.' },
      { step: '02', phase: 'Design', title: 'Design & Layout', desc: 'Shape the look, navigation and product pages.' },
      { step: '03', phase: 'Build', title: 'Build & Testing', desc: 'Set up Shopify, add products and check every device.' },
      { step: '04', phase: 'Launch', title: 'Launch & Support', desc: 'Go live and get help during your support period.' },
    ],
  },
  packages: {
    pill: 'Pricing & Packages',
    headingPrefix: 'Packages sized for',
    headingAccent: 'every fashion brand',
    intro: 'Choose a plan that matches your catalogue and goals.',
    items: [
      { tier: 'Tier 01', name: 'Starter', price: '$299', unit: 'One-time', sub: '5 pages, 20 products, delivered in 5–7 days', popular: false, cta: 'Start with Starter', features: [
        { label: 'Mobile Responsive', included: true }, { label: 'Basic SEO', included: true }, { label: '20 Products Upload', included: true }, { label: 'Collection Setup', included: true }, { label: 'Size Guide Setup', included: false }, { label: 'WhatsApp Integration', included: false }, { label: 'Instagram Shop Integration', included: false }, { label: 'SEO Optimization Plus', included: false }, { label: 'Security & Backup', included: true }, { label: '1 Revision Round, 7 Days Support', included: true },
      ] },
      { tier: 'Tier 02 · Recommended', name: 'Business', price: '$499', unit: 'One-time', sub: '10 pages, 50 products, delivered in 10–14 days', popular: true, cta: 'Choose Business', features: [
        { label: 'Mobile Responsive', included: true }, { label: 'Basic SEO', included: true }, { label: '50 Products Upload', included: true }, { label: 'Collection Setup', included: true }, { label: 'Size Guide Setup', included: true }, { label: 'WhatsApp Integration', included: true }, { label: 'Instagram Shop Integration', included: true }, { label: 'SEO Optimization Plus', included: false }, { label: 'Security & Backup', included: true }, { label: '2 Revision Rounds, 15 Days Support', included: true },
      ] },
      { tier: 'Tier 03', name: 'Professional', price: '$699', unit: 'One-time', sub: '20 pages, 100 products, delivered in 14–21 days', popular: false, cta: 'Go Professional', features: [
        { label: 'Mobile Responsive', included: true }, { label: 'SEO Optimization Plus', included: true }, { label: '100 Products Upload', included: true }, { label: 'Collection Setup', included: true }, { label: 'Size Guide Setup', included: true }, { label: 'WhatsApp Integration', included: true }, { label: 'Instagram Shop Integration', included: true }, { label: 'Security & Backup', included: true }, { label: '3 Revision Rounds, 30 Days Support', included: true },
      ] },
    ],
  },
  faqs: {
    pill: 'FAQ',
    headingPrefix: 'Frequently asked',
    headingAccent: 'questions',
    intro: 'Answers to common questions about fashion and clothing Shopify websites.',
    sidebarTitle: 'Need something specific?',
    sidebarDesc: 'Tell us about your label, collections, and store requirements.',
    sidebarCta: 'Speak With Our Team',
    items: [
      { q: 'Why choose Shopify for a clothing brand?', a: 'It makes managing products and taking payments simple, and it can grow with you.' },
      { q: 'Can the store match my brand?', a: 'Yes, we tailor the design to your identity, collections and sales goals.' },
      { q: 'Will it work well on phones?', a: 'Yes, the store is responsive across mobiles, tablets and desktops.' },
      { q: 'Can you add products and size guides?', a: 'Yes, we help with uploads, collections and size guides based on your package.' },
      { q: 'How long does a fashion store take?', a: 'Most projects take 5 to 21 days, depending on the plan and requirements.' },
    ],
  },
  cta: {
    pill: 'Start Your Build',
    headingPrefix: 'Ready to take your',
    headingAccent: 'fashion brand online?',
    description: "Share your collection and goals, and we'll suggest the right plan.",
    primaryLabel: 'Book a Free Consultation',
    secondaryLabel: 'Compare Packages',
  },
};

export function FashionClothingScreen({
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
      content={FASHION_CONTENT}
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
