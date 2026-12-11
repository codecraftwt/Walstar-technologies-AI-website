import { CaseStudyRenderer } from '@/components/case-studies/CaseStudyRenderer';
import type { CaseStudyDefaults } from '@/components/case-studies/CaseStudyRenderer';
import type { LandingPayload, PageItem } from '@/types/strapi';

const DEFAULTS: CaseStudyDefaults = {
  "hero": {
    "__component": "sections.hero",
    "variant": "compact",
    "chip": "CASE STUDY",
    "headlinePrefix": "Ezyrack",
    "headlineSerif": "Case Study",
    "headlineSuffix": "",
    "description": "",
    "primaryCtaLabel": "",
    "primaryCtaHref": "",
    "secondaryCtaLabel": "",
    "secondaryCtaHref": ""
  },
  "intro": {
    "__component": "sections.svc-intro",
    "pill": "CASE STUDY OVERVIEW",
    "headingPrefix": "Digital Solution for",
    "headingSerif": "Ezyrack",
    "headingSuffix": "",
    "description": "Building scalable, high-performance websites with responsive layouts and advanced content management capabilities.",
    "ctaLabel": "Visit the website ↗",
    "ctaHref": "#footer-consultation",
    "metaItems": [
      {
        "title": "INDUSTRY",
        "description": "Home & Storage"
      },
      {
        "title": "REGION",
        "description": "Australia"
      },
      {
        "title": "SERVICES",
        "description": "Shopify – E-Commerce – UI/UX"
      }
    ],
    "clientOverviewPill": "OVERVIEW",
    "clientOverviewHeadingPrefix": "Client",
    "clientOverviewHeadingSerif": "Overview",
    "clientOverviewCards": [
      {
        "icon": "heart",
        "title": "Ezyrack",
        "description": "Building scalable, high-performance websites with responsive layouts and advanced content management capabilities."
      },
      {
        "icon": "globe",
        "title": "Shopify – E-Commerce – UI/UX",
        "description": "Delivered a tailored digital solution focused on performance, usability, and measurable business growth."
      }
    ]
  },
  "meta": [
    {
      "title": "INDUSTRY",
      "description": "Home & Storage"
    },
    {
      "title": "REGION",
      "description": "Australia"
    },
    {
      "title": "SERVICES",
      "description": "Shopify – E-Commerce – UI/UX"
    }
  ],
  "capabilities": {
    "__component": "sections.svc-capabilities",
    "gridColumns": "cols_2",
    "pill": "CHALLENGES",
    "headingPrefix": "",
    "headingSerif": "",
    "showCardCta": false,
    "capabilityItems": []
  },
  "outcomes": {
    "__component": "sections.svc-capabilities",
    "gridColumns": "cols_3",
    "pill": "SERVICES WE DELIVERED",
    "headingPrefix": "Our",
    "headingSerif": "Services",
    "showCardCta": false,
    "capabilityItems": [
      {
        "icon": "layout",
        "title": "E-Commerce Website Development",
        "description": ""
      },
      {
        "icon": "palette",
        "title": "UI/UX Design & Conversion Optimization",
        "description": ""
      },
      {
        "icon": "target",
        "title": "CMS Architecture & Content Management",
        "description": ""
      },
      {
        "icon": "search",
        "title": "Analytics & Tracking Integration",
        "description": ""
      }
    ]
  },
  "approach": {
    "__component": "sections.svc-approach-grid",
    "pill": "KEY CAPABILITIES",
    "headingPrefix": "",
    "headingSerif": "",
    "description": "",
    "cards": []
  },
  "cta": {
    "__component": "sections.svc-cta",
    "pill": "LET'S TALK",
    "headingPrefix": "Let's Build Your",
    "headingSerif": "Digital Future",
    "description1": "Ready to elevate your digital presence and drive real results? Let our team craft a tailored solution.",
    "btn1Label": "Connect Us ↗",
    "btn1Href": "#footer-consultation",
    "btn2Label": "Get a free consultation ↗",
    "btn2Href": "/contact"
  }
};

export function EzyrackScreen({
  data,
  page,
}: {
  data: LandingPayload;
  page?: PageItem | null;
}) {
  return (
    <CaseStudyRenderer
      data={data}
      page={page}
      defaultLayout="layout_1"
      defaults={DEFAULTS}
    />
  );
}
