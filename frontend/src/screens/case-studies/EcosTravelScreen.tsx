import { CaseStudyRenderer } from '@/components/case-studies/CaseStudyRenderer';
import type { CaseStudyDefaults } from '@/components/case-studies/CaseStudyRenderer';
import type { LandingPayload, PageItem } from '@/types/strapi';

const DEFAULTS: CaseStudyDefaults = {
  "hero": {
    "__component": "sections.hero",
    "variant": "compact",
    "chip": "CASE STUDY",
    "headlinePrefix": "EcosTravel",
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
    "headingSerif": "EcosTravel",
    "headingSuffix": "",
    "description": "A travel blog platform designed to inspire readers with travel stories, photography, and adventure content through a modern, clean, and user-friendly website.",
    "ctaLabel": "Visit the website ↗",
    "ctaHref": "#footer-consultation",
    "metaItems": [
      {
        "title": "INDUSTRY",
        "description": "Travel"
      },
      {
        "title": "REGION",
        "description": "India"
      },
      {
        "title": "SERVICES",
        "description": "WordPress Development · Web Design · SEO · Page Speed Optimization"
      }
    ],
    "clientOverviewPill": "OVERVIEW",
    "clientOverviewHeadingPrefix": "Client",
    "clientOverviewHeadingSerif": "Overview",
    "clientOverviewCards": [
      {
        "icon": "heart",
        "title": "EcosTravel",
        "description": "Building custom, scalable WordPress websites tailored to business needs."
      },
      {
        "icon": "globe",
        "title": "WordPress – Blog – SEO",
        "description": "Delivered a tailored digital solution focused on performance, usability, and measurable business growth."
      }
    ]
  },
  "meta": [
    {
      "title": "INDUSTRY",
      "description": "Travel"
    },
    {
      "title": "REGION",
      "description": "India"
    },
    {
      "title": "SERVICES",
      "description": "WordPress Development · Web Design · SEO · Page Speed Optimization"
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
        "description": "The client needed a visually engaging travel blog to showcase stories and photography while keeping the reading experience clean and organized."
      },
      {
        "icon": "settings",
        "title": "Technical Challenges",
        "description": "The site needed to combine elements from three reference websites into one cohesive experience while maintaining performance, usability, and scalability."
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
        "title": "WordPress Development",
        "description": ""
      },
      {
        "icon": "palette",
        "title": "Web Design",
        "description": ""
      },
      {
        "icon": "target",
        "title": "SEO Optimization",
        "description": ""
      },
      {
        "icon": "search",
        "title": "Page Speed Optimization",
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
        "icon": "clock",
        "title": "On-Time Delivery",
        "description": "The project was completed within the planned timeline."
      },
      {
        "icon": "heart",
        "title": "Client Satisfaction",
        "description": "The client was highly satisfied with the design and overall user experience."
      },
      {
        "icon": "gauge",
        "title": "Performance",
        "description": "Improved page speed and SEO readiness."
      }
    ]
  },
  "approach": {
    "__component": "sections.svc-approach-grid",
    "pill": "TECHNOLOGIES & TOOLS",
    "headingPrefix": "Tools & ",
    "headingSerif": "Technologies",
    "description": "Technologies and working methods identified in the published case study.",
    "cards": [
      {
        "icon": "wordpress",
        "title": "WordPress Developer",
        "description": "Building a custom, scalable WordPress website."
      },
      {
        "icon": "layout",
        "title": "Elementor",
        "description": "Creating responsive page layouts with Elementor."
      },
      {
        "icon": "database",
        "title": "ACF (Advanced Custom Fields)",
        "description": "Managing dynamic content with flexible custom fields."
      }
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

export function EcosTravelScreen({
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
