import { CaseStudyRenderer } from '@/components/case-studies/CaseStudyRenderer';
import type { CaseStudyDefaults } from '@/components/case-studies/CaseStudyRenderer';
import type { LandingPayload, PageItem } from '@/types/strapi';

const DEFAULTS: CaseStudyDefaults = {
  "hero": {
    "__component": "sections.hero",
    "variant": "compact",
    "chip": "CASE STUDY",
    "headlinePrefix": "Top Tutors For Us",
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
    "headingSerif": "Top Tutors Connect",
    "headingSuffix": "",
    "description": "A tutoring operations platform that streamlines tutor onboarding, matching, scheduling, communication, and performance tracking for schools and academic programs.",
    "ctaLabel": "Visit the website ↗",
    "ctaHref": "#footer-consultation",
    "metaItems": [
      {
        "title": "INDUSTRY",
        "description": "Education / Tutoring & Student Success"
      },
      {
        "title": "REGION",
        "description": "United States"
      },
      {
        "title": "SERVICES",
        "description": "Full-Stack Web Application · Matching · Scheduling · Analytics"
      }
    ],
    "clientOverviewPill": "OVERVIEW",
    "clientOverviewHeadingPrefix": "Client",
    "clientOverviewHeadingSerif": "Overview",
    "clientOverviewCards": [
      {
        "icon": "heart",
        "title": "Top Tutors Connect",
        "description": "The frontend delivers a responsive and interactive user experience with visually appealing designs and seamless navigation."
      },
      {
        "icon": "globe",
        "title": "Web Platform – Marketplace – UI/UX",
        "description": "Delivered a tailored digital solution focused on performance, usability, and measurable business growth."
      }
    ]
  },
  "meta": [
    {
      "title": "INDUSTRY",
      "description": "Education / Tutoring & Student Success"
    },
    {
      "title": "REGION",
      "description": "United States"
    },
    {
      "title": "SERVICES",
      "description": "Full-Stack Web Application · Matching · Scheduling · Analytics"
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
        "description": "Tutoring programs often rely on spreadsheets, emails, and manual coordination to manage tutor assignments and schedules. As programs grow, managing students, tutors, and sessions becomes difficult and time-consuming."
      },
      {
        "icon": "settings",
        "title": "Technical Challenges",
        "description": "The platform required a smart matching engine based on subject expertise, availability, and program requirements. Recurring sessions, multiple time zones, notifications, and large school-program data imports also required a scalable architecture."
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
        "title": "Full-stack web application development",
        "description": ""
      },
      {
        "icon": "palette",
        "title": "Intelligent tutor–student matching engine",
        "description": ""
      },
      {
        "icon": "target",
        "title": "Scheduling and availability management",
        "description": ""
      },
      {
        "icon": "search",
        "title": "Messaging and notification system",
        "description": ""
      },
      {
        "icon": "layers",
        "title": "Reporting and analytics dashboards",
        "description": ""
      },
      {
        "icon": "gauge",
        "title": "Bulk data import/export tools (CSV)",
        "description": ""
      },
      {
        "icon": "workflow",
        "title": "Cloud and AI integrations",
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
        "icon": "workflow",
        "title": "Reduced Manual Coordination",
        "description": "Automated tutor–student matching reduced manual coordination."
      },
      {
        "icon": "calendar-check",
        "title": "Centralized Scheduling",
        "description": "Centralized scheduling and communication streamlined operations."
      },
      {
        "icon": "chart-no-axes-combined",
        "title": "Improved Program Visibility",
        "description": "Improved visibility into attendance, tutor performance, and program outcomes."
      },
      {
        "icon": "building-2",
        "title": "Scalable Platform",
        "description": "A scalable system designed to support large school and district deployments."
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
        "icon": "monitor",
        "title": "Frontend",
        "description": "Responsive and interactive user experience with seamless navigation."
      },
      {
        "icon": "server",
        "title": "Backend",
        "description": "Scalable server-side functionality for application workflows."
      },
      {
        "icon": "database",
        "title": "Database",
        "description": "Secure and organized storage of application data."
      },
      {
        "icon": "plug",
        "title": "Integrations",
        "description": "Connectivity for communication, automation, and external services."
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

export function TopTutorsConnectScreen({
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
