import { CaseStudyRenderer } from '@/components/case-studies/CaseStudyRenderer';
import type { CaseStudyDefaults } from '@/components/case-studies/CaseStudyRenderer';
import type { LandingPayload, PageItem } from '@/types/strapi';

const DEFAULTS: CaseStudyDefaults = {
  "hero": {
    "__component": "sections.hero",
    "variant": "compact",
    "chip": "CASE STUDY",
    "headlinePrefix": "Itinerary Insiders",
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
    "headingSerif": "Itinerary Insiders",
    "headingSuffix": "",
    "description": "Developed a fast, modern, and visually immersive travel website using Framer's advanced design and development capabilities.",
    "ctaLabel": "Visit the website ↗",
    "ctaHref": "#footer-consultation",
    "metaItems": [
      {
        "title": "INDUSTRY",
        "description": "Travel & Hospitality"
      },
      {
        "title": "REGION",
        "description": "Global"
      },
      {
        "title": "SERVICES",
        "description": "Web Development – UI/UX – CMS"
      }
    ],
    "clientOverviewPill": "OVERVIEW",
    "clientOverviewHeadingPrefix": "Client",
    "clientOverviewHeadingSerif": "Overview",
    "clientOverviewCards": [
      {
        "icon": "heart",
        "title": "Itinerary Insiders",
        "description": "Developed a fast, modern, and visually immersive travel website using Framer's advanced design and development capabilities."
      },
      {
        "icon": "globe",
        "title": "Web Development – UI/UX – CMS",
        "description": "Delivered a tailored digital solution focused on performance, usability, and measurable business growth."
      }
    ]
  },
  "meta": [
    {
      "title": "INDUSTRY",
      "description": "Travel & Hospitality"
    },
    {
      "title": "REGION",
      "description": "Global"
    },
    {
      "title": "SERVICES",
      "description": "Web Development – UI/UX – CMS"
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
        "title": "Travel Website Design",
        "description": ""
      },
      {
        "icon": "palette",
        "title": "Framer Website Development",
        "description": ""
      },
      {
        "icon": "target",
        "title": "CMS Implementation",
        "description": ""
      },
      {
        "icon": "search",
        "title": "SEO Optimization",
        "description": ""
      },
      {
        "icon": "layers",
        "title": "Performance Optimization",
        "description": ""
      },
      {
        "icon": "gauge",
        "title": "Responsive UI/UX Design",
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

export function ItineraryInsidersScreen({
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
