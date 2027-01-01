'use client';

import React, { useEffect, useRef, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Instrument_Sans, Space_Grotesk, Space_Mono } from 'next/font/google';
import { ThankYouPopupModal } from '@/components/common/ThankYouPopupModal';
import { getStrapiMediaUrl } from '@/lib/strapi';

function Reveal({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  );
}

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-space-grotesk',
});

const spaceMono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-space-mono',
});

const instrumentSans = Instrument_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-instrument-sans',
});
import {
  isValidEmail,
  isValidName,
  isValidPhone,
  sanitizeName,
  sanitizePhone,
} from '@/lib/form-validation';
import type {
  FooterData,
  PageSection,
  ShopifyPartnerSection,
  SiteSetting,
} from '@/types/strapi';

const MARQUEE_ITEMS = [
  'GLOBAL ECOMMERCE DELIVERY',
  '5/5 CLIENT RATING',
  'CUSTOM SHOPIFY DEVELOPMENT',
  '1–2 BUSINESS DAY ONBOARDING',
];

const CLIENT_LOGOS = [
  { name: 'Jockey (150th Anniversary)', href: 'https://www.jockey.com.au' },
  { name: 'dew of the gods', href: 'https://dew.co' },
  { name: 'hired.', href: 'https://hiredsydney.com.au' },
  { name: 'Joy Bra', href: 'https://joybra.com' },
  { name: 'vb (Vlach Beauty)', href: 'https://vlachbeauty.com.au' },
  { name: 'SF JUPITER (Steadfast Golf)', href: 'https://steadfastgolf.com' },
];

const CASE_STUDIES = [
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
];

const STALL_REASONS = [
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
];

const STATS_BAR = [
  { value: '5/5', label: 'Client Rating', sub: 'Verified global reviews' },
  { value: '100%', label: 'Custom Builds', sub: 'Custom Builds' },
  { value: '1–2 Days', label: 'Fast Kickoff', sub: 'After scope sign-off' },
  { value: '4 Hrs', label: 'Typical Reply', sub: 'Dedicated PM & tech lead' },
];

const SERVICES = [
  {
    eyebrow: 'DEDICATED SQUAD',
    title: 'Experienced Development Team',
    description:
      'Dedicated Shopify developers, UI/UX designers, and project managers embedded directly into your delivery roadmap.',
  },
  {
    eyebrow: 'STOREFRONT',
    title: 'Custom Store Experiences',
    description:
      'No generic templates. Bespoke Shopify Liquid themes and conversion-focused storefronts aligned with your brand.',
  },
  {
    eyebrow: 'PERFORMANCE',
    title: 'Mobile-First Development',
    description:
      'Responsive storefronts built for fast mobile browsing, simplified product discovery, and friction-free checkout.',
  },
  {
    eyebrow: 'INTEGRATIONS',
    title: 'Business Integrations',
    description:
      'Connect Shopify seamlessly with your ERP, CRM, payment gateways, inventory, and fulfillment systems via APIs.',
  },
  {
    eyebrow: 'QUALITY & MIGRATION',
    title: 'Reliable Development & QA',
    description:
      'Structured cross-device testing, clean store migrations, and controlled go-live validation with zero data loss.',
  },
  {
    eyebrow: 'RETAINER',
    title: 'Ongoing Support & Growth',
    description:
      'Continuous optimization, feature rollouts, and technical support beyond your initial Shopify store launch.',
  },
];

const PROCESS_STEPS = [
  {
    timing: 'Start',
    step: '1',
    title: 'Brief & Discovery Call',
    description: 'Consult directly with a senior Shopify solution lead under NDA.',
  },
  {
    timing: 'Within 24 hrs',
    step: '2',
    title: 'Itemised Proposal',
    description: 'Clear architecture plan, timeline, and transparent cost breakdown.',
  },
  {
    timing: 'Your Decision',
    step: '3',
    title: 'You Sign Off',
    description: 'Approve scope, sprint cadence, and developer profiles before kickoff.',
  },
  {
    timing: '1–2 Days',
    step: '4',
    title: 'Onboarding & Setup',
    description: 'Store access, staging repos, and Slack/Jira channels configured.',
  },
  {
    timing: 'On Schedule',
    step: '5',
    title: 'First Delivery',
    description: 'Working staging build delivered for your team’s weekly review.',
  },
];

const DELIVERABLES = [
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
];

const DIFFERENTIATORS = [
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
];

const FAQS = [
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
];

export function ShopifyPartnerClient({
  section: legacySection,
  sections = [],
  footer: _footer,
  siteSetting: _siteSetting,
  source: _source,
}: {
  section?: ShopifyPartnerSection;
  sections?: PageSection[];
  footer?: FooterData | null;
  siteSetting?: SiteSetting;
  source?: 'strapi' | 'fallback';
}) {
  const s = ((legacySection ??
    sections.find((sec) => sec.__component === 'sections.shopify-partner') ??
    {}) as unknown) as Record<string, any>;

  const marqueeItems: string[] = Array.isArray(s.marqueeItems) && s.marqueeItems.length > 0
    ? s.marqueeItems.map((item: string | { title?: string | null }) => typeof item === 'string' ? item : item.title || '').filter(Boolean)
    : MARQUEE_ITEMS;
  const clientLogos: Array<{ name: string; href: string; image?: { url?: string } }> =
    Array.isArray(s.clientLogos) && s.clientLogos.length > 0 ? s.clientLogos : CLIENT_LOGOS;
  const caseStudies = Array.isArray(s.caseStudies) && s.caseStudies.length > 0 ? s.caseStudies : CASE_STUDIES;
  const stallReasons = Array.isArray(s.stallReasons) && s.stallReasons.length > 0 ? s.stallReasons : STALL_REASONS;
  const statsBar = Array.isArray(s.statsBar) && s.statsBar.length > 0 ? s.statsBar : STATS_BAR;
  const services = Array.isArray(s.services) && s.services.length > 0 ? s.services : SERVICES;
  const processSteps = Array.isArray(s.processSteps) && s.processSteps.length > 0 ? s.processSteps : PROCESS_STEPS;
  const deliverables = Array.isArray(s.deliverables) && s.deliverables.length > 0 ? s.deliverables : DELIVERABLES;
  const differentiators = Array.isArray(s.differentiators) && s.differentiators.length > 0 ? s.differentiators : DIFFERENTIATORS;
  const faqs = Array.isArray(s.faqs) && s.faqs.length > 0 ? s.faqs : FAQS;

  const router = useRouter();
  const [openFaq, setOpenFaq] = useState<number>(0);
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [project, setProject] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [showThankYou, setShowThankYou] = useState(false);

  const openQuoteModal = () => {
    setFieldErrors({});
    setSubmitError('');
    setQuoteModalOpen(true);
  };

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitError('');
    const errors: Record<string, string> = {};
    if (!isValidName(name)) {
      errors.name = s.formNameError || 'Please enter your name (letters only, min 2 characters).';
    }
    if (!isValidEmail(email)) {
      errors.email = s.formEmailError || 'Please enter a valid email address.';
    }
    if (!isValidPhone(phone)) {
      errors.phone = s.formPhoneError || 'Please enter a valid phone number (10–15 digits).';
    }
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);
    try {
      const res = await fetch('/api/consultation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'shopify-partner',
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          websiteType: 'Shopify Development',
          message: project.trim(),
        }),
      });
      if (!res.ok) {
        const json = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(json.error || s.formSubmitError || 'Unable to submit your request.');
      }
      setName('');
      setEmail('');
      setPhone('');
      setProject('');
      setQuoteModalOpen(false);
      router.push('/shopify-partner-thank-you');
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : s.formSubmitError || 'Unable to submit your request.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      className={`${spaceGrotesk.variable} ${spaceMono.variable} ${instrumentSans.variable} min-h-screen bg-white text-[#161C26] font-[family-name:var(--font-instrument-sans)] [&_h1]:font-[family-name:var(--font-space-grotesk)] [&_h2]:font-[family-name:var(--font-space-grotesk)] [&_h3]:font-[family-name:var(--font-space-grotesk)]`}
    >
      {/* 0. Sticky Top Header */}
      <header className="sticky top-0 z-40 border-b border-[#2D4676] bg-[#032352]/95 backdrop-blur">
        <div className="mx-auto flex h-[71px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center">
            <img
              src={
                getStrapiMediaUrl(s.headerLogo?.url) ||
                s.headerLogoUrl ||
                'https://strapicrm.walstartechnologies.com/uploads/Logo_38ef472bf8.png'
              }
              alt={s.headerLogoAlt || 'Walstar Technologies Pvt. Ltd.'}
              className="h-10 w-auto object-contain sm:h-11"
            />
          </Link>

          <div className="flex items-center gap-4">
            <span className="hidden items-center gap-1.5 text-xs font-medium text-[#D8E2FF] md:inline-flex">
              <span className="text-[#E87817]">★</span>
              {s.headerRatingText || '5/5 Client Rating | Shopify Partner'}
            </span>
            <button
              type="button"
              onClick={openQuoteModal}
              className="rounded-lg bg-[#046BD2] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#045CB4]"
            >
              {s.headerButtonLabel || 'Get Estimate'}
            </button>
          </div>
        </div>
      </header>

      {/* 1. Hero Section */}
      <section
        className="relative overflow-hidden bg-[#032352] bg-cover bg-top bg-no-repeat py-16 text-white sm:py-12 md:py-14"
        style={{
          backgroundImage: `linear-gradient(90deg, #032352 56%, rgba(3, 35, 82, 0) 100%), url("${
            s.heroBackgroundImage?.url || s.heroBackgroundImageUrl ||
            'https://dev.walstartechnologies.com/wp-content/uploads/2026/12/Senior-Shopify-engineer-building-high-converting-storefronts.jpg'
          }")`,
        }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-[540px]">
            <a
              href="https://www.shopify.com/partners"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#465E90] bg-[#0A2D63]/80 px-3.5 py-1.5 text-xs font-semibold tracking-wider text-[#D8E2FF] transition hover:border-[#046BD2]"
            >
              <span className="inline-block h-2 w-2 rounded-full bg-[#95BF47]" />
              {s.heroBadge || 'SHOPIFY DEVELOPMENT PARTNER'}
            </a>

            <h1
              className={`${spaceGrotesk.className} mt-6 tracking-tight text-white`}
              style={{ fontSize: '46px', fontWeight: 700, lineHeight: '49px', color: '#fff' }}
            >
              {s.heroHeadlinePrefix || 'Build a Shopify Store That '}
              <span className="text-[#E87817]">{s.heroHeadlineSerif || 'Turns Visitors into Customers'}</span>
            </h1>

            <p className="mt-5 max-w-2xl font-[family-name:var(--font-instrument-sans)] text-[18px] font-normal leading-[28px] text-[#dfdfdf]">
              {s.heroDescription || 'Build a custom Shopify store that reflects your brand, drives sales, and supports business growth with seamless development, redesigns, migrations, and integrations.'}
            </p>

            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {(Array.isArray(s.heroChecklist) && s.heroChecklist.length ? s.heroChecklist.map((item: any) => item.title).filter(Boolean) : [
                'Dedicated Shopify Engineers',
                'Custom Store Experiences',
                'Mobile-First Architecture',
                'Global Client Experience',
              ]).map((item: string) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 font-[family-name:var(--font-instrument-sans)] text-[15px] font-normal leading-[15px] text-white"
                >
                  <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E87817]/20 text-xs font-bold text-[#E87817]">
                    ✓
                  </span>
                  {item}
                </div>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={openQuoteModal}
                className="rounded-none bg-[#046BD2] px-6 py-3.5 font-[family-name:var(--font-space-grotesk)] text-[15px] font-bold leading-[20px] text-white transition hover:bg-[#005DB8]"
              >
                {s.heroPrimaryCtaLabel || 'Get a Project Estimate →'}
              </button>
              <a
                href="#Stories"
                className="rounded-none border border-[#465E90] bg-[#0A2D63CC] px-6 py-3.5 font-[family-name:var(--font-space-grotesk)] text-[15px] font-bold leading-[20px] text-white transition hover:border-white/60 hover:bg-[#005DB8]"
              >
                {s.heroSecondaryCtaLabel || 'View Our Work →'}
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-white/15 pt-6 text-xs font-medium text-[#D8E2FF] sm:text-sm">
              {(Array.isArray(s.heroTrustBadges) && s.heroTrustBadges.length ? s.heroTrustBadges.map((item: any) => item.title).filter(Boolean) : ["Shopify Partner", "5/5 on Clutch", "5/5 Google Reviews"]).map((item: string) => (
                <span key={item} className="inline-flex items-center gap-1.5">
                  <span className="text-[#E87817]">★</span> {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Value-Proposition Marquee Strip */}
      <div className="overflow-hidden bg-[#046BD2] py-3 text-white">
        <style>{`
          @keyframes shopify-marquee {
            0% { transform: translate3d(0, 0, 0); }
            100% { transform: translate3d(-50%, 0, 0); }
          }
        `}</style>
        <div
          className="flex w-max items-center whitespace-nowrap font-[family-name:var(--font-space-mono)] text-[12px] font-bold uppercase leading-[16px] tracking-[0.8px] text-white"
          style={{
            animation: `shopify-marquee ${
              typeof s.marqueeSpeedSeconds === 'number' && s.marqueeSpeedSeconds >= 4
                ? s.marqueeSpeedSeconds
                : 40
            }s linear infinite`,
          }}
        >
          {[0, 1].map((copyIdx) => (
            <div
              key={copyIdx}
              className="flex shrink-0 items-center gap-8 pr-8"
              aria-hidden={copyIdx === 1 ? true : undefined}
            >
              {[...marqueeItems, ...marqueeItems].map((item, idx) => (
                <React.Fragment key={`${copyIdx}-${item}-${idx}`}>
                  <span>{item}</span>
                  <span className="text-[#6EC1E4]" aria-hidden="true">
                    •
                  </span>
                </React.Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 3. Partner / Client Logo Bar */}
      <section className="border-b border-[#E5E7EB] bg-white py-8 md:py-10">
        <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center font-[family-name:var(--font-space-mono)] text-[18px] font-extrabold leading-[18px] text-[#414753]">
            {s.clientLogosHeading || 'Trusted Shopify development partner for global eCommerce brands and digital agencies'}
          </p>
          <div className="mt-8 grid grid-cols-2 items-center gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {clientLogos.map((logo) => (
              <a
                key={logo.name}
                href={logo.href || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-16 items-center justify-center rounded-xl border border-[#DDE2F1] bg-[#F4F8FD] px-3 text-center text-xs font-semibold text-[#161C26] transition hover:border-[#046BD2]"
              >
                <img
                  src={getStrapiMediaUrl(logo.image?.url) || '/images/placeholder.png'}
                  alt={logo.name}
                  className="max-h-10 w-auto object-contain"
                />
              </a>
            ))}
          </div>
        </Reveal>
      </section>

      {/* 4. Portfolio / Case Studies (#Stories) */}
      <section id="Stories" className="scroll-mt-10 bg-[#F4F8FD] py-12 md:py-14">
        <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full bg-[#FFEDE4] px-3.5 py-1 font-[family-name:var(--font-space-mono)] text-xs font-semibold uppercase tracking-[0.5px] text-[#502400]">
              {s.caseStudiesPill || 'RESULTS'}
            </span>
            <h2 className="mt-4 text-[38px] font-bold leading-[49px] tracking-tight text-[#161C26]">
              {s.caseStudiesHeadingPrefix || 'Real Engagements.'}
              <br />
              <span className="text-[#046BD2]">{s.caseStudiesHeadingSerif || 'Verifiable outcomes.'}</span>
            </h2>
            <p className="mt-3 text-[15px] leading-[24px] text-[#414753]">
              {s.caseStudiesDescription || 'Every store build, replatform, and conversion sprint is measured against revenue velocity, speed, and reliability.'}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {caseStudies.map((cs) => (
              <Link
                key={cs.title}
                href={cs.href}
                className="group relative flex flex-col justify-between overflow-hidden rounded-xl border border-[#2D4676] bg-[#032352] p-6 text-white transition hover:-translate-y-1 hover:border-[#046BD2]"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-cover bg-top bg-no-repeat opacity-0 transition-opacity duration-300 group-hover:opacity-15"
                  style={{ backgroundImage: `url("${cs.hoverImage}")` }}
                />
                <div className="relative z-10">
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-[family-name:var(--font-space-mono)] text-xs font-bold uppercase tracking-[0.8px] text-[#E87817]">
                      {cs.badges.join(' • ')}
                    </span>
                    <span className="shrink-0 rounded-md bg-[#0A2D63] px-2.5 py-1 font-[family-name:var(--font-space-mono)] text-xs font-bold text-[#D8E2FF]">
                      {cs.service}
                    </span>
                  </div>
                  <h3 className="mt-5 text-[20px] font-bold leading-[30px] text-white">
                    {cs.title}
                  </h3>
                  <p className="mt-3 text-[13px] leading-[24px] text-[#D8E2FF]">
                    {cs.description}
                  </p>
                </div>

                <div className="relative z-10 mt-6 grid grid-cols-2 gap-4 border-t border-[#2D4676] pt-5">
                  {cs.metrics.map((m: { label?: string | null; value?: string | null }, mIdx: number) => (
                    <div key={m.label}>
                      <div
                        className={`font-[family-name:var(--font-space-grotesk)] text-[40px] font-bold leading-[60px] ${
                          mIdx === 1 ? 'text-[#E87817]' : 'text-white'
                        }`}
                      >
                        {m.value}
                      </div>
                      <div className="mt-0.5 text-[13px] text-[#D8E2FF]">{m.label}</div>
                    </div>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </Reveal>
      </section>

      {/* 5. Problem / Value Proposition & Stats ("Why Builds Stall") */}
      <section className="bg-white py-12 md:py-14">
        <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block rounded-full bg-[#FFEDE4] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#502400]">
              {s.stallPill || 'Why Builds Stall'}
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#161C26] sm:text-4xl">
              {s.stallHeadingPrefix || 'Many Shopify Developers Look Great on Paper but'}{' '}
              <span className="text-[#046BD2]">{s.stallHeadingAccent || 'Struggle with Real-World Projects.'}</span>
            </h2>
            <p className="mt-3 text-base text-[#414753]">
              {s.stallDescription || 'Walstar Technologies assigns an experienced, vetted Shopify squad—developers, designers, and project managers—into your workflow with clear scope and accountability.'}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {stallReasons.map((item) => (
              <div
                key={item.num}
                className="rounded-2xl border border-[#DDE2F1] bg-[#F4F8FD] p-6"
              >
                <div className="text-3xl font-bold text-[#046BD2]">{item.num}</div>
                <h3 className="mt-4 text-lg font-bold text-[#161C26]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#414753]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {statsBar.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-[#DDE2F1] bg-[#ECF0FF] p-6 text-left"
              >
                <div className="font-[family-name:var(--font-space-grotesk)] text-[40px] font-bold leading-[40px] text-[#046BD2]">
                  {stat.value}
                </div>
                <div className="mt-2 text-[17px] font-bold leading-[30px] text-[#001A42]">
                  {stat.label}
                </div>
                <div className="text-[13px] leading-[24px] text-[#414753]">{stat.sub}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* 6. Services / Capabilities */}
      <section className="bg-[#F4F8FD] py-12 md:py-14">
        <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full bg-[#FFEDE4] px-3.5 py-1 font-[family-name:var(--font-space-mono)] text-xs font-semibold tracking-[0.5px] text-[#502400]">
              {s.servicesPill || 'Shopify Development Services'}
            </span>
            <h2 className="mt-4 text-[38px] font-bold leading-[49px] tracking-tight text-[#161C26]">
              {s.servicesHeadingPrefix || 'Shopify Development across'}
              <br />
              <span className="text-[#046BD2]">{s.servicesHeadingSerif || 'Every Business Need'}</span>
            </h2>
            <p className="mt-3 text-[15px] leading-[24px] text-[#414753]">
              {s.servicesDescription || 'End-to-end Shopify engineering: custom design, Liquid development, integrations, QA, and ongoing support under one accountable team.'}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((svc) => (
              <div
                key={svc.title}
                className="rounded-2xl border border-[#DDE2F1] bg-white p-6 shadow-sm"
              >
                <div className="flex items-start gap-4">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EBF8FE] text-[#046BD2]">
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </span>
                  <div>
                    <h3 className="font-[family-name:var(--font-space-mono)] text-xs font-bold uppercase tracking-[0.8px] text-[#046BD2]">
                      {svc.eyebrow}
                    </h3>
                    <div className="mt-1 text-lg font-bold text-[#161C26]">{svc.title}</div>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#414753]">
                  {svc.description}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* 7. 5-Step Process ("Why Walstar Technologies") */}
      <section className="bg-white py-12 md:py-14">
        <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full bg-[#FFEDE4] px-3.5 py-1 font-[family-name:var(--font-space-mono)] text-xs font-semibold uppercase tracking-[0.5px] text-[#502400]">
              {s.processPill || 'WHY WALSTAR TECHNOLOGIES'}
            </span>
            <h2 className="mt-4 text-[38px] font-bold leading-[49px] tracking-tight text-[#161C26]">
              {s.processHeadingPrefix || 'What makes partnering with us'}
              <br />
              <span className="text-[#046BD2]">{s.processHeadingSerif || 'structurally different'}</span>
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {processSteps.map((step) => (
              <div
                key={step.step}
                className="rounded-2xl border border-[#DDE2F1] bg-[#F4F8FD] p-5"
              >
                <div className="font-[family-name:var(--font-space-mono)] text-xs font-semibold uppercase tracking-wider text-[#414753]">
                  {step.timing}
                </div>
                <div className="mt-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#E87817] text-sm font-bold text-white">
                  {step.step}
                </div>
                <h3 className="mt-4 text-base font-bold text-[#161C26]">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#414753]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* 8. Deliverables / Guarantees ("What You Get") */}
      <section className="bg-[#F4F8FD] py-12 md:py-14">
        <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full bg-[#FFEDE4] px-3.5 py-1 font-[family-name:var(--font-space-mono)] text-xs font-semibold uppercase tracking-[0.5px] text-[#502400]">
              {s.deliverablesPill || 'WHAT YOU GET'}
            </span>
            <h2 className="mt-4 text-[38px] font-bold leading-[49px] tracking-tight text-[#161C26]">
              {s.deliverablesHeadingPrefix || 'What Shopify partnering looks like when'}{' '}
              <span className="text-[#046BD2]">{s.deliverablesHeadingSerif || 'outcomes are the deliverable'}</span>
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {deliverables.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#DDE2F1] bg-white p-6"
              >
                <h3 className="text-lg font-bold text-[#161C26]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#414753]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* 9. Differentiators */}
      <section className="bg-white py-12 md:py-14">
        <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full bg-[#FFEDE4] px-3.5 py-1 font-[family-name:var(--font-space-mono)] text-xs font-semibold uppercase tracking-[0.5px] text-[#502400]">
              {s.differentiatorsPill || 'WHY WALSTAR TECHNOLOGIES'}
            </span>
            <h2 className="mt-4 text-[38px] font-bold leading-[49px] tracking-tight text-[#161C26]">
              {s.differentiatorsHeadingPrefix || 'What makes partnering with us'}
              <br />
              <span className="text-[#046BD2]">{s.differentiatorsHeadingSerif || 'structurally different'}</span>
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {differentiators.map((diff) => (
              <div
                key={diff.eyebrow}
                className="rounded-2xl border border-[#DDE2F1] bg-[#F4F8FD] p-6"
              >
                <div className="text-xs font-bold uppercase tracking-wider text-[#046BD2]">
                  {diff.eyebrow}
                </div>
                <h3 className="mt-2 text-lg font-bold text-[#161C26]">{diff.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#414753]">
                  {diff.description}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* 10. Testimonials ("Client Perspectives") */}
      <section className="bg-[#032352] py-12 md:py-14 text-white">
        <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-block rounded-full bg-[#FFEDE4] px-3.5 py-1 font-[family-name:var(--font-space-mono)] text-xs font-semibold uppercase tracking-[0.5px] text-[#502400]">
              {s.testimonialsPill || 'CLIENT PERSPECTIVES'}
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-[38px] sm:leading-[49px]">
              {s.testimonialsHeading || 'What brands say about working with Walstar'}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 items-center gap-6 rounded-2xl border border-[#2D4676] bg-[#0A2D63] p-8 lg:grid-cols-[1.6fr_1fr]">
            <div>
              <div className="text-3xl font-bold leading-none text-[#E87817]">”</div>
              <p className="mt-3 text-base leading-relaxed text-[#D8E2FF] sm:text-lg">
                {s.featuredClientQuote || 'Walstar Technologies rebuilt our Shopify storefront from the ground up. Their developers integrated seamlessly with our internal team, cut mobile load times in half, and lifted our conversion rate within weeks of launch.'}
              </p>
            </div>
            <div className="rounded-xl border border-[#2D4676] bg-[#032352] p-6">
              <div className="text-sm font-semibold text-white">{s.featuredClientName || 'Jockey Australia'}</div>
              <div className="my-4 h-px bg-[#2D4676]" />
              <div className="flex items-baseline gap-2.5">
                <strong className="font-[family-name:var(--font-space-grotesk)] text-3xl font-bold text-[#E87817]">
                  {s.featuredClientMetric || '100%'}
                </strong>
                <span className="text-xs text-[#D8E2FF]">{s.featuredClientMetricLabel || 'Mobile Optimisation'}</span>
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {(s.testimonials && s.testimonials.length > 0
              ? s.testimonials
              : [
                  {
                    title: 'Elena R.',
                    subtitle: 'COO',
                    description:
                      '“Working with Walstar Technologies was a great experience. The team created an engaging storefront with clean design, smooth navigation, and a strong focus on the overall customer experience.”',
                  },
                  {
                    title: 'David T.',
                    subtitle: 'Founder',
                    description:
                      '“Walstar Technologies demonstrated strong technical knowledge and a clear understanding of our e-commerce needs. Their development approach and attention to website performance were impressive.”',
                  },
                ]
            ).map((testimonial: { title?: string | null; subtitle?: string | null; description?: string | null }, idx: number) => (
              <div key={testimonial.title || idx} className="flex flex-col justify-between rounded-2xl bg-white p-6 text-[#161C26]">
                <p className="text-sm leading-relaxed text-[#414753]">{testimonial.description}</p>
                <div className="mt-5 border-t border-[#E5E7EB] pt-4">
                  <div className="font-bold text-[#161C26]">{testimonial.title}</div>
                  <div className="text-xs text-[#414753]">{testimonial.subtitle}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex justify-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#2D4676] bg-[#0A2D63]/60 px-4 py-2 text-xs font-medium text-[#D8E2FF]">
              <span className="text-[#E87817]">★</span>
              {s.testimonialVerificationText || '5/5 Verified across Clutch, Google & GoodFirms'}
            </span>
          </div>
        </Reveal>
      </section>

      {/* 11. FAQs ("Common Questions") */}
      <section className="bg-white py-12 md:py-14">
        <Reveal className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-block rounded-full bg-[#FFEDE4] px-3.5 py-1 font-[family-name:var(--font-space-mono)] text-xs font-semibold uppercase tracking-[0.5px] text-[#502400]">
              {s.faqsPill || 'COMMON QUESTIONS'}
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#161C26] sm:text-[38px] sm:leading-[49px]">
              {s.faqsHeadingPrefix || 'Questions buyers ask'}{' '}
              <span className="text-[#046BD2]">
                <br />
                {s.faqsHeadingSerif || 'starting a Shopify project'}
              </span>
            </h2>
          </div>

          <div className="mt-10 overflow-hidden rounded-2xl border border-[#DDE2F1] divide-y divide-[#DDE2F1] bg-white">
            {faqs.map((faq: { q?: string; a?: string; question?: string; answer?: string }, idx: number) => {
              const isOpen = openFaq === idx;
              const qText = faq.question || faq.q || '';
              const aText = faq.answer || faq.a || '';
              return (
                <div key={qText || idx}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className={`flex w-full items-center justify-between px-6 py-4 text-left text-sm font-bold transition sm:text-base ${
                      isOpen ? 'bg-[#F4F8FD] text-[#161C26]' : 'bg-white text-[#161C26]'
                    }`}
                  >
                    <span>{qText}</span>
                    <svg
                      className={`ml-4 h-4 w-4 shrink-0 text-[#046BD2] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="border-t border-[#DDE2F1] px-6 py-4 text-sm leading-relaxed text-[#414753]">
                        {aText}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </section>

      {/* 12. Bottom CTA & Lead Form ("Ready to Grow") */}
      <section id="shopify-estimate-form" className="bg-[#032352] py-12 md:py-14 text-white">
        <Reveal className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#E87817]">
              {(s as { ctaPill?: string | null }).ctaPill || 'READY TO GROW'}
            </div>
            <h2 className="mt-3 text-3xl font-bold leading-tight text-white sm:text-4xl">
              {(s as { ctaHeadingPrefix?: string | null }).ctaHeadingPrefix || 'Build Your Shopify Store.'}{' '}
              <span className="text-[#E87817]">
                {(s as { ctaHeadingAccent?: string | null }).ctaHeadingAccent || 'Outcomes agreed before we start.'}
              </span>
            </h2>

            <ul className="mt-8 space-y-3.5 text-sm text-[#D8E2FF] sm:text-base">
              {(
                ((s as { ctaBullets?: Array<{ title?: string | null }> | null }).ctaBullets ?? [])
                  .map((b) => b?.title?.trim() || '')
                  .filter(Boolean)
                  .length > 0
                  ? ((s as { ctaBullets?: Array<{ title?: string | null }> | null }).ctaBullets ?? [])
                      .map((b) => b?.title?.trim() || '')
                      .filter(Boolean)
                  : [
                      'Dedicated developers, designers & project managers',
                      'Typical response within 4 business hours',
                      '100% IP ownership & strict NDA from day one',
                      'No obligation: speak with a technical lead, not a script',
                    ]
              ).map((bullet) => (
                <li key={bullet} className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E87817]/20 text-xs font-bold text-[#E87817]">
                    ✓
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-white p-6 text-[#161C26] shadow-xl sm:p-8">
            <h2 className="text-2xl font-bold text-[#161C26]">
              {s.formHeading || 'Tell us about your requirements'}
            </h2>
            <p className="mt-1 text-sm text-[#414753]">
              {s.formDescription || 'Get a tailored Shopify project estimate and timeline.'}
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#161C26]">
                  {s.formNameLabel || 'Your Name'} <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(sanitizeName(e.target.value));
                    if (fieldErrors.name) setFieldErrors((p) => ({ ...p, name: '' }));
                  }}
                  placeholder={s.formNamePlaceholder || 'John Smith'}
                  className={`mt-1 w-full rounded-lg border px-3.5 py-2.5 text-sm outline-none focus:border-[#046BD2] ${
                    fieldErrors.name ? 'border-red-400' : 'border-[#DDE2F1]'
                  }`}
                />
                {fieldErrors.name && (
                  <p className="mt-1 text-xs text-red-500">{fieldErrors.name}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#161C26]">
                  {s.formEmailLabel || 'Email'} <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value.replace(/\s+/g, ''));
                    if (fieldErrors.email) setFieldErrors((p) => ({ ...p, email: '' }));
                  }}
                  placeholder={s.formEmailPlaceholder || 'john@example.com'}
                  className={`mt-1 w-full rounded-lg border px-3.5 py-2.5 text-sm outline-none focus:border-[#046BD2] ${
                    fieldErrors.email ? 'border-red-400' : 'border-[#DDE2F1]'
                  }`}
                />
                {fieldErrors.email && (
                  <p className="mt-1 text-xs text-red-500">{fieldErrors.email}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#161C26]">
                  {s.formPhoneLabel || 'Phone Number'} <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => {
                    setPhone(sanitizePhone(e.target.value));
                    if (fieldErrors.phone) setFieldErrors((p) => ({ ...p, phone: '' }));
                  }}
                  placeholder={s.formPhonePlaceholder || '+1 234 567 8900'}
                  className={`mt-1 w-full rounded-lg border px-3.5 py-2.5 text-sm outline-none focus:border-[#046BD2] ${
                    fieldErrors.phone ? 'border-red-400' : 'border-[#DDE2F1]'
                  }`}
                />
                {fieldErrors.phone && (
                  <p className="mt-1 text-xs text-red-500">{fieldErrors.phone}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#161C26]">
                  {s.formProjectLabel || 'Describe Your Shopify Project'}
                </label>
                <textarea
                  rows={3}
                  value={project}
                  onChange={(e) => setProject(e.target.value)}
                  placeholder={s.formProjectPlaceholder || 'New Shopify store, website redesign, store migration, custom theme development, or ongoing developer support.'}
                  className="mt-1 w-full rounded-lg border border-[#DDE2F1] px-3.5 py-2.5 text-sm outline-none focus:border-[#046BD2]"
                />
              </div>

              {submitError && (
                <p className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-600">
                  {submitError}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-lg bg-[#046BD2] py-3 text-sm font-semibold text-white transition hover:bg-[#045CB4] disabled:opacity-60"
              >
                {submitting ? (s.formSubmittingLabel || 'Submitting...') : (s.formButtonLabel || 'Get a Project Estimate →')}
              </button>
            </form>
          </div>
        </Reveal>
      </section>

      {/* 13. Footer */}
      <footer className="border-t border-[#2D4676] bg-[#0A2D63] py-6 text-xs text-[#D8E2FF]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <img
              src={
                getStrapiMediaUrl(s.footerLogo?.url) ||
                s.footerLogoUrl ||
                'https://strapicrm.walstartechnologies.com/uploads/Logo_38ef472bf8.png'
              }
                alt={s.footerLogoAlt || 'Walstar Technologies Pvt. Ltd.'}
              className="h-8 w-auto object-contain"
            />
            <span>{s.footerPartnerText || '— Global Shopify Development Partner'}</span>
          </div>
          <div>
            {(s as { footerText?: string | null }).footerText ||
              `Copyright © ${new Date().getFullYear()} Walstar Technologies. All rights reserved.`}
          </div>
        </div>
      </footer>

      {quoteModalOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/80 p-4 sm:items-center">
          <div className="relative w-full max-w-[640px] overflow-hidden rounded-2xl bg-white text-[#161C26] shadow-2xl">
            <div className="relative flex items-center justify-center bg-[#52AFE6]/10 px-6 py-5">
              <h3 className="font-[family-name:var(--font-space-grotesk)] text-[22px] font-bold text-[#1E1E1E]">
                {s.quoteModalTitle || 'Request a Quote'}
              </h3>
              <button
                type="button"
                onClick={() => {
                  setQuoteModalOpen(false);
                  setName('');
                  setEmail('');
                  setPhone('');
                  setProject('');
                  setFieldErrors({});
                  setSubmitError('');
                }}
                aria-label={s.quoteModalCloseLabel || 'Close modal'}
                className="absolute right-4 top-4 rounded-md p-1.5 text-[#414753] transition hover:bg-black/5"
              >
                ✕
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="font-[family-name:var(--font-space-mono)] text-xs font-bold uppercase tracking-[0.8px] text-[#046BD2]">
                {s.quoteModalEyebrow || 'START HERE'}
              </div>
              <h4 className="mt-1.5 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-[#161C26]">
                {s.formHeading || 'Tell us about your requirements'}
              </h4>
              <p className="mt-1 text-sm text-[#414753]">
                {s.formDescription || 'Get a tailored Shopify project estimate and timeline.'}
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#161C26]">
                    {s.formNameLabel || 'Your Name'} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(sanitizeName(e.target.value));
                      if (fieldErrors.name) setFieldErrors((p) => ({ ...p, name: '' }));
                    }}
                    placeholder={s.formNamePlaceholder || 'John Smith'}
                    className={`mt-1 w-full rounded-none border px-3.5 py-2.5 text-sm outline-none focus:border-[#046BD2] ${
                      fieldErrors.name ? 'border-red-400' : 'border-[#C1C6D5]'
                    }`}
                  />
                  {fieldErrors.name && (
                    <p className="mt-1 text-xs text-red-500">{fieldErrors.name}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#161C26]">
                    {s.formEmailLabel || 'Email'} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value.replace(/\s+/g, ''));
                      if (fieldErrors.email) setFieldErrors((p) => ({ ...p, email: '' }));
                    }}
                    placeholder={s.formEmailPlaceholder || 'john@example.com'}
                    className={`mt-1 w-full rounded-none border px-3.5 py-2.5 text-sm outline-none focus:border-[#046BD2] ${
                      fieldErrors.email ? 'border-red-400' : 'border-[#C1C6D5]'
                    }`}
                  />
                  {fieldErrors.email && (
                    <p className="mt-1 text-xs text-red-500">{fieldErrors.email}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#161C26]">
                    {s.formPhoneLabel || 'Phone Number'} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(sanitizePhone(e.target.value));
                      if (fieldErrors.phone) setFieldErrors((p) => ({ ...p, phone: '' }));
                    }}
                    placeholder={s.formPhonePlaceholder || '+1 234 567 8900'}
                    className={`mt-1 w-full rounded-none border px-3.5 py-2.5 text-sm outline-none focus:border-[#046BD2] ${
                      fieldErrors.phone ? 'border-red-400' : 'border-[#C1C6D5]'
                    }`}
                  />
                  {fieldErrors.phone && (
                    <p className="mt-1 text-xs text-red-500">{fieldErrors.phone}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#161C26]">
                    {s.formProjectLabel || 'Describe Your Shopify Project'}
                  </label>
                  <textarea
                    rows={3}
                    value={project}
                    onChange={(e) => setProject(e.target.value)}
                    placeholder={s.formProjectPlaceholder || 'New Shopify store, website redesign, store migration, custom theme development, or ongoing developer support.'}
                    className="mt-1 w-full rounded-none border border-[#C1C6D5] px-3.5 py-2.5 text-sm outline-none focus:border-[#046BD2]"
                  />
                </div>

                {submitError && (
                  <p className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-600">
                    {submitError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-none bg-[#046BD2] py-3.5 font-[family-name:var(--font-space-grotesk)] text-[15px] font-medium text-white transition hover:bg-[#045CB4] disabled:opacity-60"
                >
                  {submitting ? (s.formSubmittingLabel || 'Submitting...') : (s.formButtonLabel || 'Get a Project Estimate →')}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      <ThankYouPopupModal
        open={showThankYou}
        onClose={() => setShowThankYou(false)}
        title={s.thankYouTitle || 'Thank You!'}
        message={s.thankYouMessage || 'Your Shopify project estimate request has been received. Our team will get back to you within 4 business hours.'}
      />
    </div>
  );
}
