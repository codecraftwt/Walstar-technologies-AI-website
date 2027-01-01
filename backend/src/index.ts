import type { Core } from '@strapi/strapi';
import { clearResponseCache } from './utils/response-cache';
import { PAGE_POPULATE } from './utils/page-populate';
import { backfillPageCategories } from './utils/page-category';
import {
  INITIAL_CASE_STUDIES,
  INITIAL_FOOTER,
  INITIAL_NAVBAR,
  INITIAL_PAGES,
  INITIAL_PRODUCTS,
  INITIAL_SERVICES,
  INITIAL_INDUSTRIES,
  INITIAL_MIGRATIONS,
  INITIAL_SITE_SETTING,
  INITIAL_TESTIMONIALS,
  INITIAL_BLOG_POSTS,
  SHOPIFY_PARTNER_SEED,
} from './seed/walstar-data';
import { INITIAL_EVENT_PAGE, INITIAL_EVENTS } from './seed/events';

const PUBLIC_PERMISSIONS = [
  'api::site-setting.site-setting.find',
  'api::popup-form-setting.popup-form-setting.find',
  'api::navbar.navbar.find',
  'api::navbar.navbar.findOne',
  'api::navbar.navbar.active',
  'api::footer.footer.find',
  'api::footer.footer.findOne',
  'api::footer.footer.active',
  'api::service.service.find',
  'api::service.service.findOne',
  'api::industry.industry.find',
  'api::industry.industry.findOne',
  'api::migration.migration.find',
  'api::migration.migration.findOne',
  'api::product.product.find',
  'api::product.product.findOne',
  'api::case-study.case-study.find',
  'api::case-study.case-study.findOne',
  'api::testimonial.testimonial.find',
  'api::testimonial.testimonial.findOne',
  'api::page.page.find',
  'api::page.page.findOne',
  'api::page.page.resolve',
  'api::blog-post.blog-post.find',
  'api::blog-post.blog-post.findOne',
  'api::event.event.find',
  'api::event.event.findOne',
  'api::consultation-lead.consultation-lead.create',
];

async function ensurePublicPermissions(strapi: Core.Strapi): Promise<void> {
  const publicRole = await strapi.db
    .query('plugin::users-permissions.role')
    .findOne({ where: { type: 'public' } });

  if (!publicRole) {
    return;
  }

  const permissionQuery = strapi.db.query('plugin::users-permissions.permission');

  for (const action of PUBLIC_PERMISSIONS) {
    const existing = await permissionQuery.findOne({
      where: { action, role: publicRole.id },
    });

    if (!existing) {
      await permissionQuery.create({
        data: { action, role: publicRole.id },
      });
    }
  }
}

async function seedSingleTypes(strapi: Core.Strapi): Promise<void> {
  if (Object.keys(INITIAL_SITE_SETTING).length === 0) return;
  const siteSettingService = strapi.documents('api::site-setting.site-setting');
  const existingSiteSetting = await siteSettingService.findFirst({});
  if (!existingSiteSetting) {
    await siteSettingService.create({
      data: stripNullDescriptions(INITIAL_SITE_SETTING),
      status: 'published',
    });
  } else {
    await siteSettingService.update({
      documentId: existingSiteSetting.documentId,
      data: INITIAL_SITE_SETTING,
      status: 'published',
    });
  }
}

function extractMediaIds(value: unknown): number | number[] | undefined {
  if (Array.isArray(value)) {
    const ids = value
      .map((v) =>
        v &&
        typeof v === 'object' &&
        'mime' in v &&
        typeof (v as { id?: unknown }).id === 'number'
          ? (v as { id: number }).id
          : null
      )
      .filter((id): id is number => id !== null);
    return ids.length > 0 ? ids : undefined;
  }
  if (value && typeof value === 'object' && 'id' in value && 'mime' in value) {
    const id = (value as { id?: unknown }).id;
    return typeof id === 'number' ? id : undefined;
  }
  return undefined;
}

function mergeMediaFields(
  seedObj: Record<string, unknown>,
  existingObj: Record<string, unknown>
): Record<string, unknown> {
  const result: Record<string, unknown> = { ...seedObj };
  for (const [key, existingVal] of Object.entries(existingObj)) {
    if (key === 'id' || key === 'documentId' || key === '__component') continue;
    const mediaIds = extractMediaIds(existingVal);
    if (mediaIds !== undefined) {
      const seedVal = result[key];
      const seedHasId =
        seedVal &&
        typeof seedVal === 'object' &&
        'id' in seedVal &&
        typeof (seedVal as { id?: unknown }).id === 'number';
      if (!seedHasId) {
        result[key] = mediaIds;
      }
      continue;
    }
    if (Array.isArray(existingVal) && Array.isArray(result[key])) {
      const seedArr = result[key] as unknown[];
      result[key] = seedArr.map((item, idx) => {
        const existingItem = existingVal[idx];
        if (item && typeof item === 'object' && existingItem && typeof existingItem === 'object') {
          return mergeMediaFields(
            item as Record<string, unknown>,
            existingItem as Record<string, unknown>
          );
        }
        return item;
      });
    }
  }
  return result;
}

function preserveSectionMedia(
  seedSections: unknown[],
  existingSections: unknown[]
): unknown[] {
  const usedIndices = new Set<number>();
  return seedSections.map((seedSec, idx) => {
    if (!seedSec || typeof seedSec !== 'object') return seedSec;
    const seedRecord = seedSec as Record<string, unknown>;
    const comp = seedRecord.__component;
    let matchIdx = -1;
    if (
      existingSections[idx] &&
      typeof existingSections[idx] === 'object' &&
      (existingSections[idx] as Record<string, unknown>).__component === comp &&
      !usedIndices.has(idx)
    ) {
      matchIdx = idx;
    } else {
      matchIdx = existingSections.findIndex(
        (ex, i) =>
          !usedIndices.has(i) &&
          ex &&
          typeof ex === 'object' &&
          (ex as Record<string, unknown>).__component === comp
      );
    }
    if (matchIdx === -1 && typeof comp === 'string') {
      const legacyComp = comp.startsWith('sections.agency-')
        ? 'sections.agency-partners'
        : comp.startsWith('sections.shopify-')
          ? 'sections.shopify-partner'
          : null;
      if (legacyComp) {
        const legacySec = existingSections.find(
          (ex) =>
            ex &&
            typeof ex === 'object' &&
            (ex as Record<string, unknown>).__component === legacyComp
        );
        if (legacySec) {
          return mergeMediaFields(seedRecord, legacySec as Record<string, unknown>);
        }
      }
      return seedSec;
    }
    if (matchIdx === -1) return seedSec;
    usedIndices.add(matchIdx);
    return mergeMediaFields(
      seedRecord,
      existingSections[matchIdx] as Record<string, unknown>
    );
  });
}

async function seedPages(strapi: Core.Strapi): Promise<void> {
  const pageDoc = strapi.documents('api::page.page');

  for (const item of INITIAL_PAGES) {
    const existing = (await pageDoc.findFirst({
      filters: { slug: item.slug },
      populate: { sections: PAGE_POPULATE.sections } as never,
    })) as { documentId: string; sections?: Array<Record<string, unknown>> } | null;

    // Never modify or overwrite pages that already exist in Strapi.
    if (!existing) {
      try {
        await pageDoc.create({
          data: stripNullDescriptions(item) as never,
          status: 'published',
        });
        if (process.env.FORCE_SEED_SYNC === 'true') {
          strapi.log.info(`[SEED SYNC] Created page "${item.slug}"`);
        }
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        const wrapped = new Error(`[page:create "${item.slug}"] ${msg}`);
        if (err instanceof Error && err.stack) wrapped.stack = `${wrapped.message}\n${err.stack}`;
        throw wrapped;
      }
      continue;
    }

    const existingSections = Array.isArray(existing.sections)
      ? (existing.sections as Array<Record<string, unknown>>)
      : [];

    const isUntouchedLegacyAboutSeed =
      item.slug === 'about-us' &&
      existingSections.length === 5 &&
      existingSections[0]?.__component === 'sections.hero' &&
      existingSections[0]?.headlinePrefix === 'Engineering an' &&
      existingSections[2]?.__component === 'sections.rich-content' &&
      existingSections[2]?.tag === 'Why Walstar';

    const isLegacyContactSeed =
      item.slug === 'contact' &&
      !existingSections.some(
        (section) => section.__component === 'sections.contact-interest'
      );

    const needsAboutSync =
      item.slug === 'about-us' &&
      (!existingSections.some((s) => s.__component === 'sections.solutions-grid') ||
        existingSections.some(
          (s) =>
            s.__component === 'sections.solutions-grid' &&
            Array.isArray((s as Record<string, unknown>).items) &&
            ((s as Record<string, unknown>).items as unknown[]).length < 10
        ));

    const isLegacyServiceSeed =
      (item.slug === 'service-1' || item.slug === 'ai-solutions-business-automation') &&
      !existingSections.some(
        (section) => section.__component === 'sections.svc-intro'
      );

    const isLegacyService2Seed =
      (item.slug === 'service-2' || item.slug === 'custom-software-development') &&
      !existingSections.some(
        (section) => section.__component === 'sections.svc-capabilities'
      );

    const isLegacyService3Seed =
      (item.slug === 'service-3' || item.slug === 'digital-marketing-performance-growth') &&
      !existingSections.some(
        (section) => section.__component === 'sections.svc-capabilities'
      );

    const isLegacyService4Seed =
      (item.slug === 'service-4' || item.slug === 'web-saas-product-development') &&
      !existingSections.some(
        (section) => section.__component === 'sections.svc-capabilities'
      );

    const isLegacyService5Seed =
      (item.slug === 'service-5' || item.slug === 'mobile-app-development') &&
      !existingSections.some(
        (section) => section.__component === 'sections.svc-capabilities'
      );

    const needsServiceCapabilitiesSync =
      ((item.slug === 'service-1' || item.slug === 'ai-solutions-business-automation') || (item.slug === 'service-2' || item.slug === 'custom-software-development') || (item.slug === 'service-3' || item.slug === 'digital-marketing-performance-growth') || (item.slug === 'service-4' || item.slug === 'web-saas-product-development') || (item.slug === 'service-5' || item.slug === 'mobile-app-development')) &&
      (!existingSections.some((s) => s.__component === 'sections.svc-capabilities') ||
        (() => {
          const existingCap = existingSections.find((s) => s.__component === 'sections.svc-capabilities') as Record<string, unknown> | undefined;
          const seedCap = item.sections?.find((s: any) => s.__component === 'sections.svc-capabilities') as Record<string, unknown> | undefined;
          if (!existingCap || !seedCap) return true;
          const existingItems = Array.isArray(existingCap.capabilityItems) ? existingCap.capabilityItems : [];
          const seedItems = Array.isArray(seedCap.capabilityItems) ? seedCap.capabilityItems : [];
          return existingItems.length !== seedItems.length;
        })());

    const needsHomepageSync =
      Boolean(item.isHomepage) &&
      (!existingSections.some((s: any) => s.__component === 'sections.digital-solutions') ||
        !existingSections.some((s: any) => s.__component === 'sections.faq-section') ||
        !existingSections.find((s: any) => s.__component === 'sections.testimonials')?.description ||
        !existingSections.find((s: any) => s.__component === 'sections.capabilities')?.overlapBannerTitle ||
        !existingSections.find((s: any) => s.__component === 'sections.case-studies')?.ctaBannerTitle);

    const forceSync = process.env.FORCE_SEED_SYNC === 'true';

    if (existingSections.length === 0 || forceSync) {
      const partialIndustryComponents = new Set([
        'sections.industry-packages',
        'sections.industry-portfolio',
        'sections.svc-cta',
      ]);
      const isPartialIndustrySeed =
        Array.isArray(item.sections) &&
        item.sections.length > 0 &&
        item.sections.every((sec) => partialIndustryComponents.has(sec?.__component)) &&
        existingSections.length > 0;

      const nextSections = isPartialIndustrySeed
        ? (() => {
            const merged = [...existingSections];
            for (const seedSec of item.sections) {
              const comp = seedSec?.__component;
              const existingIdx = merged.findIndex((sec) => sec?.__component === comp);
              let nextSec = seedSec;
              if (comp === 'sections.svc-cta' && existingIdx >= 0) {
                const existingCta = merged[existingIdx] || {};
                const imgId =
                  existingCta.image && typeof existingCta.image === 'object'
                    ? (existingCta.image as Record<string, unknown>).id
                    : existingCta.image;
                nextSec = {
                  ...existingCta,
                  btn1Label: seedSec.btn1Label ?? existingCta.btn1Label,
                  btn1Href: seedSec.btn1Href ?? existingCta.btn1Href,
                  ...(imgId ? { image: imgId } : {}),
                };
              } else if (comp === 'sections.industry-portfolio' && existingIdx >= 0) {
                const existingItems = Array.isArray(merged[existingIdx]?.items)
                  ? merged[existingIdx].items
                  : [];
                const seedItems = (Array.isArray(seedSec.items) ? seedSec.items : []) as Array<
                  Record<string, unknown>
                >;
                const existingTyped = existingItems as Array<Record<string, unknown>>;
                nextSec = {
                  ...seedSec,
                  items: seedItems.map((si, idx) => {
                    const match =
                      existingTyped.find(
                        (ei) => ei?.title === si.title || (si.index && ei?.index === si.index)
                      ) || existingTyped[idx];
                    if (match?.image) {
                      const imgId =
                        typeof match.image === 'object'
                          ? (match.image as Record<string, unknown>).id
                          : match.image;
                      if (imgId) return { ...si, image: imgId };
                    }
                    return si;
                  }),
                };
              }
              if (existingIdx >= 0) {
                merged[existingIdx] = nextSec;
              } else {
                merged.push(nextSec);
              }
            }
            return merged;
          })()
        : preserveSectionMedia(item.sections ?? [], existingSections);

      try {
        await pageDoc.update({
          documentId: existing.documentId,
          data: isPartialIndustrySeed
            ? ({ sections: nextSections } as never)
            : ({
                title: item.title,
                ...(item.isHomepage !== undefined ? { isHomepage: item.isHomepage } : {}),
                pageType: item.pageType,
                ...(item.order !== undefined ? { order: item.order } : {}),
                ...(item.seo !== undefined ? { seo: item.seo } : {}),
                sections: nextSections,
              } as never),
          status: 'published',
        });
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        const wrapped = new Error(`[page:update "${item.slug}"] ${msg}`);
        if (err instanceof Error && err.stack) wrapped.stack = `${wrapped.message}\n${err.stack}`;
        throw wrapped;
      }
      if (forceSync) {
        strapi.log.info(`[SEED SYNC] Synced page "${item.slug}"`);
      }
    }
  }
}

async function seedCollections(strapi: Core.Strapi): Promise<void> {
  const serviceDoc = strapi.documents('api::service.service');
  for (const item of INITIAL_SERVICES) {
    const existing = await serviceDoc.findFirst({
      filters: { slug: item.slug },
    });
    if (!existing) {
      await safeSeedCreate(strapi, serviceDoc as never, `service:${item.slug}`, item);
    } else {
      const existingRecord = existing as Record<string, unknown>;
    if (!existingRecord.tag || !existingRecord.more) {
      await serviceDoc.update({
        documentId: existing.documentId,
        data: {
          tag: existingRecord.tag || item.tag,
          more: existingRecord.more || item.more,
          isWide: typeof existingRecord.isWide === 'boolean' ? existingRecord.isWide : item.isWide,
        } as never,
        status: 'published',
      });
    }

    if (
      existingRecord.moreHref !== item.moreHref &&
      item.moreHref
    ) {
      await serviceDoc.update({
        documentId: existing.documentId,
        data: {
          moreHref: item.moreHref,
        } as never,
        status: 'published',
      });
    }
    }
  }

  const productDoc = strapi.documents('api::product.product');
  const existingProducts = await productDoc.findMany({ limit: 100 });
  const existingProductBySlug = new Map(existingProducts.map((p: any) => [p.slug, p]));
  for (const item of INITIAL_PRODUCTS) {
    const existing = existingProductBySlug.get(item.slug) as any;
    if (!existing) {
      await safeSeedCreate(strapi, productDoc as never, `product:${item.slug}`, item);
    } else if (existing.ctaUrl !== item.ctaUrl || existing.ctaLabel !== item.ctaLabel) {
      await productDoc.update({
        documentId: existing.documentId,
        data: { ctaUrl: item.ctaUrl, ctaLabel: item.ctaLabel },
        status: 'published',
      });
    }
  }

  const caseStudyDoc = strapi.documents('api::case-study.case-study');
  if ((await caseStudyDoc.count({})) === 0) {
    for (const item of INITIAL_CASE_STUDIES) {
      await safeSeedCreate(strapi, caseStudyDoc as never, `caseStudy:${item.slug}`, item);
    }
  }

  const testimonialDoc = strapi.documents('api::testimonial.testimonial');
  if ((await testimonialDoc.count({})) === 0) {
    for (const item of INITIAL_TESTIMONIALS) {
      await safeSeedCreate(strapi, testimonialDoc as never, `testimonial:${item.name || 'item'}`, item);
    }
  }

  const industryDoc = strapi.documents('api::industry.industry');
  for (const item of INITIAL_INDUSTRIES) {
    const existing = await industryDoc.findFirst({
      filters: { slug: item.slug },
    });
    if (!existing) {
      await safeSeedCreate(strapi, industryDoc as never, `industry:${item.slug}`, item);
    }
  }

  const migrationDoc = strapi.documents('api::migration.migration');
  for (const item of INITIAL_MIGRATIONS) {
    const existing = await migrationDoc.findFirst({
      filters: { slug: item.slug },
    });
    if (!existing) {
      await safeSeedCreate(strapi, migrationDoc as never, `migration:${item.slug}`, item);
    }
  }

  const blogPostDoc = strapi.documents('api::blog-post.blog-post' as never);
  for (const item of INITIAL_BLOG_POSTS) {
    const existing = (await blogPostDoc.findFirst({
      filters: { slug: item.slug } as never,
      populate: {
        featuredImage: true,
        hero: { populate: ['backgroundImage', 'backgroundVideo'] },
        sections: { populate: ['highlights', 'bullets', 'image'] },
        faqs: true,
        cta: true,
        seo: { populate: ['ogImage'] },
      } as never,
    })) as Record<string, any> | null;
    if (!existing) {
      await safeSeedCreate(
        strapi,
        blogPostDoc as never,
        `blogPost:${item.slug}`,
        item
      );
    } else if (process.env.FORCE_SEED_SYNC === 'true') {
      const existingSections = Array.isArray(existing.sections)
        ? existing.sections
        : [];
      const hasLegacyJson = existingSections.some(
        (s: any) => typeof s?.paragraphs === 'string' && s.paragraphs.trim().startsWith('[')
      );
      const needsStructureSync =
        !existing.hero ||
        !existing.cta ||
        !existing.seo ||
        hasLegacyJson ||
        existingSections.length < (item.sections?.length ?? 0);

      if (needsStructureSync) {
        const mergedData = mergeMediaFields(
          item as Record<string, unknown>,
          existing as Record<string, unknown>
        );
        await blogPostDoc.update({
          documentId: existing.documentId,
          data: stripNullDescriptions(mergedData) as never,
          status: 'published',
        });
        strapi.log.info(`[SEED SYNC] Migrated blog post "${item.slug}"`);
      }
    }
  }

  const eventDoc = strapi.documents('api::event.event' as never);
  for (const item of INITIAL_EVENTS) {
    const existing = await eventDoc.findFirst({
      filters: { slug: item.slug },
    });
    if (!existing) {
      await eventDoc.create({
        data: item as never,
        status: 'published',
      });
      strapi.log.info(`[SEED SYNC] Created event "${item.slug}"`);
    }
  }

  const pageDoc = strapi.documents('api::page.page' as never);
  const existingEventPage = await pageDoc.findFirst({
    filters: { slug: INITIAL_EVENT_PAGE.slug },
  });
  if (!existingEventPage) {
    await pageDoc.create({
      data: INITIAL_EVENT_PAGE as never,
      status: 'published',
    });
    strapi.log.info(`[SEED SYNC] Created page "${INITIAL_EVENT_PAGE.slug}"`);
  }

  await seedPages(strapi);

  const navbarDoc = strapi.documents('api::navbar.navbar');
  const existingNavbar = await navbarDoc.findFirst({
    filters: { slug: INITIAL_NAVBAR.slug },
  });
  if (!existingNavbar && (await navbarDoc.count({})) === 0) {
    await navbarDoc.create({
      data: stripNullDescriptions(INITIAL_NAVBAR) as never,
      status: 'published',
    });
  } else if (existingNavbar) {
    const navData = existingNavbar as Record<string, unknown>;
    const navItems = Array.isArray(navData.items)
      ? (navData.items as Array<Record<string, unknown>>)
      : [];
    const servicesItem = navItems.find((it) => it.label === 'Services');
    const subItems =
      servicesItem && Array.isArray(servicesItem.subItems)
        ? (servicesItem.subItems as Array<Record<string, unknown>>)
        : [];
    const hasMobileApp = subItems.some(
      (s) =>
        s.route === '/services/mobile-app-development' ||
        s.label === 'Mobile App Development'
    );
    const hasWebSaas = subItems.some(
      (s) =>
        s.route === '/services/web-saas-product-development' ||
        s.label === 'Web & SaaS Product Engineering'
    );

    const hasServicesOverviewRoute =
      servicesItem?.route === '/services';

    const seedServicesItem = Array.isArray(INITIAL_NAVBAR.items)
      ? (INITIAL_NAVBAR.items as Array<Record<string, unknown>>).find(
          (it) => it.label === 'Services'
        )
      : undefined;
    const seedSubItems =
      seedServicesItem && Array.isArray(seedServicesItem.subItems)
        ? (seedServicesItem.subItems as Array<Record<string, unknown>>)
        : [];
    const allSeedSubItemsPresent = seedSubItems.every((seedSub) =>
      subItems.some(
        (dbSub) =>
          dbSub.route === seedSub.route ||
          dbSub.label === seedSub.label
      )
    );

    if (
      !hasMobileApp ||
      !hasWebSaas ||
      !hasServicesOverviewRoute ||
      !allSeedSubItemsPresent
    ) {
      const existingIconByKey = new Map<string, unknown>();
      subItems.forEach((dbSub) => {
        if (dbSub.icon) {
          existingIconByKey.set(
            `${dbSub.route}|${dbSub.label}`,
            dbSub.icon,
          );
        }
      });

      const mergeSubItemIcons = (
        seedSubs: Array<Record<string, unknown>>
      ): Array<Record<string, unknown>> =>
        seedSubs.map((seedSub) => {
          const key = `${seedSub.route}|${seedSub.label}`;
          const merged = { ...seedSub };
          if (
            existingIconByKey.has(key) &&
            (!merged.icon || merged.icon === seedSub.icon)
          ) {
            merged.icon = existingIconByKey.get(key);
          }
          return merged;
        });

      const mergedItems = Array.isArray(INITIAL_NAVBAR.items)
        ? (INITIAL_NAVBAR.items as Array<Record<string, unknown>>).map(
            (item) => {
              const mergedItem = { ...item };
              if (
                item.label === 'Services' &&
                Array.isArray(item.subItems)
              ) {
                mergedItem.subItems = mergeSubItemIcons(
                  item.subItems as Array<Record<string, unknown>>
                );
              }
              return mergedItem;
            }
          )
        : INITIAL_NAVBAR.items;

      await navbarDoc.update({
        documentId: existingNavbar.documentId,
        data: {
          items: mergedItems,
        } as never,
        status: 'published',
      });
    }
  }

  const footerDoc = strapi.documents('api::footer.footer');
  const existingFooter = await footerDoc.findFirst({
    filters: { slug: INITIAL_FOOTER.slug },
  });
  if (!existingFooter && (await footerDoc.count({})) === 0) {
    await footerDoc.create({
      data: stripNullDescriptions(INITIAL_FOOTER) as never,
      status: 'published',
    });
  }
}

async function ensureTickerAndWhyChooseIcons(strapi: Core.Strapi): Promise<void> {
  try {
    const knex = strapi.db.connection;
    const hasTickerTable = await knex.schema.hasTable('components_about_ticker_items');
    const hasFilesTable = await knex.schema.hasTable('files');
    const hasMphTable = await knex.schema.hasTable('files_related_mph');
    if (!hasTickerTable || !hasFilesTable || !hasMphTable) {
      return;
    }

    // 1. Ensure ticker badge file exists
    let badgeFile = await knex('files')
      .where('name', 'like', '%ticker-badge%')
      .orWhere('url', 'like', '%ticker-badge%')
      .first();

    if (!badgeFile) {
      const crypto = await import('crypto');
      const docId = crypto.randomBytes(12).toString('hex');
      const [inserted] = await knex('files')
        .insert({
          document_id: docId,
          name: 'ticker-badge.png',
          alternative_text: 'Ticker Badge',
          caption: null,
          width: 120,
          height: 126,
          formats: null,
          hash: 'ticker_badge_png',
          ext: '.png',
          mime: 'image/png',
          size: 3.43,
          url: 'https://res.cloudinary.com/dwwykeft2/image/upload/v1794832113/why-choose/ticker-badge.png',
          preview_url: null,
          provider: 'cloudinary',
          folder_path: '/',
          created_at: new Date(),
          updated_at: new Date(),
          published_at: new Date(),
        })
        .returning('*');
      badgeFile = inserted || (await knex('files').where('name', 'like', '%ticker-badge%').first());
    }

    if (badgeFile?.id) {
      const tickerItems = await knex('components_about_ticker_items').select('id');
      for (const item of tickerItems) {
        const existingLink = await knex('files_related_mph')
          .where({
            related_type: 'about.ticker-item',
            field: 'iconImage',
            related_id: item.id,
          })
          .first();

        if (!existingLink) {
          await knex('files_related_mph').insert({
            file_id: badgeFile.id,
            related_id: item.id,
            order: 1,
            related_type: 'about.ticker-item',
            field: 'iconImage',
          });
        }
      }
    }

    // 2. Ensure why-reason icons exist and are linked
    const hasWhyTable = await knex.schema.hasTable('components_about_why_reasons');
    if (hasWhyTable) {
      const whyReasonImages = [
        { name: 'web-app-solutions.png', match: 'Customized Web And App Solutions', url: 'https://res.cloudinary.com/dwwykeft2/image/upload/v1794832119/why-choose/web-app-solutions.png' },
        { name: 'industry-experience.png', match: '8+ Years Of Industry Experience', url: 'https://res.cloudinary.com/dwwykeft2/image/upload/v1794832121/why-choose/industry-experience.png' },
        { name: 'cost-effective.png', match: 'Cost-Effective Development', url: 'https://res.cloudinary.com/dwwykeft2/image/upload/v1794832124/why-choose/cost-effective.png' },
        { name: 'conversion-focused.png', match: 'Conversion-Focused Approach', url: 'https://res.cloudinary.com/dwwykeft2/image/upload/v1794832126/why-choose/conversion-focused.png' },
        { name: 'global-clientele.png', match: 'Global Clientele', url: 'https://res.cloudinary.com/dwwykeft2/image/upload/v1794832128/why-choose/global-clientele.png' },
      ];

      for (const img of whyReasonImages) {
        let file = await knex('files')
          .where('name', 'like', `%${img.name}%`)
          .orWhere('url', 'like', `%${img.name}%`)
          .first();

        if (!file) {
          const crypto = await import('crypto');
          const docId = crypto.randomBytes(12).toString('hex');
          const [inserted] = await knex('files')
            .insert({
              document_id: docId,
              name: img.name,
              alternative_text: img.match,
              caption: null,
              width: 92,
              height: 92,
              formats: null,
              hash: img.name.replace('.png', ''),
              ext: '.png',
              mime: 'image/png',
              size: 10,
              url: img.url,
              preview_url: null,
              provider: 'cloudinary',
              folder_path: '/',
              created_at: new Date(),
              updated_at: new Date(),
              published_at: new Date(),
            })
            .returning('*');
          file = inserted || (await knex('files').where('name', 'like', `%${img.name}%`).first());
        }

        if (file?.id) {
          const matchingReasons = await knex('components_about_why_reasons')
            .where('title', 'like', `%${img.match.split(' ')[0]}%`)
            .select('id');

          for (const reason of matchingReasons) {
            const existingLink = await knex('files_related_mph')
              .where({
                related_type: 'about.why-reason',
                field: 'iconImage',
                related_id: reason.id,
              })
              .first();

            if (!existingLink) {
              await knex('files_related_mph').insert({
                file_id: file.id,
                related_id: reason.id,
                order: 1,
                related_type: 'about.why-reason',
                field: 'iconImage',
              });
            }
          }
        }
      }
    }
  } catch (error) {
    strapi.log.warn('Could not auto-link ticker or why-choose icons during bootstrap:', error);
  }
}

async function ensureServiceMedia(strapi: Core.Strapi): Promise<void> {
  try {
    const knex = strapi.db.connection;
    const hasFilesTable = await knex.schema.hasTable('files');
    const hasMphTable = await knex.schema.hasTable('files_related_mph');
    const hasIntroTable = await knex.schema.hasTable('components_sections_svc_intros');
    if (!hasFilesTable || !hasMphTable) {
      return;
    }

    let aiImgFile = await knex('files')
      .where('name', 'like', '%Collaborative AI%')
      .orWhere('url', 'like', '%Collaborative_AI%')
      .first();

    if (!aiImgFile) {
      const crypto = await import('crypto');
      const docId = crypto.randomBytes(12).toString('hex');
      const [inserted] = await knex('files')
        .insert({
          document_id: docId,
          name: 'Collaborative AI in a Modern Office 1.png',
          alternative_text: 'AI Solutions & Business Automation',
          caption: null,
          width: 2780,
          height: 2164,
          formats: null,
          hash: 'Collaborative_AI_in_a_Modern_Office_1_59e5ed1401',
          ext: '.png',
          mime: 'image/png',
          size: 2055.57,
          url: 'https://res.cloudinary.com/dwwykeft2/image/upload/v1794897929/Collaborative_AI_in_a_Modern_Office_1_59e5ed1401.png',
          preview_url: null,
          provider: 'cloudinary',
          folder_path: '/',
          created_at: new Date(),
          updated_at: new Date(),
          published_at: new Date(),
        })
        .returning('*');
      aiImgFile = inserted || (await knex('files').where('name', 'like', '%Collaborative AI%').first());
    }

    if (aiImgFile?.id) {
      if (hasIntroTable) {
        const intros = await knex('components_sections_svc_intros').select('id');
        for (const intro of intros) {
          const existingLink = await knex('files_related_mph')
            .where({
              related_type: 'sections.svc-intro',
              field: 'image',
              related_id: intro.id,
            })
            .first();

          if (!existingLink) {
            await knex('files_related_mph').insert({
              file_id: aiImgFile.id,
              related_id: intro.id,
              order: 1,
              related_type: 'sections.svc-intro',
              field: 'image',
            });
          }
        }
      }

      const hasServicesTable = await knex.schema.hasTable('services');
      if (hasServicesTable) {
        const aiServices = await knex('services')
          .where('slug', 'ai-solutions-business-automation')
          .select('id');
        for (const svc of aiServices) {
          const existingLink = await knex('files_related_mph')
            .where({
              related_type: 'api::service.service',
              field: 'image',
              related_id: svc.id,
            })
            .first();

          if (!existingLink) {
            await knex('files_related_mph').insert({
              file_id: aiImgFile.id,
              related_id: svc.id,
              order: 1,
              related_type: 'api::service.service',
              field: 'image',
            });
          }
        }
      }
    }
  } catch (error) {
    strapi.log.warn('Could not auto-link service media during bootstrap:', error);
  }
}

async function ensureContactMedia(strapi: Core.Strapi): Promise<void> {
  try {
    const knex = strapi.db.connection;
    const hasFilesTable = await knex.schema.hasTable('files');
    const hasMphTable = await knex.schema.hasTable('files_related_mph');
    const hasHeroTable = await knex.schema.hasTable('components_sections_heroes');
    const hasContactInterestTable = await knex.schema.hasTable('components_sections_contact_interests');
    if (!hasFilesTable || !hasMphTable) {
      return;
    }

    let heroFile = await knex('files')
      .where('id', 58)
      .orWhere('url', 'like', '%Layer_2_cef307f72a%')
      .orWhere('name', 'Layer 2.png')
      .first();

    if (heroFile?.id && hasHeroTable) {
      const contactPageCmps = await knex('pages_cmps')
        .join('pages', 'pages.id', 'pages_cmps.entity_id')
        .where('pages.slug', 'contact')
        .where('pages_cmps.component_type', 'sections.hero')
        .select('pages_cmps.cmp_id');

      for (const row of contactPageCmps) {
        const existingLink = await knex('files_related_mph')
          .where({
            related_type: 'sections.hero',
            field: 'backgroundImage',
            related_id: row.cmp_id,
          })
          .first();

        if (!existingLink) {
          await knex('files_related_mph').insert({
            file_id: heroFile.id,
            related_id: row.cmp_id,
            order: 1,
            related_type: 'sections.hero',
            field: 'backgroundImage',
          });
        }
      }
    }

    let kbFile = await knex('files')
      .where('name', 'like', '%contact-keyboard%')
      .orWhere('url', 'like', '%contact_keyboard%')
      .first();

    if (kbFile?.id && hasContactInterestTable) {
      const contactInterestCmps = await knex('pages_cmps')
        .join('pages', 'pages.id', 'pages_cmps.entity_id')
        .where('pages.slug', 'contact')
        .where('pages_cmps.component_type', 'sections.contact-interest')
        .select('pages_cmps.cmp_id');

      for (const row of contactInterestCmps) {
        const existingLink = await knex('files_related_mph')
          .where({
            related_type: 'sections.contact-interest',
            field: 'image',
            related_id: row.cmp_id,
          })
          .first();

        if (!existingLink) {
          await knex('files_related_mph').insert({
            file_id: kbFile.id,
            related_id: row.cmp_id,
            order: 1,
            related_type: 'sections.contact-interest',
            field: 'image',
          });
        }
      }
    }
  } catch (error) {
    strapi.log.warn('Could not auto-link contact media during bootstrap:', error);
  }
}

async function updateCaseStudyCtaButtons(strapi: Core.Strapi) {
  const knex = strapi.db.connection;
  const table = 'components_sections_svc_ctas';
  if (!(await knex.schema.hasTable(table))) return;

  const labelCol = (await knex.schema.hasColumn(table, 'btn1_label'))
    ? 'btn1_label'
    : (await knex.schema.hasColumn(table, 'btn_1_label'))
      ? 'btn_1_label'
      : (await knex.schema.hasColumn(table, 'btn1Label'))
        ? 'btn1Label'
        : null;

  const hrefCol = (await knex.schema.hasColumn(table, 'btn1_href'))
    ? 'btn1_href'
    : (await knex.schema.hasColumn(table, 'btn_1_href'))
      ? 'btn_1_href'
      : (await knex.schema.hasColumn(table, 'btn1Href'))
        ? 'btn1Href'
        : null;

  if (!labelCol || !hrefCol) return;

  const updated = await knex(table)
    .where(labelCol, 'like', 'Connect Us%')
    .orWhere(hrefCol, '#footer-consultation')
    .update({
      [labelCol]: 'Get free consultation',
      [hrefCol]: '/contact',
    });

  if (updated > 0) {
    strapi.log.info(
      `[SEED SYNC] Updated ${updated} svc-cta row(s) to "Get free consultation" (/contact).`
    );
  }
}

function stripNullDescriptions<T>(value: T): T {
  if (Array.isArray(value)) {
    return value.map((v) => stripNullDescriptions(v)) as unknown as T;
  }
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      if (k === 'description' && v === null) continue;
      out[k] = stripNullDescriptions(v);
    }
    return out as T;
  }
  return value;
}

async function safeSeedCreate(
  strapi: Core.Strapi,
  doc: { create: (args: { data: never; status: 'published' }) => Promise<unknown> },
  label: string,
  data: unknown
) {
  try {
    await doc.create({
      data: stripNullDescriptions(data) as never,
      status: 'published',
    });
  } catch (err) {
    strapi.log.warn(
      `[SEED SYNC] Skipped ${label}: ${err instanceof Error ? err.message : String(err)}`
    );
  }
}

async function ensureShopifyPartnerSection(strapi: Core.Strapi) {
  const seedPage = INITIAL_PAGES.find((p) => p.slug === 'shopify-partner');
  const seedSection =
    (Array.isArray(seedPage?.sections)
      ? seedPage.sections.find((s: any) => s?.__component === 'sections.shopify-partner')
      : undefined) ?? SHOPIFY_PARTNER_SEED;
  if (!seedSection) return;

  const page = await strapi.documents('api::page.page').findFirst({
    filters: { slug: 'shopify-partner' },
    populate: { sections: true } as any,
  });
  if (!page) return;

  const existingSections = Array.isArray((page as any).sections) ? (page as any).sections : [];
  const shopifySectionIndex = existingSections.findIndex(
    (s: any) => s?.__component === 'sections.shopify-partner'
  );

  const normalizedSection = {
    ...seedSection,
    clientLogos: Array.isArray((seedSection as any).clientLogos)
      ? (seedSection as any).clientLogos.map((item: any) => ({
          ...item,
          title: item.title ?? item.name ?? '',
        }))
      : [],
    statsBar: Array.isArray((seedSection as any).statsBar)
      ? (seedSection as any).statsBar.map((item: any) => ({
          ...item,
          title: item.title ?? item.label ?? '',
        }))
      : [],
    faqs: Array.isArray((seedSection as any).faqs)
      ? (seedSection as any).faqs.map((item: any) => ({
          question: item.question ?? item.title ?? '',
          answer: item.answer ?? item.description ?? '',
        }))
      : [],
  };

  if (shopifySectionIndex >= 0) {
    const existingShopifySection = existingSections[shopifySectionIndex] as Record<string, any>;
    const backfilledSection = { ...normalizedSection, ...existingShopifySection } as Record<string, any>;
    const backfilledFields: string[] = [];

    for (const [key, seedValue] of Object.entries(normalizedSection)) {
      const currentValue = existingShopifySection[key];
      const isEmpty =
        currentValue == null ||
        currentValue === '' ||
        (Array.isArray(currentValue) && currentValue.length === 0);
      const seedHasValue =
        seedValue != null && seedValue !== '' &&
        (!Array.isArray(seedValue) || seedValue.length > 0);

      if (isEmpty && seedHasValue) {
        backfilledSection[key] = seedValue;
        backfilledFields.push(key);
      }
    }

    if (backfilledFields.length === 0) return;

    const sections = [...existingSections];
    sections[shopifySectionIndex] = backfilledSection;
    await strapi.documents('api::page.page').update({
      documentId: page.documentId,
      data: { sections } as any,
      status: 'published',
    });
    strapi.log.info(
      `[SEED SYNC] Backfilled empty Shopify partner fields: ${backfilledFields.join(', ')}.`
    );
    return;
  }

  await strapi.documents('api::page.page').update({
    documentId: page.documentId,
    data: { sections: [...existingSections, normalizedSection] } as any,
    status: 'published',
  });
  strapi.log.info('[SEED SYNC] Added missing sections.shopify-partner to "shopify-partner" page.');
}

export default {
  register({ strapi }: { strapi: Core.Strapi }) {
    strapi.customFields.register({
      name: 'speed-slider',
      type: 'integer',
      inputSize: {
        default: 12,
        isResizable: true,
      },
    });

    // Restrict SEO Manager role to only updating `seo` (and Media Library alt/caption)
    strapi.documents.use(async (context, next) => {
      if (context.action === 'update') {
        const reqCtx = strapi.requestContext.get();
        const user = reqCtx?.state?.user as
          | { roles?: Array<{ name?: string; code?: string }> }
          | undefined;
        const roles = user?.roles ?? [];
        const isSuperAdmin = roles.some(
          (r) => r.code === 'strapi-super-admin' || r.name?.toLowerCase() === 'super admin'
        );
        const isSeoManager =
          !isSuperAdmin &&
          roles.some(
            (r) =>
              r.code === 'seo-manager' ||
              r.name?.toLowerCase().trim() === 'seo manager'
          );

        if (isSeoManager && context.params && typeof context.params === 'object') {
          const params = context.params as { data?: Record<string, unknown> };
          if (params.data && typeof params.data === 'object') {
            const allowedKeys =
              context.uid === 'plugin::upload.file'
                ? new Set(['alternativeText', 'caption', 'name'])
                : new Set(['seo']);
            const filtered: Record<string, unknown> = {};
            for (const key of Object.keys(params.data)) {
              if (allowedKeys.has(key)) {
                filtered[key] = params.data[key];
              }
            }
            params.data = filtered;
          }
        }
      }
      return next();
    });
  },

  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    const contactInterest = strapi.components['sections.contact-interest'];
    if (!contactInterest) {
      strapi.log.error(
        'Missing component sections.contact-interest — Contact page media uploads will fail until this component is deployed.'
      );
    } else {
      strapi.log.info(
        'Component sections.contact-interest loaded (image field available for Contact Interest section).'
      );
    }

    try {
      await ensurePublicPermissions(strapi);
      await seedSingleTypes(strapi);
      await seedCollections(strapi);
      await backfillPageCategories(strapi);
      await ensureTickerAndWhyChooseIcons(strapi);
      await ensureServiceMedia(strapi);
      await ensureContactMedia(strapi);
      await updateCaseStudyCtaButtons(strapi);
      await ensureShopifyPartnerSection(strapi);
      if (process.env.FORCE_SEED_SYNC === 'true') {
        strapi.log.info('[SEED SYNC] Bootstrap seed completed.');
      }
    } catch (error) {
      const details =
        error && typeof error === 'object' && 'details' in error
          ? (error as { details?: unknown }).details
          : undefined;
      strapi.log.error(
        `[SEED SYNC] Bootstrap seed failed: ${
          error instanceof Error ? error.message : String(error)
        }${details ? ` | details: ${JSON.stringify(details)}` : ''}${error instanceof Error && error.stack ? `\n${error.stack.split('\n').slice(0, 12).join('\n')}` : ''}`
      );
    }

    // Clear API response cache immediately whenever CMS content or media is modified/published
    strapi.db.lifecycles.subscribe({
      models: [
        'api::page.page',
        'api::navbar.navbar',
        'api::footer.footer',
        'api::site-setting.site-setting',
        'api::service.service',
        'api::product.product',
        'api::case-study.case-study',
        'api::testimonial.testimonial',
        'plugin::upload.file',
      ],
      afterCreate() {
        clearResponseCache();
      },
      afterUpdate() {
        clearResponseCache();
      },
      afterDelete() {
        clearResponseCache();
      },
      afterCreateMany() {
        clearResponseCache();
      },
      afterUpdateMany() {
        clearResponseCache();
      },
      afterDeleteMany() {
        clearResponseCache();
      },
    });
  },
};
