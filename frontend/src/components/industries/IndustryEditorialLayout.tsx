'use client';

import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { HeroBlock } from '@/components/common/HeroBlock';
import { WalstarTopbar } from '@/components/common/WalstarBranding';
import { WalstarButton } from '@/components/common/WalstarButton';
import { ConsultationPopupModal } from '@/components/contact/ConsultationPopupModal';
import { WalstarFooter } from '@/components/layout/WalstarFooter';
import { getStrapiMediaUrl } from '@/lib/strapi';
import type {
  FooterData,
  HeroSection,
  NavbarData,
  ProductItem,
  ServiceItem,
  SiteSetting,
} from '@/types/strapi';

/* =====================================================================
 * TYPES
 * ===================================================================== */

export type IndustryIconName = 'layout' | 'bag' | 'shield' | 'boxes';

export interface IndustryScreenContent {
  currentPath: string;
  hero: {
    chip: string;
    headlinePrefix: string;
    headlineSerif: string;
    headlineSuffix: string;
    description: string;
    primaryCtaLabel: string;
    primaryCtaHref?: string;
    secondaryCtaLabel: string;
    secondaryCtaHref?: string;
    backgroundImageUrl: string;
    backgroundImageAlt: string;
  };
  heroPoints: string[];
  showcase?: {
    pill?: string;
    headingPrefix?: string;
    headingAccent?: string;
    headingSuffix?: string;
    description?: string;
    frameLabel?: string;
    frameMeta?: string;
    imageUrl?: string;
    imageAlt?: string;
    spec1Title?: string;
    spec1Desc?: string;
    spec2Title?: string;
    spec2Desc?: string;
  };
  collage?: {
    primaryImageUrl?: string;
    primaryImageAlt?: string;
    primaryLabel?: string;
    primaryTag?: string;
    secondaryImageUrl?: string;
    secondaryImageAlt?: string;
    plaqueLabel?: string;
    plaqueText?: string;
  };
  stats: { index: string; value: string; unit: string; label: string }[];
  capabilities: {
    pill: string;
    headingPrefix: string;
    headingAccent: string;
    intro: string;
    items: {
      index: string;
      title: string;
      desc: string;
      icon: IndustryIconName;
      iconImageUrl?: string | null;
    }[];
  };
  challenges: {
    pill: string;
    headingPrefix: string;
    headingAccent: string;
    intro: string;
    items: { num: string; tag: string; problem: string; solution: string }[];
  };
  portfolio: {
    pill: string;
    headingPrefix: string;
    headingAccent: string;
    intro: string;
    items: {
      index: string;
      title: string;
      subtitle: string;
      platform: string;
      image: string;
      href?: string;
    }[];
  };
  workflow: {
    pill: string;
    headingPrefix: string;
    headingAccent: string;
    intro: string;
    steps: { step: string; phase: string; title: string; desc: string }[];
  };
  packages: {
    pill: string;
    headingPrefix: string;
    headingAccent: string;
    intro: string;
    items: {
      tier: string;
      name: string;
      price: string;
      unit: string;
      sub: string;
      popular: boolean;
      cta: string;
      features: { label: string; included: boolean }[];
    }[];
  };
  faqs: {
    pill: string;
    headingPrefix: string;
    headingAccent: string;
    intro: string;
    sidebarTitle: string;
    sidebarDesc: string;
    sidebarCta: string;
    items: { q: string; a: string }[];
  };
  cta: {
    pill: string;
    headingPrefix: string;
    headingAccent: string;
    description: string;
    primaryLabel: string;
    primaryHref?: string;
    secondaryLabel: string;
    secondaryHref?: string;
    backgroundImage?: string;
  };
}

/* =====================================================================
 * ICONS
 * ===================================================================== */

function ArrowIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M4.167 10h11.666m0 0-5-5m5 5-5 5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowUpRightIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M6 14 14 6m0 0H7.5M14 6v6.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CheckIcon({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="m3.5 8.5 3 3 6-6.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CrossIcon({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="m4.5 4.5 7 7m0-7-7 7"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CapabilityIcon({ name }: { name: IndustryIconName }) {
  const cls = 'h-5 w-5';
  switch (name) {
    case 'layout':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="2.5" stroke="currentColor" strokeWidth="1.75" />
          <path d="M3 9.5h18M9 9.5V20" stroke="currentColor" strokeWidth="1.75" />
        </svg>
      );
    case 'bag':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M6 8h12l1 12H5L6 8Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M9 8V6a3 3 0 0 1 6 0v2"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'shield':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 3 4.5 6.2v5.4c0 4.6 3.2 8.7 7.5 9.9 4.3-1.2 7.5-5.3 7.5-9.9V6.2L12 3Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="m9 12 2 2 4-4"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'boxes':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.75" />
          <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.75" />
          <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.75" />
          <path d="M13.5 17h7M17 13.5v7" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      );
  }
}

/* =====================================================================
 * REUSABLE BUILDING BLOCKS
 * ===================================================================== */

function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ');
}

const WRAP = 'section-container-80';

function Pill({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <span
      className={cx(
        'section-pill',
        dark && '!border-white/20 !bg-white/10 !text-white/90'
      )}
    >
      {children}
    </span>
  );
}

function Accent({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <em className={cx('section-heading-serif', dark && '!text-[#7cc0ff]')}>
      {children}
    </em>
  );
}

function SectionHeading({
  pill,
  title,
  intro,
  center = false,
  dark = false,
}: {
  pill: string;
  title: ReactNode;
  intro?: string;
  center?: boolean;
  dark?: boolean;
}) {
  return (
    <div className={cx(center ? 'mx-auto max-w-[680px] text-center' : 'max-w-[680px]')}>
      <Pill dark={dark}>{pill}</Pill>
      <h2 className={cx('section-heading mt-4', dark && '!text-white')}>{title}</h2>
      {intro && (
        <p
          className={cx(
            'section-description mt-4',
            center && 'mx-auto max-w-[56ch]',
            dark && '!text-[var(--color-text-on-dark)]'
          )}
        >
          {intro}
        </p>
      )}
    </div>
  );
}

/* =====================================================================
 * LAYOUT COMPONENT
 * ===================================================================== */

type StrapiDynamicSection = Record<string, unknown> & { __component?: string };

function asIconName(val: unknown, fallback: IndustryIconName): IndustryIconName {
  if (val === 'layout' || val === 'bag' || val === 'shield' || val === 'boxes') return val;
  return fallback;
}

export function mergeIndustryContentFromStrapi(
  base: IndustryScreenContent,
  sections?: StrapiDynamicSection[] | null
): IndustryScreenContent {
  if (!sections || sections.length === 0) return base;
  const find = (name: string) => sections.find((s) => s.__component === name);

  const highlights = find('sections.industry-highlights');
  const intro = find('sections.svc-intro');
  const capabilities = find('sections.svc-capabilities');
  const challenges = find('sections.svc-challenges');
  const portfolio = find('sections.industry-portfolio');
  const process = find('sections.svc-process');
  const packages = find('sections.industry-packages');
  const faq = find('sections.faq-section');
  const cta = find('sections.svc-cta');

  const rawPoints = highlights?.heroPoints;
  const heroPoints =
    Array.isArray(rawPoints) && rawPoints.length > 0
      ? rawPoints
          .map((p: unknown) =>
            typeof p === 'string'
              ? p.trim()
              : p && typeof p === 'object' && 'text' in p && typeof (p as { text?: unknown }).text === 'string'
                ? (p as { text: string }).text.trim()
                : ''
          )
          .filter((p) => p.length > 0)
      : base.heroPoints;

  const rawStats = highlights?.stats;
  const stats =
    Array.isArray(rawStats) && rawStats.length > 0
      ? rawStats.map((s: any, idx: number) => ({
          index: String(s.index || String(idx + 1).padStart(2, '0')),
          value: String(s.value ?? ''),
          unit: String(s.unit ?? ''),
          label: String(s.label ?? ''),
        }))
      : base.stats;

  const rawCapItems = capabilities?.capabilityItems;
  const capItems =
    Array.isArray(rawCapItems) && rawCapItems.length > 0
      ? rawCapItems.map((c: any, idx: number) => ({
          index: String(idx + 1).padStart(2, '0'),
          title: String(c.title ?? ''),
          desc: String(c.description ?? ''),
          icon: asIconName(c.icon, base.capabilities.items[idx % base.capabilities.items.length]?.icon ?? 'layout'),
          iconImageUrl: getStrapiMediaUrl(c.iconImage?.url),
        }))
      : base.capabilities.items;

  const rawChallengeItems = challenges?.challengeItems;
  const challengeItems =
    Array.isArray(rawChallengeItems) && rawChallengeItems.length > 0
      ? rawChallengeItems.map((c: any, idx: number) => ({
          num: String(idx + 1).padStart(2, '0'),
          tag: String(c.icon || base.challenges.items[idx]?.tag || 'Challenge'),
          problem: String(c.title ?? ''),
          solution: String(c.description ?? ''),
        }))
      : base.challenges.items;

  const rawPortfolioItems = portfolio?.items;
  const portfolioItems =
    Array.isArray(rawPortfolioItems) && rawPortfolioItems.length > 0
      ? rawPortfolioItems.map((p: any, idx: number) => ({
          index: String(p.index || String(idx + 1).padStart(2, '0')),
          title: String(p.title ?? ''),
          subtitle: String(p.subtitle ?? ''),
          platform: String(p.platform ?? ''),
          href: typeof p.href === 'string' && p.href.trim() ? p.href.trim() : base.portfolio.items[idx]?.href,
          image:
            getStrapiMediaUrl(p.image?.url) ||
            (typeof p.imageUrl === 'string' && p.imageUrl.trim()) ||
            base.portfolio.items[idx]?.image ||
            '/images/placeholder.png',
        }))
      : [];

  const rawSteps = process?.steps;
  const workflowSteps =
    Array.isArray(rawSteps) && rawSteps.length > 0
      ? rawSteps.map((s: any, idx: number) => ({
          step: String(s.number || String(idx + 1).padStart(2, '0')),
          phase: base.workflow.steps[idx]?.phase || `Step ${idx + 1}`,
          title: String(s.title ?? ''),
          desc: String(s.description ?? ''),
        }))
      : base.workflow.steps;

  const rawPackages = packages?.items;
  const packageItems =
    Array.isArray(rawPackages) && rawPackages.length > 0
      ? rawPackages.map((p: any) => ({
          tier: String(p.tier ?? ''),
          name: String(p.name ?? ''),
          price: String(p.price ?? ''),
          unit: String(p.unit ?? ''),
          sub: String(p.sub ?? ''),
          popular: Boolean(p.popular),
          cta: String(p.cta ?? 'Get Started'),
          features: Array.isArray(p.features)
            ? p.features.map((f: any) => ({
                label: String(f.label ?? f),
                included: typeof f === 'object' && f !== null && 'included' in f ? Boolean(f.included) : true,
              }))
            : [],
        }))
      : base.packages.items;

  const rawFaqs = faq?.items;
  const faqItems =
    Array.isArray(rawFaqs) && rawFaqs.length > 0
      ? rawFaqs.map((f: any) => ({
          q: String(f.question ?? ''),
          a: String(f.answer ?? ''),
        }))
      : base.faqs.items;

  const str = (v: unknown) => (typeof v === 'string' && v.trim() ? v.trim() : undefined);
  const mediaUrl = (v: unknown) =>
    v && typeof v === 'object' && 'url' in v ? getStrapiMediaUrl((v as { url?: string | null }).url) : null;

  const showcase = highlights
    ? {
        ...base.showcase,
        pill: str(highlights.showcasePill) ?? base.showcase?.pill,
        headingPrefix: str(highlights.showcaseHeadingPrefix) ?? base.showcase?.headingPrefix,
        headingAccent: str(highlights.showcaseHeadingAccent) ?? base.showcase?.headingAccent,
        headingSuffix: str(highlights.showcaseHeadingSuffix) ?? base.showcase?.headingSuffix,
        description: str(highlights.showcaseDescription) ?? base.showcase?.description,
        frameLabel: str(highlights.showcaseFrameLabel) ?? base.showcase?.frameLabel,
        frameMeta: str(highlights.showcaseFrameMeta) ?? base.showcase?.frameMeta,
        imageUrl:
          mediaUrl(highlights.showcaseImage) ||
          str(highlights.showcaseImageUrl) ||
          base.showcase?.imageUrl,
        spec1Title: str(highlights.showcaseSpec1Title) ?? base.showcase?.spec1Title,
        spec1Desc: str(highlights.showcaseSpec1Desc) ?? base.showcase?.spec1Desc,
        spec2Title: str(highlights.showcaseSpec2Title) ?? base.showcase?.spec2Title,
        spec2Desc: str(highlights.showcaseSpec2Desc) ?? base.showcase?.spec2Desc,
      }
    : intro
      ? {
          ...base.showcase,
          pill: str(intro.pill) ?? base.showcase?.pill,
          headingPrefix: str(intro.headingPrefix) ?? base.showcase?.headingPrefix,
          headingAccent: str(intro.headingSerif) ?? base.showcase?.headingAccent,
          headingSuffix: str(intro.headingSuffix) ?? base.showcase?.headingSuffix,
          description: str(intro.description) ?? base.showcase?.description,
          imageUrl: mediaUrl(intro.image) || base.showcase?.imageUrl,
        }
      : base.showcase;

  const collage = capabilities
    ? {
        ...base.collage,
        primaryImageUrl:
          mediaUrl(capabilities.collagePrimaryImage) ||
          str(capabilities.collagePrimaryImageUrl) ||
          base.collage?.primaryImageUrl,
        primaryLabel: str(capabilities.collagePrimaryLabel) ?? base.collage?.primaryLabel,
        primaryTag: str(capabilities.collagePrimaryTag) ?? base.collage?.primaryTag,
        secondaryImageUrl:
          mediaUrl(capabilities.collageSecondaryImage) ||
          str(capabilities.collageSecondaryImageUrl) ||
          base.collage?.secondaryImageUrl,
        plaqueLabel: str(capabilities.collagePlaqueLabel) ?? base.collage?.plaqueLabel,
        plaqueText: str(capabilities.collagePlaqueText) ?? base.collage?.plaqueText,
      }
    : base.collage;

  const hero = find('sections.hero');
  return {
    ...base,
    hero: {
      ...base.hero,
      primaryCtaHref:
        typeof hero?.primaryCtaHref === 'string' && hero.primaryCtaHref.trim()
          ? hero.primaryCtaHref.trim()
          : base.hero.primaryCtaHref || '#contact',
      secondaryCtaHref:
        typeof hero?.secondaryCtaHref === 'string' && hero.secondaryCtaHref.trim()
          ? hero.secondaryCtaHref.trim()
          : base.hero.secondaryCtaHref || '#work',
    },
    heroPoints,
    showcase,
    collage,
    stats,
    capabilities: {
      pill: typeof capabilities?.pill === 'string' && capabilities.pill ? capabilities.pill : base.capabilities.pill,
      headingPrefix:
        typeof capabilities?.headingPrefix === 'string' && capabilities.headingPrefix
          ? capabilities.headingPrefix
          : base.capabilities.headingPrefix,
      headingAccent:
        typeof capabilities?.headingSerif === 'string' && capabilities.headingSerif
          ? capabilities.headingSerif
          : base.capabilities.headingAccent,
      intro:
        typeof capabilities?.description === 'string' && capabilities.description
          ? capabilities.description
          : base.capabilities.intro,
      items: capItems,
    },
    challenges: {
      pill: typeof challenges?.pill === 'string' && challenges.pill ? challenges.pill : base.challenges.pill,
      headingPrefix:
        typeof challenges?.headingPrefix === 'string' && challenges.headingPrefix
          ? challenges.headingPrefix
          : base.challenges.headingPrefix,
      headingAccent:
        typeof challenges?.headingSerif === 'string' && challenges.headingSerif
          ? challenges.headingSerif
          : base.challenges.headingAccent,
      intro:
        typeof challenges?.description1 === 'string' && challenges.description1
          ? challenges.description1
          : base.challenges.intro,
      items: challengeItems,
    },
    portfolio: {
      pill: typeof portfolio?.pill === 'string' && portfolio.pill ? portfolio.pill : base.portfolio.pill,
      headingPrefix:
        typeof portfolio?.headingPrefix === 'string' && portfolio.headingPrefix
          ? portfolio.headingPrefix
          : base.portfolio.headingPrefix,
      headingAccent:
        typeof portfolio?.headingAccent === 'string' && portfolio.headingAccent
          ? portfolio.headingAccent
          : base.portfolio.headingAccent,
      intro: typeof portfolio?.intro === 'string' && portfolio.intro ? portfolio.intro : base.portfolio.intro,
      items: portfolioItems,
    },
    workflow: {
      pill: typeof process?.pill === 'string' && process.pill ? process.pill : base.workflow.pill,
      headingPrefix:
        typeof process?.headingPrefix === 'string' && process.headingPrefix
          ? process.headingPrefix
          : base.workflow.headingPrefix,
      headingAccent:
        typeof process?.headingSerif === 'string' && process.headingSerif
          ? process.headingSerif
          : base.workflow.headingAccent,
      intro:
        typeof process?.description === 'string' && process.description
          ? process.description
          : base.workflow.intro,
      steps: workflowSteps,
    },
    packages: {
      pill: typeof packages?.pill === 'string' && packages.pill ? packages.pill : base.packages.pill,
      headingPrefix:
        typeof packages?.headingPrefix === 'string' && packages.headingPrefix
          ? packages.headingPrefix
          : base.packages.headingPrefix,
      headingAccent:
        typeof packages?.headingAccent === 'string' && packages.headingAccent
          ? packages.headingAccent
          : base.packages.headingAccent,
      intro: typeof packages?.intro === 'string' && packages.intro ? packages.intro : base.packages.intro,
      items: packageItems,
    },
    faqs: {
      ...base.faqs,
      pill: typeof faq?.badgeText === 'string' && faq.badgeText ? faq.badgeText : base.faqs.pill,
      headingPrefix: typeof faq?.heading === 'string' && faq.heading ? faq.heading : base.faqs.headingPrefix,
      headingAccent:
        typeof faq?.headingAccent === 'string' && faq.headingAccent ? faq.headingAccent : base.faqs.headingAccent,
      items: faqItems,
    },
    cta: {
      pill: typeof cta?.pill === 'string' && cta.pill ? cta.pill : base.cta.pill,
      headingPrefix:
        typeof cta?.headingPrefix === 'string' && cta.headingPrefix ? cta.headingPrefix : base.cta.headingPrefix,
      headingAccent:
        typeof cta?.headingSerif === 'string' && cta.headingSerif ? cta.headingSerif : base.cta.headingAccent,
      description:
        typeof cta?.description1 === 'string' && cta.description1 ? cta.description1 : base.cta.description,
      primaryLabel:
        typeof cta?.btn1Label === 'string' && cta.btn1Label ? cta.btn1Label : base.cta.primaryLabel,
      primaryHref:
        typeof cta?.btn1Href === 'string' && cta.btn1Href.trim()
          ? cta.btn1Href.trim()
          : (base.cta as { primaryHref?: string }).primaryHref || 'mailto:sales@walstartechnologies.com',
      secondaryLabel:
        typeof cta?.btn2Label === 'string' && cta.btn2Label ? cta.btn2Label : base.cta.secondaryLabel,
      secondaryHref:
        typeof cta?.btn2Href === 'string' && cta.btn2Href.trim()
          ? cta.btn2Href.trim()
          : (base.cta as { secondaryHref?: string }).secondaryHref || '#plans',
      backgroundImage: mediaUrl(cta?.image) || undefined,
    },
  };
}

export function IndustryEditorialLayout({
  content: rawContent,
  strapiSections,
  siteSetting,
  navbar,
  services,
  products,
  footer,
  heroSection,
}: {
  content: IndustryScreenContent;
  strapiSections?: StrapiDynamicSection[] | null;
  siteSetting: SiteSetting | null;
  navbar?: NavbarData | null;
  services?: ServiceItem[] | null;
  products?: ProductItem[] | null;
  footer?: FooterData | null;
  heroSection?: HeroSection | null;
}) {
  const [industryPopupOpen, setIndustryPopupOpen] = useState(false);
  const pathname = usePathname();
  const content = mergeIndustryContentFromStrapi(rawContent, strapiSections);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [portfolioProgress, setPortfolioProgress] = useState(0);
  const [portfolioTranslate, setPortfolioTranslate] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeStep, setActiveStep] = useState<number>(0);

  const portfolioSectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;

    const updateScroll = () => {
      const y = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? Math.min(100, (y / maxScroll) * 100) : 0);

      if (window.innerWidth >= 768 && portfolioSectionRef.current && trackRef.current) {
        const rect = portfolioSectionRef.current.getBoundingClientRect();
        const scrollable = portfolioSectionRef.current.offsetHeight - window.innerHeight;
        if (scrollable > 0) {
          const p = Math.min(1, Math.max(0, -rect.top / scrollable));
          const maxTranslate = Math.max(0, trackRef.current.scrollWidth - window.innerWidth + 80);
          setPortfolioProgress(p * 100);
          setPortfolioTranslate(-p * maxTranslate);
        }
      } else {
        setPortfolioTranslate(0);
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateScroll);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    updateScroll();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const activeProject = Math.min(
    content.portfolio.items.length,
    Math.floor((portfolioProgress / 100) * content.portfolio.items.length) + 1
  );

  return (
    <div className="min-h-screen bg-[var(--color-page-bg)] font-[family-name:var(--font-body)] text-[var(--color-ink)] antialiased selection:bg-[var(--color-brand-blue)]/15 selection:text-[var(--color-navy)]">
      <div
        aria-hidden="true"
        className="fixed left-0 top-0 z-50 h-[2px] bg-gradient-to-r from-[var(--color-brand-blue)] via-[var(--color-brand-blue)] to-[var(--color-orange)] transition-[width] duration-75"
        style={{ width: `${scrollProgress}%` }}
      />

      <WalstarTopbar siteSetting={siteSetting ?? ({} as SiteSetting)} />

      <HeroBlock
        section={
          heroSection
            ? {
                ...heroSection,
                variant: heroSection.variant ?? 'compact',
                backgroundImage: heroSection.backgroundImage ?? {
                  id: 0,
                  url: content.hero.backgroundImageUrl,
                  alternativeText: content.hero.backgroundImageAlt,
                },
              }
            : {
                id: 0,
                __component: 'sections.hero',
                variant: 'compact',
                chip: content.hero.chip,
                headlinePrefix: content.hero.headlinePrefix,
                headlineSerif: content.hero.headlineSerif,
                headlineSuffix: content.hero.headlineSuffix,
                description: content.hero.description,
                primaryCtaLabel: content.hero.primaryCtaLabel,
                primaryCtaHref: content.hero.primaryCtaHref || '#contact',
                secondaryCtaLabel: content.hero.secondaryCtaLabel,
                secondaryCtaHref: content.hero.secondaryCtaHref || '#work',
                backgroundImage: {
                  id: 0,
                  url: content.hero.backgroundImageUrl,
                  alternativeText: content.hero.backgroundImageAlt,
                },
              }
        }
        navbar={navbar ?? undefined}
        siteSetting={siteSetting ?? ({} as SiteSetting)}
        includeNavbar={true}
        currentPath={content.currentPath}
        pageType="service"
        services={services ?? undefined}
        products={products ?? undefined}
      />

      <main>
        {/* ============================ HERO HIGHLIGHTS & SHOWCASE ============================ */}
        <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#f7faff] to-[var(--color-page-bg)] pb-20 pt-14 md:pb-24 md:pt-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-40 -top-40 h-[620px] w-[780px] rounded-full opacity-55 blur-[120px]"
            style={{
              background:
                'radial-gradient(circle, rgba(0,115,222,0.16) 0%, rgba(124,192,255,0.08) 50%, transparent 75%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-60 [background-image:linear-gradient(to_right,rgba(0,26,51,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,26,51,0.035)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_at_top_right,black_15%,transparent_72%)]"
          />

          <div
            className={cx(
              WRAP,
              'relative grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.04fr_0.96fr] lg:gap-16'
            )}
          >
            <div>
              <Pill>{content.showcase?.pill || content.hero.chip}</Pill>

              <h2 className="section-heading mt-4">
                {content.showcase?.headingPrefix || 'Built for'}{' '}
                <Accent>{content.showcase?.headingAccent || 'High-Conversion'}</Accent>{' '}
                {content.showcase?.headingSuffix ?? 'Growth'}
              </h2>

              <p className="section-description mt-4 max-w-[52ch]">
                {content.showcase?.description || content.hero.description}
              </p>

              <ul
                aria-label="Key website features"
                className="mt-8 grid max-w-[600px] grid-cols-1 border-y border-[var(--color-navy)]/10 sm:grid-cols-2"
              >
                {content.heroPoints.map((item, idx) => (
                  <li
                    key={item}
                    className={cx(
                      'flex items-center gap-3 py-3.5 text-[0.9rem] font-medium text-[var(--color-navy)]/90',
                      idx % 2 === 0
                        ? 'sm:pr-6'
                        : 'sm:border-l sm:border-[var(--color-navy)]/10 sm:pl-6',
                      idx >= 2 && 'border-t border-[var(--color-navy)]/10'
                    )}
                  >
                    <span className="grid h-5 w-5 flex-none place-items-center rounded-full border border-[var(--color-brand-blue)]/25 bg-[var(--color-brand-blue)]/[0.07] text-[var(--color-brand-blue)]">
                      <CheckIcon className="h-3 w-3" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative lg:sticky lg:top-24">
              <div
                aria-hidden="true"
                className="absolute -inset-6 rounded-[36px] bg-gradient-to-tr from-[var(--color-brand-blue)]/14 via-white/40 to-[var(--color-orange)]/10 blur-2xl"
              />

              <div className="relative overflow-hidden rounded-[28px] border border-white/90 bg-white/70 p-3 shadow-[0_36px_90px_-36px_rgba(0,26,51,0.28),inset_0_1px_0_rgba(255,255,255,0.9)] ring-1 ring-[var(--color-navy)]/[0.08] backdrop-blur-xl">
                <div className="flex items-center justify-between px-3 pb-3 pt-1 text-[0.7rem] font-medium uppercase tracking-[0.14em] text-[var(--color-muted)]">
                  <span className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-brand-blue)]" />
                    {content.showcase?.frameLabel || 'Flagship Architecture'}
                  </span>
                  <span className="tabular-nums">
                    {content.showcase?.frameMeta || '01 / Overview'}
                  </span>
                </div>

                <div className="relative overflow-hidden rounded-[20px] bg-[var(--color-page-bg)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={
                      content.showcase?.imageUrl ||
                      content.portfolio.items[0]?.image ||
                      '/images/contact-hero-building.jpg'
                    }
                    alt={content.showcase?.imageAlt || `${content.hero.chip} showcase`}
                    className="h-auto w-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[var(--color-navy)]/45 via-[var(--color-navy)]/10 to-transparent"
                  />
                </div>

                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <div className="flex items-center gap-3.5 rounded-[18px] border border-[var(--color-navy)]/[0.07] bg-white/85 px-4 py-3.5 backdrop-blur-md">
                    <span className="grid h-10 w-10 flex-none place-items-center rounded-xl bg-[var(--color-sky-soft)] text-[var(--color-brand-blue)]">
                      <CapabilityIcon name="shield" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[0.86rem] font-semibold text-[var(--color-navy)]">
                        {content.showcase?.spec1Title || 'Secure & Reliable'}
                      </p>
                      <p className="truncate text-xs text-[var(--color-body-text)]">
                        {content.showcase?.spec1Desc || 'Enterprise-grade architecture'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3.5 rounded-[18px] border border-[var(--color-navy)]/[0.07] bg-white/85 px-4 py-3.5 backdrop-blur-md">
                    <span className="grid h-10 w-10 flex-none place-items-center rounded-xl bg-[var(--color-navy)]/[0.05] text-[var(--color-navy)]">
                      <CapabilityIcon name="bag" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[0.86rem] font-semibold text-[var(--color-navy)]">
                        {content.showcase?.spec2Title || 'Built to Scale'}
                      </p>
                      <p className="truncate text-xs text-[var(--color-body-text)]">
                        {content.showcase?.spec2Desc || 'Fast, mobile-first & SEO-ready'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================ STATS LEDGER ============================ */}
        <section
          aria-label="Key delivery metrics"
          className="border-y border-[var(--color-navy)]/10 bg-[#f3f4f6]"
        >
          <div className={WRAP}>
            <dl
              className={cx(
                'grid grid-cols-2 divide-[var(--color-navy)]/10 max-md:divide-y md:divide-x',
                content.stats.length === 1
                  ? 'md:grid-cols-1'
                  : content.stats.length === 2
                    ? 'md:grid-cols-2'
                    : content.stats.length === 3
                      ? 'md:grid-cols-3'
                      : 'md:grid-cols-4'
              )}
            >
              {content.stats.map((s, idx) => (
                <div
                  key={s.label}
                  className={cx(
                    'group relative px-5 py-8 transition-colors duration-300 hover:bg-[#f8fbff] md:px-8 md:py-10',
                    idx % 2 === 1 && 'max-md:border-l max-md:border-[var(--color-navy)]/10'
                  )}
                >
                  <div className="flex items-center justify-between text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[var(--color-muted)]">
                    <span className="tabular-nums">{s.index}</span>
                    <span className="text-[var(--color-brand-blue)]">{s.unit}</span>
                  </div>
                  <dd className="mt-4 font-[family-name:var(--font-heading)] text-[clamp(2.2rem,3.4vw,3.2rem)] font-semibold leading-none tracking-[-0.04em] text-[var(--color-navy)] tabular-nums">
                    {s.value}
                  </dd>
                  <dt className="mt-3 text-[0.86rem] leading-snug text-[var(--color-body-text)]">
                    {s.label}
                  </dt>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ======================= PLATFORM / CAPABILITIES ======================= */}
        <section className="py-12 md:py-16">
          <div
            className={cx(
              WRAP,
              'grid grid-cols-1 items-start gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-20'
            )}
          >
            <div>
              <SectionHeading
                pill={content.capabilities.pill}
                title={
                  <>
                    {content.capabilities.headingPrefix}{' '}
                    <Accent>{content.capabilities.headingAccent}</Accent>
                  </>
                }
                intro={content.capabilities.intro}
              />

              <div className="mt-11 overflow-hidden rounded-[24px] border border-[var(--color-navy)]/10 bg-white shadow-[0_24px_60px_-42px_rgba(0,26,51,0.22)]">
                <div className="grid grid-cols-1 divide-y divide-[var(--color-navy)]/10 sm:grid-cols-2 sm:divide-y-0">
                  {content.capabilities.items.map((cap, idx) => (
                    <div
                      key={cap.title}
                      className={cx(
                        'group relative p-7 transition-colors duration-300 hover:bg-[#f7faff]',
                        idx % 2 === 1 && 'sm:border-l sm:border-[var(--color-navy)]/10',
                        idx >= 2 && 'sm:border-t sm:border-[var(--color-navy)]/10'
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-0 h-[2px] w-0 bg-[var(--color-brand-blue)] transition-all duration-500 group-hover:w-full"
                      />
                      <div className="flex items-center justify-between">
                        <span className="grid h-11 w-11 place-items-center rounded-xl border border-[var(--color-navy)]/10 bg-[var(--color-page-bg)] text-[var(--color-brand-blue)] transition duration-300 group-hover:border-[var(--color-brand-blue)] group-hover:bg-[var(--color-brand-blue)] group-hover:text-white">
                          {cap.iconImageUrl ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={cap.iconImageUrl} alt="" className="h-5 w-5 object-contain" />
                          ) : (
                            <CapabilityIcon name={cap.icon} />
                          )}
                        </span>
                        <span className="font-[family-name:var(--font-heading)] text-xs font-medium tracking-[0.14em] text-[var(--color-muted)] tabular-nums">
                          {cap.index}
                        </span>
                      </div>
                      <h3 className="mt-6 text-[1.04rem] font-semibold tracking-[-0.01em] text-[var(--color-navy)]">
                        {cap.title}
                      </h3>
                      <p className="mt-2.5 text-[0.89rem] leading-relaxed text-[var(--color-body-text)]">
                        {cap.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="relative lg:sticky lg:top-24">
              <div className="grid grid-cols-12 items-start gap-4">
                <figure className="col-span-7 m-0 overflow-hidden rounded-[24px] border border-[var(--color-navy)]/10 bg-white p-2 shadow-[0_32px_60px_-34px_rgba(0,26,51,0.3)]">
                  <div className="overflow-hidden rounded-[18px]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={
                        content.collage?.primaryImageUrl ||
                        content.portfolio.items[1]?.image ||
                        '/images/contact-hero-building.jpg'
                      }
                      alt={content.collage?.primaryImageAlt || `${content.hero.chip} experience`}
                      className="h-[25rem] w-full object-cover transition duration-700 hover:scale-[1.03] md:h-[29rem]"
                    />
                  </div>
                  <figcaption className="flex items-center justify-between px-3 pb-1.5 pt-3 text-[0.72rem] font-medium uppercase tracking-[0.12em] text-[var(--color-muted)]">
                    <span>{content.collage?.primaryLabel || content.hero.chip}</span>
                    <span>{content.collage?.primaryTag || 'Experience'}</span>
                  </figcaption>
                </figure>

                <div className="col-span-5 flex flex-col gap-4 pt-12">
                  <figure className="m-0 overflow-hidden rounded-[24px] border border-[var(--color-navy)]/10 bg-white p-2 shadow-[0_32px_60px_-34px_rgba(0,26,51,0.3)]">
                    <div className="overflow-hidden rounded-[18px]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={
                          content.collage?.secondaryImageUrl ||
                          content.portfolio.items[2]?.image ||
                          '/images/contact-keyboard.jpg'
                        }
                        alt={content.collage?.secondaryImageAlt || `${content.hero.chip} concept`}
                        className="h-[15rem] w-full object-cover transition duration-700 hover:scale-[1.03] md:h-[18rem]"
                      />
                    </div>
                  </figure>

                  <div className="rounded-[22px] border border-[var(--color-navy)]/10 bg-white/85 p-5 shadow-[0_24px_50px_-32px_rgba(0,26,51,0.25)] backdrop-blur-xl">
                    <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[var(--color-brand-blue)]">
                      {content.collage?.plaqueLabel || 'End-to-End Delivery'}
                    </p>
                    <p className="mt-2 font-[family-name:var(--font-heading)] text-[1.02rem] font-semibold leading-snug text-[var(--color-navy)]">
                      {content.collage?.plaqueText ||
                        'Design to deployment, engineered as one cohesive system.'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================ CHALLENGES & SOLUTIONS ============================ */}
        <section className="relative overflow-x-clip bg-[var(--color-navy)] py-12 md:py-16 text-white">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[960px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(46,143,234,0.22),transparent)] blur-3xl"
          />

          <div
            className={cx(
              WRAP,
              'relative',
              content.challenges.items.length > 3 &&
                'grid grid-cols-1 items-start gap-12 lg:grid-cols-[0.85fr_1.15fr]'
            )}
          >
            <div
              className={cx(
                'flex flex-wrap items-end justify-between gap-8',
                content.challenges.items.length > 3 && 'lg:sticky lg:top-24'
              )}
            >
              <SectionHeading
                dark
                pill={content.challenges.pill}
                title={
                  <>
                    {content.challenges.headingPrefix}{' '}
                    <Accent dark>{content.challenges.headingAccent}</Accent>
                  </>
                }
                intro={content.challenges.intro}
              />
              {content.challenges.items.length <= 3 && (
                <span className="hidden font-[family-name:var(--font-heading)] text-xs font-medium uppercase tracking-[0.18em] text-white/45 lg:inline">
                  Diagnostic → Resolution
                </span>
              )}
            </div>

            <div
              className={cx(
                'grid grid-cols-1 gap-6',
                content.challenges.items.length > 3
                  ? 'sm:grid-cols-2'
                  : 'mt-14 lg:grid-cols-3'
              )}
            >
              {content.challenges.items.map((item) => (
                <article
                  key={item.num}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-[26px] border border-white/[0.1] bg-white/[0.03] p-8 backdrop-blur-md transition duration-500 hover:-translate-y-1 hover:border-[#7cc0ff]/40 hover:bg-white/[0.06] motion-reduce:transform-none"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#7cc0ff]/70 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />

                  <div>
                    <div className="flex items-center justify-between text-xs uppercase tracking-[0.16em]">
                      <span className="font-semibold text-[#7cc0ff]">{item.tag}</span>
                      <span className="font-[family-name:var(--font-heading)] text-white/40 tabular-nums">
                        {item.num}
                      </span>
                    </div>

                    <div className="mt-7">
                      <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-white/45">
                        The Friction
                      </p>
                      <h3 className="mt-2 font-[family-name:var(--font-heading)] text-[1.22rem] font-semibold leading-snug text-white">
                        {item.problem}
                      </h3>
                    </div>
                  </div>

                  <div className="mt-8 border-t border-white/10 pt-6">
                    <p className="flex items-center gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[#7cc0ff]">
                      <span className="grid h-4 w-4 place-items-center rounded-full bg-[#7cc0ff]/15 text-[#7cc0ff]">
                        <CheckIcon className="h-2.5 w-2.5" />
                      </span>
                      Our Resolution
                    </p>
                    <p className="mt-2.5 text-[0.94rem] leading-relaxed text-[var(--color-text-on-dark)]">
                      {item.solution}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ======================= PORTFOLIO (Curated Scroll Exhibition) ======================= */}
        {content.portfolio.items.length > 0 && (
        <section
          id="work"
          ref={portfolioSectionRef}
          aria-label="Portfolio"
          className={cx(
            'relative bg-[#f3f4f6] py-16 sm:py-20',
            content.portfolio.items.length > 2 && 'md:h-[260vh] md:py-0'
          )}
        >
          <div
            className={cx(
              'pt-4 sm:pt-6',
              content.portfolio.items.length > 2 &&
                'md:sticky md:top-0 md:flex md:h-screen md:flex-col md:justify-start md:overflow-hidden md:pt-4 lg:pt-6'
            )}
          >
            <div className={cx(WRAP, 'mb-4 flex flex-wrap items-end justify-between gap-6 md:mb-5')}>
              <SectionHeading
                pill={content.portfolio.pill}
                title={
                  <>
                    {content.portfolio.headingPrefix}{' '}
                    <Accent>{content.portfolio.headingAccent}</Accent>
                  </>
                }
                intro={content.portfolio.intro}
              />

              <div className="hidden items-baseline gap-2 border-b border-[var(--color-navy)]/15 pb-2 font-[family-name:var(--font-heading)] tabular-nums md:flex">
                <span className="text-3xl font-semibold tracking-[-0.03em] text-[var(--color-navy)]">
                  {String(activeProject).padStart(2, '0')}
                </span>
                <span className="text-sm text-[var(--color-muted)]">
                  / {String(content.portfolio.items.length).padStart(2, '0')}
                </span>
              </div>
            </div>

            <div
              ref={content.portfolio.items.length > 2 ? trackRef : undefined}
              className={
                content.portfolio.items.length > 2
                  ? 'flex snap-x snap-mandatory gap-7 overflow-x-auto px-[5%] pb-4 md:overflow-visible md:pb-0 md:pl-[max(10%,calc((100vw-96rem)/2))] md:will-change-transform'
                  : cx(WRAP, 'mt-6 grid grid-cols-1 gap-8 md:grid-cols-2')
              }
              style={
                content.portfolio.items.length > 2
                  ? { transform: `translateX(${portfolioTranslate}px)` }
                  : undefined
              }
            >
              {content.portfolio.items.map((item) => {
                const cardInner = (
                  <div className="overflow-hidden rounded-[24px] border border-[var(--color-navy)]/10 bg-white p-3 shadow-[0_28px_60px_-36px_rgba(0,26,51,0.26)] transition duration-500 group-hover:-translate-y-1.5 group-hover:border-[var(--color-brand-blue)]/35 group-hover:shadow-[0_38px_72px_-32px_rgba(0,26,51,0.36)] motion-reduce:transform-none">
                    <div className="flex items-center justify-between px-2 pb-2.5 pt-0.5 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[var(--color-muted)]">
                      <span className="tabular-nums">Plate {item.index}</span>
                      <span>{item.platform}</span>
                    </div>

                    <div className="relative h-[260px] overflow-hidden rounded-[16px] bg-[var(--color-navy)] sm:h-[280px]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transform-none"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--color-navy)]/35 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                      />
                    </div>
                  </div>
                );
                return (
                  <figure
                    key={item.title}
                    className="group m-0 w-[min(520px,84vw)] shrink-0 snap-start"
                  >
                    {item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block cursor-pointer"
                      >
                        {cardInner}
                      </a>
                    ) : (
                      cardInner
                    )}

                  <figcaption className="mt-5 flex items-center justify-between gap-4 px-2">
                    <div>
                      <h3 className="m-0 font-[family-name:var(--font-heading)] text-[1.25rem] font-semibold tracking-[-0.02em] text-[var(--color-navy)]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm text-[var(--color-body-text)]">{item.subtitle}</p>
                    </div>
                    <a
                      href={item.href || '#contact'}
                      target={item.href ? '_blank' : undefined}
                      rel={item.href ? 'noopener noreferrer' : undefined}
                      aria-label={
                        item.href
                          ? `Visit ${item.title}`
                          : `Inquire about a project similar to ${item.title}`
                      }
                      className="grid h-11 w-11 flex-none place-items-center rounded-full border border-[var(--color-navy)]/15 bg-white text-[var(--color-navy)] transition duration-300 group-hover:border-[var(--color-navy)] group-hover:bg-[var(--color-navy)] group-hover:text-white"
                    >
                      <ArrowUpRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  </figcaption>
                  </figure>
                );
              })}
            </div>

            {content.portfolio.items.length > 2 && (
              <div className={cx(WRAP, 'mt-10 hidden md:block')}>
                <div className="flex items-center gap-4">
                  <span className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[var(--color-muted)]">
                    Scroll to explore
                  </span>
                  <div className="h-[2px] flex-1 overflow-hidden rounded-full bg-[var(--color-navy)]/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[var(--color-brand-blue)] to-[var(--color-navy)] transition-[width] duration-75"
                      style={{ width: `${Math.max(8, portfolioProgress)}%` }}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
        )}

        {/* ============================ WORKFLOW ============================ */}
        <section className="border-t border-[var(--color-navy)]/10 bg-[var(--color-page-bg)] py-12 md:py-16">
          <div className={WRAP}>
            <SectionHeading
              center
              pill={content.workflow.pill}
              title={
                <>
                  {content.workflow.headingPrefix}{' '}
                  <Accent>{content.workflow.headingAccent}</Accent>
                </>
              }
              intro={content.workflow.intro}
            />

            <ol
              className={cx(
                'mt-16 grid grid-cols-1 overflow-hidden rounded-[28px] border border-[var(--color-navy)]/10 bg-white shadow-[0_28px_64px_-42px_rgba(0,26,51,0.22)] md:divide-x md:divide-[var(--color-navy)]/10 max-md:divide-y max-md:divide-[var(--color-navy)]/10',
                content.workflow.steps.length === 5
                  ? 'md:grid-cols-5'
                  : content.workflow.steps.length > 5
                  ? 'md:grid-cols-3'
                  : 'md:grid-cols-4'
              )}
            >
              {content.workflow.steps.map((w, i) => {
                const isActive = activeStep === i;
                return (
                  <li
                    key={`${w.step}-${i}`}
                    onMouseEnter={() => setActiveStep(i)}
                    onFocus={() => setActiveStep(i)}
                    className={cx(
                      'group relative flex flex-col justify-between p-8 transition-colors duration-300 lg:p-9',
                      isActive ? 'bg-[#f6faff]' : 'bg-white hover:bg-[#f9fbff]'
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cx(
                        'absolute inset-x-0 top-0 h-[3px] transition-all duration-300',
                        isActive
                          ? i === content.workflow.steps.length - 1
                            ? 'bg-[var(--color-orange)]'
                            : 'bg-[var(--color-brand-blue)]'
                          : 'bg-transparent'
                      )}
                    />

                    <div>
                      <div className="flex items-center justify-between">
                        <span
                          className={cx(
                            'text-[0.68rem] font-semibold uppercase tracking-[0.16em] transition-colors',
                            isActive ? 'text-[var(--color-brand-blue)]' : 'text-[var(--color-muted)]'
                          )}
                        >
                          {w.phase}
                        </span>
                        <span
                          className={cx(
                            'font-[family-name:var(--font-heading)] text-[2.2rem] font-semibold leading-none tracking-[-0.04em] tabular-nums transition-colors duration-300',
                            isActive ? 'text-[var(--color-navy)]' : 'text-[var(--color-navy)]/20'
                          )}
                        >
                          {w.step}
                        </span>
                      </div>

                      <h3 className="mt-10 font-[family-name:var(--font-heading)] text-[1.12rem] font-semibold leading-snug text-[var(--color-navy)]">
                        {w.title}
                      </h3>
                      <p className="mt-3 text-[0.9rem] leading-relaxed text-[var(--color-body-text)]">
                        {w.desc}
                      </p>
                    </div>

                    <div className="mt-8 flex items-center gap-2 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-[var(--color-muted)]">
                      <span
                        className={cx(
                          'h-1.5 w-1.5 rounded-full transition-colors',
                          isActive
                            ? i === content.workflow.steps.length - 1
                              ? 'bg-[var(--color-orange)]'
                              : 'bg-[var(--color-brand-blue)]'
                            : 'bg-[var(--color-navy)]/20'
                        )}
                      />
                      <span>Stage {w.step} of 04</span>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* ============================ PACKAGES ============================ */}
        <section
          id="plans"
          className="relative border-t border-[var(--color-navy)]/10 bg-[#f3f4f6] py-12 md:py-16"
        >
          <div className={WRAP}>
            <SectionHeading
              center
              pill={content.packages.pill}
              title={
                <>
                  {content.packages.headingPrefix}{' '}
                  <Accent>{content.packages.headingAccent}</Accent>
                </>
              }
              intro={content.packages.intro}
            />

            <div
              className={`mt-16 grid grid-cols-1 items-stretch gap-7 ${
                content.packages.items.length === 1
                  ? 'mx-auto max-w-md'
                  : content.packages.items.length === 2
                    ? 'mx-auto max-w-4xl md:grid-cols-2'
                    : 'lg:grid-cols-3'
              }`}
            >
              {content.packages.items.map((p) => (
                <article
                  key={p.name}
                  className="group relative flex flex-col justify-between rounded-[28px] border border-[var(--color-navy)]/12 bg-[var(--color-page-bg)] p-9 text-[var(--color-ink)] transition duration-300 hover:border-[var(--color-navy)] hover:bg-[var(--color-navy)] hover:text-white hover:shadow-[0_38px_80px_-34px_rgba(0,26,51,0.55)] lg:hover:-translate-y-2"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[var(--color-muted)] transition-colors duration-300 group-hover:text-[#7cc0ff]">
                        {p.tier}
                      </span>
                      {p.popular && (
                        <span className="rounded-full bg-[var(--color-orange)] px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-white">
                          Most Popular
                        </span>
                      )}
                    </div>

                    <h3 className="mt-4 font-[family-name:var(--font-heading)] text-[1.45rem] font-semibold tracking-[-0.02em] text-[var(--color-navy)] transition-colors duration-300 group-hover:text-white"
                    >
                      {p.name}
                    </h3>

                    <div className="mt-5 flex items-baseline gap-2.5">
                      <span className="font-[family-name:var(--font-heading)] text-[clamp(2.4rem,4vw,3.1rem)] font-semibold leading-none tracking-[-0.04em] text-[var(--color-navy)] tabular-nums transition-colors duration-300 group-hover:text-white">
                        {p.price}
                      </span>
                      <span className="text-xs font-medium uppercase tracking-[0.12em] text-[var(--color-muted)] transition-colors duration-300 group-hover:text-white/55">
                        {p.unit}
                      </span>
                    </div>

                    <p className="mt-3 text-[0.9rem] text-[var(--color-body-text)] transition-colors duration-300 group-hover:text-[var(--color-text-on-dark)]">
                      {p.sub}
                    </p>

                    <div className="my-7 h-px w-full bg-[var(--color-navy)]/10 transition-colors duration-300 group-hover:bg-white/15" />

                    <ul className="space-y-3">
                      {p.features.map((f) => (
                        <li
                          key={f.label}
                          className={cx(
                            'flex items-center gap-3 text-[0.92rem]',
                            !f.included && (p.popular ? 'text-white/35' : 'text-[var(--color-muted)]/60')
                          )}
                        >
                          <span
                            className={cx(
                              'grid h-5 w-5 flex-none place-items-center rounded-full',
                              f.included
                                ? p.popular
                                  ? 'bg-[#7cc0ff]/15 text-[#7cc0ff]'
                                  : 'bg-[var(--color-brand-blue)]/10 text-[var(--color-brand-blue)]'
                                : p.popular
                                  ? 'bg-white/5 text-white/30'
                                  : 'bg-[var(--color-navy)]/5 text-[var(--color-muted)]/50'
                            )}
                          >
                            {f.included ? (
                              <CheckIcon className="h-3 w-3" />
                            ) : (
                              <CrossIcon className="h-2.5 w-2.5" />
                            )}
                          </span>
                          <span className={!f.included ? 'line-through' : ''}>{f.label}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ============================ FAQ ============================ */}
        <section className="border-t border-[var(--color-navy)]/10 bg-[var(--color-page-bg)] py-12 md:py-16">
          <div className={WRAP}>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.3fr] lg:gap-16">
              <div className="lg:sticky lg:top-24 lg:self-start">
                <SectionHeading
                  pill={content.faqs.pill}
                  title={
                    <>
                      {content.faqs.headingPrefix}{' '}
                      <Accent>{content.faqs.headingAccent}</Accent>
                    </>
                  }
                  intro={content.faqs.intro}
                />

                <div className="mt-8 hidden rounded-2xl border border-[var(--color-navy)]/10 bg-white p-6 lg:block">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-muted)]">
                    {content.faqs.sidebarTitle}
                  </p>
                  <p className="mt-2 text-[0.94rem] leading-relaxed text-[var(--color-body-text)]">
                    {content.faqs.sidebarDesc}
                  </p>
                  <a
                    href="#contact"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-brand-blue)] transition hover:text-[var(--color-navy)]"
                  >
                    {content.faqs.sidebarCta}
                    <ArrowIcon className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <div className="divide-y divide-[var(--color-navy)]/10 rounded-[24px] border border-[var(--color-navy)]/10 bg-white px-6 sm:px-8">
                {content.faqs.items.map((item, i) => {
                  const isOpen = openFaq === i;
                  return (
                    <div key={item.q} className="py-1">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaq(isOpen ? null : i)}
                        className="flex w-full items-center justify-between gap-6 py-5 text-left"
                      >
                        <span className="font-[family-name:var(--font-heading)] text-[1.04rem] font-semibold leading-snug text-[var(--color-navy)]">
                          {item.q}
                        </span>
                        <span
                          aria-hidden="true"
                          className={cx(
                            'grid h-8 w-8 flex-none place-items-center rounded-full border transition duration-300',
                            isOpen
                              ? 'rotate-45 border-[var(--color-navy)] bg-[var(--color-navy)] text-white'
                              : 'border-[var(--color-navy)]/15 bg-[var(--color-page-bg)] text-[var(--color-navy)]'
                          )}
                        >
                          <svg className="h-3.5 w-3.5" viewBox="0 0 14 14" fill="none">
                            <path
                              d="M7 2v10M2 7h10"
                              stroke="currentColor"
                              strokeWidth="1.75"
                              strokeLinecap="round"
                            />
                          </svg>
                        </span>
                      </button>
                      <div
                        className={cx(
                          'grid transition-[grid-template-rows,opacity] duration-300 ease-out',
                          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                        )}
                      >
                        <div className="overflow-hidden">
                          <p className="pb-6 pr-10 text-[0.94rem] leading-relaxed text-[var(--color-body-text)]">
                            {item.a}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ============================ CONTACT CTA ============================ */}
        <section id="contact" className="bg-[#f3f4f6] py-12 md:py-16">
          <div className={WRAP}>
            <div className="relative overflow-hidden rounded-[32px] bg-[var(--color-navy)] px-8 py-14 text-white shadow-[0_40px_90px_-38px_rgba(0,26,51,0.6)] sm:px-14 sm:py-16 lg:px-16 lg:py-20">
              {(content.cta as { backgroundImage?: string }).backgroundImage ? (
                <>
                  <img
                    src={(content.cta as { backgroundImage?: string }).backgroundImage}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[var(--color-navy)]/80"
                  />
                </>
              ) : null}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 h-[380px] w-[380px] rounded-full bg-[radial-gradient(closest-side,rgba(46,143,234,0.32),transparent)] blur-2xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-35 [background-image:linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:linear-gradient(to_left,black_15%,transparent_75%)]"
              />

              <div className="relative grid grid-cols-1 items-end justify-between gap-10 lg:grid-cols-[1.15fr_auto]">
                <div className="max-w-[640px]">
                  <Pill dark>{content.cta.pill}</Pill>
                  <h2 className="section-heading mt-4 !text-white">
                    {content.cta.headingPrefix}{' '}
                    <Accent dark>{content.cta.headingAccent}</Accent>
                  </h2>
                  <p className="section-description mt-4 max-w-[48ch] !text-[var(--color-text-on-dark)]">
                    {content.cta.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3.5">
                  <WalstarButton
                    type="button"
                    variant="orange"
                    onClick={() => setIndustryPopupOpen(true)}
                  >
                    {content.cta.primaryLabel}
                  </WalstarButton>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <WalstarFooter footer={footer} siteSetting={siteSetting ?? undefined} />
      <ConsultationPopupModal
        isOpen={industryPopupOpen}
        onClose={() => setIndustryPopupOpen(false)}
        selectLabel="Industry Type"
        selectOptions={[
          'Healthcare & Medical',
          'eCommerce & Retail',
          'Hospitality & Travel',
          'Fashion & Apparel',
          'Logistics & Transportation',
          'Education & E-Learning',
          'Real Estate & Property',
          'SaaS & Technology',
          'Manufacturing & Industrial',
          'Finance & Business Services',
          'Legal Services',
          'Startups & SMEs',
        ]}
        defaultOption={
          (() => {
            const p = (pathname || '').toLowerCase();
            if (p.includes('health') || p.includes('doctor') || p.includes('hospital')) return 'Healthcare & Medical';
            if (p.includes('ecom') || p.includes('retail')) return 'eCommerce & Retail';
            if (p.includes('hospitality') || p.includes('travel')) return 'Hospitality & Travel';
            if (p.includes('fashion') || p.includes('apparel')) return 'Fashion & Apparel';
            if (p.includes('logist') || p.includes('transport')) return 'Logistics & Transportation';
            if (p.includes('edu') || p.includes('learning')) return 'Education & E-Learning';
            if (p.includes('real-estate') || p.includes('property')) return 'Real Estate & Property';
            if (p.includes('saas') || p.includes('tech')) return 'SaaS & Technology';
            if (p.includes('manufactur') || p.includes('industrial')) return 'Manufacturing & Industrial';
            if (p.includes('finance') || p.includes('business-services')) return 'Finance & Business Services';
            if (p.includes('legal')) return 'Legal Services';
            if (p.includes('startup') || p.includes('sme')) return 'Startups & SMEs';
            return 'Healthcare & Medical';
          })()
        }
        source={`industry-${(pathname || 'industries').replace(/^\/+|\/+$/g, '').split('/').pop() || 'page'}`}
      />
    </div>
  );
}
