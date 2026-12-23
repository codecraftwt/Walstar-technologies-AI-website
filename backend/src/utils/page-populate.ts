import type { Core } from '@strapi/strapi';
import { getOrComputeCached } from './response-cache';

export const NAVBAR_POPULATE = {
  logoImage: true,
  items: {
    populate: {
      page: {
        fields: ['title', 'slug', 'isHomepage'],
      },
      subItems: {
        populate: {
          page: {
            fields: ['title', 'slug', 'isHomepage'],
          },
          icon: true,
        },
      },
    },
  },
} as const;

export const FOOTER_POPULATE = {
  logoImage: true,
  aboutLogo: true,
  certificateImages: true,
  socialLinks: {
    populate: ['icon'],
  },
  linkColumns: {
    populate: {
      links: {
        populate: {
          page: {
            fields: ['title', 'slug', 'isHomepage'],
          },
        },
      },
    },
  },
} as const;

export const PAGE_POPULATE = {
  navbar: {
    populate: NAVBAR_POPULATE,
  },
  footer: {
    populate: FOOTER_POPULATE,
  },
  seo: {
    populate: ['ogImage'],
  },
  sections: {
    on: {
      'sections.hero': {
        populate: ['backgroundImage', 'backgroundVideo'],
      },
      'sections.partner-strip': {
        populate: {
          logos: {
            populate: ['image'],
          },
        },
      },
      'sections.about': {
        populate: {
          primaryImage: true,
          secondaryImage: true,
          highlightIcon: true,
          ratingPlatforms: {
            populate: ['logo'],
          },
          stats: true,
        },
      },
      'sections.capabilities': {
        populate: {
          services: {
            populate: ['image', 'iconImage'] as any,
            sort: { order: 'asc' },
          },
        },
      },
      'sections.process': {
        populate: ['steps'],
      },
      'sections.products-showcase': {
        populate: {
          products: {
            populate: ['image'],
            sort: { order: 'asc' },
          },
        },
      },
      'sections.trust-banner': {
        populate: {
          logos: {
            populate: ['image'],
          },
          topRowLogos: {
            populate: ['image'],
          },
          bottomRowLogos: {
            populate: ['image'],
          },
        },
      },
      'sections.case-studies': {
        populate: {
          caseStudies: {
            populate: ['coverImage'],
            sort: { order: 'asc' },
          },
        },
      },
      'sections.digital-solutions': {
        populate: {
          items: {
            populate: ['icon'],
          },
        },
      },
      'sections.testimonials': {
        populate: {
          testimonials: {
            populate: ['avatar'],
            sort: { order: 'asc' },
          },
        },
      },
      'sections.before-after': {
        populate: ['beforeImage', 'afterImage'],
      },
      'sections.cta-band': true,
      'sections.rich-content': true,
      'sections.contact-section': {
        populate: ['callIcon', 'emailIcon', 'budgetOptions', 'serviceOptions'],
      },
      'sections.contact-interest': {
        populate: ['image', 'options'],
      },
      'sections.who-we-are': {
        populate: ['image'],
      },
      'sections.journey-stats': {
        populate: ['milestones', 'stats'],
      },
      'sections.solutions-grid': {
        populate: ['items'],
      },
      'sections.why-choose': {
        populate: {
          reasons: {
            populate: ['iconImage'],
          },
          tickerItems: {
            populate: ['iconImage'],
          },
        },
      },
      'sections.vision-mission': true,
      'sections.team-showcase': {
        populate: {
          quoteIcon: true,
          executives: { populate: ['photo', 'linkedinIcon'] },
          advisoryMembers: { populate: ['photo', 'linkedinIcon'] },
          salesMembers: { populate: ['photo', 'linkedinIcon'] },
        },
      },
      'sections.global-offices': {
        populate: ['image', 'mapPins', 'offices'],
      },
      'sections.svc-intro': {
        populate: {
          image: true,
          metaItems: true,
          clientOverviewCards: {
            populate: ['iconImage'],
          },
        },
      },
      'sections.svc-challenges': {
        populate: {
          challengeItems: {
            populate: ['iconImage'],
          },
        },
      },
      'sections.svc-capabilities': {
        populate: {
          collagePrimaryImage: true,
          collageSecondaryImage: true,
          capabilityItems: {
            populate: ['iconImage'],
          },
        },
      },
      'sections.svc-benefits': {
        populate: {
          benefitItems: {
            populate: ['iconImage'],
          },
        },
      },
      'sections.svc-process': {
        populate: ['steps'],
      },
      'sections.svc-approach': {
        populate: {
          questionPoints: {
            populate: ['iconImage'],
          },
        },
      },
      'sections.svc-approach-grid': {
        populate: {
          image: true,
          cards: {
            populate: ['iconImage'],
          },
        },
      },
      'sections.svc-flexibility': {
        populate: {
          cards: {
            populate: ['iconImage'],
          },
        },
      },
      'sections.svc-cta': { populate: ['image'] },
      'sections.service-grid': {
        populate: {
          services: {
            populate: ['image', 'iconImage'] as any,
            sort: { order: 'asc' },
          },
        },
      },
      'sections.faq-section': {
        populate: ['items', 'image'],
      },
      'sections.cs-overview': {
        populate: ['image', 'metaItems', 'clientOverviewCards'],
      },
      'sections.cs-challenges': {
        populate: ['businessChallenges', 'technicalChallenges'],
      },
      'sections.cs-solution': {
        populate: ['steps'],
      },
      'sections.cs-results': {
        populate: ['items'],
      },
      'sections.cs-outcomes': {
        populate: ['businessImpact', 'technicalOutcomes'],
      },
      'sections.cs-capabilities': {
        populate: ['items'],
      },
      'sections.cs-platform': {
        populate: ['cards'],
      },
      'sections.migration-intro': {
        populate: ['features'],
      },
      'sections.migration-audit': {
        populate: ['image', 'items'],
      },
      'sections.migration-comparison': {
        populate: {
          cards: {
            populate: ['problemImage', 'solutionImage'],
          },
        },
      },
      'sections.migration-results': {
        populate: ['metrics', 'highlights'],
      },
      'sections.comparison-table': {
        populate: ['rows'],
      },
      'sections.migration-stats': {
        populate: ['stats'],
      },
      'sections.what-we-migrate': {
        populate: {
          items: {
            populate: ['iconImage'],
          },
        },
      },
      'sections.industry-highlights': {
        populate: ['heroPoints', 'stats', 'showcaseImage'],
      },
      'sections.industry-portfolio': {
        populate: {
          items: {
            populate: ['image'],
          },
        },
      },
      'sections.industry-packages': {
        populate: {
          items: {
            populate: ['features'],
          },
        },
      },
    },
  },
} as const;

export const SITE_SETTING_POPULATE = {
  siteLogo: true,
  footerAboutLogo: true,
  topbarEmailIcon: true,
  topbarPhoneIcon: true,
  socialLinks: {
    populate: ['icon'],
  },
  navLinks: true,
  footerPrimaryLinks: true,
  footerSecondaryLinks: true,
} as const;

export async function fetchDefaultNavbar(strapi: Core.Strapi) {
  const navbarDoc = strapi.documents('api::navbar.navbar');
  const primary = await navbarDoc.findFirst({
    filters: { isDefault: true },
    status: 'published',
    populate: NAVBAR_POPULATE as never,
  });
  if (primary) return primary;

  return navbarDoc.findFirst({
    status: 'published',
    populate: NAVBAR_POPULATE as never,
  });
}

export async function fetchDefaultFooter(strapi: Core.Strapi) {
  const footerDoc = strapi.documents('api::footer.footer');
  const primary = await footerDoc.findFirst({
    filters: { isDefault: true },
    status: 'published',
    populate: FOOTER_POPULATE as never,
  });
  if (primary) return primary;

  return footerDoc.findFirst({
    status: 'published',
    populate: FOOTER_POPULATE as never,
  });
}

export async function fetchSiteContext(strapi: Core.Strapi) {
  return getOrComputeCached('site-context', async () => {
    const [navbar, footer, siteSetting, services, products, caseStudies, testimonials, pages] =
      await Promise.all([
        fetchDefaultNavbar(strapi),
        fetchDefaultFooter(strapi),
        strapi.documents('api::site-setting.site-setting').findFirst({
          status: 'published',
          populate: SITE_SETTING_POPULATE as never,
        }),
        strapi.documents('api::service.service').findMany({
          status: 'published',
          sort: { order: 'asc' },
          populate: ['image', 'iconImage'] as any,
        }),
        strapi.documents('api::product.product').findMany({
          status: 'published',
          sort: { order: 'asc' },
          populate: ['image', 'iconImage'] as any,
        }),
        strapi.documents('api::case-study.case-study').findMany({
          status: 'published',
          sort: { order: 'asc' },
          populate: ['coverImage'],
        }),
        strapi.documents('api::testimonial.testimonial').findMany({
          status: 'published',
          sort: { order: 'asc' },
          populate: ['avatar'],
        }),
        strapi.documents('api::page.page').findMany({
          status: 'published',
          fields: ['title', 'slug', 'pageType', 'isHomepage', 'order'],
          sort: { order: 'asc' },
        }),
      ]);

    return {
      navbar,
      footer,
      siteSetting,
      services,
      products,
      caseStudies,
      testimonials,
      pages,
    };
  });
}
