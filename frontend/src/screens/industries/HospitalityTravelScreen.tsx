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

const UP = 'https://walstartechnologies.com/wp-content/uploads/2026/05/';

const HOSPITALITY_CONTENT: IndustryScreenContent = {
  currentPath: '/hospitality-and-travel-web-solution',
  hero: {
    chip: 'Hospitality & Travel',
    headlinePrefix: 'Increase Bookings & Build',
    headlineSerif: 'Traveler Trust',
    headlineSuffix: 'With a Modern Travel Website',
    description:
      'Attract more travelers, showcase your destinations, and grow your travel business with modern, fast, and conversion-focused travel websites.',
    primaryCtaLabel: 'Speak With Our Team',
    secondaryCtaLabel: 'View Portfolio',
    backgroundImageUrl: `${UP}travel-trip-vacation-holiday-journey-tourism-2048x1293.webp`,
    backgroundImageAlt: 'Hospitality and Travel hero background',
  },
  heroPoints: [
    'Rich Destination & Itinerary Pages',
    'Custom Booking & Inquiry Forms',
    'One-Tap WhatsApp Traveler Chat',
    'Fast, Mobile-First & SEO-Ready',
  ],
  stats: [
    { index: '01', value: '5–21', unit: 'Days', label: 'From kickoff to live launch' },
    { index: '02', value: '30', unit: 'Pages', label: 'Destination pages in our top tier' },
    { index: '03', value: '25+', unit: 'Tours', label: 'Tour packages structured for booking' },
    { index: '04', value: '30', unit: 'Days', label: 'Dedicated post-launch support' },
  ],
  capabilities: {
    pill: 'Capabilities',
    headingPrefix: 'Everything your travel brand needs to',
    headingAccent: 'inspire & convert',
    intro:
      'Purpose-built hospitality and tourism websites engineered for itinerary discovery, direct inquiries, and search visibility.',
    items: [
      {
        index: '01',
        title: 'Tour Package Pages',
        desc: 'Itineraries, galleries, inclusions, and pricing laid out so travelers can compare and book with confidence.',
        icon: 'layout',
      },
      {
        index: '02',
        title: 'Destination Pages',
        desc: 'Editorial-quality destination pages that rank on search and move visitors toward a package.',
        icon: 'bag',
      },
      {
        index: '03',
        title: 'Booking & Inquiry Forms',
        desc: 'Custom booking, inquiry, and lead-capture forms that turn visits into real conversations.',
        icon: 'shield',
      },
      {
        index: '04',
        title: 'WhatsApp & Reviews',
        desc: 'One-tap WhatsApp chat and verified traveler testimonials placed right where booking decisions happen.',
        icon: 'boxes',
      },
    ],
  },
  challenges: {
    pill: 'Challenges & Solutions',
    headingPrefix: 'Built to solve modern',
    headingAccent: 'travel booking bottlenecks',
    intro:
      'The three friction points we encounter most often on hospitality and tour websites — and the architecture that resolves each one.',
    items: [
      {
        num: '01',
        tag: 'Direct Bookings',
        problem: 'Low inquiry conversion on mobile',
        solution: 'Mobile-first itinerary layouts with sticky booking CTAs and one-tap WhatsApp chat.',
      },
      {
        num: '02',
        tag: 'Discovery & SEO',
        problem: 'Destinations buried in search results',
        solution: 'Structured destination and tour package pages built for organic travel search intent.',
      },
      {
        num: '03',
        tag: 'Traveler Trust',
        problem: 'Visitors hesitate before booking',
        solution: 'Verified traveler reviews, transparent inclusions, and fast-loading visual galleries.',
      },
    ],
  },
  portfolio: {
    pill: 'Selected Work',
    headingPrefix: 'Our Hospitality & Travel',
    headingAccent: 'Website Portfolio',
    intro:
      "Explore flagship hotel, resort, and tour operator websites we've designed and engineered for growing travel brands.",
    items: [
      {
        index: '01',
        title: 'Bloom Field Bali',
        subtitle: 'Travel & Hospitality',
        platform: 'Tour Packages',
        href: 'https://bloomfieldbali.com/',
        image: `${UP}bloomfieldbali-1024x491.png`,
      },
      {
        index: '02',
        title: 'Rocky Point Owner Direct',
        subtitle: 'Vacation Rentals',
        platform: 'Direct Bookings',
        href: 'https://rockypointownerdirect.com/',
        image: `${UP}rockypointownerdirect-1024x491.png`,
      },
      {
        index: '03',
        title: 'Clemonte Hotel',
        subtitle: 'Hotel & Hospitality',
        platform: 'Resort Flagship',
        href: 'https://clemonte-hotel.com/',
        image: `${UP}clemonte-1024x491.png`,
      },
      {
        index: '04',
        title: 'Ecos Travel',
        subtitle: 'Travel Agency, WordPress',
        platform: 'Destination Portal',
        href: 'https://ecostravel.com/',
        image: `${UP}travel-trip-vacation-holiday-journey-tourism-1024x646.webp`,
      },
      {
        index: '05',
        title: 'Etched By Travel',
        subtitle: 'Travel & Tourism, WordPress',
        platform: 'Boutique Travel',
        href: 'https://etchedbytravel.com/',
        image: `${UP}two-women-are-holding-map-while-waiting-train-tourism-concept-1024x683.webp`,
      },
    ],
  },
  workflow: {
    pill: 'How We Work',
    headingPrefix: 'From destination concept to',
    headingAccent: 'live bookings',
    intro: 'Four disciplined stages, one dedicated team, and transparent milestones from day one.',
    steps: [
      {
        step: '01',
        phase: 'Strategy',
        title: 'Strategy & Planning',
        desc: 'Define your destinations, audience, and booking goals, then map a roadmap for measurable growth.',
      },
      {
        step: '02',
        phase: 'Design',
        title: 'Design & Architecture',
        desc: 'Create user flows, wireframes, and a responsive, brand-aligned travel experience.',
      },
      {
        step: '03',
        phase: 'Engineering',
        title: 'Development & Testing',
        desc: 'Build with clean code and continuous feedback, tested across devices and browsers.',
      },
      {
        step: '04',
        phase: 'Launch',
        title: 'Deploy & Scale',
        desc: 'Launch securely, optimize performance, and keep improving to grow bookings.',
      },
    ],
  },
  packages: {
    pill: 'Pricing & Packages',
    headingPrefix: 'Packages sized for',
    headingAccent: 'every travel brand',
    intro: 'Transparent, fixed-scope builds with clear deliverables and zero surprise fees.',
    items: [
      {
        tier: 'Tier 01',
        name: 'Starter',
        price: '$299',
        unit: 'One-time',
        sub: '10 tour packages, delivered in 5–7 days',
        popular: false,
        cta: 'Start with Starter',
        features: [
          { label: 'Mobile Responsive', included: true },
          { label: 'Basic SEO', included: true },
          { label: '10 Tour Packages Upload', included: true },
          { label: '5 Destination Pages Setup', included: true },
          { label: 'Basic Testimonials & Reviews', included: true },
          { label: '1 Booking / Inquiry Form', included: true },
          { label: 'Security & Backup', included: true },
          { label: 'WhatsApp Integration', included: false },
          { label: 'SEO Optimization Plus', included: false },
          { label: '1 Revision Round, 7 Days Support', included: true },
        ],
      },
      {
        tier: 'Tier 02 · Recommended',
        name: 'Business',
        price: '$499',
        unit: 'One-time',
        sub: '25 tour packages, delivered in 10–14 days',
        popular: true,
        cta: 'Choose Business',
        features: [
          { label: 'Mobile Responsive', included: true },
          { label: 'Basic SEO', included: true },
          { label: '25 Tour Packages Upload', included: true },
          { label: '15 Destination Pages Setup', included: true },
          { label: 'Advanced Testimonials & Reviews', included: true },
          { label: '5 Booking / Inquiry Forms', included: true },
          { label: 'WhatsApp Integration', included: true },
          { label: 'Security & Backup', included: true },
          { label: 'SEO Optimization Plus', included: false },
          { label: '2 Revision Rounds, 15 Days Support', included: true },
        ],
      },
      {
        tier: 'Tier 03',
        name: 'Professional',
        price: '$699',
        unit: 'One-time',
        sub: '20+ tour packages, delivered in 14–21 days',
        popular: false,
        cta: 'Go Professional',
        features: [
          { label: 'Mobile Responsive', included: true },
          { label: 'SEO Optimization Plus', included: true },
          { label: '20+ Tour Packages Upload', included: true },
          { label: '30 Destination Pages Setup', included: true },
          { label: 'Premium Testimonials & Reviews', included: true },
          { label: 'Unlimited Booking / Inquiry Forms', included: true },
          { label: 'WhatsApp Integration', included: true },
          { label: 'Security & Backup', included: true },
          { label: '3 Revision Rounds, 30 Days Support', included: true },
        ],
      },
    ],
  },
  faqs: {
    pill: 'FAQ',
    headingPrefix: 'Frequently asked',
    headingAccent: 'questions',
    intro: 'Everything hospitality brands and tour operators ask before kicking off their build.',
    sidebarTitle: 'Need something specific?',
    sidebarDesc:
      'Have a custom booking engine, channel manager, or multi-property setup? Ask us directly.',
    sidebarCta: 'Ask a specialist',
    items: [
      {
        q: 'What types of travel and hospitality businesses do you build websites for?',
        a: 'We create websites for travel agencies, tour operators, hotels, resorts, vacation rental businesses, tourism companies, and hospitality brands.',
      },
      {
        q: 'Can you showcase tour packages and travel destinations on the website?',
        a: 'Yes. We can create dedicated tour package pages and destination pages with detailed itineraries, images, pricing information, and booking options.',
      },
      {
        q: 'Do you provide booking and inquiry form integration?',
        a: 'Absolutely. We can integrate custom booking forms, inquiry forms, and lead capture forms to help convert website visitors into customers.',
      },
      {
        q: 'Will my travel website be mobile-friendly and SEO optimized?',
        a: 'Yes. Every website we build is fully responsive and optimized for search engines to help attract more travelers and improve online visibility.',
      },
      {
        q: 'Can you add customer reviews and WhatsApp integration?',
        a: 'Yes. We can include testimonial and review sections, along with WhatsApp integration, to build trust and make it easier for travelers to contact your team.',
      },
    ],
  },
  cta: {
    pill: 'Start Your Build',
    headingPrefix: 'Ready to launch or scale your',
    headingAccent: 'travel website?',
    description:
      "Tell us about your destinations, packages, and booking goals, and we'll send a tailored plan within one business day.",
    primaryLabel: 'Book a Free Consultation',
    secondaryLabel: 'Compare Packages',
  },
};

export function HospitalityTravelScreen({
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
      content={HOSPITALITY_CONTENT}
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
