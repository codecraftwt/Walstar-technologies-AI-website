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

const DOCTORS_CONTENT: IndustryScreenContent = {
  currentPath: '/doctors-and-hospitals-websites',
  hero: {
    chip: 'Healthcare & Medical',
    headlinePrefix: 'Build Patient Trust & Grow',
    headlineSerif: 'Clinic Bookings',
    headlineSuffix: 'With a Modern Medical Website',
    description:
      'Custom-built websites for doctors, clinics, and hospitals designed to attract patients, simplify appointment scheduling, and establish clinical credibility.',
    primaryCtaLabel: 'Speak With Our Team',
    secondaryCtaLabel: 'View Portfolio',
    backgroundImageUrl: '/images/contact-hero-building.jpg',
    backgroundImageAlt: 'Doctors and Hospitals hero background',
  },
  heroPoints: [
    'Online Appointment Booking',
    'Doctor & Department Profiles',
    'Mobile-First Patient Experience',
    'HIPAA-Minded & SEO-Ready',
  ],
  stats: [
    { index: '01', value: '5–21', unit: 'Days', label: 'From kickoff to live launch' },
    { index: '02', value: '25+', unit: 'Doctors', label: 'Specialist profiles & schedules' },
    { index: '03', value: '24/7', unit: 'Booking', label: 'Online appointment inquiries' },
    { index: '04', value: '30', unit: 'Days', label: 'Dedicated post-launch support' },
  ],
  capabilities: {
    pill: 'Capabilities',
    headingPrefix: 'Everything your practice needs to',
    headingAccent: 'serve patients online',
    intro:
      'Purpose-built healthcare websites engineered for patient trust, clear service discovery, and effortless appointment requests.',
    items: [
      {
        index: '01',
        title: 'Appointment Scheduling',
        desc: 'Frictionless online booking and callback forms routed directly to your clinic front desk.',
        icon: 'layout',
      },
      {
        index: '02',
        title: 'Doctor & Specialty Pages',
        desc: 'Structured profiles highlighting credentials, treatments, clinic timings, and patient reviews.',
        icon: 'bag',
      },
      {
        index: '03',
        title: 'Patient Privacy & Security',
        desc: 'SSL-encrypted forms, secure hosting architecture, and reliable daily backups.',
        icon: 'shield',
      },
      {
        index: '04',
        title: 'Local Medical SEO',
        desc: 'Schema-ready treatment and location pages built to rank for local patient searches.',
        icon: 'boxes',
      },
    ],
  },
  challenges: {
    pill: 'Challenges & Solutions',
    headingPrefix: 'Built to solve modern',
    headingAccent: 'patient acquisition bottlenecks',
    intro:
      'The three friction points we encounter most often on clinic and hospital websites — and the architecture that resolves each one.',
    items: [
      {
        num: '01',
        tag: 'Appointments',
        problem: 'Patients abandon complex booking flows',
        solution: 'One-screen appointment & WhatsApp callback forms optimized for mobile patients.',
      },
      {
        num: '02',
        tag: 'Local Visibility',
        problem: 'Clinics invisible in local search',
        solution: 'Dedicated treatment, doctor, and city pages structured for high-intent medical SEO.',
      },
      {
        num: '03',
        tag: 'Credibility',
        problem: 'Outdated design erodes patient trust',
        solution: 'Clean, reassuring medical UI with verified patient testimonials and accreditations.',
      },
    ],
  },
  portfolio: {
    pill: 'Selected Work',
    headingPrefix: 'Our Healthcare & Medical',
    headingAccent: 'Website Portfolio',
    intro:
      "Explore clinics, hospitals, and healthcare platforms we've designed and engineered for medical practices.",
    items: [
      {
        index: '01',
        title: 'Multispecialty Hospital',
        subtitle: 'Healthcare & Clinics',
        platform: 'Hospital Portal',
        image: 'https://walstartechnologies.com/wp-content/uploads/2026/05/bubly-1024x491.png',
      },
      {
        index: '02',
        title: 'Rapid Recovery Clinic',
        subtitle: 'Physical Therapy',
        platform: 'Patient Booking',
        image: 'https://walstartechnologies.com/wp-content/uploads/2026/05/uven-1024x491.png',
      },
      {
        index: '03',
        title: 'Mirai Clinical',
        subtitle: 'Medical & Aesthetics',
        platform: 'SEO & Lead Gen',
        image: 'https://walstartechnologies.com/wp-content/uploads/2026/05/tumbleweedhouses-1024x491.png',
      },
    ],
  },
  workflow: {
    pill: 'How We Work',
    headingPrefix: 'From first search to',
    headingAccent: 'booked visit',
    intro: 'Four disciplined stages, one dedicated team, and transparent milestones from day one.',
    steps: [
      {
        step: '01',
        phase: 'Discovery',
        title: 'Practice Audit & Planning',
        desc: 'Map your specialties, doctor profiles, and patient booking journey before design begins.',
      },
      {
        step: '02',
        phase: 'Design',
        title: 'Medical UI/UX Design',
        desc: 'Craft calm, accessible layouts that build immediate clinical trust on mobile and desktop.',
      },
      {
        step: '03',
        phase: 'Engineering',
        title: 'Development & Booking Setup',
        desc: 'Build fast, secure pages with appointment forms, WhatsApp chat, and local SEO structure.',
      },
      {
        step: '04',
        phase: 'Launch',
        title: 'Deploy & Support',
        desc: 'Launch smoothly with speed optimization, security hardening, and ongoing post-launch care.',
      },
    ],
  },
  packages: {
    pill: 'Pricing & Packages',
    headingPrefix: 'Packages that fit',
    headingAccent: 'your practice',
    intro: 'Transparent, fixed-scope builds with clear deliverables and zero surprise fees.',
    items: [
      {
        tier: 'Tier 01',
        name: 'Starter',
        price: '$299',
        unit: 'One-time',
        sub: 'Solo clinic site, delivered in 5–7 days',
        popular: false,
        cta: 'Start with Starter',
        features: [
          { label: 'Mobile Responsive', included: true },
          { label: 'Basic Medical SEO', included: true },
          { label: 'Up to 5 Treatment Pages', included: true },
          { label: '1 Appointment Booking Form', included: true },
          { label: 'Doctor Bio & Timings', included: true },
          { label: 'WhatsApp Integration', included: false },
          { label: 'Security & Backup', included: true },
          { label: '1 Revision Round, 7 Days Support', included: true },
        ],
      },
      {
        tier: 'Tier 02 · Recommended',
        name: 'Business',
        price: '$499',
        unit: 'One-time',
        sub: 'Multi-doctor clinic, delivered in 10–14 days',
        popular: true,
        cta: 'Choose Business',
        features: [
          { label: 'Mobile Responsive', included: true },
          { label: 'Local Medical SEO', included: true },
          { label: 'Up to 15 Treatment Pages', included: true },
          { label: 'Multi-Doctor Profiles', included: true },
          { label: 'Appointment & Callback Forms', included: true },
          { label: 'WhatsApp Integration', included: true },
          { label: 'Security & Backup', included: true },
          { label: '2 Revision Rounds, 15 Days Support', included: true },
        ],
      },
      {
        tier: 'Tier 03',
        name: 'Professional',
        price: '$699',
        unit: 'One-time',
        sub: 'Hospital / multi-branch, delivered in 14–21 days',
        popular: false,
        cta: 'Go Professional',
        features: [
          { label: 'Mobile Responsive', included: true },
          { label: 'SEO Optimization Plus', included: true },
          { label: '30+ Department & Treatment Pages', included: true },
          { label: 'Unlimited Booking Forms', included: true },
          { label: 'WhatsApp Integration', included: true },
          { label: 'Patient Testimonials & Reviews', included: true },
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
    intro: 'Everything doctors, clinics, and hospitals ask before kicking off their build.',
    sidebarTitle: 'Need something specific?',
    sidebarDesc:
      'Have a custom EMR integration, patient portal, or multi-branch hospital setup? Ask us directly.',
    sidebarCta: 'Ask a specialist',
    items: [
      {
        q: 'Can patients book appointments directly through the website?',
        a: 'Yes. We build custom appointment request and callback forms, plus optional WhatsApp click-to-chat, so patients can book in seconds.',
      },
      {
        q: 'Will our clinic website work well on mobile phones?',
        a: 'Yes. Every medical website we build is mobile-first, fast-loading, and easy to navigate for patients on any device.',
      },
      {
        q: 'Can we showcase multiple doctors, departments, and treatments?',
        a: 'Absolutely. We structure dedicated pages for each department, treatment, and doctor profile with qualifications and consultation hours.',
      },
      {
        q: 'Is the website optimized for local Google searches?',
        a: 'Yes. We implement clean medical SEO structure, fast Core Web Vitals, and local search best practices.',
      },
      {
        q: 'Do you provide ongoing support after launch?',
        a: 'Yes. Every package includes post-launch support, security backups, and optional ongoing maintenance.',
      },
    ],
  },
  cta: {
    pill: 'Start Your Build',
    headingPrefix: 'Need a website that brings in',
    headingAccent: 'more patients?',
    description:
      "Tell us about your clinic, specialties, and booking goals, and we'll send a tailored plan within one business day.",
    primaryLabel: 'Book a Free Consultation',
    secondaryLabel: 'Compare Packages',
  },
};

export function DoctorsAndHospitalsScreen({
  siteSetting,
  navbar,
  services,
  products,
  footer,
  heroSection,
}: {
  siteSetting: SiteSetting | null;
  navbar?: NavbarData | null;
  services?: ServiceItem[] | null;
  products?: ProductItem[] | null;
  footer?: FooterData | null;
  heroSection?: HeroSection | null;
}) {
  return (
    <IndustryEditorialLayout
      content={DOCTORS_CONTENT}
      siteSetting={siteSetting}
      navbar={navbar}
      services={services}
      products={products}
      footer={footer}
      heroSection={heroSection}
    />
  );
}
