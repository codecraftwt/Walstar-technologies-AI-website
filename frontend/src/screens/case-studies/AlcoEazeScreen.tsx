import { CaseStudyRenderer } from '@/components/case-studies/CaseStudyRenderer';
import type { CaseStudyDefaults } from '@/components/case-studies/CaseStudyRenderer';
import type { LandingPayload, PageItem } from '@/types/strapi';

const DEFAULTS: CaseStudyDefaults = {
  "hero": {
    "__component": "sections.hero",
    "variant": "compact",
    "chip": "CASE STUDY",
    "headlinePrefix": "AlcoEaze",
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
    "headingSerif": "AlcoEaze",
    "headingSuffix": "",
    "description": "Building scalable e-commerce experiences optimized for customer acquisition and retention.",
    "ctaLabel": "Visit the website ↗",
    "ctaHref": "#footer-consultation",
    "metaItems": [
      {
        "title": "INDUSTRY",
        "description": "Health & Wellness"
      },
      {
        "title": "REGION",
        "description": "United States"
      },
      {
        "title": "SERVICES",
        "description": "Shopify – CRO – E-Commerce"
      }
    ],
    "clientOverviewPill": "OVERVIEW",
    "clientOverviewHeadingPrefix": "Client",
    "clientOverviewHeadingSerif": "Overview",
    "clientOverviewCards": [
      {
        "icon": "heart",
        "title": "AlcoEaze",
        "description": "Building scalable e-commerce experiences optimized for customer acquisition and retention."
      },
      {
        "icon": "globe",
        "title": "Shopify – CRO – E-Commerce",
        "description": "Delivered a tailored digital solution focused on performance, usability, and measurable business growth."
      }
    ]
  },
  "meta": [
    {
      "title": "INDUSTRY",
      "description": "Health & Wellness"
    },
    {
      "title": "REGION",
      "description": "United States"
    },
    {
      "title": "SERVICES",
      "description": "Shopify – CRO – E-Commerce"
    }
  ],
  "capabilities": {
    "__component": "sections.svc-capabilities",
    "gridColumns": "cols_2",
    "pill": "CHALLENGES",
    "headingPrefix": "The Problems Holding Back",
    "headingSerif": "Growth",
    "showCardCta": false,
    "capabilityItems": [
      {
        "icon": "briefcase",
        "title": "Business Challenges",
        "description": "Many visitors were unfamiliar with recovery gummies and needed clear explanations about how the product works, its ingredients, and its benefits."
      }
    ]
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
        "title": "Custom Shopify Store Development",
        "description": ""
      },
      {
        "icon": "palette",
        "title": "Conversion Rate Optimization (CRO)",
        "description": ""
      },
      {
        "icon": "target",
        "title": "Mobile-First Responsive Development",
        "description": ""
      },
      {
        "icon": "search",
        "title": "Speed & Performance Optimization",
        "description": ""
      }
    ]
  },
  "resultsSection": {
    "__component": "sections.svc-approach-grid",
    "pill": "RESULTS",
    "headingPrefix": "The",
    "headingSerif": "Impact",
    "description": "Project outcomes described in the published case study.",
    "cards": [
      {
        "icon": "award",
        "title": "Strong Brand Positioning",
        "description": "Established a modern wellness brand presence through product storytelling and premium visual design."
      },
      {
        "icon": "shopping-cart",
        "title": "Improved Conversion Experience",
        "description": "Optimized product pages and subscription flows to create a smoother purchasing journey."
      },
      {
        "icon": "gauge",
        "title": "High-Performance Shopify Store",
        "description": "Delivered a fast, responsive, mobile-optimized shopping experience."
      },
      {
        "icon": "layers",
        "title": "Scalable E-Commerce Foundation",
        "description": "Built a flexible Shopify platform to support future product launches and marketing campaigns."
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

export function AlcoEazeScreen({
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
      defaultLayout="layout_2"
      defaults={DEFAULTS}
    />
  );
}
