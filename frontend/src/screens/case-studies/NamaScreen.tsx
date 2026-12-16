import { CaseStudyRenderer } from '@/components/case-studies/CaseStudyRenderer';
import type { CaseStudyDefaults } from '@/components/case-studies/CaseStudyRenderer';
import type { LandingPayload, PageItem } from '@/types/strapi';

const DEFAULTS: CaseStudyDefaults = {
  "hero": {
    "__component": "sections.hero",
    "variant": "compact",
    "chip": "CASE STUDY",
    "headlinePrefix": "NAMA",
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
    "headingSerif": "NAMA",
    "headingSuffix": "",
    "description": "Building scalable, high-performance websites with modern design systems and flexible content management.",
    "ctaLabel": "Visit the website ↗",
    "ctaHref": "#footer-consultation",
    "metaItems": [
      {
        "title": "CLIENT",
        "description": "NAMA"
      },
      {
        "title": "INDUSTRY",
        "description": "Activewear & Fashion"
      },
      {
        "title": "REGION",
        "description": "Global"
      },
      {
        "title": "SERVICES",
        "description": "Shopify – UI/UX – E-Commerce"
      }
    ],
    "clientOverviewPill": "OVERVIEW",
    "clientOverviewHeadingPrefix": "Client",
    "clientOverviewHeadingSerif": "Overview",
    "clientOverviewCards": [
      {
        "icon": "heart",
        "title": "NAMA",
        "description": "Building scalable, high-performance websites with modern design systems and flexible content management."
      },
      {
        "icon": "globe",
        "title": "Shopify – UI/UX – E-Commerce",
        "description": "Delivered a tailored digital solution focused on performance, usability, and measurable business growth."
      }
    ]
  },
  "meta": [
    {
      "title": "CLIENT",
      "description": "NAMA"
    },
    {
      "title": "INDUSTRY",
      "description": "Activewear & Fashion"
    },
    {
      "title": "REGION",
      "description": "Global"
    },
    {
      "title": "SERVICES",
      "description": "Shopify – UI/UX – E-Commerce"
    }
  ],
  "capabilities": {
    "__component": "sections.svc-capabilities",
    "gridColumns": "cols_2",
    "pill": "CHALLENGES",
    "headingPrefix": "The Problems Holding Back ",
    "headingSerif": "Growth",
    "showCardCta": false,
    "capabilityItems": [
      {
        "icon": "briefcase",
        "title": "Business Challenges",
        "description": "• Communicating a premium activewear brand identity online.\n• Improving product discovery across collections and categories.\n• Creating a frictionless shopping experience from landing to checkout.\n• Increasing conversion rates from both returning customers and new visitors.\n• Supporting seasonal launches and promotional campaigns without performance drops."
      },
      {
        "icon": "settings",
        "title": "Technical Challenges",
        "description": "• Integrating high-resolution product visuals without slowing page load times.\n• Structuring collections and filters for intuitive navigation.\n• Ensuring consistent mobile responsiveness across all device sizes.\n• Optimizing product pages for higher engagement and conversions.\n• Implementing scalable architecture for future catalog expansion."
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
        "title": "UX/UI Design Optimization",
        "description": ""
      },
      {
        "icon": "target",
        "title": "E-Commerce Conversion Optimization",
        "description": ""
      },
      {
        "icon": "search",
        "title": "Product Catalog Architecture",
        "description": ""
      },
      {
        "icon": "layers",
        "title": "Mobile Experience Enhancement",
        "description": ""
      },
      {
        "icon": "gauge",
        "title": "SEO & Organic Growth Strategy",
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
  "process": {
    "__component": "sections.svc-process",
    "pill": "STRATEGY",
    "headingPrefix": "Built Around ",
    "headingSerif": "Measurable Results",
    "steps": [
      {
        "number": "01",
        "title": "Premium Brand Experience",
        "description": "Developed a visually refined storefront that reflects NAMA's commitment to quality, elegance, and modern activewear culture."
      },
      {
        "number": "02",
        "title": "Conversion-Focused User Journey",
        "description": "Created intuitive navigation structures, streamlined shopping flows, and optimized product pages that guide users from discovery to checkout."
      },
      {
        "number": "03",
        "title": "Mobile-First Commerce",
        "description": "Implemented responsive design principles to ensure a seamless experience across smartphones, tablets, and desktop devices."
      },
      {
        "number": "04",
        "title": "Product Storytelling & Merchandising",
        "description": "Enhanced product presentation through engaging layouts, detailed product information, and collection-focused merchandising strategies."
      },
      {
        "number": "05",
        "title": "Performance & Scalability",
        "description": "Built a scalable e-commerce foundation capable of supporting new collections, seasonal campaigns, and long-term business growth."
      },
      {
        "number": "06",
        "title": "Shopify",
        "description": "Building scalable, high-performance websites with modern design systems and flexible content management."
      },
      {
        "number": "07",
        "title": "Figma",
        "description": "Designing user-centered interfaces and creating interactive design prototypes."
      },
      {
        "number": "08",
        "title": "SEO & Analytics",
        "description": "Implementing technical SEO and performance tracking for continuous optimization and growth."
      }
    ]
  },
  "resultsSection": {
    "__component": "sections.svc-approach-grid",
    "pill": "RESULTS",
    "headingPrefix": "The ",
    "headingSerif": "Impact",
    "description": "",
    "cards": [
      {
        "icon": "01",
        "title": "Enhanced Brand Positioning",
        "description": "Successfully transformed a complex AI fitness product into a clear, engaging, and professional digital experience."
      },
      {
        "icon": "02",
        "title": "Improved User Experience",
        "description": "Created an intuitive user journey that simplifies advanced AI coaching features and helps users quickly understand platform."
      },
      {
        "icon": "03",
        "title": "High Performance",
        "description": "Delivered a fast-loading, responsive website optimized for mobile and desktop users while maintaining strong performance standards."
      },
      {
        "icon": "04",
        "title": "Increased Conversion Opportunities",
        "description": "Implemented strategic call-to-actions, content hierarchy, and user flows designed to increase app downloads."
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

export function NamaScreen({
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
