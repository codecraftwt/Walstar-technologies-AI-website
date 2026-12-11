import { CaseStudyRenderer } from '@/components/case-studies/CaseStudyRenderer';
import type { CaseStudyDefaults } from '@/components/case-studies/CaseStudyRenderer';
import type { LandingPayload, PageItem } from '@/types/strapi';

const DEFAULTS: CaseStudyDefaults = {
  "hero": {
    "__component": "sections.hero",
    "variant": "compact",
    "chip": "CASE STUDY",
    "headlinePrefix": "RoverDent",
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
    "headingSerif": "RoverDent",
    "headingSuffix": "",
    "description": "An intelligent dental practice management platform that unifies patient engagement, insurance management, billing, and communication for U.S. dental clinics, including the Zoe AI assistant.",
    "ctaLabel": "Visit the website ↗",
    "ctaHref": "#footer-consultation",
    "metaItems": [
      {
        "title": "INDUSTRY",
        "description": "Dental Practice Management"
      },
      {
        "title": "REGION",
        "description": "North America, United States"
      },
      {
        "title": "SERVICES",
        "description": "Product UX Strategy · UI/UX Design · Workflow Automation"
      }
    ],
    "clientOverviewPill": "OVERVIEW",
    "clientOverviewHeadingPrefix": "Client",
    "clientOverviewHeadingSerif": "Overview",
    "clientOverviewCards": [
      {
        "icon": "heart",
        "title": "RoverDent"
      },
      {
        "icon": "globe",
        "title": "Web Development – E-Commerce",
        "description": "Delivered a tailored digital solution focused on performance, usability, and measurable business growth."
      }
    ]
  },
  "meta": [
    {
      "title": "INDUSTRY",
      "description": "Dental Practice Management"
    },
    {
      "title": "REGION",
      "description": "North America, United States"
    },
    {
      "title": "SERVICES",
      "description": "Product UX Strategy · UI/UX Design · Workflow Automation"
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
        "description": "Dental clinics often face low appointment confirmations, revenue leakage, disconnected tools for scheduling and billing, and limited real-time visibility into bookings, payments, and operational performance."
      },
      {
        "icon": "settings",
        "title": "Technical Challenges",
        "description": "The platform needed to unify SMS, voice AI, email, and web chat; handle complex dental insurance rules; and support role-based workflows and flexible patient intake forms."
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
        "title": "Product UX strategy",
        "description": ""
      },
      {
        "icon": "palette",
        "title": "End-to-end UI/UX design",
        "description": ""
      },
      {
        "icon": "target",
        "title": "Design system creation",
        "description": ""
      },
      {
        "icon": "search",
        "title": "Workflow optimization for front desk teams",
        "description": ""
      },
      {
        "icon": "layers",
        "title": "AI chat & voice assistant experience design",
        "description": ""
      },
      {
        "icon": "gauge",
        "title": "Insurance and billing dashboards",
        "description": ""
      },
      {
        "icon": "workflow",
        "title": "Treatment plan financial visualization",
        "description": ""
      },
      {
        "icon": "chart-no-axes-combined",
        "title": "Follow-up automation with Kanban workflow",
        "description": ""
      },
      {
        "icon": "cloud",
        "title": "Analytics and KPI dashboard design",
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
        "icon": "calendar-check",
        "title": "Appointment Confirmations",
        "description": "32% increase in appointment confirmations."
      },
      {
        "icon": "workflow",
        "title": "Follow-Up Workload",
        "description": "45% reduction in manual follow-up workload."
      },
      {
        "icon": "trending-up",
        "title": "Treatment Plan Acceptance",
        "description": "28% increase in treatment plan acceptance."
      },
      {
        "icon": "clipboard-check",
        "title": "Pre-Visit Forms",
        "description": "22% increase in pre-visit form completion."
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
        "icon": "figma",
        "title": "Design",
        "description": "Figma component-based design system, scalable UI grid, design tokens, and interactive prototypes."
      },
      {
        "icon": "workflow",
        "title": "Research & Strategy",
        "description": "Workflow mapping, role-based task analysis, and usability evaluation."
      },
      {
        "icon": "chart-no-axes-combined",
        "title": "Product Patterns",
        "description": "KPI dashboards, Kanban workflow pipelines, financial data visualization, and conversational AI interface."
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

export function RoverDentScreen({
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
