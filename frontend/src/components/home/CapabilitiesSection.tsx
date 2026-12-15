'use client';

import Image from 'next/image';
import Link from 'next/link';
import { OverlappingCtaBanner } from '@/components/common/OverlappingCtaBanner';
import { getStrapiMediaUrl } from '@/lib/strapi';
import type {
  CapabilitiesSection,
  ServiceItem,
  SvcCapabilitiesSection,
} from '@/types/strapi';
import { WalstarButton } from '@/components/common/WalstarButton';
import { renderNamedSvgIcon } from '@/components/services/ServiceIcons';
import {
  cleanPill,
  renderHeadingParts,
  renderMultilineText,
} from '@/components/common/SectionPrimitives';

/* ─── Vector SVG Icons Matching Provided HTML ──────────────────────── */
export function WwdArrowIcon() {
  return (
    <svg
      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2.5 8H13.2M13.2 8L8.8 3.6M13.2 8L8.8 12.4" />
    </svg>
  );
}

export function WwdIcon1() {
  return (
    <svg width="33" height="33" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor" />
      <path d="M9 3v3M12 3v3M15 3v3M9 18v3M12 18v3M15 18v3M3 9h3M3 12h3M3 15h3M18 9h3M18 12h3M18 15h3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" fill="none" />
      <text x="12" y="14.4" fontSize="5.6" fontWeight="700" textAnchor="middle" fill="#fff" fontFamily="Poppins,sans-serif">AI</text>
    </svg>
  );
}

export function WwdIcon2() {
  return (
    <svg width="33" height="33" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
      <path d="M3 10v4.5h3.2L13 19V5.5L6.2 10z" fill="currentColor" stroke="none" />
      <path d="M15.5 9.5c1.3.8 1.3 4.2 0 5M17.5 7l2-1.2M17.7 12h2.6M17.5 17l2 1.2" strokeWidth="1.6" />
    </svg>
  );
}

export function WwdIcon3() {
  return (
    <svg width="33" height="33" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <rect x="3" y="4" width="18" height="16" rx="2.5" fill="currentColor" />
      <path d="M3 8.5h18" stroke="#fff" strokeWidth="1.4" fill="none" />
      <path d="M10 11.5L7.8 13.7 10 16M14 11.5l2.2 2.2L14 16" stroke="#fff" fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function WwdIcon4() {
  return (
    <svg width="33" height="33" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <rect x="3" y="3.5" width="18" height="13.5" rx="2" fill="currentColor" />
      <path d="M9 21h6M12 17v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
      <circle cx="8" cy="8.5" r="1.6" fill="#fff" />
      <path d="M12 8h6M12 11.5h4M7 12.5h2" stroke="#fff" strokeWidth="1.3" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function WwdIcon5() {
  return (
    <svg width="33" height="33" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <rect x="7" y="2.5" width="10" height="19" rx="2.2" />
      <path d="M10.5 18.8h3" strokeWidth="1.8" />
    </svg>
  );
}

export function WwdIcon6() {
  return (
    <svg width="33" height="33" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M4.5 8.5h15l.9 12.5H3.6z" fill="currentColor" />
      <path d="M8.5 11V7.5a3.5 3.5 0 017 0V11" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function WwdIcon7() {
  return (
    <svg width="33" height="33" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M7 19a5 5 0 01-.6-9.9A6.2 6.2 0 0118.2 10 4.5 4.5 0 0117.5 19z" fill="currentColor" />
      <path d="M12 11.2l3.2 1.3v2.4c0 1.8-1.4 2.8-3.2 3.5-1.8-.7-3.2-1.7-3.2-3.5v-2.4z" fill="#fff" />
    </svg>
  );
}

export function WwdIcon8() {
  return (
    <svg width="33" height="33" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2l8 3v6.5c0 5-3.4 8.7-8 10.5-4.6-1.8-8-5.5-8-10.5V5z" fill="currentColor" />
      <path d="M8.3 12l2.7 2.7 4.8-5" stroke="#fff" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function WwdIcon9() {
  return (
    <svg width="33" height="33" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <rect x="3" y="3" width="18" height="14" rx="2" fill="currentColor" />
      <path d="M8.5 21h7M12 17v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M12 6.5l3 6h-6z" fill="none" stroke="#fff" strokeWidth="1.3" strokeLinejoin="round" />
    </svg>
  );
}

export function WwdIcon10() {
  return (
    <svg width="33" height="33" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <circle cx="9" cy="8" r="3.4" fill="currentColor" />
      <path d="M2.5 19.5c0-3.6 2.8-5.6 6.5-5.6s6.5 2 6.5 5.6z" fill="currentColor" />
      <circle cx="17.2" cy="9" r="2.6" fill="currentColor" />
      <path d="M16.5 14c3 0 5 1.6 5 5h-4.5" fill="currentColor" />
    </svg>
  );
}

export function WwdIcon11() {
  return (
    <svg width="33" height="33" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M4 4h16l1.2 5.5a3 3 0 01-2.9 3.5 3 3 0 01-2.6-1.5A3 3 0 0113 13a3 3 0 01-2-1A3 3 0 018.3 13a3 3 0 01-2.6-1.5 3 3 0 01-2.9-3.5L4 4z" fill="currentColor" />
      <path d="M5 14v5.5a1.5 1.5 0 001.5 1.5h11a1.5 1.5 0 001.5-1.5V14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M10 17.5h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" fill="none" />
    </svg>
  );
}

/* ─── Flexible Icon Rendering Helper ────────────────────────────────── */
export function renderCardIcon(card: WwdCardItem): React.ReactNode {
  // 1. If a custom icon image was uploaded in Strapi CMS (/uploads/ or http)
  // Ensure legacy white vectors (Vector_...png from old dark theme) are filtered out
  const isLegacyWhiteVector =
    typeof card.iconImage === 'string' &&
    (/Vector(_\d+)?_[a-f0-9]+\.png/i.test(card.iconImage) || card.iconImage.includes('Vector_'));

  if (
    card.iconImage &&
    !isLegacyWhiteVector &&
    (card.iconImage.startsWith('/uploads/') || card.iconImage.startsWith('http'))
  ) {
    return (
      <Image
        src={card.iconImage}
        alt=""
        width={18}
        height={18}
        className="h-4 w-4 object-contain sm:h-5 sm:w-5"
        unoptimized
        aria-hidden="true"
        style={{ objectFit: 'contain', display: 'block', margin: 'auto' }}
      />
    );
  }

  // 2. Prioritize crisp vector SVGs (WwdIcon1 to WwdIcon10)
  if (card.iconSvg) {
    return card.iconSvg;
  }
  if (card.icon && typeof card.icon !== 'string') {
    return card.icon;
  }

  // 3. Fallback to local image asset if provided
  if (card.iconImage) {
    return (
      <Image
        src={card.iconImage}
        alt=""
        width={18}
        height={18}
        className="h-4 w-4 object-contain sm:h-5 sm:w-5"
        unoptimized
        aria-hidden="true"
        style={{ objectFit: 'contain', display: 'block', margin: 'auto' }}
      />
    );
  }

  if (typeof card.icon === 'string') {
    return <span className="wwd-glyph-icon">{card.icon}</span>;
  }

  return <WwdIcon1 />;
}

/* ─── 10 Showcase Cards Array ───────────────────────────────────────── */
export interface WwdCardItem {
  slug?: string;
  isWide?: boolean;
  colorClass: string;
  customBgColor?: string | null;
  contentAlignment?: 'left' | 'center' | 'right';
  tag?: string;
  icon?: React.ReactNode;
  iconSvg?: React.ReactNode;
  iconImage?: string;
  title: React.ReactNode;
  description: React.ReactNode;
  moreLabel?: string | null;
  ctaStyle?: 'none' | 'link' | 'button';
  ctaAlignment?: 'left' | 'center' | 'right';
  href: string;
}

const CONTENT_ALIGN_CLASS: Record<'left' | 'center' | 'right', string> = {
  left: 'items-start text-left',
  center: 'items-center text-center',
  right: 'items-end text-right',
};

const CTA_ALIGN_CLASS: Record<'left' | 'center' | 'right', string> = {
  left: 'justify-start self-start',
  center: 'justify-center self-center',
  right: 'justify-end self-end',
};

const BG_COLOR_TO_CLASS: Record<string, string> = {
  lavender: 'c-lav',
  sky: 'c-sky',
  peach: 'c-peach',
  mint: 'c-mint',
  cream: 'c-cream',
  grey: 'c-grey',
};

const DEFAULT_SVC_TAGS: Record<string, string> = {
  'ai chatbots & virtual assistants': 'SMART AI SUPPORT',
  'business process automation': 'SMARTER OPERATIONS',
  'ai workflow automation & integration': 'WORKFLOW AI',
  'custom ai development': 'TAILORED AI',
  'ai data processing & intelligent analytics': 'DATA INSIGHTS',
  'whatsapp business automation': 'WHATSAPP AI',
  'generative ai & business assistants': 'SMART ASSISTANCE',
  'ai integration for existing software': 'SMART UPGRADES',
};

export const WWD_CARDS: WwdCardItem[] = [
  {
    slug: 'ai-solutions-business-automation',
    isWide: true,
    colorClass: 'c-lav',
    tag: 'Work smarter',
    iconImage: '/images/capabilities/ai-solutions.png',
    icon: <WwdIcon1 />,
    title: 'AI Solutions & Business Automation',
    description:
      'Build AI-powered applications, intelligent agents, chatbots, and automated workflows that reduce repetitive work and improve business efficiency.',
    moreLabel: 'Explore AI solutions',
    href: '/services/ai-solutions-business-automation',
  },
  {
    slug: 'digital-marketing-performance-growth',
    isWide: false,
    colorClass: 'c-sky',
    tag: 'Grow with intent',
    iconImage: '/images/capabilities/digital-marketing.png',
    icon: <WwdIcon2 />,
    title: (
      <>
        Digital Marketing &amp; Performance Growth
      </>
    ),
    description:
      'Improve AI-search visibility, attract relevant visitors, generate qualified leads, and optimize digital campaigns using measurable performance data.',
    moreLabel: 'Explore digital growth',
    href: '/services/digital-marketing-performance-growth',
  },
  {
    slug: 'custom-software-development',
    isWide: false,
    colorClass: 'c-peach',
    tag: 'Built around you',
    iconImage: '/images/capabilities/custom-software.png',
    icon: <WwdIcon3 />,
    title: (
      <>
        Custom Software Development
      </>
    ),
    description:
      'Simplify business operations with custom ERP systems, CRM platforms, inventory management, automated workflows, and connected business applications.',
    moreLabel: 'Explore business software',
    href: '/services/custom-software-development',
  },
  {
    slug: 'web-saas-product-development',
    isWide: false,
    colorClass: 'c-mint',
    tag: 'Made to scale',
    iconImage: '/images/capabilities/web-saas.png',
    icon: <WwdIcon4 />,
    title: (
      <>
        Web &amp; SaaS Product Development
      </>
    ),
    description:
      'Fast, secure, search-friendly websites and scalable SaaS platforms, built on modern technology with performance and SEO included from day one.',
    moreLabel: 'Web & SaaS development',
    href: '/services/web-saas-product-development',
  },
  {
    slug: 'mobile-app-development',
    isWide: false,
    colorClass: 'c-cream',
    tag: 'Made for people',
    iconImage: '/images/capabilities/mobile-app.png',
    icon: <WwdIcon5 />,
    title: (
      <>
        Mobile App Development
      </>
    ),
    description:
      'Create user-friendly Android and iOS applications with scalable backends, intuitive interfaces, and reliable integrations.',
    moreLabel: 'Explore mobile apps',
    href: '/services/mobile-app-development',
  },
  {
    slug: 'ecommerce-shopify-solutions',
    isWide: false,
    colorClass: 'c-mint',
    tag: 'Sell seamlessly',
    iconImage: '/images/capabilities/ecommerce.png',
    icon: <WwdIcon6 />,
    title: (
      <>
        ECommerce &amp; Shopify Solutions
      </>
    ),
    description:
      'Build online stores, B2B commerce portals, and scalable digital shopping experiences with payment, shipping, and inventory integrations.',
    moreLabel: 'Explore eCommerce',
    href: '/services/ecommerce-shopify-solutions',
  },
  {
    slug: 'cloud-devops-platform-engineering',
    isWide: false,
    colorClass: 'c-sky',
    tag: 'Scale confidently',
    iconImage: '/images/capabilities/cloud-devops.png',
    icon: <WwdIcon7 />,
    title: (
      <>
        Cloud, DevOps &amp; Platform Engineering
      </>
    ),
    description:
      'Ship faster and scale with confidence. We design secure cloud architecture and automate deployment so your applications stay fast, stable and cost-efficient.',
    moreLabel: 'Explore Cloud & DevOps',
    href: '/services/cloud-devops-platform-engineering',
  },
  {
    slug: 'cybersecurity-managed-it',
    isWide: false,
    colorClass: 'c-mint',
    tag: 'Stay protected',
    iconImage: '/images/capabilities/cybersecurity.png',
    icon: <WwdIcon8 />,
    title: (
      <>
        Cybersecurity &amp; Managed IT Services
      </>
    ),
    description:
      'Protect digital systems, maintain application health, resolve technical issues, and keep your business applications secure and reliable.',
    moreLabel: 'Security & Support',
    href: '/services/cybersecurity-managed-it',
  },
  {
    slug: 'ui-ux-product-design',
    isWide: false,
    colorClass: 'c-cream',
    tag: 'Design that works',
    iconImage: '/images/capabilities/ui-ux-design.png',
    icon: <WwdIcon9 />,
    title: (
      <>
        UI/UX &amp; Product Design
      </>
    ),
    description:
      'Design that makes people act. We turn research and testing into clear, on-brand interfaces that increase sign-ups, sales and retention.',
    moreLabel: 'Explore Product Design',
    href: '/services/ui-ux-product-design',
  },
  {
    slug: 'white-label-development-dedicated-teams',
    isWide: false,
    colorClass: 'c-mint',
    tag: 'Build together',
    iconImage: '/images/capabilities/dedicated-teams.png',
    icon: <WwdIcon10 />,
    title: (
      <>
        White-Label Development &amp; Dedicated Teams
      </>
    ),
    description:
      'Extend your team without the hiring burden. Work with us as a confidential delivery partner, or add dedicated developers to your own workflow.',
    moreLabel: 'Development Partnerships',
    href: '/services/white-label-development-dedicated-teams',
  },
  {
    slug: 'amazon-ebc-brand-content',
    isWide: false,
    colorClass: 'c-sky',
    tag: 'Brand impact',
    iconImage: '/images/capabilities/ecommerce.png',
    icon: <WwdIcon11 />,
    title: (
      <>
        Amazon EBC &amp; Brand Content
      </>
    ),
    description:
      'Enhance Amazon listings with compelling A+ Content, Brand Stories, and professional Brand Stores that build trust and drive conversions.',
    moreLabel: 'Amazon EBC services',
    href: '/services/amazon-ebc-brand-content',
  },
];

/* ─── Format Card Title with Exact 2-Line Break ────────────────────── */
export function formatCardTitle(title?: string | React.ReactNode, slug?: string): React.ReactNode {
  if (!title) return null;
  if (typeof title !== 'string') return title;

  const WRAPS: Record<string, [string, string]> = {
    'ai-solutions-business-automation': ['AI Solutions & Business', 'Automation'],
    'digital-marketing-performance-growth': ['Digital Marketing &', 'Performance Growth'],
    'custom-software-development': ['Custom Software', 'Development'],
    'web-saas-product-development': ['Web & SaaS Product', 'Development'],
    'mobile-app-development': ['Mobile App', 'Development'],
    'ecommerce-shopify-solutions': ['ECommerce & Shopify', 'Solutions'],
    'cloud-devops-platform-engineering': ['Cloud, DevOps &', 'Platform Engineering'],
    'cybersecurity-managed-it': ['Cybersecurity &', 'Managed IT'],
    'ui-ux-product-design': ['UI/UX & Product', 'Design'],
    'white-label-development-dedicated-teams': ['White-Label Development &', 'Dedicated Teams'],
    'amazon-ebc-brand-content': ['Amazon EBC &', 'Brand Content'],
  };

  if (slug && WRAPS[slug]) {
    const [line1, line2] = WRAPS[slug];
    return (
      <>
        {line1}
        <br />
        {line2}
      </>
    );
  }

  const raw = title.trim();
  for (const [line1, line2] of Object.values(WRAPS)) {
    const target = `${line1} ${line2}`.toLowerCase().replace(/&amp;/g, '&');
    if (raw.toLowerCase().replace(/&amp;/g, '&') === target) {
      return (
        <>
          {line1}
          <br />
          {line2}
        </>
      );
    }
  }

  if (raw.includes('\n')) {
    const parts = raw.split('\n');
    return (
      <>
        {parts.map((p, i) => (
          <span key={i} className="multiline-title-part">
            {p}
            {i < parts.length - 1 && <br />}
          </span>
        ))}
      </>
    );
  }

  return title;
}

export function renderMultilineTitle(title?: string | null): React.ReactNode {
  if (!title) return null;
  if (title.includes('\n')) {
    const parts = title.split('\n');
    return (
      <>
        {parts.map((p, i) => (
          <span key={i} className="multiline-title-part">
            {p}
            {i < parts.length - 1 && <br />}
          </span>
        ))}
      </>
    );
  }
  return title;
}

/* ─── Capabilities Block Matching Exact HTML ────────────────────────── */
export function CapabilitiesBlock({
  section,
  fallbackServices,
  forceSection80Width = false,
}: {
  section: CapabilitiesSection | SvcCapabilitiesSection;
  fallbackServices?: ServiceItem[];
  forceSection80Width?: boolean;
}) {
  const isSvcCapabilities = section.__component === 'sections.svc-capabilities';
  const showCardCta = isSvcCapabilities
    ? section.showCardCta === true
    : section.showCardCta !== false;
  const showOverlapBanner = isSvcCapabilities
    ? false
    : section.showOverlapBanner !== false;
  const cardsContainerWidthClass =
    forceSection80Width || section.useSection80Width
      ? 'section-container-80'
      : 'w-[94%]';

  const pill = (section.pill || 'Capabilities').replace(/^[●•\s]+/, '');
  const isLegacyHeading =
    !isSvcCapabilities &&
    (!section.headingPrefix || section.headingPrefix.trim() === 'What we') &&
    (!section.headingSerif || section.headingSerif.trim() === 'do');
  const prefix = isSvcCapabilities
    ? section.headingPrefix?.trim()
      ? section.headingPrefix
      : 'What we'
    : isLegacyHeading
      ? 'Custom Software, AI, Cloud, Security\nand Digital Growth'
      : section.headingPrefix || 'Custom Software, AI, Cloud, Security\nand Digital Growth';
  const serif = isSvcCapabilities
    ? section.headingSerif?.trim()
      ? section.headingSerif
      : 'Build'
    : isLegacyHeading
      ? 'Under One Roof'
      : section.headingSerif || 'Under One Roof';
  const homeSection = isSvcCapabilities ? null : section;
  const suffix = isSvcCapabilities
    ? section.headingSuffix?.trim()
      ? section.headingSuffix
      : ''
    : homeSection?.headingSuffix?.trim()
      ? homeSection.headingSuffix
      : '';

  const isLegacySubtitle =
    !homeSection?.subtitle ||
    homeSection.subtitle.trim() ===
      'End-to-end AI services engineered for performance, data security';
  const subtitle = isSvcCapabilities
    ? section.description?.trim()
      ? section.description
      : ''
    : isLegacySubtitle
      ? 'From AI-driven automation to custom enterprise software, we deliver digital solutions that solve real problems, streamline operations, and help businesses scale.'
      : homeSection.subtitle!;
  const subtitleTwo = isSvcCapabilities
    ? section.descriptionTwo?.trim()
      ? section.descriptionTwo
      : ''
    : homeSection?.descriptionTwo?.trim()
      ? homeSection.descriptionTwo
      : '';
  const gridColsClass =
    section.gridColumns === 'cols_2'
      ? 'sm:grid-cols-2 lg:grid-cols-2'
      : section.gridColumns === 'cols_3'
        ? 'sm:grid-cols-2 lg:grid-cols-3'
        : 'sm:grid-cols-2 lg:grid-cols-4';

  // Pool all available services from Strapi (section-level or global fallback)
  const incomingServices =
    homeSection?.services && homeSection.services.length > 0
      ? homeSection.services
      : fallbackServices && fallbackServices.length > 0
      ? fallbackServices
      : [];

  const hasDbServices = incomingServices && incomingServices.length > 0;

  const cardsToRender: WwdCardItem[] = isSvcCapabilities
    ? (section.capabilityItems ?? []).map((item, idx) => ({
        isWide: Boolean(item.isWide),
        colorClass: (item.bgColor && BG_COLOR_TO_CLASS[item.bgColor]) || 'c-sky',
        customBgColor: item.customBgColor?.trim() || null,
        contentAlignment: item.contentAlignment || 'left',
        tag:
          item.tag?.trim() ||
          DEFAULT_SVC_TAGS[item.title.trim().toLowerCase()] ||
          '',
        iconImage: getStrapiMediaUrl(item.iconImage?.url) || undefined,
        icon: renderNamedSvgIcon(item.icon, idx, item.title),
        title: item.title,
        description: item.description || '',
        moreLabel: item.ctaLabel || item.more || '',
        ctaStyle:
          item.ctaStyle ??
          (item.ctaLabel ? 'button' : item.more ? 'link' : 'none'),
        ctaAlignment: item.ctaAlignment || 'left',
        href: item.ctaHref || '#contact-form',
      }))
    : WWD_CARDS.map((defaultCard, idx) => {
        const matchingService =
          incomingServices.find(
            (s) =>
              s.slug &&
              (defaultCard.slug === s.slug ||
                defaultCard.slug === s.slug.replace(/-development$/, '') ||
                (defaultCard.href && defaultCard.href.endsWith(`/${s.slug}`)))
          ) || (hasDbServices && incomingServices.length > idx ? incomingServices[idx] : null);

        if (!matchingService) {
          return defaultCard;
        }

        const strapiIcon = matchingService.iconImage?.url
          ? getStrapiMediaUrl(matchingService.iconImage.url)
          : null;

        const href =
          matchingService.moreHref ||
          (matchingService.slug
            ? `/services/${matchingService.slug}`
            : defaultCard.href);

        return {
          ...defaultCard,
          tag: matchingService.tag || defaultCard.tag,
          colorClass:
            (matchingService.bgColor && BG_COLOR_TO_CLASS[matchingService.bgColor]) ||
            defaultCard.colorClass,
          isWide: typeof matchingService.isWide === 'boolean' ? matchingService.isWide : defaultCard.isWide,
          iconImage: strapiIcon || defaultCard.iconImage,
          moreLabel: matchingService.moreLabel ?? matchingService.more ?? '',
          ctaStyle: 'link',
          href,
        };
      });

  const cardBgMap: Record<string, string> = {
    'c-lav': 'bg-[#ECEEFD]',
    'c-sky': 'bg-[#DFF1FF]',
    'c-peach': 'bg-[#FDEEEA]',
    'c-pink': 'bg-[#FDEEEA]',
    'c-mint': 'bg-[#ECF5F0]',
    'c-cream': 'bg-[#F8F5EE]',
    'c-offwhite': 'bg-[#F8F5EE]',
    'c-grey': 'bg-[#EBF0F5]',
  };

  return (
    <>
      <section
        className={`section-container-90 relative z-[2] mt-4 md:mt-6 bg-[#001930] rounded-4xl py-10 md:py-14 ${
          showOverlapBanner ? 'pb-68 sm:pb-32 md:pb-32' : ''
        }`}
        aria-labelledby="capabilities-title"
      >
        <div className="mx-auto w-full">
          <div className="flex w-full flex-col items-center text-center px-4">
            <span className="section-pill mx-auto">{pill}</span>
            <h2
              id="capabilities-title"
              className=" mx-3 sm:mx-auto my-4 w-full text-center font-[Urbanist,Poppins,system-ui,sans-serif] text-[clamp(28px,2.7vw,44px)] font-semibold leading-[1.18] tracking-[-0.015em] text-white"
            >
              {renderHeadingParts(prefix, serif, suffix)}
            </h2>
            {subtitle ? (
              <p className="mx-auto max-w-[min(760px,92vw)] text-center text-[clamp(13.5px,0.9vw,15px)] leading-[1.6] text-[#dbeaff]">
                {renderMultilineText(subtitle)}
              </p>
            ) : null}
            {subtitleTwo ? (
              <p className="mx-auto mt-3 max-w-[min(760px,92vw)] text-center text-[clamp(13.5px,0.9vw,15px)] leading-[1.6] text-[#dbeaff]">
                {renderMultilineText(subtitleTwo)}
              </p>
            ) : null}
          </div>

          <div
            className={`mx-auto mt-[clamp(32px,2.6vw,44px)] grid grid-cols-1 gap-x-[clamp(16px,1.25vw,22px)] gap-y-[clamp(18px,1.4vw,26px)] ${gridColsClass} ${cardsContainerWidthClass}`}
          >
            {cardsToRender.map((card, idx) => {
              const bgClass = cardBgMap[card.colorClass] || 'bg-[#DFF1FF]';
              const cardCtaLabel = card.moreLabel?.trim() || '';
              const contentAlign = CONTENT_ALIGN_CLASS[card.contentAlignment || 'left'];
              const ctaAlign = CTA_ALIGN_CLASS[card.ctaAlignment || 'left'];
              return (
                <article
                  key={`${card.tag || card.title}-${idx}`}
                  style={
                    card.customBgColor && card.customBgColor !== '#DFF1FF'
                      ? { backgroundColor: card.customBgColor }
                      : undefined
                  }
                  className={`group relative flex min-h-[clamp(235px,16vw,280px)] w-full flex-col rounded-2xl transition-all duration-200 hover:-translate-y-1.5 hover:shadow-[0_16px_32px_rgba(0,0,0,0.24)] ${
                    card.isWide
                      ? 'sm:col-span-2 p-[clamp(28px,2vw,36px)] pb-[clamp(24px,1.7vw,30px)]'
                      : 'p-[clamp(22px,1.7vw,30px)]'
                  } ${contentAlign} ${bgClass}`}
                >
                  <div className="flex w-full items-center justify-between gap-3">
                    {card.tag ? (
                      <span className="inline-flex items-center rounded-full bg-white/80 px-3 py-1 text-[12px] font-medium uppercase tracking-wider text-[#0A6FD8]">
                        {cleanPill(card.tag)}
                      </span>
                    ) : (
                      <span />
                    )}
                    <span
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#0B1D36] shadow-sm sm:h-10 sm:w-10 [&_img]:!h-4 [&_img]:!w-4 sm:[&_img]:!h-5 sm:[&_img]:!w-5 [&_svg]:h-4 [&_svg]:w-4 sm:[&_svg]:h-5 sm:[&_svg]:w-5"
                      aria-hidden="true"
                    >
                      {renderCardIcon(card)}
                    </span>
                  </div>
                  <h3 className="mt-4 w-full font-[Poppins,system-ui,sans-serif] text-[18px] font-medium leading-[24px] tracking-[-0.21px] text-[#000000] sm:min-h-[52px] sm:text-[21px] sm:leading-[26px]">
                    {typeof card.title === 'string'
                      ? renderMultilineText(card.title.replace(/[ \t]+/g, ' ').trim())
                      : card.title}
                  </h3>
                  <p className="mt-2 w-full font-[Poppins,system-ui,sans-serif] text-[14px] font-normal leading-[20px] text-[#666666] sm:text-[15px] sm:leading-[22px]">
                    {typeof card.description === 'string'
                      ? card.description.replace(/\s+/g, ' ').trim()
                      : card.description}
                  </p>
                  {showCardCta && cardCtaLabel && card.ctaStyle !== 'none' ? (
                    <div
                      className={`mt-auto flex w-full pt-4 ${ctaAlign} ${
                        card.isWide ? 'border-t border-[#0B1D36]/15 pt-[clamp(16px,1.2vw,20px)]' : ''
                      }`}
                    >
                      {card.ctaStyle === 'button' ? (
                        <WalstarButton
                          variant="orange"
                          href={card.href}
                          className="!min-w-0 !px-5 !py-2.5 !text-[13px]"
                          arrowWidth={15}
                          arrowHeight={18}
                        >
                          {cardCtaLabel}
                        </WalstarButton>
                      ) : (
                        <Link
                          className="inline-flex items-center gap-1.5 font-[Poppins,system-ui,sans-serif] text-[15px] font-medium leading-[15px] text-[#0b6ad8] transition-colors hover:text-[#005bb5]"
                          href={card.href}
                        >
                          {cardCtaLabel} <WwdArrowIcon />
                        </Link>
                      )}
                    </div>
                  ) : null}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {showOverlapBanner ? (
        <OverlappingCtaBanner
          title={homeSection?.overlapBannerTitle || "Have a Project in Mind? Let's Build It Together."}
          description={
            homeSection?.overlapBannerDescription ||
            "Whether you're planning an AI solution, developing custom business software, modernizing an existing application, or improving your digital growth, Walstar Technologies can help you explore the right approach. Tell us what you want to achieve. We'll discuss your requirements and the next steps."
          }
          ctaLabel={homeSection?.overlapBannerCtaLabel || 'Discuss Your Project ↗'}
          ctaHref={homeSection?.overlapBannerCtaHref || '/contact'}
        />
      ) : null}
    </>
  );
}
