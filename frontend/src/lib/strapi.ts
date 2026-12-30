import {
  DEFAULT_FOOTER,
  DEFAULT_LANDING_DATA,
  DEFAULT_NAVBAR,
  getDefaultPageBySlug,
} from '@/lib/default-landing';
import type {
  CaseStudyItem,
  FooterData,
  HeroSection,
  LandingPayload,
  NavbarData,
  PageItem,
  ProductItem,
  SeoMetadata,
  ServiceItem,
  SiteSetting,
  StrapiHealthStatus,
  StrapiResponse,
} from '@/types/strapi';

const DEFAULT_PUBLIC_URL = 'https://walstar-technologies-ai-website.onrender.com';
const DEFAULT_SERVER_URL = 'https://walstar-technologies-ai-website.onrender.com';

export const STRAPI_IMAGE_PLACEHOLDER =
  'https://strapicrm.walstartechnologies.com/uploads/placeholder_f03d9a6f2e.png';

export function getStrapiPublicUrl(): string {
  return (process.env.NEXT_PUBLIC_STRAPI_URL || DEFAULT_PUBLIC_URL).replace(/\/+$/, '');
}

export function getStrapiBaseUrl(): string {
  if (typeof window === 'undefined') {
    return (
      process.env.STRAPI_URL ||
      process.env.NEXT_PUBLIC_STRAPI_URL ||
      DEFAULT_SERVER_URL
    ).replace(/\/+$/, '');
  }

  return getStrapiPublicUrl();
}

export function getStrapiMediaUrl(url?: unknown): string | null {
  if (!url) return null;
  let resolvedUrl: string | null = null;
  if (typeof url === 'string') {
    resolvedUrl = url.trim();
  } else if (typeof url === 'object') {
    const media = url as {
      url?: unknown;
      data?: unknown;
      attributes?: unknown;
    };
    if (typeof media.url === 'string') {
      resolvedUrl = media.url.trim();
    } else if (media.data) {
      return getStrapiMediaUrl(media.data);
    } else if (media.attributes) {
      return getStrapiMediaUrl(media.attributes);
    }
  }
  if (!resolvedUrl) return null;
  if (
    resolvedUrl.startsWith('http://') ||
    resolvedUrl.startsWith('https://') ||
    resolvedUrl.startsWith('data:') ||
    resolvedUrl.startsWith('blob:')
  ) {
    return resolvedUrl;
  }
  if (
    resolvedUrl.startsWith('/images/') ||
    resolvedUrl.startsWith('/icons/') ||
    resolvedUrl.startsWith('/logos/') ||
    resolvedUrl.startsWith('/favicon')
  ) {
    return resolvedUrl;
  }
  // Local frontend public assets (e.g. /walstar-star.gif, /about.gif) not under Strapi /uploads/
  if (resolvedUrl.startsWith('/') && !resolvedUrl.startsWith('/uploads/')) {
    return resolvedUrl;
  }
  return `${getStrapiPublicUrl()}${resolvedUrl.startsWith('/') ? '' : '/'}${resolvedUrl}`;
}

export function getStrapiTimeoutMs(): number {
  const configured = Number(process.env.STRAPI_TIMEOUT_MS);
  if (Number.isFinite(configured) && configured > 0) {
    return configured;
  }

  // Local Strapi often still talks to a remote DB, so keep a generous timeout.
  const baseUrl = getStrapiBaseUrl();
  const isLocal =
    baseUrl.includes('localhost') || baseUrl.includes('127.0.0.1');
  return isLocal ? 30000 : 25000;
}

export class StrapiHttpError extends Error {
  status: number;
  statusText: string;

  constructor(status: number, statusText: string, message: string) {
    super(message);
    this.name = 'StrapiHttpError';
    this.status = status;
    this.statusText = statusText;
  }
}

const STRAPI_REVALIDATE_SECONDS = 30;

type StrapiFetchInit = RequestInit & {
  next?: {
    revalidate?: number | false;
    tags?: string[];
  };
};

export async function fetchStrapi<T>(
  path: string,
  init: StrapiFetchInit = {}
): Promise<T> {
  const baseUrl = getStrapiBaseUrl();
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const headers = new Headers(init.headers);

  if (!headers.has('Accept')) {
    headers.set('Accept', 'application/json');
  }

  if (
    typeof window === 'undefined' &&
    process.env.STRAPI_API_TOKEN &&
    !headers.has('Authorization')
  ) {
    headers.set('Authorization', `Bearer ${process.env.STRAPI_API_TOKEN}`);
  }

  const response = await fetch(`${baseUrl}${normalizedPath}`, {
    ...init,
    headers,
  });

  if (!response.ok) {
    const bodyText = await response.text().catch(() => '');
    throw new StrapiHttpError(
      response.status,
      response.statusText,
      `Strapi API error (${response.status} ${response.statusText}): ${bodyText || normalizedPath}`
    );
  }

  return (await response.json()) as T;
}

function mergeSiteSetting(partial?: Partial<SiteSetting> | null): SiteSetting {
  return {
    ...DEFAULT_LANDING_DATA.siteSetting,
    ...(partial ?? {}),
    navLinks: partial?.navLinks?.length
      ? partial.navLinks
      : DEFAULT_LANDING_DATA.siteSetting.navLinks,
    socialLinks: partial?.socialLinks?.length
      ? partial.socialLinks
      : DEFAULT_LANDING_DATA.siteSetting.socialLinks,
    footerPrimaryLinks: partial?.footerPrimaryLinks?.length
      ? partial.footerPrimaryLinks
      : DEFAULT_LANDING_DATA.siteSetting.footerPrimaryLinks,
    footerSecondaryLinks: partial?.footerSecondaryLinks?.length
      ? partial.footerSecondaryLinks
      : DEFAULT_LANDING_DATA.siteSetting.footerSecondaryLinks,
  };
}

function resolvePageSections(
  page: PageItem,
  fallbackPage: PageItem
): PageItem['sections'] {
  const incoming = Array.isArray(page.sections) ? page.sections : null;
  if (incoming && incoming.length > 0) {
    return incoming;
  }
  return fallbackPage.sections ?? [];
}

const LEGACY_SERVICES_NAV_ROUTES = new Set([
  '/services/ai-solutions-business-automation',
  '/service-1',
]);

function normalizeNavbarData(navbar: NavbarData): NavbarData {
  if (!Array.isArray(navbar.items)) return navbar;
  return {
    ...navbar,
    items: navbar.items.map((item) => {
      const isServicesTab = item.label?.trim().toLowerCase() === 'services';
      const currentRoute = item.route?.trim() || '';
      if (isServicesTab && (!currentRoute || LEGACY_SERVICES_NAV_ROUTES.has(currentRoute))) {
        return {
          ...item,
          route: '/services',
        };
      }
      return item;
    }),
  };
}

function normalizeLandingPayload(
  payload: Partial<LandingPayload>,
  fallbackPage: PageItem
): LandingPayload {
  const page = payload.page
    ? {
        ...payload.page,
        sections: resolvePageSections(payload.page, fallbackPage),
      }
    : fallbackPage;

  return {
    navbar: normalizeNavbarData(payload.navbar ?? payload.page?.navbar ?? DEFAULT_NAVBAR),
    footer: payload.footer ?? payload.page?.footer ?? DEFAULT_FOOTER,
    siteSetting: mergeSiteSetting(payload.siteSetting),
    page,
    services: payload.services?.length
      ? payload.services
      : DEFAULT_LANDING_DATA.services,
    products: payload.products?.length
      ? payload.products
      : DEFAULT_LANDING_DATA.products,
    caseStudies: payload.caseStudies?.length
      ? payload.caseStudies
      : DEFAULT_LANDING_DATA.caseStudies,
    testimonials: payload.testimonials?.length
      ? payload.testimonials
      : DEFAULT_LANDING_DATA.testimonials,
    pages: payload.pages?.length ? payload.pages : DEFAULT_LANDING_DATA.pages,
  };
}

export async function getLandingData(): Promise<{
  data: LandingPayload;
  source: 'strapi' | 'fallback';
}> {
  try {
    const [res, industriesRes, migrationsRes] = await Promise.allSettled([
      fetchStrapi<StrapiResponse<Partial<LandingPayload>>>('/api/landing', {
        next: { revalidate: STRAPI_REVALIDATE_SECONDS },
        signal: AbortSignal.timeout(getStrapiTimeoutMs()),
      }),
      fetchStrapi<StrapiResponse<LandingPayload['industries']>>(
        '/api/industries?sort=order:asc&populate=*',
        {
          next: { revalidate: STRAPI_REVALIDATE_SECONDS },
          signal: AbortSignal.timeout(getStrapiTimeoutMs()),
        }
      ),
      fetchStrapi<StrapiResponse<LandingPayload['migrations']>>(
        '/api/migrations?sort=order:asc&populate=*',
        {
          next: { revalidate: STRAPI_REVALIDATE_SECONDS },
          signal: AbortSignal.timeout(getStrapiTimeoutMs()),
        }
      ),
    ]);

    const landingData = res.status === 'fulfilled' ? res.value.data : undefined;
    if (!landingData) {
      return { data: DEFAULT_LANDING_DATA, source: 'fallback' };
    }

    const normalized = normalizeLandingPayload(landingData, DEFAULT_LANDING_DATA.page);
    if (industriesRes.status === 'fulfilled' && Array.isArray(industriesRes.value.data)) {
      normalized.industries = industriesRes.value.data;
    }
    if (migrationsRes.status === 'fulfilled' && Array.isArray(migrationsRes.value.data)) {
      normalized.migrations = migrationsRes.value.data;
    }

    return {
      source: 'strapi',
      data: normalized,
    };
  } catch (err) {
    console.error('getLandingData fetch error:', err);
    return { data: DEFAULT_LANDING_DATA, source: 'fallback' };
  }
}

export async function getActiveNavbar(slug?: string): Promise<NavbarData> {
  try {
    const query = slug ? `?slug=${encodeURIComponent(slug)}` : '';
    const res = await fetchStrapi<StrapiResponse<NavbarData | null>>(
      `/api/navbars/active${query}`,
      {
        next: { revalidate: 0 },
        cache: 'no-store',
      }
    );
    if (res.data && Array.isArray(res.data.items)) {
      return normalizeNavbarData(res.data);
    }
  } catch {
    // Fall back to default seeded navbar when Strapi is offline
  }
  return DEFAULT_NAVBAR;
}

export async function getActiveFooterResult(slug?: string): Promise<{
  data: FooterData;
  source: 'strapi' | 'fallback';
}> {
  try {
    const query = slug ? `?slug=${encodeURIComponent(slug)}` : '';
    const res = await fetchStrapi<StrapiResponse<FooterData | null>>(
      `/api/footers/active${query}`,
      {
        next: { revalidate: 0 },
        cache: 'no-store',
      }
    );
    if (res.data) {
      return { data: res.data, source: 'strapi' };
    }
  } catch {
    // Fall back to default seeded footer when Strapi is offline
  }
  return { data: DEFAULT_FOOTER, source: 'fallback' };
}

export async function getActiveFooter(slug?: string): Promise<FooterData> {
  const result = await getActiveFooterResult(slug);
  return result.data;
}

const PAGE_SLUG_ALIASES: Record<string, string[]> = {
  'service-1': ['ai-solutions-business-automation'],
  'ai-solutions-automation': ['ai-solutions-business-automation'],
  'ai-solutions-and-automation': ['ai-solutions-business-automation'],
  'ai-solutions': ['ai-solutions-business-automation'],
  'ai-solutions-business-automation': ['service-1'],
  'service-2': ['custom-software-development'],
  'custom-software': ['custom-software-development'],
  'custom-software-development': ['service-2'],
  'service-3': ['digital-marketing-performance-growth'],
  'digital-marketing': ['digital-marketing-performance-growth'],
  'digital-marketing-performance-growth': ['service-3'],
  'service-4': ['web-saas-product-development'],
  'web-saas': ['web-saas-product-development'],
  'web-saas-product': ['web-saas-product-development'],
  'web-saas-product-development': ['service-4'],
  'service-5': ['mobile-app-development'],
  'mobile-app': ['mobile-app-development'],
  'mobile-app-development': ['service-5'],
  'about': ['about-us'],
  'about-us': ['about'],
  'contact-us': ['contact'],
  'contact': ['contact-us'],
};

export async function getResolvedPageBySlug(slug: string): Promise<{
  data: LandingPayload | null;
  source: 'strapi' | 'fallback';
  error?: string;
}> {
  const normalizedSlug = slug.trim();
  const candidateSlugs = [
    normalizedSlug,
    ...(PAGE_SLUG_ALIASES[normalizedSlug] ?? []),
  ];

  let fallbackPage = getDefaultPageBySlug(normalizedSlug);
  if (!fallbackPage) {
    for (const alt of PAGE_SLUG_ALIASES[normalizedSlug] ?? []) {
      const match = getDefaultPageBySlug(alt);
      if (match) {
        fallbackPage = match;
        break;
      }
    }
  }

  let lastError: unknown = null;

  for (const candidate of candidateSlugs) {
    try {
      const res = await fetchStrapi<StrapiResponse<Partial<LandingPayload>>>(
        `/api/pages/resolve/${encodeURIComponent(candidate)}`,
        {
          next: { revalidate: 0 },
          cache: 'no-store',
        }
      );

      if (res.data?.page) {
        return {
          source: 'strapi',
          data: normalizeLandingPayload(
            res.data,
            fallbackPage ?? res.data.page
          ),
        };
      }
    } catch (err) {
      lastError = err;
      if (err instanceof StrapiHttpError && err.status === 404) {
        // Continue trying next candidate alias
        continue;
      }
      // Non-404 network or server errors shouldn't prevent checking fallback
      break;
    }
  }

  if (fallbackPage) {
    if (lastError instanceof StrapiHttpError && lastError.status === 404) {
      const landing = await getLandingData();
      return {
        source: landing.source,
        data: {
          ...landing.data,
          page: fallbackPage,
        },
      };
    }

    return {
      source: 'fallback',
      data: {
        ...DEFAULT_LANDING_DATA,
        page: fallbackPage,
      },
    };
  }

  if (lastError instanceof StrapiHttpError && lastError.status === 404) {
    return { data: null, source: 'strapi' };
  }

  return {
    data: null,
    source: 'fallback',
    error: lastError instanceof Error ? lastError.message : 'Unable to reach Strapi CMS',
  };
}

export async function getStrapiHealth(): Promise<StrapiHealthStatus> {
  const baseUrl = getStrapiBaseUrl();

  try {
    const response = await fetch(`${baseUrl}/api/health`, {
      cache: 'no-store',
      signal: AbortSignal.timeout(getStrapiTimeoutMs()),
      headers: { Accept: 'application/json' },
    });

    const data = (await response.json().catch(() => null)) as StrapiHealthStatus | null;
    if (data && typeof data.status === 'string') {
      return data;
    }

    return {
      ok: response.ok,
      status: response.ok ? 'healthy' : 'unhealthy',
      service: 'walstar-cms',
      database: {
        client: 'postgres',
        connected: response.ok,
        error: response.ok ? undefined : `HTTP ${response.status}`,
      },
      timestamp: new Date().toISOString(),
    };
  } catch (error) {
    return {
      ok: false,
      status: 'unreachable',
      service: 'walstar-cms',
      database: {
        client: 'postgres',
        connected: false,
        error: error instanceof Error ? error.message : 'Unable to reach Strapi server',
      },
      timestamp: new Date().toISOString(),
    };
  }
}

export async function getSiteSetting(): Promise<{
  data: SiteSetting | null;
  error?: string;
}> {
  try {
    const res = await fetchStrapi<StrapiResponse<SiteSetting | null>>('/api/site-setting', {
      next: { revalidate: STRAPI_REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(getStrapiTimeoutMs()),
    });
    return { data: res.data ?? null };
  } catch (error) {
    return {
      data: null,
      error: error instanceof Error ? error.message : 'Failed to load site settings',
    };
  }
}

export async function getPopupFormSettings(): Promise<{
  data: import('@/types/strapi').PopupFormSettings | null;
  error?: string;
}> {
  try {
    const res = await fetchStrapi<
      StrapiResponse<import('@/types/strapi').PopupFormSettings | null>
    >('/api/popup-form-setting?populate=*', {
      next: { revalidate: STRAPI_REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(getStrapiTimeoutMs()),
    });
    return { data: res.data ?? null };
  } catch (error) {
    return {
      data: null,
      error:
        error instanceof Error ? error.message : 'Failed to load popup form settings',
    };
  }
}

export async function getEvents(): Promise<
  import('@/components/events/events-data').EventDetailData[]
> {
  try {
    const res = await fetchStrapi<StrapiResponse<Array<Record<string, unknown>>>>(
      '/api/events?populate[featuredImage]=true&populate[sections][populate][items]=true&sort=sortOrder:asc,createdAt:desc',
      {
        next: { revalidate: STRAPI_REVALIDATE_SECONDS },
        signal: AbortSignal.timeout(getStrapiTimeoutMs()),
      }
    );
    const rows = Array.isArray(res.data) ? res.data : [];
    return rows.map((row) => {
      const featured = row.featuredImage as { url?: string } | null | undefined;
      const rawSections = Array.isArray(row.sections)
        ? (row.sections as Array<{
            heading?: string;
            body?: string;
            items?: Array<{ text?: string }>;
          }>)
        : [];
      return {
        slug: String(row.slug || ''),
        title: String(row.title || ''),
        category:
          row.category === 'Upcoming Events' ? 'Upcoming Events' : 'Past Events',
        date: String(row.date || ''),
        time: String(row.time || ''),
        mode: String(row.mode || ''),
        language: String(row.language || ''),
        imageUrl:
          getStrapiMediaUrl(featured?.url) ||
          String(row.imageUrl || '/images/contact-hero-building.jpg'),
        shortDescription: String(row.shortDescription || ''),
        paragraphs: [row.paragraph1, row.paragraph2, row.paragraph3]
          .filter((p): p is string => typeof p === 'string' && p.trim().length > 0)
          .concat(
            Array.isArray(row.paragraphs) ? row.paragraphs.map(String) : []
          ),
        highlights: [],
        sections: rawSections.map((s) => ({
          heading: String(s.heading || ''),
          body: s.body ? String(s.body) : undefined,
          items: Array.isArray(s.items)
            ? s.items.map((i) => String(i.text || '')).filter(Boolean)
            : undefined,
        })),
        closingNote: row.closingNote ? String(row.closingNote) : undefined,
        ctaLabel: row.ctaLabel ? String(row.ctaLabel) : undefined,
        ctaHref: row.ctaHref ? String(row.ctaHref) : undefined,
      };
    });
  } catch {
    return [];
  }
}

export async function getEventBySlugFromStrapi(
  slug: string
): Promise<import('@/components/events/events-data').EventDetailData | null> {
  const events = await getEvents();
  return events.find((e) => e.slug === slug) ?? null;
}

export async function getPages(): Promise<{
  data: PageItem[];
  error?: string;
}> {
  try {
    const res = await fetchStrapi<StrapiResponse<PageItem[]>>(
      '/api/pages?sort=order:asc,createdAt:asc',
      {
        next: { revalidate: STRAPI_REVALIDATE_SECONDS },
        signal: AbortSignal.timeout(getStrapiTimeoutMs()),
      }
    );
    return { data: Array.isArray(res.data) ? res.data : [] };
  } catch (error) {
    return {
      data: [],
      error: error instanceof Error ? error.message : 'Failed to load pages',
    };
  }
}

export async function getPageBySlug(slug: string): Promise<{
  data: PageItem | null;
  error?: string;
}> {
  try {
    const params = new URLSearchParams({
      'filters[slug][$eq]': slug,
    });
    const res = await fetchStrapi<StrapiResponse<PageItem[]>>(
      `/api/pages?${params.toString()}`,
      {
        next: { revalidate: STRAPI_REVALIDATE_SECONDS },
        signal: AbortSignal.timeout(getStrapiTimeoutMs()),
      }
    );
    return { data: res.data?.[0] ?? null };
  } catch (error) {
    return {
      data: null,
      error: error instanceof Error ? error.message : 'Failed to load page',
    };
  }
}

export async function getProductBySlug(slug: string): Promise<ProductItem | null> {
  try {
    const params = new URLSearchParams({
      'filters[slug][$eq]': slug,
      populate: 'image',
    });
    const res = await fetchStrapi<StrapiResponse<ProductItem[]>>(
      `/api/products?${params.toString()}`,
      {
        next: { revalidate: STRAPI_REVALIDATE_SECONDS },
        signal: AbortSignal.timeout(getStrapiTimeoutMs()),
      }
    );
    if (res.data?.[0]) return res.data[0];
  } catch {
    // Fall back to default seeded product data when Strapi is offline
  }
  return DEFAULT_LANDING_DATA.products.find((p) => p.slug === slug) ?? null;
}

export async function getCaseStudyBySlug(slug: string): Promise<CaseStudyItem | null> {
  try {
    const params = new URLSearchParams({
      'filters[slug][$eq]': slug,
      populate: 'coverImage',
    });
    const res = await fetchStrapi<StrapiResponse<CaseStudyItem[]>>(
      `/api/case-studies?${params.toString()}`,
      {
        next: { revalidate: STRAPI_REVALIDATE_SECONDS },
        signal: AbortSignal.timeout(getStrapiTimeoutMs()),
      }
    );
    if (res.data?.[0]) return res.data[0];
  } catch {
    // Fall back to default seeded case study data when Strapi is offline
  }
  return DEFAULT_LANDING_DATA.caseStudies.find((c) => c.slug === slug) ?? null;
}

export async function getServiceBySlug(slug: string): Promise<ServiceItem | null> {
  try {
    const params = new URLSearchParams({
      'filters[slug][$eq]': slug,
      'populate[0]': 'image',
      'populate[1]': 'iconImage',
    });
    const res = await fetchStrapi<StrapiResponse<ServiceItem[]>>(
      `/api/services?${params.toString()}`,
      {
        next: { revalidate: STRAPI_REVALIDATE_SECONDS },
        signal: AbortSignal.timeout(getStrapiTimeoutMs()),
      }
    );
    if (res.data?.[0]) return res.data[0];
  } catch {
    // Fall back to default seeded service data when Strapi is offline
  }
  return DEFAULT_LANDING_DATA.services.find((s) => s.slug === slug) ?? null;
}

export interface StrapiBlogPost {
  id?: number;
  documentId?: string;
  slug: string;
  title: string;
  category: string;
  headlinePrefix?: string | null;
  headlineSerif?: string | null;
  excerpt?: string | null;
  publishedLabel?: string | null;
  readTime?: string | null;
  author?: string | null;
  heroBannerUrl?: string | null;
  featuredImageUrl?: string | null;
  featuredImageAlt?: string | null;
  featuredImage?: { url?: string | null } | null;
  hero?: HeroSection | null;
  sections?: Array<{
    id?: number;
    sectionId: string;
    heading: string;
    paragraphs?: string | string[] | null;
    bullets?: Array<string | { text?: string }> | string | null;
    highlights?: Array<{ title: string; text: string }> | null;
    callout?: string | null;
    image?: { url?: string | null } | null;
    imageUrl?: string | null;
  }> | null;
  faqs?: Array<{ question: string; answer: string }> | null;
  cta?: {
    heading?: string | null;
    description?: string | null;
    buttonLabel?: string | null;
    tocTitle?: string | null;
    faqHeading?: string | null;
  } | null;
  seo?: SeoMetadata | null;
  ctaHeading?: string | null;
  ctaDescription?: string | null;
  sortOrder?: number | null;
}

const BLOG_POPULATE_QUERY =
  'populate[featuredImage]=true&populate[hero][populate][backgroundImage]=true&populate[hero][populate][backgroundVideo]=true&populate[sections][populate][highlights]=true&populate[sections][populate][bullets]=true&populate[sections][populate][image]=true&populate[faqs]=true&populate[cta]=true&populate[seo][populate][ogImage]=true';

export async function getBlogPosts(): Promise<StrapiBlogPost[]> {
  try {
    const res = await fetchStrapi<{ data?: StrapiBlogPost[] }>(
      `/api/blog-posts?sort=sortOrder:asc&${BLOG_POPULATE_QUERY}`
    );
    return Array.isArray(res?.data) ? res.data : [];
  } catch {
    return [];
  }
}

export async function getBlogPostBySlug(
  slug: string
): Promise<StrapiBlogPost | null> {
  try {
    const res = await fetchStrapi<{ data?: StrapiBlogPost[] }>(
      `/api/blog-posts?filters[slug][$eq]=${encodeURIComponent(
        slug
      )}&${BLOG_POPULATE_QUERY}`
    );
    return Array.isArray(res?.data) && res.data.length > 0
      ? res.data[0]
      : null;
  } catch {
    return null;
  }
}

export function mapStrapiBlogToModernContent<
  T extends {
    currentPath: string;
    category: string;
    title: string;
    headlinePrefix: string;
    headlineSerif: string;
    excerpt: string;
    publishedAt: string;
    readTime: string;
    author: string;
    heroBannerUrl?: string;
    featuredImageUrl?: string;
    featuredImageAlt?: string;
    hero?: Partial<HeroSection>;
    sections: any[];
    faqs?: any[];
    ctaHeading?: string;
    ctaDescription?: string;
    ctaButtonLabel?: string;
    tocTitle?: string;
    faqHeading?: string;
  },
>(post: StrapiBlogPost | null, fallback: T): T {
  if (!post) return fallback;
  const mediaUrl = getStrapiMediaUrl(post.featuredImage?.url);
  const heroBgUrl = getStrapiMediaUrl(post.hero?.backgroundImage?.url);
  const heroVideoUrl =
    getStrapiMediaUrl(post.hero?.backgroundVideo?.url) ||
    post.hero?.backgroundVideoUrl ||
    undefined;

  const resolvedHeroBanner =
    heroBgUrl || post.heroBannerUrl || fallback.heroBannerUrl;

  return {
    ...fallback,
    category: post.category || post.hero?.chip || fallback.category,
    title: post.title || fallback.title,
    headlinePrefix:
      post.hero?.headlinePrefix ?? post.headlinePrefix ?? fallback.headlinePrefix,
    headlineSerif:
      post.hero?.headlineSerif ?? post.headlineSerif ?? fallback.headlineSerif,
    excerpt: post.hero?.description ?? post.excerpt ?? fallback.excerpt,
    publishedAt: post.publishedLabel ?? fallback.publishedAt,
    readTime: post.readTime ?? fallback.readTime,
    author: post.author ?? fallback.author,
    heroBannerUrl: resolvedHeroBanner,
    featuredImageUrl:
      mediaUrl || post.featuredImageUrl || fallback.featuredImageUrl,
    featuredImageAlt:
      post.featuredImageAlt || post.title || fallback.featuredImageAlt,
    hero: post.hero
      ? {
          ...post.hero,
          chip: post.hero.chip || post.category || fallback.category,
          backgroundImage: post.hero.backgroundImage?.url
            ? post.hero.backgroundImage
            : resolvedHeroBanner
              ? { id: 0, url: resolvedHeroBanner, alternativeText: post.title }
              : undefined,
          backgroundVideoUrl: heroVideoUrl,
        }
      : fallback.hero,
    sections:
      Array.isArray(post.sections) && post.sections.length > 0
        ? post.sections.map((sec: any, idx: number) => ({
            ...sec,
            id: sec.sectionId || `section-${sec.id ?? idx}`,
            paragraphs:
              typeof sec.paragraphs === 'string'
                ? sec.paragraphs
                    .split(/\r?\n+/)
                    .map((s: string) => s.trim())
                    .filter(Boolean)
                : sec.paragraphs,
            bullets: Array.isArray(sec.bullets)
              ? sec.bullets
                  .map((b: any) => (typeof b === 'string' ? b : b?.text))
                  .filter(Boolean)
              : typeof sec.bullets === 'string'
                ? sec.bullets
                    .split(/\r?\n+/)
                    .map((s: string) => s.trim())
                    .filter(Boolean)
                : sec.bullets,
            imageUrl:
              getStrapiMediaUrl(sec.image?.url) || sec.imageUrl || undefined,
          }))
        : fallback.sections,
    faqs:
      Array.isArray(post.faqs) && post.faqs.length > 0
        ? post.faqs
        : fallback.faqs,
    ctaHeading:
      post.cta?.heading ?? post.ctaHeading ?? fallback.ctaHeading,
    ctaDescription:
      post.cta?.description ?? post.ctaDescription ?? fallback.ctaDescription,
    ctaButtonLabel:
      post.cta?.buttonLabel ??
      (post as any).ctaButtonLabel ??
      fallback.ctaButtonLabel,
    tocTitle: post.cta?.tocTitle ?? fallback.tocTitle,
    faqHeading: post.cta?.faqHeading ?? fallback.faqHeading,
  };
}

export function buildModernBlogFromStrapi(post: StrapiBlogPost) {
  const defaultBanner =
    'https://strapicrm.walstartechnologies.com/uploads/a00eea14db63df3057256351819442326d4d194d_e7c6cb16b1.png';
  return mapStrapiBlogToModernContent(post, {
    currentPath: `/${post.slug}`,
    category: post.category || 'Blog',
    title: post.title,
    headlinePrefix: post.hero?.headlinePrefix ?? post.headlinePrefix ?? '',
    headlineSerif: post.hero?.headlineSerif ?? post.headlineSerif ?? post.title,
    excerpt: post.hero?.description ?? post.excerpt ?? '',
    publishedAt: post.publishedLabel ?? '',
    readTime: post.readTime ?? '5 min read',
    author: post.author ?? 'Walstar Editorial Team',
    heroBannerUrl:
      getStrapiMediaUrl(post.hero?.backgroundImage?.url) ||
      post.heroBannerUrl ||
      defaultBanner,
    featuredImageUrl:
      getStrapiMediaUrl(post.featuredImage?.url) ||
      post.featuredImageUrl ||
      post.heroBannerUrl ||
      defaultBanner,
    featuredImageAlt: post.featuredImageAlt || post.title,
    sections: [],
    faqs: [],
    ctaHeading: post.cta?.heading ?? 'Ready to Start Your Project?',
    ctaDescription:
      post.cta?.description ??
      'Partner with Walstar Technologies to design and engineer a tailored digital solution.',
    ctaButtonLabel: post.cta?.buttonLabel ?? 'Get Free Consultation',
    tocTitle: post.cta?.tocTitle ?? 'In This Article',
    faqHeading: post.cta?.faqHeading ?? 'Frequently Asked Questions',
  });
}
