import { CaseStudyRenderer } from '@/components/case-studies/CaseStudyRenderer';
import type { CaseStudyDefaults } from '@/components/case-studies/CaseStudyRenderer';
import type { LandingPayload, PageItem } from '@/types/strapi';

const DEFAULTS: CaseStudyDefaults = {
  "hero": {
    "__component": "sections.hero",
    "variant": "compact",
    "chip": "CASE STUDY",
    "headlinePrefix": "AGE Defy",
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
    "headingSerif": "AGE Defy",
    "headingSuffix": "",
    "description": "Premium Shopify store development for Shop Defy, with a focus on product presentation, conversion, and a streamlined shopping experience.",
    "ctaLabel": "Visit the website ↗",
    "ctaHref": "#footer-consultation",
    "metaItems": [
      {
        "title": "INDUSTRY",
        "description": "Wellness & Longevity"
      },
      {
        "title": "REGION",
        "description": "Global"
      },
      {
        "title": "SERVICES",
        "description": "Shopify – E-Commerce – Branding"
      }
    ],
    "clientOverviewPill": "OVERVIEW",
    "clientOverviewHeadingPrefix": "Client",
    "clientOverviewHeadingSerif": "Overview",
    "clientOverviewCards": [
      {
        "icon": "heart",
        "title": "AGE Defy",
        "description": "Building scalable e-commerce stores designed to maximize sales, performance, and customer experience."
      },
      {
        "icon": "globe",
        "title": "Shopify – E-Commerce – Branding",
        "description": "Delivered a tailored digital solution focused on performance, usability, and measurable business growth."
      }
    ]
  },
  "meta": [
    {
      "title": "INDUSTRY",
      "description": "Wellness & Longevity"
    },
    {
      "title": "REGION",
      "description": "Global"
    },
    {
      "title": "SERVICES",
      "description": "Shopify – E-Commerce – Branding"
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
        "description": "• The wellness and skincare industry is highly competitive. The website needed to establish credibility and clearly communicate product benefits to convert first-time visitors into customers.\n• The client wanted a clean and premium design that would highlight product quality while simplifying the customer decision-making process.\n• The shopping experience needed to reduce friction throughout the customer journey and encourage visitors to complete purchases."
      },
      {
        "icon": "settings",
        "title": "Technical Challenges",
        "description": "• The store required high-quality product imagery and engaging content while maintaining fast loading speeds and excellent performance.\n• With the majority of users shopping via mobile devices, ensuring a smooth and responsive experience across all screen sizes was essential.\n• The client needed an easy-to-manage Shopify backend for updating products, collections, offers, and promotional content."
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
        "title": "Shopify Store Development",
        "description": ""
      },
      {
        "icon": "palette",
        "title": "Product Page Design & Optimization",
        "description": ""
      },
      {
        "icon": "target",
        "title": "Conversion Rate Optimization",
        "description": ""
      },
      {
        "icon": "search",
        "title": "Third-Party App Integration",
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

export function AgeDefyScreen({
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
