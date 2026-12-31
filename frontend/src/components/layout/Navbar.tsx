'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import { createPortal } from 'react-dom';
import { WalstarButton } from '@/components/common/WalstarButton';
import { ConsultationPopupModal } from '@/components/contact/ConsultationPopupModal';
import { resolveCmsRoute } from '@/lib/cms-routes';
import { ALL_INDUSTRIES } from '@/components/industries/IndustryGrid';
import { DEFAULT_PRODUCTS } from '@/lib/default-landing';
import { getStrapiMediaUrl } from '@/lib/strapi';
import type { NavItem, NavbarData, ProductItem, SubNavItem, ServiceItem, MegaMenuCollectionItem } from '@/types/strapi';
import {
  IconAiChip,
  IconMegaphone,
  IconCodeWindow,
  IconMonitorSettings,
  IconPhone,
  IconShoppingBag,
  IconCloudShield,
  IconShieldCheck,
  IconUiDesign,
  IconTeam,
  IconStoreFront,
} from '@/components/services/ServiceGrid';

const resolveRoute = resolveCmsRoute;

export const DEFAULT_NAVBAR_LOGO =
  'https://res.cloudinary.com/dwwykeft2/image/upload/v1794482840/Logo_38ef472bf8.png';

export const DEFAULT_MEGA_MENU_IMAGE =
  'https://strapicrm.walstartechnologies.com/uploads/Ai_solutions_ece8a40772.jpg';

/** Menus with more than this many sub-items render as a mega menu. */
const MEGA_THRESHOLD = 5;
/** Small grace period so the menu doesn't flicker when the cursor crosses gaps. */
const CLOSE_DELAY_MS = 160;
const EASE = 'ease-[cubic-bezier(0.16,1,0.3,1)]';

/**
 * Shared horizontal container. Used by BOTH the <nav> and the mega menu so the
 * mega menu's left edge lines up with the logo and its right edge with the CTA button.
 */
const NAV_CONTAINER = 'mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-10';

type SubItem = NonNullable<NavItem['subItems']>[number];

/** Optional Strapi fields used by the featured card (all have fallbacks). */
type MediaLike =
  | { url?: string | null; alternativeText?: string | null }
  | null
  | undefined;
type WithFeatured = { featuredImage?: MediaLike };
type NavItemFeatured = {
  featuredImage?: MediaLike;
  featuredTitle?: string | null;
  featuredDescription?: string | null;
  featuredHref?: string | null;
};

type MegaFeatured = {
  image?: string | null;
  imageAlt?: string;
  title: string;
  description?: string | null;
  href: string;
};

const cx = (...parts: Array<string | false | null | undefined>) =>
  parts.filter(Boolean).join(' ');

/* ---------- Compact dropdown (5 or fewer sub-items) ---------- */
const COMPACT_PANEL =
  `absolute left-0 top-[calc(100%+8px)] z-[999] w-[340px] overflow-hidden rounded-3xl border border-white/15 bg-[#0a0c2b]/70 p-2.5 text-[#f3f5ff] ` +
  `shadow-[0_32px_64px_-16px_rgba(4,6,30,0.75),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-2xl backdrop-saturate-[1.8] ` +
  `transition-[opacity,transform,visibility] duration-300 ${EASE} motion-reduce:transition-none max-[1024px]:hidden ` +
  `before:absolute before:inset-x-0 before:-top-4 before:h-4 before:content-[''] ` +
  `after:pointer-events-none after:absolute after:inset-x-6 after:top-0 after:h-px after:content-[''] ` +
  `after:bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.55),transparent)]`;

const COMPACT_ITEM =
  'group/item relative flex min-w-0 items-start gap-3.5 rounded-2xl px-3.5 py-3 no-underline outline-none ' +
  'transition-colors duration-150 hover:bg-white/[0.08] focus-visible:bg-white/[0.08] focus-visible:ring-2 focus-visible:ring-[#0A76E8]';

/* ---------- Helpers ---------- */

function isRouteActive(pathname: string, href: string): boolean {
  if (!href || href === '#') return false;
  if (href === '/') return pathname === '/' || pathname === '/home';
  if (href.startsWith('/#') || href.startsWith('#') || href.startsWith('http')) {
    return false;
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

function isNavItemActive(pathname: string, item: NavItem): boolean {
  if (item.isHighlighted) return true;
  const href = resolveRoute(item.route, item.page);
  if (isRouteActive(pathname, href)) return true;
  return (item.subItems ?? []).some((sub) =>
    isRouteActive(pathname, resolveRoute(sub.route, sub.page))
  );
}

/* ---------- Sub item icon (uploaded media or ServiceGrid-style SVG) ---------- */

function resolveNavbarIcon(label: string, route?: string | null) {
  const key = (label + ' ' + (route || '')).toLowerCase();
  if (key.includes('ai') || key.includes('automation')) return <IconAiChip />;
  if (key.includes('marketing') || key.includes('growth'))
    return <IconMegaphone />;
  if (key.includes('software') || key.includes('erp'))
    return <IconCodeWindow />;
  if (key.includes('web') || key.includes('saas'))
    return <IconMonitorSettings />;
  if (key.includes('mobile') || key.includes('app')) return <IconPhone />;
  if (key.includes('ecommerce') || key.includes('shopify'))
    return <IconShoppingBag />;
  if (key.includes('cloud') || key.includes('devops'))
    return <IconCloudShield />;
  if (key.includes('cyber') || key.includes('security'))
    return <IconShieldCheck />;
  if (key.includes('ui') || key.includes('ux') || key.includes('design'))
    return <IconUiDesign />;
  if (key.includes('team') || key.includes('white-label'))
    return <IconTeam />;
  if (key.includes('amazon') || key.includes('ebc'))
    return <IconStoreFront />;
  return <IconAiChip />;
}

/**
 * Convert ServiceItem[] from Strapi to SubNavItem[] for navbar mega menu.
 * Uses service's icon, description, moreHref (or slug), and badge/tag.
 */
function servicesToSubNavItems(services: ServiceItem[]): (SubNavItem & WithFeatured)[] {
  return services.map((svc) => ({
    label: svc.title,
    description: svc.description?.split('\n')[0]?.slice(0, 120) || '',
    route: svc.moreHref?.trim() || `/services/${encodeURIComponent(svc.slug)}`,
    page: null,
    badge: null,
    openInNewTab: false,
    icon: svc.iconImage ?? null,
    featuredImage: svc.megaMenuImage ?? svc.image ?? null,
  }));
}

function productsToSubNavItems(products?: ProductItem[]): (SubNavItem & WithFeatured)[] {
  const list = products && products.length > 0 ? products : DEFAULT_PRODUCTS;
  return list.map((prod) => ({
    label: prod.name,
    description: prod.tagline || prod.description?.split('\n')[0]?.slice(0, 120) || '',
    route: prod.slug ? `/products/${prod.slug}` : '#',
    page: null,
    badge: null,
    openInNewTab: false,
    icon: prod.iconImage ?? prod.image ?? null,
    featuredImage: prod.megaMenuImage ?? prod.image ?? null,
  }));
}

function SubItemIcon({
  sub,
  active,
  darkBg = false,
}: {
  sub: SubNavItem;
  active: boolean;
  darkBg?: boolean;
}) {
  const iconUrl = getStrapiMediaUrl(sub.icon?.url);
  const colorClass = darkBg ? 'text-white' : 'text-[#001930]';
  const borderClass = active
    ? 'border-[#F4691F]'
    : darkBg
      ? 'border-white/25'
      : 'border-white/80';
  const bgClass = darkBg ? 'bg-[#001a33]' : 'bg-white';
  const tile = cx(
    'grid h-11 w-11 flex-none place-items-center rounded-full border p-2',
    colorClass,
    borderClass,
    bgClass,
    'transition-colors duration-200 [&_svg]:h-full [&_svg]:w-full',
  );

  if (iconUrl) {
    return (
      <span className={tile}>
        <Image
          src={iconUrl}
          alt={sub.label}
          width={28}
          height={28}
          className={cx(
            'h-full w-full object-contain',
            darkBg
              ? 'brightness-0 invert'
              : '[filter:brightness(0)_saturate(100%)_invert(8%)_sepia(45%)_saturate(2500%)_hue-rotate(192deg)_brightness(92%)_contrast(105%)]'
          )}
        />
      </span>
    );
  }

  const icon = resolveNavbarIcon(sub.label, sub.route);
  return <span className={tile}>{icon}</span>;
}

function DefaultWalstarLogoSvg() {
  return (
    <span className="inline-flex flex-col items-start leading-none">
      <svg
        width="156"
        height="32"
        viewBox="0 0 184 38"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="block h-8 w-auto"
      >
        {/* Blue geometric WAL */}
        <path
          d="M3 7H10.5L13.5 22L17.5 8H23.5L27.5 22L30.5 7H38L32.2 30H24.6L20.5 16.5L16.4 30H8.8L3 7Z"
          fill="#0A76E8"
        />
        <path
          d="M41.5 30L50 7H58.2L66.8 30H59L57.2 24.8H51L49.2 30H41.5ZM52.4 19.6H55.8L54.1 14L52.4 19.6Z"
          fill="#0A76E8"
        />
        <path d="M70 7H77.4V23.5H87V30H70V7Z" fill="#0A76E8" />

        {/* Origami Orange Star */}
        <polygon points="94,2 103,14 94,24" fill="#F4691F" />
        <polygon points="103,14 118,10 104,20" fill="#FF7B33" />
        <polygon points="106,21 116,35 104,29" fill="#F4691F" />

        {/* White R accent completing WALST★R look cleanly on dark hero */}
        <text
          x="122"
          y="29"
          fill="#FFFFFF"
          fontFamily="Poppins, system-ui, sans-serif"
          fontWeight="700"
          fontSize="26"
          letterSpacing="0.04em"
        >
          R
        </text>
      </svg>
      <small className="mt-0.5 text-[9px] font-semibold tracking-[0.28em] text-white/80">
        TECHNOLOGIES
      </small>
    </span>
  );
}

function ChevronDownIcon({ rotated }: { rotated: boolean }) {
  return (
    <svg
      width="11"
      height="11"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{
        transform: rotated ? 'rotate(180deg)' : 'rotate(0deg)',
        transition: 'transform 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      <path
        d="M4 6L8 10L12 6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowRightIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M3 8H13M9 4L13 8L9 12"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function HamburgerIcon({ isOpen }: { isOpen: boolean }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5 shrink-0"
      aria-hidden="true"
    >
      {isOpen ? (
        <>
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </>
      ) : (
        <>
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </>
      )}
    </svg>
  );
}

function PathnameTracker({ onChange }: { onChange: (value: string) => void }) {
  const pathname = usePathname();
  useEffect(() => {
    onChange(pathname);
  }, [pathname, onChange]);
  return null;
}

/* =====================================================================
 * MEGA PANEL — left: heading + link list, right: featured image card
 *
 * Width: the panel sits inside the SAME container as the <nav>
 * (NAV_CONTAINER), so its edges match the logo (left) and CTA (right).
 * ===================================================================== */
function collectionToSubItems(items?: MegaMenuCollectionItem[]): SubNavItem[] {
  if (!items || items.length === 0) return [];
  return items.map((item) => ({
    label: item.title,
    description: item.description ?? null,
    route: item.route || `/${item.slug}`,
    openInNewTab: false,
    icon: item.icon ?? null,
    featuredImage:
      item.megaMenuImage ??
      item.featuredImage ??
      null,
  }));
}

function MegaPanel({
  id,
  triggerId,
  label,
  subItems,
  pathname,
  isOpen,
  top,
  featured,
  products,
  industries,
  migrations,
  onEnter,
  onLeave,
  onBlurOut,
  onKeyDown,
  onNavigate,
  darkIconBg = true,
}: {
  id: string;
  triggerId: string;
  label: string;
  subItems: SubItem[];
  pathname: string;
  isOpen: boolean;
  top: number;
  featured: MegaFeatured;
  products?: ProductItem[];
  industries?: MegaMenuCollectionItem[];
  migrations?: MegaMenuCollectionItem[];
  onEnter: () => void;
  onLeave: () => void;
  onBlurOut: (e: React.FocusEvent<HTMLDivElement>) => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLDivElement>, triggerId: string) => void;
  onNavigate: () => void;
  darkIconBg?: boolean;
}) {
  const [hovered, setHovered] = useState<number | null>(null);

  // Reset the preview whenever the panel closes
  const [activeTab, setActiveTab] = useState<MegaTabKey>('services');
  const isWhatWeDo =
    label.trim().toLowerCase() === 'what we do' ||
    label.trim().toLowerCase() === 'services';

  const tabs: {
    key: MegaTabKey;
    label: string;
    href: string;
    items: (SubNavItem & WithFeatured)[];
  }[] = [
    { key: 'services', label: 'SERVICES', href: '/services', items: subItems },
    {
      key: 'products',
      label: 'PRODUCTS',
      href: '/products',
      items: productsToSubNavItems(products),
    },
    {
      key: 'industries',
      label: 'INDUSTRIES',
      href: '/all-industries',
      items: industries && industries.length > 0 ? collectionToSubItems(industries) : industriesToSubNavItems(),
    },
    {
      key: 'migration',
      label: 'PLATFORM MIGRATION',
      href: '/all-migrations',
      items: migrations && migrations.length > 0 ? collectionToSubItems(migrations) : MIGRATION_SUB_ITEMS,
    },
  ];

  const activeItems = isWhatWeDo
    ? tabs.find((t) => t.key === activeTab)?.items ?? subItems
    : subItems;
  const activeTabLabel = isWhatWeDo
    ? tabs.find((t) => t.key === activeTab)?.label ?? label
    : label;

  useEffect(() => {
    if (!isOpen) setHovered(null);
  }, [isOpen]);

  const hoveredSub = hovered !== null ? activeItems[hovered] : activeItems[0] ?? null;
  const hoveredImage = hoveredSub
    ? getStrapiMediaUrl((hoveredSub as WithFeatured).featuredImage)
    : null;

  const card = {
    image: hoveredImage || featured.image || null,
    imageAlt: hoveredSub?.label || featured.imageAlt || featured.title,
    title: hoveredSub?.label || featured.title,
    description: hoveredSub?.description || featured.description,
    href: hoveredSub
      ? resolveRoute(hoveredSub.route, hoveredSub.page)
      : featured.href,
  };

  const twoCols = subItems.length > 6;

  return (
    // Full-width fixed layer. It never blocks clicks itself.
    <div
      style={{ top: top + 8 }}
      className="pointer-events-none fixed inset-x-0 z-[9998] max-[1024px]:hidden"
    >
      {/* Same container as the <nav>, so the edges match the logo and CTA exactly */}
      <div className={NAV_CONTAINER}>
        <div
          id={id}
          role="menu"
          aria-label={label}
          aria-hidden={!isOpen}
          onMouseEnter={onEnter}
          onMouseLeave={onLeave}
          onBlur={onBlurOut}
          onKeyDown={(e) => onKeyDown(e, triggerId)}
          className={cx(
            'relative w-full overflow-visible rounded-[22px] border border-white/15 text-[#f3f5ff]',
            'bg-[#0b0f33]/85 backdrop-blur-3xl backdrop-saturate-[1.8]',
            'shadow-[0_32px_80px_-20px_rgba(2,4,20,0.9),inset_0_1px_0_rgba(255,255,255,0.1)]',
            `transition-[opacity,transform,visibility] duration-200 ${EASE} motion-reduce:transition-none`,
            // invisible hover bridge so the menu doesn't close when crossing the gap
            "before:absolute before:inset-x-0 before:-top-4 before:h-4 before:content-['']",
            isOpen
              ? 'pointer-events-auto visible translate-y-0 opacity-100'
              : 'pointer-events-none invisible -translate-y-2 opacity-0'
          )}
        >
          <div
            className="grid gap-5 p-5 lg:grid-cols-[minmax(0,1fr)_300px] lg:p-6"
            style={{ maxHeight: `calc(100vh - ${top + 28}px)` }}
          >
            {/* ---------- LEFT: tabs (for What We Do) or heading + link list ---------- */}
            <div className="min-w-0 overflow-y-auto pr-1 [scrollbar-color:rgba(255,255,255,0.2)_transparent] [scrollbar-width:thin]">
              {isWhatWeDo ? (
                <div className="mb-4 inline-flex flex-wrap items-center gap-1.5 rounded-full border border-white/10 bg-[#05081f]/70 p-1.5">
                  {tabs.map((tab) => {
                    const selected = activeTab === tab.key;
                    return (
                      <Link
                        key={tab.key}
                        href={tab.href}
                        onMouseEnter={() => {
                          setActiveTab(tab.key);
                          setHovered(0);
                        }}
                        onFocus={() => {
                          setActiveTab(tab.key);
                          setHovered(0);
                        }}
                        onClick={onNavigate}
                        className={cx(
                          'rounded-full px-4 py-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.12em] no-underline transition-colors',
                          selected
                            ? 'bg-[#e96d01] text-white shadow-sm'
                            : 'text-[#63a9ff] hover:text-white'
                        )}
                      >
                        {tab.label}
                      </Link>
                    );
                  })}
                </div>
              ) : (
                <p className="mb-3 px-3 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-white/55">
                  {label}
                </p>
              )}

              <div
                className={cx(
                  'grid content-start gap-x-2 gap-y-0.5',
                  twoCols || isWhatWeDo ? 'grid-cols-2' : 'grid-cols-1'
                )}
              >
                {activeItems.map((sub, i) => {
                  const subHref = resolveRoute(sub.route, sub.page);
                  const subActive = isRouteActive(pathname, subHref);

                  return (
                    <Link
                      key={`${sub.label}-${sub.id ?? i}`}
                      href={subHref}
                      role="menuitem"
                      tabIndex={isOpen ? 0 : -1}
                      target={sub.openInNewTab ? '_blank' : undefined}
                      rel={sub.openInNewTab ? 'noopener noreferrer' : undefined}
                      onClick={onNavigate}
                      onMouseEnter={() => setHovered(i)}
                      onFocus={() => setHovered(i)}
                      className={cx(
                        'group/row flex items-center gap-3 rounded-xl px-3 py-2.5 no-underline outline-none transition-colors duration-150',
                        'focus-visible:ring-2 focus-visible:ring-[#0A76E8]',
                        subActive || hovered === i
                          ? 'bg-white/[0.09]'
                          : 'hover:bg-white/[0.06]'
                      )}
                    >
                      <SubItemIcon
                        sub={sub}
                        active={subActive}
                        darkBg={darkIconBg}
                      />

                      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                        <span className="flex items-center gap-2">
                          <span
                            className={cx(
                              'truncate text-[0.9375rem] font-medium transition-colors',
                              subActive ? 'text-[#ffb48a]' : 'text-white'
                            )}
                          >
                            {sub.label}
                          </span>
                          {sub.badge ? (
                            <span className="flex-none rounded-full border border-[#F4691F]/40 bg-[#F4691F]/15 px-2 py-0.5 text-[0.65rem] font-semibold text-[#ffb48a]">
                              {sub.badge}
                            </span>
                          ) : null}
                        </span>
                        {sub.description ? (
                          <span className="line-clamp-1 text-xs text-white/55">
                            {sub.description}
                          </span>
                        ) : null}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* ---------- RIGHT: featured card (updates on hover) ---------- */}
            <Link
              href={card.href}
              tabIndex={-1}
              onClick={onNavigate}
              className="group/card relative hidden aspect-square w-full self-center overflow-hidden rounded-2xl border border-white/10 bg-[#050720] no-underline outline-none lg:block"
            >
              {card.image ? (
                <Image
                  key={card.image}
                  src={card.image}
                  alt={card.imageAlt}
                  fill
                  sizes="(max-width: 1280px) 360px, 420px"
                  className="object-cover transition-transform duration-500 group-hover/card:scale-105"
                />
              ) : (
                <Image
                  key={DEFAULT_MEGA_MENU_IMAGE}
                  src={DEFAULT_MEGA_MENU_IMAGE}
                  alt={card.imageAlt || label}
                  fill
                  sizes="(max-width: 1280px) 360px, 420px"
                  className="object-cover transition-transform duration-500 group-hover/card:scale-105"
                />
              )}

              {/* readability gradient */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#03041a] via-[#03041a]/60 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 flex flex-col gap-1.5 p-5">
                <span className="inline-flex w-fit rounded-full border border-white/20 bg-white/10 px-3 py-0.5 text-[0.68rem] font-medium capitalize text-[#ffb48a] backdrop-blur-sm">
                  {activeTabLabel.toLowerCase()}
                </span>
                <span className="text-lg font-semibold leading-snug text-white">
                  {card.title}
                </span>
                {card.description ? (
                  <span className="line-clamp-3 text-sm leading-relaxed text-white/75">
                    {card.description}
                  </span>
                ) : null}
                <span className="mt-2 inline-flex items-center gap-1.5 border-t border-[#e96d01]/70 pt-2.5 text-sm font-medium text-white transition-transform group-hover/card:translate-x-0.5">
                  Explore <ArrowRightIcon size={14} />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

const MIGRATION_SUB_ITEMS: (SubNavItem & WithFeatured)[] = [
  {
    label: 'Drupal to WordPress',
    description: 'Zero-downtime, SEO-safe Drupal to WordPress migration.',
    route: '/drupal-to-wordpress',
    openInNewTab: false,
  },
  {
    label: 'Joomla to WordPress',
    description: 'Migrate Joomla sites to WordPress without losing rankings.',
    route: '/joomla-to-wordpress',
    openInNewTab: false,
  },
  {
    label: 'HubSpot to WordPress',
    description: 'Upgrade your HubSpot CMS website to WordPress.',
    route: '/hubspot-to-wordpress',
    openInNewTab: false,
  },
  {
    label: 'Squarespace to WordPress',
    description: 'Move from Squarespace to WordPress for better control.',
    route: '/squarespace-to-wordpress',
    openInNewTab: false,
  },
  {
    label: 'Magento to Shopify',
    description: 'Migrate your Magento store to Shopify without data loss.',
    route: '/magento-to-shopify',
    openInNewTab: false,
  },
  {
    label: 'BigCommerce to Shopify',
    description: 'Seamless BigCommerce to Shopify store migration.',
    route: '/bigcommerce-to-shopify',
    openInNewTab: false,
  },
];

function industriesToSubNavItems(): (SubNavItem & WithFeatured)[] {
  return ALL_INDUSTRIES.map((ind) => ({
    label: ind.name,
    description: ind.description,
    route: ind.href,
    openInNewTab: false,
    featuredImage:
      (ind as unknown as { megaMenuImage?: MediaLike }).megaMenuImage ??
      (ind.imageUrl ? { url: ind.imageUrl, alternativeText: ind.name } : null),
  }));
}

type MegaTabKey = 'services' | 'products' | 'industries' | 'migration';

/* =====================================================================
 * NAVBAR
 * ===================================================================== */
export function Navbar({
  data,
  initialPath = '',
  services,
  products,
  industries,
  migrations,
  noTopPadding = false,
}: {
  data: NavbarData;
  initialPath?: string;
  services?: ServiceItem[];
  products?: ProductItem[];
  industries?: MegaMenuCollectionItem[];
  migrations?: MegaMenuCollectionItem[];
  noTopPadding?: boolean;
}) {
  const [pathname, setPathname] = useState(initialPath);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [fetchedServices, setFetchedServices] = useState<ServiceItem[] | undefined>(services);
  const [fetchedProducts, setFetchedProducts] = useState<ProductItem[] | undefined>(products);
  const [fetchedIndustries, setFetchedIndustries] = useState<MegaMenuCollectionItem[] | undefined>(industries);
  const [fetchedMigrations, setFetchedMigrations] = useState<MegaMenuCollectionItem[] | undefined>(migrations);

  useEffect(() => {
    if (services && services.length > 0) {
      setFetchedServices(services);
    }
    const base = (process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337').replace(/\/$/, '');
    fetch(`${base}/api/services?sort=order:asc&populate[0]=image&populate[1]=iconImage&populate[2]=megaMenuImage`, { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        if (Array.isArray(json?.data) && json.data.length > 0) {
          setFetchedServices(json.data);
        }
      })
      .catch(() => {});
  }, [services]);

  useEffect(() => {
    if (products && products.length > 0) {
      setFetchedProducts(products);
    }
    const base = (process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337').replace(/\/$/, '');
    fetch(`${base}/api/products?sort=order:asc&populate[0]=image&populate[1]=iconImage&populate[2]=megaMenuImage`, { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        if (Array.isArray(json?.data) && json.data.length > 0) {
          setFetchedProducts(json.data);
        }
      })
      .catch(() => {});
  }, [products]);

  useEffect(() => {
    if (industries && industries.length > 0) {
      setFetchedIndustries(industries);
    }
    const base = (process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337').replace(/\/$/, '');
    fetch(`${base}/api/industries?sort=order:asc&populate[0]=icon&populate[1]=featuredImage&populate[2]=megaMenuImage`, { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        if (Array.isArray(json?.data) && json.data.length > 0) {
          setFetchedIndustries(json.data);
        }
      })
      .catch(() => {});
  }, [industries]);

  useEffect(() => {
    if (migrations && migrations.length > 0) {
      setFetchedMigrations(migrations);
    }
    const base = (process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337').replace(/\/$/, '');
    fetch(`${base}/api/migrations?sort=order:asc&populate[0]=icon&populate[1]=featuredImage&populate[2]=megaMenuImage`, { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        if (Array.isArray(json?.data) && json.data.length > 0) {
          setFetchedMigrations(json.data);
        }
      })
      .catch(() => {});
  }, [migrations]);
  const [openDropdownKey, setOpenDropdownKey] = useState<string | null>(null);
  const [expandedMobileKeys, setExpandedMobileKeys] = useState<Record<string, boolean>>({});
  const [prevPathname, setPrevPathname] = useState(pathname);
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const navRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const openedAtRef = useRef<number>(0);
  const [navBottom, setNavBottom] = useState(72);

  const measureNav = useCallback(() => {
    const bottom = navRef.current?.getBoundingClientRect().bottom;
    if (typeof bottom === 'number') setNavBottom(Math.round(bottom));
  }, []);

  const cancelClose = useCallback(() => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }, []);

  const openMenu = useCallback(
    (key: string) => {
      cancelClose();
      measureNav();
      openedAtRef.current = Date.now();
      setOpenDropdownKey(key);
    },
    [cancelClose, measureNav]
  );

  const scheduleClose = useCallback(
    (key: string) => {
      cancelClose();
      closeTimer.current = setTimeout(() => {
        setOpenDropdownKey((prev) => (prev === key ? null : prev));
      }, CLOSE_DELAY_MS);
    },
    [cancelClose]
  );

  useEffect(() => cancelClose, [cancelClose]);

  const [consultationModalOpen, setConsultationModalOpen] = useState(false);

  // Keep the panel glued to the nav while scrolling / resizing
  useEffect(() => {
    if (!openDropdownKey) return;
    window.addEventListener('scroll', measureNav, { passive: true });
    window.addEventListener('resize', measureNav);
    return () => {
      window.removeEventListener('scroll', measureNav);
      window.removeEventListener('resize', measureNav);
    };
  }, [openDropdownKey, measureNav]);

  const handleMenuKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>, triggerId: string) => {
      const items = Array.from(
        e.currentTarget.querySelectorAll<HTMLElement>('[role="menuitem"]')
      );
      const current = items.indexOf(document.activeElement as HTMLElement);
      const move = (next: number) => {
        e.preventDefault();
        items[(next + items.length) % items.length]?.focus();
      };
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') move(current + 1);
      else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') move(current - 1);
      else if (e.key === 'Home') move(0);
      else if (e.key === 'End') move(items.length - 1);
      else if (e.key === 'Escape') {
        setOpenDropdownKey(null);
        document.getElementById(triggerId)?.focus();
      }
    },
    []
  );

  const focusMenuItem = useCallback((panelId: string, which: 'first' | 'last') => {
    requestAnimationFrame(() => {
      const items = document.querySelectorAll<HTMLElement>(`#${panelId} [role="menuitem"]`);
      (which === 'first' ? items[0] : items[items.length - 1])?.focus();
    });
  }, []);

  // Close mobile drawer and dropdowns automatically on route navigation
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setMobileOpen(false);
    setOpenDropdownKey(null);
  }

  const logoImgUrl = getStrapiMediaUrl(data.logoImage?.url) || DEFAULT_NAVBAR_LOGO;
  const logoHref = data.logoHref?.trim() || '/';
  const ctaHref = data.ctaRoute?.trim() || '/contact';
  const showCta = data.ctaShow !== false && Boolean(data.ctaLabel?.trim());

  const toggleMobileSub = useCallback((key: string) => {
    setExpandedMobileKeys((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  }, []);

  const [scrolled, setScrolled] = useState(false);

  // Track scroll position for sticky frosted-glass navbar and keep mega menu aligned
  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      const next = window.scrollY > 24;
      setScrolled((prev) => (prev !== next ? next : prev));
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        if (navRef.current) {
          setNavBottom(Math.round(navRef.current.getBoundingClientRect().bottom));
        }
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  // Lock body/html scroll when mobile menu is open
  useEffect(() => {
    if (!mobileOpen) return;

    const originalBodyOverflow = document.body.style.overflow;
    const originalHtmlOverflow = document.documentElement.style.overflow;
    const originalBodyTouchAction = document.body.style.touchAction;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    document.body.style.touchAction = 'none';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }
    document.body.classList.add('walstar-scroll-locked');
    document.documentElement.classList.add('walstar-scroll-locked');

    return () => {
      document.body.style.overflow = originalBodyOverflow;
      document.documentElement.style.overflow = originalHtmlOverflow;
      document.body.style.touchAction = originalBodyTouchAction;
      document.body.style.paddingRight = '';
      document.body.classList.remove('walstar-scroll-locked');
      document.documentElement.classList.remove('walstar-scroll-locked');
    };
  }, [mobileOpen]);

  // Handle escape key, outside click, and desktop resize
  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      const target = event.target as Node;
      const insideNav = navRef.current?.contains(target);
      const insidePanel = (target as HTMLElement | null)?.closest?.('[id^="wm-panel-"]');
      if (!insideNav && !insidePanel) {
        setOpenDropdownKey(null);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpenDropdownKey(null);
        setMobileOpen(false);
      }
    }
    function handleResize() {
      if (window.innerWidth >= 1025 && mobileOpen) {
        setMobileOpen(false);
      }
    }

    document.addEventListener('mousedown', handleOutsideClick);
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [mobileOpen]);

  const navBarContent = (
    <div
      className={cx(
        `w-full transition-all duration-300 ${EASE}`,
        scrolled
          ? 'fixed inset-x-0 top-0 z-[9999] border-b border-white/15 bg-[#080a26]/75 shadow-[0_4px_16px_-4px_rgba(2,3,20,0.25)] backdrop-blur-3xl backdrop-saturate-[2]'
          : 'relative z-[980]'
      )}
    >
      <nav
        ref={navRef}
        className={cx(
          'flex items-center justify-between gap-4',
          NAV_CONTAINER,
          scrolled
            ? 'min-h-[58px] py-2 pt-2'
            : noTopPadding
              ? 'min-h-[68px] py-3'
              : 'min-h-[76px] py-3 pt-3 md:pt-8'
        )}
        aria-label={data.name || 'Primary navigation'}
      >
        <Suspense fallback={null}>
          <PathnameTracker onChange={setPathname} />
        </Suspense>

        <Link
          className="flex shrink-0 items-center no-underline"
          href={logoHref}
          aria-label={data.logoImage?.alternativeText || 'Walstar Technologies'}
        >
          {logoImgUrl ? (
            <Image
              src={logoImgUrl}
              alt={data.logoImage?.alternativeText || 'Walstar Technologies'}
              width={data.logoImage?.width || 210}
              height={data.logoImage?.height || 71}
              loading="eager"
              className="h-10 w-auto object-contain sm:h-11"
            />
          ) : (
            <DefaultWalstarLogoSvg />
          )}
        </Link>

        {/* ---------- Desktop items ---------- */}
        <ul className="m-0 hidden list-none items-center gap-1 p-0 min-[1025px]:flex lg:gap-2 xl:gap-5">
          {(data.items ?? [])
            .filter((item) => {
              const lbl = item.label?.trim().toLowerCase();
              return lbl !== 'products' && lbl !== 'industries';
            })
            .map((item, idx) => {
            const itemKey = `${item.label}-${item.id ?? idx}`;
            const itemHref = resolveRoute(item.route, item.page);
            const isServicesItem =
              item.label?.trim().toLowerCase() === 'services' ||
              item.label?.trim().toLowerCase() === 'what we do';
            const displayLabel = isServicesItem ? 'What We Do' : item.label;
            const isProductsItem = item.label?.trim().toLowerCase() === 'products';
            const subItems = isServicesItem && (fetchedServices?.length || services?.length)
              ? servicesToSubNavItems(fetchedServices || services || [])
              : isProductsItem
                ? productsToSubNavItems(fetchedProducts || products)
                : item.subItems ?? [];
            const hasDropdown = Boolean(item.hasDropdown || subItems.length > 0);
            const active =
              isNavItemActive(pathname, item) ||
              subItems.some((sub) =>
                isRouteActive(pathname, resolveRoute(sub.route, sub.page))
              );
            const isOpen = openDropdownKey === itemKey;
            const isMega = subItems.length > MEGA_THRESHOLD;
            const hasPanel = hasDropdown && subItems.length > 0;
            const panelId = `wm-panel-${idx}`;
            const triggerId = `wm-trigger-${idx}`;
            const liId = `wm-li-${idx}`;

            return (
              <li
                id={liId}
                key={itemKey}
                className="relative flex items-center"
                onMouseEnter={() => {
                  if (hasPanel) openMenu(itemKey);
                }}
                onMouseLeave={() => {
                  if (hasPanel) scheduleClose(itemKey);
                }}
                onBlur={(e) => {
                  if (!hasPanel) return;
                  const next = e.relatedTarget as Node | null;
                  if (
                    !e.currentTarget.contains(next) &&
                    !document.getElementById(panelId)?.contains(next)
                  ) {
                    setOpenDropdownKey((prev) => (prev === itemKey ? null : prev));
                  }
                }}
              >
                <div className="flex items-center gap-1">
                  <Link
                    href={itemHref}
                    target={item.openInNewTab ? '_blank' : undefined}
                    rel={item.openInNewTab ? 'noopener noreferrer' : undefined}
                    className={cx(
                      'whitespace-nowrap px-2 py-1 text-[0.9375rem] font-medium no-underline transition-colors',
                      active ? 'text-[#E96D01]' : 'text-white/80 hover:text-white'
                    )}
                    onClick={() => setOpenDropdownKey(null)}
                  >
                    {displayLabel}
                  </Link>
                  {hasDropdown ? (
                    <button
                      id={triggerId}
                      type="button"
                      className={cx(
                        'grid h-6 w-6 place-items-center rounded-md transition hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A76E8]',
                        active ? 'text-white' : 'text-white/75'
                      )}
                      aria-expanded={isOpen}
                      aria-haspopup="menu"
                      aria-controls={hasPanel ? panelId : undefined}
                      aria-label={`Toggle ${item.label} submenu`}
                      onClick={() => {
                        cancelClose();
                        measureNav();
                        setOpenDropdownKey((prev) => {
                          if (prev === itemKey && Date.now() - openedAtRef.current > 350) {
                            return null;
                          }
                          return itemKey;
                        });
                      }}
                      onKeyDown={(e) => {
                        if (!hasPanel) return;
                        if (e.key === 'ArrowDown') {
                          e.preventDefault();
                          openMenu(itemKey);
                          focusMenuItem(panelId, 'first');
                        } else if (e.key === 'ArrowUp') {
                          e.preventDefault();
                          openMenu(itemKey);
                          focusMenuItem(panelId, 'last');
                        }
                      }}
                    >
                      <ChevronDownIcon rotated={isOpen} />
                    </button>
                  ) : null}
                </div>

                {/* Compact glass dropdown. Mega menus render in a portal below. */}
                {hasPanel && !isMega ? (
                  <div
                    id={panelId}
                    role="menu"
                    aria-label={item.label}
                    aria-hidden={!isOpen}
                    className={cx(
                      COMPACT_PANEL,
                      isOpen
                        ? 'visible translate-y-0 opacity-100'
                        : 'pointer-events-none invisible -translate-y-2 opacity-0'
                    )}
                    onKeyDown={(e) => handleMenuKeyDown(e, triggerId)}
                  >
                    <div className="grid grid-cols-1 gap-1">
                      {subItems.map((sub, subIdx) => {
                        const subHref = resolveRoute(sub.route, sub.page);
                        const subActive = isRouteActive(pathname, subHref);

                        return (
                          <Link
                            key={`${sub.label}-${sub.id ?? subIdx}`}
                            href={subHref}
                            role="menuitem"
                            tabIndex={isOpen ? 0 : -1}
                            target={sub.openInNewTab ? '_blank' : undefined}
                            rel={sub.openInNewTab ? 'noopener noreferrer' : undefined}
                            className={COMPACT_ITEM}
                            onClick={() => setOpenDropdownKey(null)}
                          >
                            <SubItemIcon sub={sub} active={subActive} darkBg={data?.megaMenuIconTheme !== 'light'} />

                            <span className="flex min-w-0 flex-1 flex-col gap-[3px]">
                              <span className="flex items-center gap-2">
                                <span
                                  className={cx(
                                    'break-words text-[0.9375rem] font-semibold leading-snug',
                                    subActive ? 'text-[#ffb48a]' : 'text-white'
                                  )}
                                >
                                  {sub.label}
                                </span>
                                {sub.badge ? (
                                  <span className="flex-none rounded-full border border-[#F4691F]/45 bg-[#F4691F]/20 px-2 py-0.5 text-[0.6875rem] font-semibold text-[#ffd9c4]">
                                    {sub.badge}
                                  </span>
                                ) : null}
                              </span>
                              {sub.description ? (
                                <span className="break-words text-[0.8125rem] leading-normal text-[#e2e6ff]/60">
                                  {sub.description}
                                </span>
                              ) : null}
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                ) : null}
              </li>
            );
          })}
        </ul>

        {/* ---------- Right side: mobile toggle + CTA ---------- */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            className={cx(
              'inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-sm font-medium text-white backdrop-blur-md transition hover:bg-white/20 min-[1025px]:hidden',
              mobileOpen && 'bg-white/20'
            )}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            <HamburgerIcon isOpen={mobileOpen} />
            <span>{mobileOpen ? 'Close' : 'Menu'}</span>
          </button>

          {showCta ? (
            <WalstarButton
              type="button"
              variant="orange"
              className={cx(
                '!hidden md:!inline-flex',
                scrolled
                  ? '!px-3 !py-1.5 !text-xs !min-h-auto !min-w-[100px]'
                  : '',
              )}
              onClick={() => setConsultationModalOpen(true)}
            >
              {data.ctaLabel}
            </WalstarButton>
          ) : null}
        </div>

        {/* ---------- Mega menu panels (portal) ---------- */}
        {mounted
          ? createPortal(
              <>
                {(data.items ?? []).map((item, idx) => {
                  const isServicesItem =
              item.label?.trim().toLowerCase() === 'services' ||
              item.label?.trim().toLowerCase() === 'what we do';
                  const isProductsItem = item.label?.trim().toLowerCase() === 'products';
                  const subItems = isServicesItem && (fetchedServices?.length || services?.length)
                    ? servicesToSubNavItems(fetchedServices || services || [])
                    : isProductsItem
                      ? productsToSubNavItems(fetchedProducts || products)
                      : item.subItems ?? [];
                  if (subItems.length <= MEGA_THRESHOLD) return null;
                  const itemKey = `${item.label}-${item.id ?? idx}`;
                  const triggerId = `wm-trigger-${idx}`;
                  const liId = `wm-li-${idx}`;
                  const panelId = `wm-panel-${idx}`;

                  // Optional Strapi fields for the featured card (all have fallbacks)
                  const f = item as typeof item & NavItemFeatured;
                  const featured: MegaFeatured = {
                    image: getStrapiMediaUrl(f.featuredImage) || null,
                    imageAlt: f.featuredImage?.alternativeText || item.label,
                    title: f.featuredTitle?.trim() || item.label,
                    description:
                      f.featuredDescription?.trim() ||
                      subItems[0]?.description ||
                      null,
                    href:
                      f.featuredHref?.trim() ||
                      resolveRoute(item.route, item.page),
                  };

                  return (
                    <MegaPanel
                      key={`mega-${itemKey}`}
                      id={panelId}
                      triggerId={triggerId}
                      label={item.label}
                      subItems={subItems}
                      products={fetchedProducts}
                      industries={fetchedIndustries}
                      migrations={fetchedMigrations}
                      pathname={pathname}
                      isOpen={openDropdownKey === itemKey}
                      top={navBottom}
                      featured={featured}
                      onEnter={() => openMenu(itemKey)}
                      onLeave={() => scheduleClose(itemKey)}
                      onBlurOut={(e) => {
                        const next = e.relatedTarget as Node | null;
                        if (
                          !e.currentTarget.contains(next) &&
                          !document.getElementById(liId)?.contains(next)
                        ) {
                          setOpenDropdownKey((prev) => (prev === itemKey ? null : prev));
                        }
                      }}
                      onKeyDown={handleMenuKeyDown}
                      onNavigate={() => setOpenDropdownKey(null)}
                      darkIconBg={data?.megaMenuIconTheme !== 'light'}
                    />
                  );
                })}
              </>,
              document.body
            )
          : null}

        {/* ---------- Mobile drawer (portal) ---------- */}
        {mounted && typeof document !== 'undefined'
          ? createPortal(
              <>
                <div
                  className={cx(
                    `fixed inset-0 z-[1040] bg-[#03041a]/65 backdrop-blur-sm transition-opacity duration-300 ${EASE} min-[1025px]:hidden`,
                    mobileOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
                  )}
                  onClick={() => setMobileOpen(false)}
                  onTouchMove={(e) => e.preventDefault()}
                  aria-hidden="true"
                />

                <aside
                  className={cx(
                    `fixed inset-y-0 right-0 z-[1050] flex w-full max-w-[380px] flex-col overflow-hidden border-l border-white/15 bg-[#080a26]/90 text-[#f3f5ff] backdrop-blur-2xl backdrop-saturate-[1.8] transition-[transform,visibility] duration-300 ${EASE} min-[1025px]:hidden`,
                    mobileOpen
                      ? 'visible translate-x-0 shadow-[-24px_0_64px_rgba(2,3,20,0.85)]'
                      : 'pointer-events-none invisible translate-x-full shadow-none'
                  )}
                  role="dialog"
                  aria-modal="true"
                  aria-hidden={!mobileOpen}
                  aria-label="Mobile Navigation Drawer"
                >
                  {/* subtle aurora accent */}
                  <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
                    <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#0A76E8]/25 blur-[90px]" />
                    <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[#F4691F]/20 blur-[90px]" />
                  </div>

                  <div className="relative flex items-center justify-between border-b border-white/10 px-5 py-4">
                    <Link
                      className="walstar-brand-link"
                      href={logoHref}
                      aria-label={data.logoImage?.alternativeText || 'Walstar Technologies'}
                      onClick={() => setMobileOpen(false)}
                    >
                      {logoImgUrl ? (
                        <Image
                          src={logoImgUrl}
                          alt={data.logoImage?.alternativeText || 'Walstar Technologies'}
                          width={data.logoImage?.width || 150}
                          height={data.logoImage?.height || 51}
                          loading="eager"
                          className="h-9 w-auto object-contain"
                        />
                      ) : (
                        <DefaultWalstarLogoSvg />
                      )}
                    </Link>

                    <button
                      type="button"
                      className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/[0.06] text-white/80 transition hover:border-white/30 hover:bg-white/15 hover:text-white"
                      aria-label="Close navigation menu"
                      onClick={() => setMobileOpen(false)}
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                      </svg>
                    </button>
                  </div>

                  <div className="relative flex-1 overflow-y-auto px-4 py-5 [scrollbar-color:rgba(255,255,255,0.2)_transparent] [scrollbar-width:thin]">
                    <nav className="flex flex-col gap-1.5" aria-label="Mobile menu navigation">
                      {(data.items ?? []).map((item, idx) => {
                        const itemKey = `${item.label}-${item.id ?? idx}`;
                        const itemHref = resolveRoute(item.route, item.page);
                        const isServicesItem =
              item.label?.trim().toLowerCase() === 'services' ||
              item.label?.trim().toLowerCase() === 'what we do';
                        const isProductsItem = item.label?.trim().toLowerCase() === 'products';
                        const subItems = isServicesItem && (fetchedServices?.length || services?.length)
                          ? servicesToSubNavItems(fetchedServices || services || [])
                          : isProductsItem
                            ? productsToSubNavItems(fetchedProducts || products)
                            : item.subItems ?? [];
                        const hasDropdown = Boolean(item.hasDropdown || subItems.length > 0);
                        const active =
                          isNavItemActive(pathname, item) ||
                          subItems.some((sub) =>
                            isRouteActive(pathname, resolveRoute(sub.route, sub.page))
                          );
                        const isSubOpen = Boolean(expandedMobileKeys[itemKey]);

                        return (
                          <div
                            key={`m-item-${itemKey}`}
                            className={cx(
                              'rounded-2xl border transition-colors duration-200',
                              active
                                ? 'border-[#0A76E8]/35 bg-[#0A76E8]/10'
                                : 'border-transparent bg-white/[0.02] hover:bg-white/[0.05]'
                            )}
                          >
                            <div className="flex items-center justify-between gap-2 px-3.5 py-2.5">
                              <Link
                                href={itemHref}
                                target={item.openInNewTab ? '_blank' : undefined}
                                rel={item.openInNewTab ? 'noopener noreferrer' : undefined}
                                className={cx(
                                  'flex flex-1 items-center gap-2.5 text-[0.95rem] font-medium no-underline transition-colors',
                                  active ? 'text-white' : 'text-white/85 hover:text-white'
                                )}
                                onClick={() => setMobileOpen(false)}
                              >
                                <span>{item.label}</span>
                                {item.isHighlighted ? (
                                  <span className="h-1.5 w-1.5 rounded-full bg-[#F4691F]" />
                                ) : null}
                              </Link>

                              {hasDropdown ? (
                                <button
                                  type="button"
                                  className={cx(
                                    'grid h-8 w-8 place-items-center rounded-xl border transition-colors',
                                    isSubOpen
                                      ? 'border-[#0A76E8]/50 bg-[#0A76E8]/20 text-white'
                                      : 'border-white/10 bg-white/[0.05] text-white/70 hover:bg-white/10 hover:text-white'
                                  )}
                                  aria-expanded={isSubOpen}
                                  aria-label={`Toggle ${item.label} submenu`}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    toggleMobileSub(itemKey);
                                  }}
                                >
                                  <ChevronDownIcon rotated={isSubOpen} />
                                </button>
                              ) : null}
                            </div>

                            {hasDropdown && subItems.length > 0 && isSubOpen ? (
                              <div className="flex flex-col gap-1 border-t border-white/10 px-2.5 py-2.5">
                                {subItems.map((sub, subIdx) => {
                                  const subHref = resolveRoute(sub.route, sub.page);
                                  const subActive = isRouteActive(pathname, subHref);

                                  return (
                                    <Link
                                      key={`m-sub-${sub.label}-${sub.id ?? subIdx}`}
                                      href={subHref}
                                      target={sub.openInNewTab ? '_blank' : undefined}
                                      rel={sub.openInNewTab ? 'noopener noreferrer' : undefined}
                                      className={cx(
                                        'group/item flex items-center gap-3 rounded-xl px-2.5 py-2 no-underline transition-colors',
                                        subActive
                                          ? 'bg-white/[0.1] text-white'
                                          : 'text-white/80 hover:bg-white/[0.07] hover:text-white'
                                      )}
                                      onClick={() => setMobileOpen(false)}
                                    >
                                      <SubItemIcon sub={sub} active={subActive} darkBg={data?.megaMenuIconTheme !== 'light'} />

                                      <div className="flex min-w-0 flex-1 flex-col">
                                        <div className="flex items-center gap-2">
                                          <span className="truncate text-[0.875rem] font-medium text-white">
                                            {sub.label}
                                          </span>
                                          {sub.badge ? (
                                            <span className="flex-none rounded-full border border-[#F4691F]/45 bg-[#F4691F]/20 px-1.5 py-0.5 text-[0.625rem] font-semibold text-[#ffd9c4]">
                                              {sub.badge}
                                            </span>
                                          ) : null}
                                        </div>
                                        {sub.description ? (
                                          <span className="line-clamp-1 text-[0.75rem] text-[#e2e6ff]/55">
                                            {sub.description}
                                          </span>
                                        ) : null}
                                      </div>
                                      <span
                                        className="text-xs text-white/40 transition-transform group-hover/item:translate-x-0.5 group-hover/item:text-white/80"
                                        aria-hidden="true"
                                      >
                                        →
                                      </span>
                                    </Link>
                                  );
                                })}
                              </div>
                            ) : null}
                          </div>
                        );
                      })}
                    </nav>
                  </div>

                  {showCta ? (
                    <div className="relative border-t border-white/10 bg-[#06081d]/80 px-5 py-4">
                      <WalstarButton
                        type="button"
                        variant="orange"
                        className="w-full justify-center"
                        onClick={() => {
                          setMobileOpen(false);
                          setConsultationModalOpen(true);
                        }}
                      >
                        {data.ctaLabel}
                      </WalstarButton>
                    </div>
                  ) : null}
                </aside>
              </>,
              document.body
            )
          : null}
      </nav>
      <ConsultationPopupModal
        isOpen={consultationModalOpen}
        onClose={() => setConsultationModalOpen(false)}
        source="navbar-free-consultation"
      />
    </div>
  );

  return (
    <>
      {scrolled ? <div className="h-[60px] w-full" aria-hidden="true" /> : null}
      {scrolled && mounted && typeof document !== 'undefined'
        ? createPortal(navBarContent, document.body)
        : navBarContent}
    </>
  );
}
