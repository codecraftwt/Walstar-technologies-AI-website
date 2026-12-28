'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { WalstarFooter } from '@/components/layout';
import { getStrapiMediaUrl } from '@/lib/strapi';
import type {
  FooterData,
  PageSection,
  ShopifyPartnerSection,
  SiteSetting,
} from '@/types/strapi';

/* -------------------------------------------------------------------------- */
/*  Scroll-Reveal Utility                                                     */
/* -------------------------------------------------------------------------- */

function useInView(threshold = 0.12) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(el);
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}

function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const { ref, inView } = useInView(0.1);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        inView
          ? 'opacity-100 translate-y-0 scale-100'
          : 'opacity-0 translate-y-7 scale-[0.98]'
      } ${className}`}
    >
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Page Data (Matching Reference)                                            */
/* -------------------------------------------------------------------------- */

const SERVICES = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
      </svg>
    ),
    title: 'Custom Shopify Store Development',
    description:
      'Custom designed Shopify stores built around your brand, products, and business requirements.',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
      </svg>
    ),
    title: 'Shopify Store Redesign',
    description:
      'Upgrade your existing store with modern UI/UX, improved navigation, and faster load times.',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    title: 'Shopify Theme Customization',
    description:
      'Tailor-made Liquid themes, custom sections, and responsive layouts for every device.',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
      </svg>
    ),
    title: 'Shopify Migration',
    description:
      'Migrate from WooCommerce, Magento, BigCommerce, or Wix with zero data or SEO loss.',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
      </svg>
    ),
    title: 'Shopify Apps & Integrations',
    description:
      'Custom payment gateways, shipping, inventory, ERP, and third-party app integrations.',
  },
];

const SUCCESS_STORIES = [
  {
    tag: 'Fashion & Apparel',
    title: 'Ashley Hills',
    description:
      'Modern D2C fashion storefront built for high-converting mobile shopping.',
    image:
      'https://walstartechnologies.com/wp-content/uploads/2026/06/Ashley-hills.jpg',
    href: '#project-form',
  },
  {
    tag: 'Home & Lifestyle',
    title: 'Devon Wick',
    description:
      'Custom bundle builder and subscription-ready Shopify experience.',
    image:
      'https://walstartechnologies.com/wp-content/uploads/2026/06/Devon-wick.jpg',
    href: '#project-form',
  },
  {
    tag: 'Cosmetics & Beauty',
    title: 'NAMA',
    description:
      'Clean beauty eCommerce store with localized multi-currency checkout.',
    image:
      'https://walstartechnologies.com/wp-content/uploads/2026/06/NAMA-Shopify.jpg',
    href: '#project-form',
  },
];

const WHY_CHOOSE_ITEMS = [
  {
    title: 'Experienced Development Team',
    description: 'Dedicated developers, designers and project managers.',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    title: 'Custom Store Experiences',
    description: 'No generic designs. Development aligned with your brand.',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
      </svg>
    ),
  },
  {
    title: 'Mobile-First Development',
    description: 'Responsive storefronts optimized for mobile shoppers.',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: 'Business Integrations',
    description: 'Connect Shopify with your existing business systems.',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
      </svg>
    ),
  },
  {
    title: 'Reliable Development',
    description: 'Testing, deployment and technical support.',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    title: 'Ongoing Support',
    description: 'Assistance beyond the initial store launch.',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
  },
];

const TESTIMONIALS = [
  {
    quote:
      '"We partnered with Walstar Technologies for our Shopify store redesign. Their team delivered a fast, modern storefront that immediately improved our conversion rate and mobile checkout experience."',
    author: 'Saurabh Singh',
    role: 'Founder, UrbanCraft Apparel',
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=160&q=80',
  },
  {
    quote:
      '"From custom metafields to ERP integration, Walstar handled our entire Shopify migration seamlessly. Zero downtime and great post-launch support."',
    author: 'Girish Gangod',
    role: 'Head of eCommerce, PureVeda',
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=80',
  },
  {
    quote:
      '"Their Shopify Plus architecture cut our page load time in half and made international multi-currency selling effortless across the US and UK."',
    author: 'Ananya Deshmukh',
    role: 'Director of Digital, Lumina Skin',
    avatar:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=160&q=80',
  },
  {
    quote:
      '"Clean code, proactive communication, and a design that actually converts. Walstar feels like an extension of our internal product team."',
    author: 'Marcus Vance',
    role: 'COO, PeakGear Outdoors',
    avatar:
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=160&q=80',
  },
];

const PROCESS_STEPS = [
  {
    num: '1',
    title: 'Discover',
    description: 'Understand your goals & requirements',
  },
  {
    num: '2',
    title: 'Design',
    description: 'Create a custom conversion-ready UI',
  },
  {
    num: '3',
    title: 'Develop',
    description: 'Build, integrate & test your store',
  },
  {
    num: '4',
    title: 'Launch & Support',
    description: 'Go live smoothly with ongoing support',
  },
];

const DEFAULT_FEATURES = [
  {
    title: 'Faster Mobile Experience',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    title: 'Simplified Product Discovery',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    ),
  },
  {
    title: 'Scalable Store Architecture',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
  },
];

function resolveImg(
  media?: { url?: string | null } | null,
  url?: string | null,
  fallback?: string
): string | undefined {
  return getStrapiMediaUrl(media?.url) || url?.trim() || fallback;
}

/* -------------------------------------------------------------------------- */
/*  Main Client Component                                                     */
/* -------------------------------------------------------------------------- */

export function ShopifyPartnerClient({
  section: legacySection,
  sections = [],
  footer,
  siteSetting,
  source,
}: {
  section?: ShopifyPartnerSection;
  sections?: PageSection[];
  footer?: FooterData | null;
  siteSetting?: SiteSetting;
  source?: 'strapi' | 'fallback';
}) {
  const findSec = (comp: string) =>
    sections.find((s) => s.__component === comp) as ShopifyPartnerSection | undefined;

  const heroSec = findSec('sections.shopify-hero') ?? legacySection;
  const servicesSec = findSec('sections.shopify-services') ?? legacySection;
  const storiesSec = findSec('sections.shopify-stories') ?? legacySection;
  const whySec = findSec('sections.shopify-why-choose') ?? legacySection;
  const bandSec = findSec('sections.shopify-feature-band');
  const testimonialsSec = findSec('sections.shopify-testimonials') ?? legacySection;
  const processSec = findSec('sections.shopify-process') ?? legacySection;
  const formSec = findSec('sections.shopify-form') ?? legacySection;

  const heroBadges = heroSec?.badges?.length
    ? heroSec.badges.map((b) => b.title).filter(Boolean)
    : ['Shopify Plus', 'Custom Shopify Development', 'Conversion Focused'];

  const servicesList = servicesSec?.services?.length
    ? servicesSec.services.map((item, idx) => ({
        title: item.title,
        description: item.description || '',
        iconUrl: resolveImg(item.icon, item.iconUrl),
        fallbackIcon: SERVICES[idx % SERVICES.length]?.icon,
      }))
    : SERVICES.map((s) => ({
        title: s.title,
        description: s.description,
        iconUrl: undefined as string | undefined,
        fallbackIcon: s.icon,
      }));

  const storiesList = storiesSec?.successStories?.length
    ? storiesSec.successStories.map((item, idx) => ({
        tag: item.num || SUCCESS_STORIES[idx % SUCCESS_STORIES.length]?.tag || 'Shopify',
        title: item.title,
        description: item.description || '',
        image:
          resolveImg(
            item.image,
            item.imageUrl,
            SUCCESS_STORIES[idx % SUCCESS_STORIES.length]?.image
          ) || '',
      }))
    : SUCCESS_STORIES;

  const whyChooseList = whySec?.whyChooseItems?.length
    ? whySec.whyChooseItems.map((item, idx) => ({
        title: item.title,
        description: item.description || '',
        iconUrl: resolveImg(item.icon, item.iconUrl),
        fallbackIcon: WHY_CHOOSE_ITEMS[idx % WHY_CHOOSE_ITEMS.length]?.icon,
      }))
    : WHY_CHOOSE_ITEMS.map((w) => ({
        title: w.title,
        description: w.description,
        iconUrl: undefined as string | undefined,
        fallbackIcon: w.icon,
      }));

  const whyChooseImage =
    resolveImg(
      whySec?.image,
      whySec?.imageUrl,
      'https://walstartechnologies.com/wp-content/uploads/2026/11/Modern-E-Commerce-Workspace-Still-Life-2.jpg'
    ) || '';

  const featureBandItems = bandSec?.features?.length
    ? bandSec.features.map((item, idx) => ({
        title: item.title,
        iconUrl: resolveImg(item.icon, item.iconUrl),
        fallbackIcon: DEFAULT_FEATURES[idx % DEFAULT_FEATURES.length]?.icon,
      }))
    : DEFAULT_FEATURES.map((f) => ({
        title: f.title,
        iconUrl: undefined as string | undefined,
        fallbackIcon: f.icon,
      }));

  const testimonialsList = testimonialsSec?.testimonials?.length
    ? testimonialsSec.testimonials.map((item, idx) => ({
        quote: item.description || '',
        author: item.title,
        role: item.num || TESTIMONIALS[idx % TESTIMONIALS.length]?.role || '',
        avatar:
          resolveImg(
            item.image,
            item.imageUrl,
            TESTIMONIALS[idx % TESTIMONIALS.length]?.avatar
          ) || '',
      }))
    : TESTIMONIALS;

  const processList = processSec?.processSteps?.length
    ? processSec.processSteps.map((step, idx) => ({
        num: step.num || String(idx + 1),
        title: step.title,
        description: step.description || '',
      }))
    : PROCESS_STEPS;

  const formServiceOptions = formSec?.serviceOptions?.length
    ? formSec.serviceOptions.map((o) => o.title).filter(Boolean)
    : [
        'Custom Shopify Store Development',
        'Shopify Store Redesign',
        'Shopify Theme Customization',
        'Shopify Migration',
        'Shopify Apps & Integrations',
      ];

  const formImage =
    resolveImg(
      formSec?.image,
      formSec?.imageUrl,
      'https://walstartechnologies.com/wp-content/uploads/2026/11/Isometric-E-Commerce-Laptop-Illustration.png'
    ) || '';

  const [scrollProgress, setScrollProgress] = useState(0);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const targetMouse = useRef({ x: 0, y: 0 });
  const currentMouse = useRef({ x: 0, y: 0 });

  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    need: formServiceOptions[0] || 'Custom Shopify Store Development',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    let rafId = 0;
    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const docHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
        setScrollProgress(Math.min(100, Math.max(0, progress)));
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    let rafId = 0;
    const handleMouseMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      targetMouse.current = { x: nx, y: ny };
    };

    const tick = () => {
      currentMouse.current.x +=
        (targetMouse.current.x - currentMouse.current.x) * 0.06;
      currentMouse.current.y +=
        (targetMouse.current.y - currentMouse.current.y) * 0.06;
      setMouse({ x: currentMouse.current.x, y: currentMouse.current.y });
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    rafId = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || submitting) return;
    setSubmitting(true);
    setSubmitError(null);
    try {
      const res = await fetch('/api/consultation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formState.name.trim(),
          email: formState.email.trim(),
          phone: formState.phone?.trim() || undefined,
          message: [
            formState.need ? `Need: ${formState.need}` : '',
            formState.message?.trim() || '',
          ]
            .filter(Boolean)
            .join('\n'),
          sourcePage: '/shopify-partner',
        }),
      });
      if (!res.ok) {
        const errData = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(errData.error || 'Failed to submit. Please try again.');
      }
      setSubmitted(true);
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : 'Failed to submit. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#001930] selection:bg-[#0077ed]/15 selection:text-[#0077ed]">
      {/* Scroll Progress Bar */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-50 h-[3px] bg-transparent pointer-events-none"
      >
        <div
          className="h-full bg-gradient-to-r from-[#0077ed] via-[#41A3FF] to-[#95BF47] transition-[width] duration-75 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Centered Logo-Only Header */}
      <header className="w-full py-4 px-5 bg-[#001930]/95 backdrop-blur-md border-b border-white/10 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto flex items-center justify-center">
          <Link href="/" className="inline-flex items-center">
            <img
              src={
                getStrapiMediaUrl(siteSetting?.siteLogo?.url) ||
                'https://strapicrm.walstartechnologies.com/uploads/walstar_Logo_7b27f905ba.png'
              }
              alt={siteSetting?.siteName || 'Walstar Technologies'}
              className="h-9 w-auto object-contain"
            />
          </Link>
        </div>
      </header>

      <main className="flex-1">
        {/* ------------------------------------------------------------------ */}
        {/*  HERO SECTION (With Sober 3D Mouse-Moving Background)              */}
        {/* ------------------------------------------------------------------ */}
        <section className="relative overflow-hidden pt-10 pb-12 md:pt-14 md:pb-14 bg-gradient-to-b from-[#f4f8ff] via-[#f9fbff] to-white">
          {/* Sober 3D Mouse-Tracking Background */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
            style={{ perspective: '1100px' }}
          >
            <div
              className="absolute -inset-12 opacity-[0.35] transition-transform duration-150 ease-out"
              style={{
                backgroundImage:
                  'radial-gradient(rgba(0, 119, 237, 0.22) 1px, transparent 1px)',
                backgroundSize: '28px 28px',
                transform: `rotateX(${mouse.y * -4}deg) rotateY(${mouse.x * 4}deg) translate3d(${mouse.x * -14}px, ${mouse.y * -14}px, 0)`,
              }}
            />
            <div
              className="absolute inset-0"
              style={{
                background: `radial-gradient(600px circle at ${50 + mouse.x * 25}% ${40 + mouse.y * 25}%, rgba(0, 119, 237, 0.08), transparent 70%)`,
              }}
            />
            <div
              className="absolute -top-24 -right-24 w-[400px] h-[400px] rounded-full bg-[#41A3FF]/15 blur-3xl"
              style={{
                transform: `translate3d(${mouse.x * 26}px, ${mouse.y * 20}px, 0)`,
              }}
            />
            <div
              className="absolute top-32 -left-28 w-[340px] h-[340px] rounded-full bg-[#95BF47]/15 blur-3xl"
              style={{
                transform: `translate3d(${mouse.x * -22}px, ${mouse.y * -18}px, 0)`,
              }}
            />
          </div>

          <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Copy */}
              <div className="lg:col-span-7">
                <Reveal delay={0}>
                  <span className="section-pill">
                    {heroSec?.heroBadge || 'Shopify & Shopify Plus Partner'}
                  </span>
                </Reveal>

                <Reveal delay={80}>
                  <h1 className="section-heading mt-2 !text-[clamp(32px,3.4vw,50px)]">
                    {heroSec?.heroHeadlinePrefix || 'Build a Shopify Store That '}{' '}
                    <span className="section-heading-serif">
                      {heroSec?.heroHeadlineSerif || 'Turns Visitors Into Customers'}
                    </span>
                  </h1>
                </Reveal>

                <Reveal delay={160}>
                  <p className="mt-4 text-sm sm:text-base text-[#43536b] max-w-xl leading-relaxed">
                    {heroSec?.heroDescription ||
                      'Build a custom Shopify store that reflects your brand, drives sales, and supports business growth with tailored development, extensions, migrations, and integrations.'}
                  </p>
                </Reveal>

                <Reveal delay={240}>
                  <div className="mt-7 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => scrollToSection('project-form')}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0077ed] to-[#005bb5] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#0077ed]/30 hover:shadow-xl hover:shadow-[#0077ed]/40 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
                    >
                      {heroSec?.heroPrimaryCtaLabel || 'Get a Project Estimate'}{' '}
                      <span aria-hidden="true">→</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollToSection('success-stories')}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-white/80 backdrop-blur-sm border border-[#001930]/12 px-6 py-3.5 text-sm font-medium text-[#001930] hover:border-[#0077ed]/40 hover:text-[#0077ed] hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
                    >
                      {heroSec?.heroSecondaryCtaLabel || 'View Our Work'}{' '}
                      <span aria-hidden="true">→</span>
                    </button>
                  </div>
                </Reveal>

                <Reveal delay={300}>
                  <div className="mt-6 flex flex-wrap items-center gap-2.5">
                    {heroBadges.map((badge) => (
                      <span
                        key={badge}
                        className="rounded-full border border-[#001930]/12 bg-white px-3.5 py-1 text-xs font-medium text-[#43536b]"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                </Reveal>
              </div>

              {/* Right Premium 3D Storefront Showcase */}
              <div className="lg:col-span-5" style={{ perspective: '1000px' }}>
                <Reveal delay={180}>
                  <div
                    className="relative rounded-3xl bg-white/85 backdrop-blur-xl border border-white/80 p-6 sm:p-7 shadow-[0_24px_60px_-15px_rgba(0,25,48,0.14)] transition-transform duration-150 ease-out"
                    style={{
                      transform: `rotateX(${mouse.y * -3.5}deg) rotateY(${mouse.x * 3.5}deg)`,
                    }}
                  >
                    {/* Browser / Storefront Top Bar */}
                    <div className="flex items-center justify-between border-b border-[#001930]/8 pb-4">
                      <div className="flex items-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
                        <span className="ml-2 text-[11px] font-medium text-[#43536b]/70">
                          {heroSec?.previewDomain || 'store.walstar-client.com'}
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#0077ed] bg-[#0077ed]/10 px-2.5 py-1 rounded-full">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#27c93f] animate-pulse" />
                        {heroSec?.previewTag || 'Shopify Plus'}
                      </span>
                    </div>

                    {/* Main Metric + Mini Growth Bars */}
                    <div className="mt-5 rounded-2xl bg-gradient-to-br from-[#f4f8ff] to-[#eaf2ff] border border-[#0077ed]/10 p-5">
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="text-xs font-medium text-[#43536b]">
                            {heroSec?.conversionLabel || 'Storefront Conversion Lift'}
                          </div>
                          <div className="mt-1 text-3xl font-bold text-[#001930] font-[Urbanist,sans-serif]">
                            {heroSec?.conversionValue || '+38.4%'}
                          </div>
                        </div>
                        <span className="text-xs font-semibold text-[#4d6b18] bg-[#95BF47]/25 px-2.5 py-1 rounded-full">
                          {heroSec?.conversionBadge || '↑ Verified'}
                        </span>
                      </div>
                      <div className="mt-4 flex items-end gap-1.5 h-12">
                        {[38, 52, 46, 68, 62, 84, 96].map((h, i) => (
                          <div
                            key={i}
                            className="flex-1 rounded-t-md bg-gradient-to-t from-[#0077ed] to-[#41A3FF]"
                            style={{ height: `${h}%`, opacity: 0.55 + i * 0.06 }}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Bottom KPI Pills */}
                    <div className="mt-4 grid grid-cols-2 gap-3">
                      <div className="rounded-2xl bg-white border border-[#001930]/8 p-4 shadow-sm">
                        <div className="text-[11px] font-medium text-[#43536b]">
                          {heroSec?.vitalsLabel || 'Core Web Vitals'}
                        </div>
                        <div className="mt-1 text-xl font-bold text-[#0077ed] font-[Urbanist,sans-serif]">
                          {heroSec?.vitalsValue || '98 / 100'}
                        </div>
                      </div>
                      <div className="rounded-2xl bg-white border border-[#001930]/8 p-4 shadow-sm">
                        <div className="text-[11px] font-medium text-[#43536b]">
                          {heroSec?.uptimeLabel || 'Migration Uptime'}
                        </div>
                        <div className="mt-1 text-xl font-bold text-[#001930] font-[Urbanist,sans-serif]">
                          {heroSec?.uptimeValue || '99.9%'}
                        </div>
                      </div>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>

            {/* Trust Bar */}
            <Reveal delay={340}>
              <div className="mt-12 rounded-xl bg-[#f1f5fb] border border-[#001930]/8 px-6 py-4 flex flex-col sm:flex-row items-center justify-center gap-3 text-center text-sm text-[#43536b]">
                <span className="font-bold text-[#001930]">
                  {heroSec?.trustRating || '4.9/5'}
                </span>
                <span className="text-[#f59e0b]">★★★★★</span>
                <span className="hidden sm:inline text-[#001930]/20">|</span>
                <span>
                  {heroSec?.trustText ||
                    'Your Trusted Shopify Development Partner for Global Commerce Brands'}
                </span>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ------------------------------------------------------------------ */}
        {/*  SHOPIFY DEVELOPMENT SERVICES (5-Card Grid)                        */}
        {/* ------------------------------------------------------------------ */}
        <section className="py-10 md:py-12 bg-white">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <Reveal>
              <div className="text-center max-w-2xl mx-auto">
                <span className="section-pill">
                  {servicesSec?.pill || 'Shopify Development Services'}
                </span>
                <h2 className="section-heading">
                  {servicesSec?.headingPrefix || 'Shopify Development '}{' '}
                  <span className="section-heading-serif">
                    {servicesSec?.headingSerif || 'Services'}
                  </span>
                </h2>
              </div>
            </Reveal>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
              {servicesList.map((item, idx) => (
                <Reveal key={item.title} delay={idx * 70}>
                  <div className="h-full rounded-xl border border-[#001930]/8 bg-[#fafcff] p-5 hover:bg-white hover:shadow-lg hover:border-[#0077ed]/25 hover:-translate-y-1 transition-all duration-300 group">
                    <div className="w-11 h-11 rounded-xl bg-[#0077ed]/10 text-[#0077ed] group-hover:bg-[#0077ed] group-hover:text-white flex items-center justify-center transition-colors duration-300">
                      {item.iconUrl ? (
                        <img src={item.iconUrl} alt="" className="w-8 h-8 object-contain transition-all duration-300 group-hover:brightness-0 group-hover:invert" />
                      ) : (
                        item.fallbackIcon
                      )}
                    </div>
                    <h3 className="mt-4 text-md md:text-lg font-semibold text-[#001930] font-[Urbanist,sans-serif]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm md:text-base  text-[#43536b] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------------ */}
        {/*  OUR SHOPIFY SUCCESS STORIES (3-Card Grid)                         */}
        {/* ------------------------------------------------------------------ */}
        <section
          id="success-stories"
          className="py-10 md:py-12 bg-[#f8faff] scroll-mt-16"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <Reveal>
              <div className="text-center max-w-2xl mx-auto">
                <span className="section-pill">
                  {storiesSec?.pill || 'Selected Shopify Projects'}
                </span>
                <h2 className="section-heading">
                  {storiesSec?.headingPrefix || 'Our Shopify '}{' '}
                  <span className="section-heading-serif">
                    {storiesSec?.headingSerif || 'Success Stories'}
                  </span>
                </h2>
              </div>
            </Reveal>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
              {storiesList.map((story, idx) => (
                <Reveal key={story.title} delay={idx * 90}>
                  <div className="group h-full rounded-2xl bg-white border border-[#001930]/8 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
                    <div className="relative h-48 overflow-hidden bg-[#001930]">
                      <img
                        src={story.image}
                        alt={story.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute bottom-3 left-3 rounded-full bg-[#001930]/80 backdrop-blur-sm px-3 py-1 text-xs font-medium text-white">
                        {story.tag}
                      </span>
                    </div>
                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-[#001930] font-[Urbanist,sans-serif]">
                          {story.title}
                        </h3>
                        <p className="mt-2 text-sm text-[#43536b] leading-relaxed">
                          {story.description}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => scrollToSection('project-form')}
                        className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0077ed] hover:underline cursor-pointer w-fit"
                      >
                        {storiesSec?.ctaLabel || 'View Our Work'}{' '}
                        <span aria-hidden="true">→</span>
                      </button>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------------ */}
        {/*  WHY CHOOSE WALSTAR FOR SHOPIFY DEVELOPMENT                        */}
        {/* ------------------------------------------------------------------ */}
        <section className="py-10 md:py-12 bg-white">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6">
                <Reveal>
                  <span className="section-pill">
                    {whySec?.pill || 'Why Choose Us'}
                  </span>
                  <h2 className="section-heading">
                    {whySec?.headingPrefix || 'Why Choose Walstar For '}{' '}
                    <span className="section-heading-serif">
                      {whySec?.headingSerif || 'Shopify Development?'}
                    </span>
                  </h2>
                  <div className="mt-6 rounded-2xl overflow-hidden border border-[#001930]/10 shadow-md">
                    <img
                      src={whyChooseImage}
                      alt={whySec?.headingSerif || 'Modern E-Commerce Shopify Workspace'}
                      referrerPolicy="no-referrer"
                      className="w-full h-[300px] sm:h-[360px] object-cover hover:scale-[1.02] transition-transform duration-500"
                    />
                  </div>
                </Reveal>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-3xl bg-[#eef5ff] p-4 sm:p-6 space-y-3">
                  {whyChooseList.map((item, idx) => (
                    <Reveal key={item.title} delay={idx * 60}>
                      <div className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-sm border border-[#001930]/6 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1d5bd6] text-white shadow-sm">
                          {item.iconUrl ? (
                            <img src={item.iconUrl} alt="" className="w-7 h-7 object-contain transition-all duration-300 group-hover:brightness-0 group-hover:invert" />
                          ) : (
                            item.fallbackIcon
                          )}
                        </span>
                        <div>
                          <h3 className="text-sm md:text-base font-semibold text-[#001930] font-[Urbanist,sans-serif]">
                            {item.title}
                          </h3>
                          <p className="mt-0.5 text-sm md:text-[14px] text-[#43536b]">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------------ */}
        {/*  DARK NAVY FEATURE BAND                                            */}
        {/* ------------------------------------------------------------------ */}
        <section className="py-12 bg-[#001930] text-white">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
              <h2 className="text-xl sm:text-2xl font-semibold font-[Urbanist,sans-serif]">
                {bandSec?.heading || 'Shopify Stores Built For Speed, Simplicity & Scale'}
              </h2>
              {featureBandItems.map((feat) => (
                <div
                  key={feat.title}
                  className="flex items-center gap-3.5 md:border-l md:border-white/15 md:pl-5 group"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 border border-white/15 text-[#41A3FF] group-hover:bg-[#0077ed] group-hover:text-white transition-colors duration-300">
                    {feat.iconUrl ? (
                      <img src={feat.iconUrl} alt="" className="w-5 h-5 object-contain" />
                    ) : (
                      feat.fallbackIcon
                    )}
                  </span>
                  <span className="text-sm md:text-[14px] font-medium text-white/95">
                    {feat.title}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------------ */}
        {/*  TESTIMONIALS (Continuous Train / Marquee Slider)                  */}
        {/* ------------------------------------------------------------------ */}
        <section className="py-10 md:py-12 bg-[#f8faff] overflow-hidden">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <Reveal>
              <div className="text-center max-w-2xl mx-auto">
                <span className="section-pill">
                  {testimonialsSec?.pill || 'Testimonials'}
                </span>
                <h2 className="section-heading">
                  {testimonialsSec?.headingPrefix || 'Designs That Look Great And '}{' '}
                  <span className="section-heading-serif">
                    {testimonialsSec?.headingSerif || 'Convert Better'}
                  </span>
                </h2>
              </div>
            </Reveal>
          </div>

          <style>{`
            .shopify-marquee-track {
              display: flex;
              width: max-content;
            }
          `}</style>

          <div
            ref={(el) => {
              if (!el || el.dataset.rafInit === 'true') return;
              el.dataset.rafInit = 'true';
              let rafId = 0;
              const tick = () => {
                if (el.dataset.dragging !== 'true' && el.dataset.hovered !== 'true') {
                  el.scrollLeft += 0.8;
                  const half = el.scrollWidth / 2;
                  if (half > 0 && el.scrollLeft >= half) {
                    el.scrollLeft -= half;
                  }
                }
                rafId = requestAnimationFrame(tick);
              };
              rafId = requestAnimationFrame(tick);
              void rafId;
            }}
            className="mt-10 relative w-full cursor-grab overflow-x-auto select-none active:cursor-grabbing [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
            onMouseEnter={(e) => {
              e.currentTarget.dataset.hovered = 'true';
            }}
            onMouseDown={(e) => {
              const el = e.currentTarget;
              el.dataset.dragging = 'true';
              el.dataset.startX = String(e.pageX - el.offsetLeft);
              el.dataset.scrollLeft = String(el.scrollLeft);
            }}
            onMouseMove={(e) => {
              const el = e.currentTarget;
              if (el.dataset.dragging !== 'true') return;
              e.preventDefault();
              const x = e.pageX - el.offsetLeft;
              const walk = (x - Number(el.dataset.startX || 0)) * 1.2;
              el.scrollLeft = Number(el.dataset.scrollLeft || 0) - walk;
            }}
            onMouseUp={(e) => {
              e.currentTarget.dataset.dragging = 'false';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.dataset.dragging = 'false';
              e.currentTarget.dataset.hovered = 'false';
            }}
            style={{
              maskImage:
                'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
              WebkitMaskImage:
                'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
            }}
          >
            <div className="shopify-marquee-track gap-6 py-2">
              {[...testimonialsList, ...testimonialsList, ...testimonialsList, ...testimonialsList].map((t, idx) => (
                <div
                  key={`${t.author}-${idx}`}
                  className="w-[340px] sm:w-[420px] shrink-0 rounded-2xl bg-white border border-[#001930]/8 p-7 shadow-sm hover:shadow-lg transition-shadow duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="text-[#f59e0b] text-sm tracking-wide">
                      ★★★★★
                    </div>
                    <p className="mt-4 text-sm text-[#43536b] leading-relaxed">
                      {t.quote}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[#001930]/6 flex items-center gap-3.5">
                    <img
                      src={t.avatar}
                      alt={t.author}
                      className="h-11 w-11 rounded-full object-cover border border-[#0077ed]/20 shadow-sm shrink-0"
                    />
                    <div>
                      <div className="text-sm md:text-base font-semibold text-[#001930] font-[Urbanist,sans-serif]">
                        {t.author}
                      </div>
                      <div className="text-xs text-[#43536b]">{t.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------------ */}
        {/*  OUR PROCESS (4-Step Timeline)                                     */}
        {/* ------------------------------------------------------------------ */}
        <section className="py-10 md:py-12 bg-white">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <Reveal>
              <div className="text-center max-w-2xl mx-auto">
                <span className="section-pill">
                  {processSec?.pill || 'Our Process'}
                </span>
                <h2 className="section-heading">
                  {processSec?.headingPrefix || 'A Simple, '}{' '}
                  <span className="section-heading-serif">
                    {processSec?.headingSerif || 'Transparent Process'}
                  </span>
                </h2>
              </div>
            </Reveal>

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {processList.map((step, idx) => (
                <Reveal key={step.num} delay={idx * 90}>
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0077ed] text-white text-xs font-bold">
                      {step.num}
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-[#001930] font-[Urbanist,sans-serif]">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#43536b]">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------------ */}
        {/*  LET'S BUILD YOUR SHOPIFY STORE (Lead Form)                        */}
        {/* ------------------------------------------------------------------ */}
        <section
          id="project-form"
          className="py-10 md:py-12 bg-white scroll-mt-16"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <Reveal>
              <div className="rounded-3xl bg-[#2B92F3] p-7 sm:p-10 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center shadow-xl shadow-[#2B92F3]/20">
                <div className="lg:col-span-5 text-white">
                  <span className="section-pill !bg-white/15 !text-white !border-white/25">
                    {formSec?.pill || 'Get Started Today'}
                  </span>
                  <h2 className="section-heading !text-white !text-[clamp(26px,2.4vw,38px)]">
                    {formSec?.headingPrefix || formSec?.formHeading || "Let's Build Your "}{' '}
                    <span className="section-heading-serif !text-white">
                      {formSec?.headingSerif || 'Shopify Store'}
                    </span>
                  </h2>
                  <p className="mt-3 text-sm text-white/90 leading-relaxed">
                    {formSec?.description ||
                      formSec?.formDescription ||
                      'Tell us about your project. Our team will review your requirements and get back to you.'}
                  </p>
                  <div className="mt-6">
                    <img
                      src={formImage}
                      alt="Isometric E-Commerce Laptop Illustration"
                      referrerPolicy="no-referrer"
                      className="w-full max-w-[320px] h-auto object-contain mx-auto lg:mx-0 drop-shadow-md"
                    />
                  </div>
                </div>

                <div className="lg:col-span-7">
                  {submitted ? (
                    <div className="rounded-2xl bg-white p-8 text-center border border-[#0077ed]/20 shadow-sm">
                      <div className="mx-auto h-12 w-12 rounded-full bg-[#95BF47]/20 text-[#4d6b18] flex items-center justify-center text-xl font-bold">
                        ✓
                      </div>
                      <h3 className="mt-4 text-xl font-semibold text-[#001930] font-[Urbanist,sans-serif]">
                        Estimate Request Received
                      </h3>
                      <p className="mt-2 text-sm text-[#43536b]">
                        Thank you, {formState.name}. Our Shopify team will reach
                        out to {formState.email} shortly.
                      </p>
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="mt-5 text-xs font-semibold text-[#0077ed] hover:underline cursor-pointer"
                      >
                        Submit another request
                      </button>
                    </div>
                  ) : (
                    <form
                      onSubmit={handleSubmit}
                      className="rounded-2xl bg-white p-6 sm:p-8 shadow-sm border border-[#001930]/8 space-y-4"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-medium text-[#001930] mb-1.5">
                            Your Name *
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="Enter your full name"
                            value={formState.name}
                            onChange={(e) =>
                              setFormState({
                                ...formState,
                                name: e.target.value,
                              })
                            }
                            className="w-full rounded-lg border border-[#001930]/15 px-3.5 py-2.5 text-sm outline-none focus:border-[#0077ed]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-[#001930] mb-1.5">
                            Work Email *
                          </label>
                          <input
                            type="email"
                            required
                            placeholder="you@company.com"
                            value={formState.email}
                            onChange={(e) =>
                              setFormState({
                                ...formState,
                                email: e.target.value,
                              })
                            }
                            className="w-full rounded-lg border border-[#001930]/15 px-3.5 py-2.5 text-sm outline-none focus:border-[#0077ed]"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-medium text-[#001930] mb-1.5">
                            Phone No
                          </label>
                          <input
                            type="tel"
                            placeholder="Enter your phone number"
                            value={formState.phone}
                            onChange={(e) =>
                              setFormState({
                                ...formState,
                                phone: e.target.value,
                              })
                            }
                            className="w-full rounded-lg border border-[#001930]/15 px-3.5 py-2.5 text-sm outline-none focus:border-[#0077ed]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-[#001930] mb-1.5">
                            What do you need? *
                          </label>
                          <select
                            value={formState.need}
                            onChange={(e) =>
                              setFormState({
                                ...formState,
                                need: e.target.value,
                              })
                            }
                            className="w-full rounded-lg border border-[#001930]/15 px-3.5 py-2.5 text-sm outline-none focus:border-[#0077ed] bg-white"
                          >
                            {formServiceOptions.map((opt) => (
                              <option key={opt}>{opt}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-[#001930] mb-1.5">
                          Message
                        </label>
                        <textarea
                          rows={3}
                          placeholder="Tell us about your project..."
                          value={formState.message}
                          onChange={(e) =>
                            setFormState({
                              ...formState,
                              message: e.target.value,
                            })
                          }
                          className="w-full rounded-lg border border-[#001930]/15 px-3.5 py-2.5 text-sm outline-none focus:border-[#0077ed]"
                        />
                      </div>

                      {submitError ? (
                        <p className="text-xs text-red-600">{submitError}</p>
                      ) : null}

                      <button
                        type="submit"
                        disabled={submitting}
                        className="w-full rounded-lg bg-[#0077ed] py-3 text-sm font-medium text-white shadow-md shadow-[#0077ed]/20 hover:bg-[#0062c4] transition-colors cursor-pointer disabled:opacity-60"
                      >
                        {submitting
                          ? 'Submitting...'
                          : formSec?.buttonLabel ||
                            formSec?.formButtonLabel ||
                            'Request My Estimate →'}
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <WalstarFooter
        footer={footer}
        siteSetting={siteSetting}
        source={source}
      />
    </div>
  );
}
