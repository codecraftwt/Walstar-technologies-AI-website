import type { Core } from '@strapi/strapi';

export type PageCategory =
  | 'Services'
  | 'Case Studies'
  | 'Industries'
  | 'Products'
  | 'Company'
  | 'Platform Migrations'
  | 'Other';

const COMPANY_SLUGS = new Set([
  'home',
  'about',
  'about-us',
  'contact',
  'contact-us',
  'careers',
  'privacy-policy',
  'terms-and-conditions',
]);

const PRODUCT_SLUGS = new Set([
  'products',
  'fix-web-issue',
  'kudos-digital',
  'review-radar',
  'shippin',
  'walstar-products',
]);

const CASE_STUDY_SLUGS = new Set([
  'case-studies',
  'rapid-recovery-clinic',
  'steadfast-golf',
  'terra-bella-flowers',
  'mirai-clinical-organic-growth',
  'jockey-australia-e-commerce-website-revamp-mothers-day-campaign',
  'building-a-high-conversion-patient-financing-website-for-ophthalmology',
  'fred-ai-ai-strategy-automation-website',
  'building-a-high-converting-shopify-store-for-a-fast-growing-wellness-brand',
  'elevating-a-premium-activewear-brand-through-modern-e-commerce-experiences',
  'building-a-luxury-shopify-experience-for-a-global-fashion-brand',
  'building-a-premium-e-commerce-experience-for-a-modern-wellness-brand',
  'building-a-premium-brand-presence-for-a-global-creative-agency',
  'itinerary-insiders-travel-planning-itinerary-website',
  'onhand-solution-business-digitalization-website',
  'building-a-modern-e-commerce-experience-for-modular-storage-solutions',
  'siro-strategic-growth-advisory-website',
  'ai-fitness-coaching-platform-transforming-personal-training-with-smart-technology',
  'fast-website-delivery-building-online-presence-for-family-business',
  'top-tutors-connect',
  'ecostravel-blog-website',
  'roverdent',
]);

/**
 * Conservatively infers a pageCategory from existing page metadata.
 * Ambiguous entries default to "Other" rather than guessing.
 */
export function inferPageCategory(page: {
  slug?: string | null;
  pageType?: string | null;
  caseStudyLayout?: string | null;
  title?: string | null;
}): PageCategory {
  const slug = (page.slug ?? '').trim().toLowerCase();
  const pageType = (page.pageType ?? '').trim().toLowerCase();

  if (pageType === 'service' || slug === 'services' || slug.startsWith('service-')) {
    return 'Services';
  }

  if (CASE_STUDY_SLUGS.has(slug) || Boolean(page.caseStudyLayout)) {
    return 'Case Studies';
  }

  if (PRODUCT_SLUGS.has(slug)) {
    return 'Products';
  }

  if (
    pageType === 'homepage' ||
    pageType === 'about' ||
    pageType === 'contact' ||
    COMPANY_SLUGS.has(slug)
  ) {
    return 'Company';
  }

  if (slug.includes('migration')) {
    return 'Platform Migrations';
  }

  if (slug === 'industries' || slug.startsWith('industry-')) {
    return 'Industries';
  }

  return 'Other';
}

/**
 * Non-destructively backfills `pageCategory` for all existing Page rows
 * (both draft and published) where `pageCategory` is not yet set.
 */
export async function backfillPageCategories(strapi: Core.Strapi): Promise<void> {
  const pageQuery = strapi.db.query('api::page.page');
  const rows = (await pageQuery.findMany({
    select: ['id', 'slug', 'title', 'pageType', 'caseStudyLayout', 'pageCategory'],
  })) as Array<{
    id: number;
    slug?: string | null;
    title?: string | null;
    pageType?: string | null;
    caseStudyLayout?: string | null;
    pageCategory?: string | null;
  }>;

  let updatedCount = 0;
  for (const row of rows) {
    if (row.pageCategory && row.pageCategory.trim().length > 0) {
      continue;
    }

    const category = inferPageCategory(row);
    await pageQuery.update({
      where: { id: row.id },
      data: { pageCategory: category },
    });
    updatedCount++;
  }

  if (updatedCount > 0) {
    strapi.log.info(`[PAGE CATEGORY] Backfilled pageCategory for ${updatedCount} Page row(s).`);
  }
}
