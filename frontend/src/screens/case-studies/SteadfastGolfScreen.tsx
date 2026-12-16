import { CaseStudyRenderer } from '@/components/case-studies/CaseStudyRenderer';
import type { CaseStudyDefaults } from '@/components/case-studies/CaseStudyRenderer';
import type { LandingPayload, PageItem } from '@/types/strapi';

const DEFAULTS: CaseStudyDefaults = {
  "hero": {
    "__component": "sections.hero",
    "variant": "compact",
    "chip": "CASE STUDY",
    "headlinePrefix": "Konduskar Kia",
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
    "headingSerif": "Konduskar Kia",
    "headingSuffix": "",
    "description": "Building custom, scalable WordPress websites tailored to business needs.",
    "ctaLabel": "Visit the website ↗",
    "ctaHref": "#footer-consultation",
    "metaItems": [
      {
        "title": "INDUSTRY",
        "description": "Automotive"
      },
      {
        "title": "REGION",
        "description": "India"
      },
      {
        "title": "SERVICES",
        "description": "Web Development – Fast Delivery"
      }
    ],
    "clientOverviewPill": "OVERVIEW",
    "clientOverviewHeadingPrefix": "Client",
    "clientOverviewHeadingSerif": "Overview",
    "clientOverviewCards": [
      {
        "icon": "heart",
        "title": "Konduskar Kia",
        "description": "Building custom, scalable WordPress websites tailored to business needs."
      },
      {
        "icon": "globe",
        "title": "Web Development – Fast Delivery",
        "description": "Delivered a tailored digital solution focused on performance, usability, and measurable business growth."
      }
    ]
  },
  "meta": [
    {
      "title": "INDUSTRY",
      "description": "Automotive"
    },
    {
      "title": "REGION",
      "description": "India"
    },
    {
      "title": "SERVICES",
      "description": "Web Development – Fast Delivery"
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
        "description": "The client provided minimal content and no clear design direction or references. This made it difficult to establish a defined aesthetic and content layout upfront."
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
        "title": "WordPress Website Development",
        "description": ""
      },
      {
        "icon": "palette",
        "title": "UI/UX Design using Elementor",
        "description": ""
      },
      {
        "icon": "target",
        "title": "SEO Optimization (On-page SEO setup)",
        "description": ""
      },
      {
        "icon": "search",
        "title": "Booking System Setup & Integration",
        "description": ""
      }
    ]
  },
  "resultsSection": {
    "__component": "sections.svc-approach-grid",
    "pill": "RESULTS",
    "headingPrefix": "Measurable Impact & ",
    "headingSerif": "Performance",
    "description": "Steadfast Golf progressed from zero organic and AI presence in January 2026 to a cited source across Google AI Overviews and leading LLMs.",
    "cards": [
      {
        "icon": "171",
        "title": "AI Overview Appearances",
        "description": "Steadfast Golf is now appearing across AI-powered search experiences, increasing the brand's visibility."
      },
      {
        "icon": "815",
        "title": "Organic Traffic",
        "description": "A growing stream of organic visitors is discovering Steadfast Golf through relevant search queries."
      },
      {
        "icon": "361",
        "title": "Organic Keywords",
        "description": "The website now ranks for hundreds of search terms related to golf shafts and custom fitting."
      },
      {
        "icon": "455",
        "title": "Referring Domains",
        "description": "A strong backlink profile from hundreds of referring domains has helped strengthen Steadfast Golf's online authority."
      }
    ]
  },
  "approach": {
    "__component": "sections.svc-approach-grid",
    "pill": "KEY CAPABILITIES",
    "headingPrefix": "What the Campaign ",
    "headingSerif": "Delivers",
    "description": "Steadfast Golf progressed from zero organic and AI presence in January 2026 to a cited source across Google AI Overviews and leading LLMs.",
    "cards": [
      { "icon": "✓", "title": "Improve organic search visibility and keyword rankings." },
      { "icon": "✓", "title": "Create SEO-optimized blog content." },
      { "icon": "✓", "title": "Optimize content for AI-driven search platforms." },
      { "icon": "✓", "title": "Drive targeted traffic through Meta Ads." },
      { "icon": "✓", "title": "Generate leads and conversions through Google Ads." }
    ]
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

export function SteadfastGolfScreen({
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
