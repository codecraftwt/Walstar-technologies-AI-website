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
    chip: 'Growth Engine',
    headlinePrefix: 'Professional Websites for',
    headlineSerif: 'Doctors, Clinics',
    headlineSuffix: '& Hospitals',
    description:
      'Healthcare Websites Designed to Build Patient Trust & Increase Appointments',
    primaryCtaLabel: 'Speak With Our Team',
    secondaryCtaLabel: 'View Portfolio',
    backgroundImageUrl: '/images/contact-hero-building.jpg',
    backgroundImageAlt: 'Doctors and Hospitals hero background',
  },
  heroPoints: [
    'Mobile Responsive Design',
    'Online Appointment Integration',
    'SEO Optimized Healthcare Websites',
    'Fast & Secure Hosting Support',
  ],
  showcase: {
    pill: 'Hospital Websites with WordPress',
    headingPrefix: 'Reliable, Secure & Patient-Friendly',
    headingAccent: 'Healthcare Website Solutions',
    description: 'Healthcare Websites Designed to Build Patient Trust & Increase Appointments',
    frameLabel: 'Healthcare Website Solutions',
    frameMeta: '01 / Healthcare',
    imageUrl: 'https://walstartechnologies.com/wp-content/uploads/2026/05/Healthcare-11.png',
    imageAlt: 'Healthcare website design for doctors and hospitals',
    spec1Title: 'Online Appointments',
    spec1Desc: 'Make it easier for patients to request a visit',
    spec2Title: 'Patient-Friendly',
    spec2Desc: 'Responsive access to healthcare information',
  },
  collage: {
    primaryImageUrl: 'https://walstartechnologies.com/wp-content/uploads/2026/05/Healthcare-11.png',
    primaryImageAlt: 'Healthcare website experience',
    primaryLabel: 'Patient Experience',
    primaryTag: 'Healthcare',
    secondaryImageUrl: 'https://walstartechnologies.com/wp-content/uploads/2026/05/Healthcare-11.png',
    secondaryImageAlt: 'Doctors and hospitals website',
    plaqueLabel: 'Healthcare Website Solutions',
    plaqueText: 'Clear information and convenient appointment access for patients.',
  },
  stats: [
    { index: '01', value: '5–21', unit: 'Days', label: 'Website delivery timeline' },
    { index: '02', value: '3', unit: 'Plans', label: 'Healthcare website packages' },
    { index: '03', value: '24/7', unit: 'Access', label: 'Patients can find your practice online' },
    { index: '04', value: '100%', unit: 'Responsive', label: 'Designed for mobile, tablet, and desktop' },
  ],
  capabilities: {
    pill: 'Healthcare Website Solutions',
    headingPrefix: 'Reliable, Secure & Patient-Friendly',
    headingAccent: 'Healthcare Websites',
    intro: 'Professional websites for doctors, clinics, and hospitals designed to build patient trust and increase appointments.',
    items: [
      {
        index: '01',
        title: 'Doctor & Staff Profile Pages',
        desc: 'Help patients learn about your doctors, staff, services, and healthcare practice.',
        icon: 'layout',
      },
      {
        index: '02',
        title: 'Appointment Booking System',
        desc: 'Let patients request appointments and consultations through your website.',
        icon: 'bag',
      },
      {
        index: '03',
        title: 'Patient Inquiry Forms',
        desc: 'Give patients a direct way to ask questions and contact your practice.',
        icon: 'shield',
      },
      {
        index: '04',
        title: 'SEO & Responsive Design',
        desc: 'Make your healthcare website easier to find and use across mobile, tablet, and desktop.',
        icon: 'boxes',
      },
    ],
  },
  challenges: {
    pill: 'Built for Healthcare',
    headingPrefix: 'A better online experience for',
    headingAccent: 'patients and providers',
    intro: 'Reliable, secure, and patient-friendly healthcare website solutions help practices share essential information and make appointments easier to request.',
    items: [
      {
        num: '01',
        tag: 'Appointments',
        problem: 'Patients need a simple way to request appointments',
        solution: 'Add online appointment booking and patient inquiry forms to your website.',
      },
      {
        num: '02',
        tag: 'Local Visibility',
        problem: 'Patients need to find the right doctor or service',
        solution: 'Present doctor and staff profiles alongside clear information about your practice.',
      },
      {
        num: '03',
        tag: 'Credibility',
        problem: 'Visitors need a usable website on every device',
        solution: 'Use responsive design and SEO foundations to support patient access and discovery.',
      },
    ],
  },
  portfolio: {
    pill: 'Our Healthcare Website Portfolio',
    headingPrefix: 'Our Healthcare Website',
    headingAccent: 'Portfolio',
    intro: 'Our Healthcare Website Portfolio',
    items: [
      {
        index: '01',
        title: 'Nuvo Health',
        subtitle: 'Doctors & Hospitals',
        platform: 'Healthcare Website',
        href: 'https://nuvohealth.com.au/',
        image: 'https://walstartechnologies.com/wp-content/uploads/2026/05/Healthcare-11.png',
      },
      {
        index: '02',
        title: 'West Coast Spine Center',
        subtitle: 'Doctors & Hospitals',
        platform: 'Healthcare Website',
        href: 'https://www.westcoastspinecenter.com/',
        image: 'https://walstartechnologies.com/wp-content/uploads/2026/05/Healthcare-11.png',
      },
      {
        index: '03',
        title: 'Atlantis Health Care Group',
        subtitle: 'Doctors & Hospitals',
        platform: 'Healthcare Website',
        href: 'https://atlantishgi.com/',
        image: 'https://walstartechnologies.com/wp-content/uploads/2026/05/Healthcare-11.png',
      },
      { index: '04', title: 'A2A MedNet', subtitle: 'Doctors & Hospitals', platform: 'Healthcare Website', href: 'https://a2a-mednet.com/', image: 'https://walstartechnologies.com/wp-content/uploads/2026/05/Healthcare-11.png' },
      { index: '05', title: 'New Beginnings', subtitle: 'Doctors & Hospitals', platform: 'Healthcare Website', href: 'https://newbeginningsmh.com/', image: 'https://walstartechnologies.com/wp-content/uploads/2026/05/Healthcare-11.png' },
      { index: '06', title: 'Physiotherapie Benjamin Schulze', subtitle: 'Doctors & Hospitals', platform: 'Healthcare Website', href: 'https://schulze.physio/', image: 'https://walstartechnologies.com/wp-content/uploads/2026/05/Healthcare-11.png' },
    ],
  },
  workflow: {
    pill: 'Our Process',
    headingPrefix: 'From practice brief to',
    headingAccent: 'patient-ready website',
    intro: 'A clear process keeps your healthcare website focused on patient trust, useful information, and appointment access.',
    steps: [
      {
        step: '01',
        phase: 'Discovery',
        title: 'Understand Your Practice',
        desc: 'Gather your services, practice details, patient needs, and website requirements.',
      },
      {
        step: '02',
        phase: 'Design',
        title: 'Design the Patient Experience',
        desc: 'Plan responsive pages that make healthcare information clear and easy to access.',
      },
      {
        step: '03',
        phase: 'Engineering',
        title: 'Build Website Features',
        desc: 'Develop your pages with doctor profiles, appointment booking, and patient inquiry forms.',
      },
      {
        step: '04',
        phase: 'Launch',
        title: 'Launch Your Website',
        desc: 'Prepare your responsive healthcare website for patients across devices.',
      },
    ],
  },
  packages: {
    pill: 'Our Packages',
    headingPrefix: 'Healthcare Website',
    headingAccent: 'Packages',
    intro: 'Features',
    items: [
      {
        tier: 'Tier 01',
        name: 'Starter',
        price: '$299',
        unit: 'One-time',
        sub: '5 Pages · 5–7 Days',
        popular: false,
        cta: 'Start with Starter',
        features: [
          { label: 'Mobile Responsive', included: true },
          { label: '5 Pages', included: true },
          { label: 'Basic SEO', included: true },
          { label: 'SEO Optimization Plus', included: false },
          { label: 'Doctor/Staff Profile Pages', included: true },
          { label: 'Appointment Booking System', included: true },
          { label: 'Patient Inquiry Form', included: true },
          { label: 'WhatsApp Integration', included: false },
          { label: 'Fee Payment Setup', included: false },
          { label: 'Security & Backup', included: true },
          { label: '1 Revision Round', included: true },
          { label: '7 Days Support', included: true },
          { label: '5–7 Days', included: true },
        ],
      },
      {
        tier: 'Tier 02 · Recommended',
        name: 'Business',
        price: '$499',
        unit: 'One-time',
        sub: '10 Pages · 10–14 Days',
        popular: true,
        cta: 'Choose Business',
        features: [
          { label: 'Mobile Responsive', included: true },
          { label: '10 Pages', included: true },
          { label: 'Basic SEO', included: true },
          { label: 'SEO Optimization Plus', included: true },
          { label: 'Doctor/Staff Profile Pages', included: true },
          { label: 'Appointment Booking System', included: true },
          { label: 'Patient Inquiry Form', included: true },
          { label: 'Fee Payment Setup', included: true },
          { label: 'WhatsApp Integration', included: true },
          { label: 'Security & Backup', included: true },
          { label: '2 Revision Rounds', included: true },
          { label: '15 Days Support', included: true },
          { label: '10–14 Days', included: true },
        ],
      },
      {
        tier: 'Tier 03',
        name: 'Professional',
        price: '$699',
        unit: 'One-time',
        sub: '20 Pages · 14–21 Days',
        popular: false,
        cta: 'Go Professional',
        features: [
          { label: '20 Pages', included: true },
          { label: 'Mobile Responsive', included: true },
          { label: 'Basic SEO', included: true },
          { label: 'SEO Optimization Plus', included: true },
          { label: 'Doctor/Staff Profile Pages', included: true },
          { label: 'Appointment Booking System', included: true },
          { label: 'Patient Inquiry Form', included: true },
          { label: 'WhatsApp Integration', included: true },
          { label: 'Fee Payment Setup', included: true },
          { label: 'Security & Backup', included: true },
          { label: '3 Revision Rounds', included: true },
          { label: '30 Days Support', included: true },
          { label: '14–21 Days', included: true },
        ],
      },
    ],
  },
  faqs: {
    pill: 'Frequently Asked Questions',
    headingPrefix: 'Frequently Asked',
    headingAccent: 'Questions',
    intro: 'Answers to common questions about healthcare website design and development.',
    sidebarTitle: 'Need a Website That Brings More Patient Appointments?',
    sidebarDesc: 'We create high-converting websites for doctors, clinics, and hospitals designed to improve visibility, patient engagement, and online bookings.',
    sidebarCta: 'Speak With Our Team',
    items: [
      {
        q: '1. Why does a healthcare business need a professional website?',
        a: 'A professional healthcare website helps build patient trust, improve online visibility, provide important information, and make it easier for patients to book appointments online.',
      },
      {
        q: '2. Can you create websites for doctors, clinics, and hospitals?',
        a: 'Yes. We design websites for individual doctors, medical clinics, dental practices, healthcare centers, and hospitals of all sizes.',
      },
      {
        q: '3. Do you offer online appointment booking integration?',
        a: 'Yes. We can integrate appointment booking systems that allow patients to schedule consultations directly through your website.',
      },
      {
        q: '4. Will my healthcare website be mobile-friendly and SEO optimized?',
        a: 'Absolutely. Every website we build is fully responsive and optimized for search engines to help patients find your practice online.',
      },
      {
        q: '5. Can you add doctor profiles and patient inquiry forms?',
        a: 'Yes. We can create dedicated doctor profile pages, patient inquiry forms, contact forms, and other features to improve patient engagement.',
      },
      { q: '6. How long does it take to build a healthcare website?', a: 'Depending on the package and project requirements, healthcare websites are typically completed within 5–21 days.' },
    ],
  },
  cta: {
    pill: 'Get Started',
    headingPrefix: 'Need a Website That Brings More',
    headingAccent: 'Patient Appointments?',
    description: 'We create high-converting websites for doctors, clinics, and hospitals designed to improve visibility, patient engagement, and online bookings.',
    primaryLabel: 'Speak With Our Team',
    secondaryLabel: 'View Our Packages',
  },
};

export function DoctorsAndHospitalsScreen({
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
      content={DOCTORS_CONTENT}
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
