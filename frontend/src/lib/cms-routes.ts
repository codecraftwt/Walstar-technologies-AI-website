import type { NavPageRef } from '@/types/strapi';

export const SERVICE_CANONICAL_SLUGS: Record<string, string> = {
  'service-1': 'ai-solutions-business-automation',
  'ai-solutions-automation': 'ai-solutions-business-automation',
  'ai-solutions-and-automation': 'ai-solutions-business-automation',
  'ai-solutions': 'ai-solutions-business-automation',
  'ai-solutions-business-automation': 'ai-solutions-business-automation',
  'service-2': 'custom-software-development',
  'custom-software': 'custom-software-development',
  'custom-software-development': 'custom-software-development',
  'service-3': 'digital-marketing-performance-growth',
  'digital-marketing': 'digital-marketing-performance-growth',
  'digital-marketing-performance-growth': 'digital-marketing-performance-growth',
  'service-4': 'web-saas-product-development',
  'web-saas': 'web-saas-product-development',
  'web-saas-product': 'web-saas-product-development',
  'web-saas-product-development': 'web-saas-product-development',
  'service-5': 'mobile-app-development',
  'mobile-app': 'mobile-app-development',
  'mobile-app-development': 'mobile-app-development',
  'service-6': 'ecommerce-shopify-solutions',
  'ecommerce-shopify': 'ecommerce-shopify-solutions',
  'ecommerce-shopify-solutions': 'ecommerce-shopify-solutions',
  'service-7': 'amazon-ebc-brand-content',
  'amazon-ebc': 'amazon-ebc-brand-content',
  'amazon-ebc-brand-content': 'amazon-ebc-brand-content',
  'service-8': 'cloud-devops-platform-engineering',
  'cloud-devops': 'cloud-devops-platform-engineering',
  'cloud-devops-engineering': 'cloud-devops-platform-engineering',
  'cloud-devops-platform-engineering': 'cloud-devops-platform-engineering',
  'service-9': 'cybersecurity-managed-it',
  'cybersecurity': 'cybersecurity-managed-it',
  'cybersecurity-data-protection': 'cybersecurity-managed-it',
  'cybersecurity-managed-it': 'cybersecurity-managed-it',
  'service-10': 'ui-ux-product-design',
  'ui-ux': 'ui-ux-product-design',
  'ui-ux-design-branding': 'ui-ux-product-design',
  'ui-ux-product-design': 'ui-ux-product-design',
  'service-11': 'white-label-development-dedicated-teams',
  'white-label': 'white-label-development-dedicated-teams',
  'dedicated-teams': 'white-label-development-dedicated-teams',
  'white-label-development-dedicated-teams': 'white-label-development-dedicated-teams',
};

export const CANONICAL_SERVICE_PAGE_SLUGS = new Set(Object.values(SERVICE_CANONICAL_SLUGS));

export function resolveCanonicalServiceSlug(slug: string): string | null {
  return SERVICE_CANONICAL_SLUGS[slug] ?? null;
}

/** Resolves a Strapi link target, preferring an explicit route string over a linked Page slug. */
export function resolveCmsRoute(
  route?: string | null,
  page?: NavPageRef | null
): string {
  const cleanRoute = route?.trim();
  if (cleanRoute) {
    if (
      cleanRoute.startsWith('/') ||
      cleanRoute.startsWith('#') ||
      /^(https?:|mailto:|tel:)/i.test(cleanRoute)
    ) {
      return cleanRoute;
    }
    return `/${cleanRoute}`;
  }
  if (page?.isHomepage || page?.slug === 'home') return '/';
  if (page?.slug) return `/${encodeURIComponent(page.slug)}`;
  return '#';
}
