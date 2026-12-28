export const INITIAL_SITE_SETTING: any = {};
export const INITIAL_SERVICES: any[] = [
  {
    title: 'Startups & SMEs',
    slug: 'startups-and-smes',
    shortDescription:
      'Launch-ready MVPs, scalable web & mobile platforms, and dedicated engineering teams tailored for startups and growing SMEs.',
    isFeatured: true,
    sortOrder: 12,
    sections: [
      {
        __component: 'sections.hero',
        variant: 'compact',
        chip: 'Startups & SMEs',
        headlinePrefix: 'Build & Scale Your',
        headlineSerif: 'Startup Faster',
        description:
          'From rapid MVP development to full-scale product engineering, we help startups and SMEs launch with confidence and scale without technical debt.',
        primaryCtaLabel: 'Get a Quote',
        primaryCtaHref: '#contact-form',
      },
      {
        __component: 'sections.svc-intro',
        pill: 'BUILT FOR GROWTH',
        headingPrefix: 'Launch Smarter,',
        headingSerif: 'Scale Faster',
        description:
          'We partner with founders and SME leaders to turn ideas into reliable digital products—combining lean architecture, modern UI/UX, and predictable delivery.',
        ctaLabel: 'Request a Quote',
        ctaHref: '#contact-form',
      },
      {
        __component: 'sections.svc-capabilities',
        pill: 'WHAT WE DELIVER',
        headingPrefix: 'End-to-End',
        headingSerif: 'Startup & SME Solutions',
        description:
          'Everything you need to go from concept to market and scale sustainably.',
        gridColumns: 'cols_3',
        showCardCta: false,
        capabilityItems: [
          {
            title: 'Rapid MVP Development',
            description:
              'Validate your idea quickly with a production-ready MVP built for speed, feedback, and investor demos.',
            icon: 'rocket',
          },
          {
            title: 'Scalable Web & Mobile Apps',
            description:
              'Modern React, Next.js, and cross-platform mobile applications engineered to grow with your user base.',
            icon: 'code',
          },
          {
            title: 'Dedicated Product Teams',
            description:
              'Flexible, senior engineering pods that integrate seamlessly with your roadmap and business goals.',
            icon: 'team',
          },
        ],
      },
      {
        __component: 'sections.svc-benefits',
        pill: 'WHY CHOOSE US',
        headingPrefix: 'Built for',
        headingSerif: 'Startup Speed & Reliability',
        description:
          'We combine lean product strategy with production-grade engineering so you can move fast without compromising quality.',
        items: [
          {
            title: 'Faster Time-to-Market',
            description: 'Launch your MVP in weeks, not months, with iterative sprints and clear milestones.',
          },
          {
            title: 'Cost-Effective Scaling',
            description: 'Flexible engagement models designed for seed-stage budgets and growing SMEs.',
          },
          {
            title: 'Clean, Maintainable Code',
            description: 'Modern architecture that your future in-house team can easily extend and scale.',
          },
        ],
      },
      {
        __component: 'sections.svc-process',
        pill: 'OUR PROCESS',
        headingPrefix: 'How We',
        headingSerif: 'Build Together',
        description:
          'A transparent, milestone-driven workflow from discovery to launch and beyond.',
        steps: [
          {
            stepNumber: '01',
            title: 'Discovery & Scope',
            description: 'Align on core user flows, MVP priorities, and technical architecture.',
          },
          {
            stepNumber: '02',
            title: 'UI/UX & Prototyping',
            description: 'Design intuitive, conversion-focused interfaces and interactive prototypes.',
          },
          {
            stepNumber: '03',
            title: 'Agile Development',
            description: 'Ship working features in weekly sprints with continuous QA and demos.',
          },
          {
            stepNumber: '04',
            title: 'Launch & Scale',
            description: 'Deploy to production, monitor performance, and iterate based on real user feedback.',
          },
        ],
      },
      {
        __component: 'sections.svc-approach-grid',
        pill: 'OUR APPROACH',
        headingPrefix: 'What Sets',
        headingSerif: 'Our Delivery Apart',
        description:
          'Practical engineering habits that keep startups and SMEs ahead.',
        items: [
          {
            title: 'Lean Product Mindset',
            description: 'Focus on features that drive real user adoption and business metrics.',
          },
          {
            title: 'Full-Stack Ownership',
            description: 'Frontend, backend, cloud, and DevOps handled under one roof.',
          },
          {
            title: 'Transparent Communication',
            description: 'Direct Slack/Meet access, weekly demos, and clear sprint reporting.',
          },
        ],
      },
      {
        __component: 'sections.svc-cta',
        pill: "Let's Talk",
        headingPrefix: 'Ready to Launch Your',
        headingSerif: 'Next Big Idea?',
        description1:
          'Tell us about your product vision and timeline. Our team will help you plan a lean, high-impact roadmap.',
        btn1Label: 'Get a Quote',
        btn1Href: '#contact-form',
      },
    ],
  },
];
export const INITIAL_PRODUCTS: any[] = [];
export const INITIAL_CASE_STUDIES: any[] = [];
export const INITIAL_TESTIMONIALS: any[] = [];
export const INITIAL_FOOTER: Record<string, any> = {};

export const INITIAL_PAGES: Array<Record<string, any>> = [
  {
    "title": "Drupal to WordPress Migration",
    "slug": "drupal-to-wordpress",
    "pageType": "service",
    "seoTitle": "Drupal to WordPress Migration | Walstar Technologies",
    "seoDescription": "Get a Secure, SEO-Safe, and Zero-Downtime Drupal to WordPress Migration Handled by Experienced WordPress Experts.",
    "sections": [
      {
        "__component": "sections.hero",
        "variant": "compact",
        "chip": "Migration Services",
        "headlinePrefix": "Drupal to WordPress Migration",
        "description": "Seamless, SEO-safe, and zero-downtime migration from Drupal to WordPress handled by experienced engineers."
      },
      {
        "__component": "sections.migration-intro",
        "badgeText": "Drupal to WordPress Migration Service",
        "headingPrefix": "Migrate from Drupal Website to WordPress",
        "headingSerif": "without Losing SEO, Data, or Rankings",
        "description": "Get a Secure, SEO-Safe, and Zero-Downtime Drupal to WordPress Migration Handled by Experienced WordPress Experts.",
        "features": [
          {
            "label": "Zero Downtime",
            "iconName": "clock"
          },
          {
            "label": "SEO-Safe Migration",
            "iconName": "target"
          },
          {
            "label": "100% Data Security",
            "iconName": "shield"
          },
          {
            "label": "Faster Website Performance",
            "iconName": "zap"
          }
        ],
        "formTitle": "Drupal To WordPress Migration",
        "formSubmitLabel": "Get free migration estimate"
      },
      {
        "__component": "sections.partner-strip",
        "logos": [
          {
            "name": "BigCommerce"
          },
          {
            "name": "Shopify"
          },
          {
            "name": "Blacksmith"
          },
          {
            "name": "Razorpay"
          },
          {
            "name": "Certified"
          },
          {
            "name": "Clutch"
          }
        ]
      },
      {
        "__component": "sections.migration-audit",
        "badgeText": "Free Drupal Migration Audit",
        "headingPrefix": "Let’s Get Started With a",
        "headingSerif": "Free Consultation",
        "description": "Share your project details with us, and our experts will contact you to discuss the best migration strategy for your business.",
        "subtitle": "Why Businesses Trust Walstar for Website Migration :",
        "items": [
          {
            "text": "500+ Projects Delivered"
          },
          {
            "text": "8+ Years Web Development Experience"
          },
          {
            "text": "SEO-Safe Migration Process"
          },
          {
            "text": "Dedicated Migration Expert"
          },
          {
            "text": "Post-Migration Support Included"
          }
        ],
        "ctaLabel": "Request Free Drupal Migration Audit",
        "ctaHref": "#migration-enquiry"
      },
      {
        "__component": "sections.svc-capabilities",
        "pill": "CHALLENGES",
        "headingPrefix": "Why Businesses",
        "headingSerif": "Leave Drupal",
        "description": "Helping businesses migrate with minimal downtime and complete Data Security.",
        "gridColumns": "cols_3",
        "showCardCta": false,
        "capabilityItems": [
          {
            "title": "Complex Website Management",
            "description": "Managing content structures, modules, permissions, and backend workflows in Drupal can become difficult for non-technical teams and growing businesses.",
            "icon": "settings"
          },
          {
            "title": "Expensive Maintenance & Development",
            "description": "Drupal websites often require ongoing developer support, custom maintenance, and technical expertise, increasing long-term operational costs.",
            "icon": "wallet"
          },
          {
            "title": "SEO & Performance Optimization Limitations",
            "description": "While Drupal supports SEO functionality, businesses often move to WordPress for easier SEO management, plugin flexibility, and streamlined optimization workflows.",
            "icon": "search"
          },
          {
            "title": "Scalability & Upgrade Challenges",
            "description": "Major Drupal version upgrades and custom module compatibility can create complexity, redevelopment costs, and scalability challenges over time.",
            "icon": "layers"
          },
          {
            "title": "Limited Flexibility For Marketing Teams",
            "description": "Marketing and content teams may find Drupal less intuitive for managing landing pages, publishing workflows, and day-to-day website updates.",
            "icon": "megaphone"
          },
          {
            "title": "Ongoing Support & Maintenance",
            "description": "Managing content structures, modules, permissions, and backend workflows in Drupal can become difficult for non-technical teams and growing businesses.",
            "icon": "headphones"
          }
        ]
      },
      {
        "__component": "sections.svc-benefits",
        "pill": "OUR PROCESS",
        "headingPrefix": "Migrate from",
        "headingSerif": "Drupal to WordPress",
        "benefitItems": [
          {
            "title": "Discovery & migration assessment",
            "description": "We thoroughly audit your Drupal website's structure, content, integrations, functionality, and SEO performance to create a clear WordPress migration strategy with risk assessment, timeline, and cost estimation.",
            "icon": "search"
          },
          {
            "title": "WordPress architecture planning",
            "description": "We plan and structure your WordPress website by mapping Drupal content, rebuilding custom post types and taxonomies, defining Gutenberg blocks, and establishing a scalable theme and hosting strategy.",
            "icon": "layers"
          },
          {
            "title": "Structured content migration",
            "description": "We migrate all Drupal content, media, and relationships to WordPress using automated scripts, detailed validation, URL redirects, and staged quality checks to ensure data accuracy.",
            "icon": "database"
          },
          {
            "title": "Integration rebuild & quality assurance",
            "description": "We rebuild and thoroughly test all third-party integrations while validating performance, editorial workflows, security, compliance, and accessibility to ensure a smooth WordPress launch.",
            "icon": "shield"
          },
          {
            "title": "Launch & post-migration support",
            "description": "We launch your WordPress website with zero downtime, rollback protection, continuous monitoring, 30 days of dedicated support, technical documentation, and team training.",
            "icon": "rocket"
          }
        ]
      },
      {
        "__component": "sections.migration-comparison",
        "badgeText": "Don’t let a failed migration undermine it.",
        "headingPrefix": "Moving away from Drupal is",
        "headingSerif": "the smart move.",
        "intro": "In nearly every Drupal migration, the same three problems surface repeatedly. Here’s how we solve each one.",
        "cards": [
          {
            "problemTitle": "Scalability & Upgrade Challenges",
            "problemDescription": "Major Drupal version upgrades and custom module compatibility can create complexity, redevelopment costs, and scalability challenges over time.",
            "solutionTitle": "How We Protect SEO Performance",
            "solutionDescription": "We review every URL before migration starts, verify redirect behavior, and perform a full crawl test before the DNS cutover happens."
          },
          {
            "problemTitle": "Content Consistency",
            "problemDescription": "Drupal’s node architecture, framework, and Views don’t translate directly into WordPress. Without detailed planning, content arrives disorganized.",
            "solutionTitle": "How We Protect Content Accuracy",
            "solutionDescription": "We document every content type, taxonomy structure, field, and View during discovery. Everything is checked and validated against the original source."
          },
          {
            "problemTitle": "Team Efficiency",
            "problemDescription": "Your team already struggled to publish independently in Drupal without developer support. A poor migration simply recreates the same dependency in WordPress.",
            "solutionTitle": "How We Prevent Adoption Issues",
            "solutionDescription": "We design the platform around your team’s real publishing workflows. Live onboarding sessions and 30 days of Hypercare support are included by default."
          }
        ]
      },
      {
        "__component": "sections.migration-results",
        "badgeText": "Enterprise logistics platform migrates from",
        "headingPrefix": "Drupal to WordPress with",
        "headingSerif": "major performance improvements",
        "quote": "“We design the platform around your team’s real publishing workflows. Live onboarding sessions and 30 days of Hypercare support are included by default.”",
        "authorName": "Brian Stark",
        "authorRole": "Client",
        "highlights": [
          {
            "text": "500+ Projects Delivered"
          },
          {
            "text": "8+ Years Web Development Experience"
          },
          {
            "text": "SEO-Safe Migration Process"
          },
          {
            "text": "Dedicated Migration Expert"
          },
          {
            "text": "Post-Migration Support Included"
          }
        ],
        "metrics": [
          {
            "label": "Performance Score",
            "source": "PageSpeed Insights"
          },
          {
            "label": "Core Web Vitals",
            "source": "PageSpeed Insights"
          }
        ],
        "beforeLabel": "Before",
        "beforePlatform": "Drupal",
        "beforeScore": "48",
        "beforeStatus": "✕ Failed",
        "afterLabel": "After",
        "afterPlatform": "Wordpress",
        "afterScore": "93",
        "afterStatus": "✓ Passed"
      },
      {
        "__component": "sections.comparison-table",
        "badgeText": "Comparison",
        "headingPrefix": "Rebuilding on Drupal Again?",
        "headingSerif": "There’s a Better Alternative.",
        "intro": "Compare the long-term value of staying on Drupal vs moving to WordPress.",
        "leftColumnLabel": "Continue with Drupal",
        "rightColumnLabel": "Migrate to WordPress",
        "rows": [
          {
            "feature": "Upgrade Process",
            "leftValue": "Major Drupal upgrades often require rebuilding custom modules, themes, and integrations every few years.",
            "rightValue": "WordPress offers smoother updates with long-term backward compatibility and fewer disruptions."
          },
          {
            "feature": "Maintenance Cost",
            "leftValue": "Ongoing development, module updates, and support costs can become expensive over time.",
            "rightValue": "Lower maintenance costs allow you to focus more on growth and business improvements."
          },
          {
            "feature": "Content Management",
            "leftValue": "Many layout and structure changes still depend on developer assistance.",
            "rightValue": "WordPress gives your team full control with an easy visual editor and flexible page builder tools."
          },
          {
            "feature": "Plugin & Extension Ecosystem",
            "leftValue": "Some Drupal modules become outdated or unsupported, creating compatibility challenges.",
            "rightValue": "A large and active WordPress plugin ecosystem makes adding features simple and scalable."
          },
          {
            "feature": "Scalability & Flexibility",
            "leftValue": "Frequent upgrades and technical complexity can slow down future expansion.",
            "rightValue": "WordPress provides a flexible platform that scales easily with your business needs."
          },
          {
            "feature": "Ownership & Control",
            "leftValue": "Major Drupal version changes may require significant redevelopment efforts.",
            "rightValue": "With WordPress, you maintain full ownership and can evolve your website at your own pace."
          }
        ]
      },
      {
        "__component": "sections.migration-stats",
        "headingPrefix": "Why Businesses Trust us for",
        "headingSerif": "Website Migration",
        "stats": [
          {
            "value": "500+",
            "label": "Projects Delivered"
          },
          {
            "value": "8+",
            "label": "Years Of Web Development Experience"
          },
          {
            "value": "460+",
            "label": "Happy Clients Worldwide"
          },
          {
            "value": "140+",
            "label": "IT Network"
          }
        ]
      },
      {
        "__component": "sections.svc-approach-grid",
        "pill": "BENEFITS",
        "headingPrefix": "The Enterprise",
        "headingSerif": "Benefits of WordPress",
        "description": "Own the platform, shape the roadmap, and publish content without relying on developers.",
        "cards": [
          {
            "title": "Fully Owned Platform",
            "description": "No platform licensing costs. Your website and code belong to you. Extend it, customize it, or switch partners whenever needed.",
            "icon": "key"
          },
          {
            "title": "Publishing Autonomy",
            "description": "Gutenberg blocks give marketing teams a flexible visual builder. Create, edit, and launch pages without submitting developer requests",
            "icon": "edit"
          },
          {
            "title": "Flexible Plugin & Integration Ecosystem",
            "description": "Access thousands of WordPress plugins and integrations to extend website functionality without complex custom development or platform limitations.",
            "icon": "plug"
          },
          {
            "title": "Improved Performance & Scalability",
            "description": "WordPress allows businesses to scale websites efficiently with better performance optimization, responsive design, flexible hosting options.",
            "icon": "gauge"
          }
        ]
      },
      {
        "__component": "sections.what-we-migrate",
        "badgeText": "What we migrate",
        "headingPrefix": "What We Safely Migrate From",
        "headingSerif": "Drupal to WordPress",
        "intro": "Own the platform, shape the roadmap, and publish content without relying on developers.",
        "items": [
          {
            "label": "Pages & Posts",
            "background": "#f6f7fd",
            "iconName": "pages"
          },
          {
            "label": "Images & Media Files",
            "background": "#fdfeff",
            "iconName": "media"
          },
          {
            "label": "Menus & Navigation",
            "background": "#ffefec",
            "iconName": "menus"
          },
          {
            "label": "SEO Titles",
            "background": "#eef7f3",
            "iconName": "seo"
          },
          {
            "label": "URLs & Redirects",
            "background": "#f9f6ef",
            "iconName": "urls"
          },
          {
            "label": "Blog Content",
            "background": "#f9f6ef",
            "iconName": "blog"
          },
          {
            "label": "Contact Forms",
            "background": "#eef7f3",
            "iconName": "forms"
          },
          {
            "label": "User Data",
            "background": "#ffefec",
            "iconName": "users"
          },
          {
            "label": "Design Layout",
            "background": "#f6f7fd",
            "iconName": "layout"
          },
          {
            "label": "Custom Features",
            "background": "#fdfeff",
            "iconName": "custom"
          }
        ]
      },
      {
        "__component": "sections.faq-section",
        "items": [
          {
            "question": "How long does Drupal to WordPress migration take?",
            "answer": "The migration timeline depends on your website size and complexity. Small websites usually take 1–2 weeks, while enterprise-level websites may require additional time."
          },
          {
            "question": "Will there be any downtime during migration?",
            "answer": "We use staging environments and planned deployment strategies to ensure minimal downtime during the migration process."
          },
          {
            "question": "Is my data safe during migration?",
            "answer": "Yes, we follow secure migration practices, including complete backups and testing, to ensure zero data loss."
          },
          {
            "question": "Will my SEO rankings be affected after migration?",
            "answer": "No, we preserve URL structures, redirects, metadata, and SEO settings to maintain your search engine rankings."
          },
          {
            "question": "Can you migrate custom Drupal functionalities?",
            "answer": "Yes, we can migrate or rebuild custom modules, APIs, integrations, and advanced functionalities in WordPress."
          }
        ]
      }
    ]
  },
  {
    "title": "Joomla to WordPress Migration",
    "slug": "joomla-to-wordpress",
    "pageType": "service",
    "seoTitle": "Joomla to WordPress Migration | Walstar Technologies",
    "seoDescription": "Get a Secure, SEO-Safe, and Zero-Downtime Joomla to WordPress Migration Handled by Experienced WordPress Experts.",
    "sections": [
      {
        "__component": "sections.hero",
        "variant": "compact",
        "chip": "Migration Services",
        "headlinePrefix": "Joomla to WordPress Migration",
        "description": "Seamless, SEO-safe, and zero-downtime migration from Joomla to WordPress handled by experienced engineers."
      },
      {
        "__component": "sections.migration-intro",
        "badgeText": "Joomla to WordPress Migration Service",
        "headingPrefix": "Upgrade Joomla Website to WordPress",
        "headingSerif": "for Better Performance and Security",
        "description": "Get a Secure, SEO-Safe, and Zero-Downtime Joomla-to-WordPress Migration Handled by Experienced WordPress Experts.",
        "features": [
          {
            "label": "Zero Downtime",
            "iconName": "clock"
          },
          {
            "label": "SEO-Safe Migration",
            "iconName": "target"
          },
          {
            "label": "100% Data Security",
            "iconName": "shield"
          },
          {
            "label": "Faster Website Performance",
            "iconName": "zap"
          }
        ],
        "formTitle": "Joomla to WordPress Migration",
        "formSubmitLabel": "Get Free Migration Estimate"
      },
      {
        "__component": "sections.partner-strip",
        "logos": [
          {
            "name": "BigCommerce"
          },
          {
            "name": "Shopify"
          },
          {
            "name": "Blacksmith"
          },
          {
            "name": "Razorpay"
          },
          {
            "name": "Certified"
          },
          {
            "name": "Clutch"
          }
        ]
      },
      {
        "__component": "sections.migration-audit",
        "badgeText": "Free Joomla Migration Audit",
        "headingPrefix": "Let’s Get Started With a",
        "headingSerif": "Free Consultation",
        "description": "Share your project details with us, and our experts will contact you to discuss the best migration strategy for your business.",
        "subtitle": "Why Businesses Trust Walstar for Website Migration :",
        "items": [
          {
            "text": "500+ Projects Delivered"
          },
          {
            "text": "8+ Years Web Development Experience"
          },
          {
            "text": "SEO-Safe Migration Process"
          },
          {
            "text": "Dedicated Migration Expert"
          },
          {
            "text": "Post-Migration Support Included"
          }
        ],
        "ctaLabel": "Request Free Joomla Migration Audit",
        "ctaHref": "#migration-enquiry"
      },
      {
        "__component": "sections.svc-capabilities",
        "pill": "CHALLENGES",
        "headingPrefix": "Why Businesses",
        "headingSerif": "Leave Joomla",
        "description": "Helping businesses migrate from Joomla to WordPress with minimal downtime and complete Data Security.",
        "gridColumns": "cols_3",
        "showCardCta": false,
        "capabilityItems": [
          {
            "title": "Outdated Joomla Websites Are More Vulnerable to Security Attacks",
            "description": "Older Joomla installations and outdated extensions can create security vulnerabilities, making websites harder to protect and maintain over time.",
            "icon": "shield"
          },
          {
            "title": "Limited Updates & Extensions",
            "description": "Many Joomla extensions receive limited support or compatibility updates, restricting functionality and future scalability.",
            "icon": "layers"
          },
          {
            "title": "Difficult Backend Management",
            "description": "Managing content, users, and website settings in Joomla can feel complex, especially for non-technical teams.",
            "icon": "settings"
          },
          {
            "title": "Expensive Maintenance",
            "description": "Custom fixes, extension conflicts, and ongoing technical support often increase long-term maintenance costs.",
            "icon": "wallet"
          },
          {
            "title": "SEO Limitations",
            "description": "Joomla websites may require additional configuration and extensions to achieve the same SEO flexibility that WordPress offers more naturally.",
            "icon": "search"
          },
          {
            "title": "Mobile Responsiveness Issues",
            "description": "Older Joomla themes may not deliver a fully responsive experience across modern devices, affecting usability and engagement.",
            "icon": "smartphone"
          }
        ]
      },
      {
        "__component": "sections.svc-benefits",
        "pill": "Our Process",
        "headingPrefix": "Migrate from",
        "headingSerif": "Joomla to WordPress",
        "benefitItems": [
          {
            "title": "1. Website Analysis & Planning",
            "description": "We begin by reviewing your existing Joomla website structure, content, extensions, and functionalities. Our migration experts create a customized migration strategy to ensure a smooth and risk-free transition to WordPress.",
            "icon": "search"
          },
          {
            "title": "2. Secure Backup & Data Preparation",
            "description": "Before starting the migration, we create a complete backup of your Joomla website to protect all important files, databases, and media assets during the migration process.",
            "icon": "layers"
          },
          {
            "title": "3. Content & Media Migration",
            "description": "Our team carefully transfers all website content from Joomla to WordPress, including pages, blogs, images, videos, categories, menus, and other essential website data.",
            "icon": "database"
          },
          {
            "title": "4. Theme & Functionality Setup",
            "description": "We recreate or customize your website design in WordPress and replace Joomla extensions with suitable WordPress plugins to maintain functionality and improve user experience.",
            "icon": "shield"
          },
          {
            "title": "5. Website Launch & Ongoing Support",
            "description": "After successful testing, we launch your new WordPress website with minimal downtime and provide ongoing support to ensure smooth performance and long-term stability.",
            "icon": "rocket"
          }
        ]
      },
      {
        "__component": "sections.migration-comparison",
        "badgeText": "Don’t Let a Poor Migration Affect Your Business",
        "headingPrefix": "Move from Joomla to WordPress",
        "headingSerif": "with Confidence",
        "intro": "We don’t just migrate Joomla websites we modernize them with AI-ready architecture, faster performance, better SEO, and scalable WordPress systems.",
        "cards": [
          {
            "problemTitle": "SEO Preservation",
            "problemDescription": "Your website rankings and organic traffic are valuable. Without proper URL mapping and SEO migration, search visibility can drop after migration.",
            "solutionTitle": "How We Protect SEO Performance",
            "solutionDescription": "We preserve metadata, maintain URL structures, implement 301 redirects, and perform detailed SEO testing before the website goes live."
          },
          {
            "problemTitle": "Content Accuracy",
            "problemDescription": "Joomla websites often contain complex content structures, categories, menus, and media files that require careful migration to WordPress.",
            "solutionTitle": "How We Maintain Content Structure",
            "solutionDescription": "We accurately migrate pages, blogs, images, menus, categories, and media while preserving formatting and overall website organization."
          },
          {
            "problemTitle": "Website Functionality",
            "problemDescription": "Joomla extensions and custom features may not directly work in WordPress without proper replacement and configuration.",
            "solutionTitle": "How We Rebuild Functionality",
            "solutionDescription": "We replace Joomla extensions with suitable WordPress plugins and recreate custom functionalities for smooth website performance."
          }
        ]
      },
      {
        "__component": "sections.migration-results",
        "badgeText": "Enterprise Joomla Website Successfully Migrated to WordPress",
        "headingPrefix": "Joomla to WordPress Migration with",
        "headingSerif": "Better Speed, SEO & Scalability",
        "quote": "“Migrating from Joomla to WordPress gave us a faster, more flexible, and easier-to-manage website while preserving the user experience and SEO performance we had already built.”",
        "authorName": "Pat Dolan",
        "authorRole": "CEO",
        "highlights": [
          {
            "text": "Website Performance Score Improved Significantly"
          },
          {
            "text": "SEO Rankings & Search Visibility Successfully Preserved"
          },
          {
            "text": "Faster Website Speed & Better Core Web Vitals"
          },
          {
            "text": "Existing Website Design Maintained During Migration"
          },
          {
            "text": "Improved Content Management & Publishing Workflow"
          },
          {
            "text": "Scalable WordPress Architecture for Future Growth"
          }
        ],
        "metrics": [
          {
            "label": "Performance Score",
            "source": "PageSpeed Insights"
          },
          {
            "label": "Core Web Vitals",
            "source": "PageSpeed Insights"
          }
        ],
        "beforeLabel": "Before",
        "beforePlatform": "Joomla",
        "beforeScore": "45",
        "beforeStatus": "✕ Failed",
        "afterLabel": "After",
        "afterPlatform": "WordPress",
        "afterScore": "95",
        "afterStatus": "✓ Passed"
      },
      {
        "__component": "sections.comparison-table",
        "badgeText": "Comparison",
        "headingPrefix": "Rebuilding your Website on",
        "headingSerif": "Joomla again?",
        "intro": "Switch from Joomla to WordPress for Better Flexibility & Growth",
        "leftColumnLabel": "Continue with Joomla",
        "rightColumnLabel": "Migrate to WordPress",
        "rows": [
          {
            "feature": "Website Management",
            "leftValue": "Managing content and layouts often requires technical knowledge or developer support.",
            "rightValue": "WordPress offers an intuitive dashboard with easy content management and visual editing tools."
          },
          {
            "feature": "Maintenance & Updates",
            "leftValue": "Joomla updates and extension compatibility can become complex over time.",
            "rightValue": "WordPress provides smoother updates with a large ecosystem of regularly maintained plugins."
          },
          {
            "feature": "SEO Flexibility",
            "leftValue": "SEO optimization may require additional configuration and technical setup.",
            "rightValue": "WordPress offers powerful SEO tools and plugins for better search engine visibility."
          },
          {
            "feature": "Design & Customization",
            "leftValue": "Custom design changes can take more development effort and time.",
            "rightValue": "WordPress allows faster customization with flexible themes and page builders."
          },
          {
            "feature": "Plugin & Extension Support",
            "leftValue": "Some Joomla extensions may become outdated or difficult to maintain.",
            "rightValue": "WordPress has a vast plugin marketplace for scalable website functionality."
          },
          {
            "feature": "Business Scalability",
            "leftValue": "Expanding website features may require complex redevelopment.",
            "rightValue": "WordPress makes scaling your website easier with flexible integrations and tools."
          },
          {
            "feature": "Cost Efficiency",
            "leftValue": "Ongoing maintenance and development costs can increase over time.",
            "rightValue": "Lower development and maintenance costs help businesses grow more efficiently."
          }
        ]
      },
      {
        "__component": "sections.migration-stats",
        "headingPrefix": "Why Businesses Trust Us for",
        "headingSerif": "Website Migration",
        "stats": [
          {
            "value": "500+",
            "label": "Website Delivered"
          },
          {
            "value": "8+",
            "label": "Years Of Web Development Experience"
          },
          {
            "value": "450+",
            "label": "Global Clients"
          },
          {
            "value": "140+",
            "label": "IT Network"
          }
        ]
      },
      {
        "__component": "sections.svc-approach-grid",
        "pill": "BENEFITS",
        "headingPrefix": "The Business Benefits of Moving from",
        "headingSerif": "Joomla to WordPress",
        "description": "Own your website, simplify content management, and scale your digital presence with a flexible, future-ready WordPress platform.",
        "cards": [
          {
            "title": "Easy Website Management",
            "description": "WordPress offers a user-friendly dashboard that makes managing pages, blogs, media, and updates simple, even for non-technical teams.",
            "icon": "edit"
          },
          {
            "title": "Better SEO & Marketing Flexibility",
            "description": "WordPress provides powerful SEO tools and marketing integrations to help improve search rankings, traffic, and lead generation.",
            "icon": "search"
          },
          {
            "title": "Flexible Plugin Ecosystem",
            "description": "Access thousands of WordPress plugins to extend website functionality without complex development or platform limitations.",
            "icon": "plug"
          },
          {
            "title": "Improved Performance & Scalability",
            "description": "WordPress allows businesses to scale websites efficiently with better speed optimization, responsive design, and flexible hosting options.",
            "icon": "gauge"
          }
        ]
      },
      {
        "__component": "sections.what-we-migrate",
        "badgeText": "What We Migrate",
        "headingPrefix": "What we Safely Migrate from",
        "headingSerif": "Joomla to WordPress",
        "intro": "We preserve your content, design structure, and SEO elements to make your migration stress-free and reliable.",
        "items": [
          {
            "label": "Pages & Posts",
            "background": "#f6f7fd",
            "iconName": "pages"
          },
          {
            "label": "Images & Media Files",
            "background": "#fdfeff",
            "iconName": "media"
          },
          {
            "label": "Menus & Navigation",
            "background": "#ffefec",
            "iconName": "menus"
          },
          {
            "label": "SEO Titles",
            "background": "#eef7f3",
            "iconName": "seo"
          },
          {
            "label": "URLs & Redirects",
            "background": "#f9f6ef",
            "iconName": "urls"
          },
          {
            "label": "Blog Content",
            "background": "#f9f6ef",
            "iconName": "blog"
          },
          {
            "label": "Contact Forms",
            "background": "#eef7f3",
            "iconName": "forms"
          },
          {
            "label": "User Data",
            "background": "#ffefec",
            "iconName": "users"
          },
          {
            "label": "Design Layout",
            "background": "#f6f7fd",
            "iconName": "layout"
          },
          {
            "label": "Custom Features",
            "background": "#fdfeff",
            "iconName": "custom"
          }
        ]
      },
      {
        "__component": "sections.faq-section",
        "items": [
          {
            "question": "1. Will my Google rankings drop after migration?",
            "answer": "No. We follow an SEO-safe migration process that preserves your URLs, metadata, redirects, and search engine rankings to minimize any SEO impact."
          },
          {
            "question": "2. Will all my blog posts and content migrate?",
            "answer": "Yes. We migrate blog posts, pages, images, categories, tags, and other important website content without data loss."
          },
          {
            "question": "3. Can you redesign my website during migration?",
            "answer": "Absolutely. We can migrate your existing website as-is or redesign it with a modern WordPress layout for better performance and conversions."
          },
          {
            "question": "4. How long does Joomla to WordPress migration take?",
            "answer": "The timeline depends on the website size and complexity. Most standard business websites are completed within 1–3 weeks."
          },
          {
            "question": "5. Will my website URLs remain the same?",
            "answer": "Yes. We try to preserve your existing URL structure to maintain SEO rankings and avoid broken links."
          },
          {
            "question": "6. What happens if something breaks after migration?",
            "answer": "We provide post-migration support and testing to quickly fix any issues after launch and ensure your website runs smoothly."
          }
        ]
      }
    ]
  },
  {
    "title": "HubSpot to WordPress Migration",
    "slug": "hubspot-to-wordpress",
    "pageType": "service",
    "seoTitle": "HubSpot to WordPress Migration | Walstar Technologies",
    "seoDescription": "Get a Secure, SEO-Safe, and Zero-Downtime HubSpot-to-WordPress Migration Handled by Experienced WordPress Experts.",
    "sections": [
      {
        "__component": "sections.hero",
        "variant": "compact",
        "chip": "Migration Services",
        "headlinePrefix": "HubSpot to WordPress Migration",
        "description": "Get a Secure, SEO-Safe, and Zero-Downtime HubSpot-to-WordPress Migration Handled by Experienced WordPress Experts."
      },
      {
        "__component": "sections.migration-intro",
        "badgeText": "Upgrade Your HubSpot to WordPress",
        "headingPrefix": "Upgrade your HubSpot Website to WordPress",
        "headingSerif": "for Better Flexibility and Control",
        "description": "Get a Secure, SEO-Safe, and Zero-Downtime HubSpot-to-WordPress Migration Handled by Experienced WordPress Experts.",
        "features": [
          {
            "label": "SEO-Safe Website Transfer",
            "iconName": "target"
          },
          {
            "label": "Secure Content And Data Migration",
            "iconName": "shield"
          },
          {
            "label": "Faster Website Performance",
            "iconName": "zap"
          },
          {
            "label": "Better Customization And Flexibility",
            "iconName": "clock"
          }
        ],
        "formTitle": "HubSpot to WordPress Migration",
        "formSubmitLabel": "Get Free Migration Estimate"
      },
      {
        "__component": "sections.partner-strip",
        "logos": [
          {
            "name": "Shopify"
          },
          {
            "name": "BigCommerce"
          },
          {
            "name": "Blacksmith"
          },
          {
            "name": "Zoho Partners"
          },
          {
            "name": "Certified"
          },
          {
            "name": "Razorpay"
          }
        ]
      },
      {
        "__component": "sections.migration-audit",
        "badgeText": "Free HubSpot to WordPress Migration Audit",
        "headingPrefix": "Let’s Get Started with a",
        "headingSerif": "Free Consultation",
        "description": "Share your project details with us, and our experts will contact you to discuss the best migration strategy for your business.",
        "subtitle": "Why Businesses Trust Walstar for Website Migration",
        "items": [
          {
            "text": "500+ Projects Delivered"
          },
          {
            "text": "8+ Years Web Development Experience"
          },
          {
            "text": "SEO-Safe Migration Process"
          },
          {
            "text": "Dedicated Migration Expert"
          },
          {
            "text": "Post-Migration Support Included"
          }
        ],
        "ctaLabel": "Request Free HubSpot Migration Audit",
        "ctaHref": "#migration-enquiry"
      },
      {
        "__component": "sections.svc-capabilities",
        "pill": "CHALLENGES",
        "headingPrefix": "Why Businesses",
        "headingSerif": "Leave HubSpot",
        "description": "Helping businesses migrate from HubSpot to WordPress with better flexibility, scalability, and long-term website control.",
        "gridColumns": "cols_3",
        "showCardCta": false,
        "capabilityItems": [
          {
            "title": "Higher Platform Costs",
            "description": "HubSpot websites can become expensive as businesses grow and require additional features, users, or marketing tools.",
            "icon": "wallet"
          },
          {
            "title": "Limited Customization",
            "description": "Many businesses move to WordPress for greater design flexibility, custom functionality, and complete control over their website experience.",
            "icon": "settings"
          },
          {
            "title": "Restricted Scalability",
            "description": "Scaling advanced website features and integrations in HubSpot can be limiting for growing businesses and complex websites.",
            "icon": "layers"
          },
          {
            "title": "Content Management Limitations",
            "description": "Growing teams may need more flexible content workflows, publishing control, and customization options than HubSpot’s CMS structure allows.",
            "icon": "megaphone"
          },
          {
            "title": "Restricted SEO Flexibility",
            "description": "While HubSpot offers built-in SEO features, businesses often require deeper technical SEO customization and optimization capabilities available in WordPress.",
            "icon": "search"
          },
          {
            "title": "Platform Dependency",
            "description": "HubSpot websites rely heavily on the platform’s ecosystem, which can limit hosting flexibility, customization freedom, and long-term ownership compared to WordPress.",
            "icon": "headphones"
          }
        ]
      },
      {
        "__component": "sections.svc-benefits",
        "pill": "Our Process",
        "headingPrefix": "Migrate from",
        "headingSerif": "HubSpot to WordPress",
        "benefitItems": [
          {
            "title": "1. Website Analysis & Planning",
            "description": "We begin by reviewing your existing HubSpot website structure, content, pages, forms, and integrations. Our migration experts create a customized migration strategy to ensure a smooth, secure, and SEO-friendly transition to WordPress.\n\n• HubSpot Website Audit\n• Migration Strategy Planning\n• Content & Page Analysis\n• SEO & URL Structure Review",
            "icon": "search"
          },
          {
            "title": "2. Secure Content & Design Migration",
            "description": "Our team carefully migrates your website content, blogs, media files, and design elements while maintaining brand consistency and minimizing downtime during the migration process.\n\n• Content & Media Migration\n• Design Recreation In WordPress\n• Blog & Landing Page Transfer\n• Mobile Responsiveness Optimization",
            "icon": "layers"
          },
          {
            "title": "3. WordPress Development & Optimization",
            "description": "We build and optimize your new WordPress website for speed, flexibility, scalability, and better content management.\n\n• Custom WordPress Setup\n• Performance Optimization\n• Plugin & Feature Integration\n• Security Configuration",
            "icon": "database"
          },
          {
            "title": "4. SEO Preservation & Testing",
            "description": "Before launch, we thoroughly test your new WordPress website to ensure all pages, redirects, SEO settings, and functionality work properly without affecting search rankings.\n\n• SEO-Safe Redirect Setup\n• Functional & Speed Testing\n• Cross-Device Compatibility Check\n• Final Quality Assurance",
            "icon": "shield"
          },
          {
            "title": "5. Launch & Post-Migration Support",
            "description": "Once everything is verified, we launch your WordPress website with ongoing support and guidance to ensure a successful transition from HubSpot.\n\n• Smooth Website Launch\n• Post-Migration Support\n• WordPress Training Assistance\n• Ongoing Maintenance Support",
            "icon": "rocket"
          }
        ]
      },
      {
        "__component": "sections.migration-comparison",
        "badgeText": "Don’t Let a Poor Migration Affect Your Business",
        "headingPrefix": "Move from HubSpot to WordPress",
        "headingSerif": "with Confidence",
        "intro": "We don’t just migrate HubSpot websites — we help businesses move to a more flexible, scalable, and SEO-friendly WordPress platform built for long-term growth and better website control.",
        "cards": [
          {
            "problemTitle": "SEO Preservation",
            "problemDescription": "Your website rankings and organic traffic are important. We carefully manage URL structures, metadata, and redirects to help maintain SEO performance after migration.",
            "solutionTitle": "How We Protect SEO Performance",
            "solutionDescription": "We implement SEO-safe migration practices including 301 redirects, metadata preservation, structured URL mapping, and detailed pre-launch testing."
          },
          {
            "problemTitle": "Content Accuracy",
            "problemDescription": "HubSpot websites often include landing pages, blog structures, forms, and marketing content that require careful migration into WordPress without data loss.",
            "solutionTitle": "How We Maintain Content Structure",
            "solutionDescription": "We accurately migrate pages, blogs, images, forms, and media content while preserving layout, organization, and user experience across the new WordPress website."
          },
          {
            "problemTitle": "Improved Website Flexibility",
            "problemDescription": "WordPress provides greater customization, plugin support, and development flexibility compared to restrictive platform limitations.",
            "solutionTitle": "Better Performance & Scalability",
            "solutionDescription": "We optimize your new WordPress website for faster loading speed, scalability, mobile responsiveness, and easier content management."
          }
        ]
      },
      {
        "__component": "sections.migration-results",
        "badgeText": "Enterprise HubSpot Website Successfully Migrated to WordPress",
        "headingPrefix": "HubSpot to WordPress Migration with",
        "headingSerif": "Better Speed, SEO & Flexibility",
        "quote": "“Migrating from HubSpot to WordPress gave us greater flexibility, better website control, and improved performance while maintaining our SEO rankings and user experience.”",
        "authorName": "Brent Suen",
        "authorRole": "Client",
        "highlights": [
          {
            "text": "Website Performance Improved Significantly"
          },
          {
            "text": "SEO Rankings & Search Visibility Successfully Preserved"
          },
          {
            "text": "Faster Website Speed & Better Core Web Vitals"
          },
          {
            "text": "Existing Website Design Maintained During Migration"
          },
          {
            "text": "Easier Content Management & Publishing Workflow"
          },
          {
            "text": "Scalable WordPress Architecture for Future Growth"
          }
        ],
        "metrics": [
          {
            "label": "Performance Score",
            "source": "PageSpeed Insights"
          },
          {
            "label": "Core Web Vitals",
            "source": "PageSpeed Insights"
          }
        ],
        "beforeLabel": "Before",
        "beforePlatform": "HubSpot",
        "beforeScore": "52",
        "beforeStatus": "✕ Failed",
        "afterLabel": "After",
        "afterPlatform": "WordPress",
        "afterScore": "96",
        "afterStatus": "✓ Passed"
      },
      {
        "__component": "sections.comparison-table",
        "badgeText": "Comparison",
        "headingPrefix": "Still Building Your Website",
        "headingSerif": "on HubSpot?",
        "intro": "Move from HubSpot to WordPress for Better Flexibility & Scalability",
        "leftColumnLabel": "Continue with HubSpot",
        "rightColumnLabel": "Migrate to WordPress",
        "rows": [
          {
            "feature": "Website Management",
            "leftValue": "Managing pages and content can become restrictive as your website grows.",
            "rightValue": "WordPress offers flexible content management with easier customization and control."
          },
          {
            "feature": "Platform Costs",
            "leftValue": "Monthly subscription and feature costs can increase significantly over time.",
            "rightValue": "WordPress provides a more cost-effective and scalable website solution."
          },
          {
            "feature": "SEO Flexibility",
            "leftValue": "Advanced SEO customization may involve platform limitations or require workarounds.",
            "rightValue": "WordPress supports powerful SEO plugins and complete optimization flexibility."
          },
          {
            "feature": "Design & Customization",
            "leftValue": "Custom design changes can be limited by platform structure and templates.",
            "rightValue": "WordPress allows complete design freedom with custom themes and builders."
          },
          {
            "feature": "Integrations & Features",
            "leftValue": "Some advanced integrations may require higher-tier plans or custom setup.",
            "rightValue": "WordPress supports thousands of plugins and third-party integrations."
          },
          {
            "feature": "Business Scalability",
            "leftValue": "Scaling complex website features can become expensive and restrictive.",
            "rightValue": "WordPress makes scaling easier with flexible architecture and development options."
          },
          {
            "feature": "Content Ownership",
            "leftValue": "Platform dependency can limit long-term flexibility and migration freedom.",
            "rightValue": "WordPress gives full ownership and control over your website and content."
          },
          {
            "feature": "Performance Optimization",
            "leftValue": "Performance improvements can be limited by platform restrictions.",
            "rightValue": "WordPress allows advanced speed optimization and hosting flexibility."
          }
        ]
      },
      {
        "__component": "sections.migration-stats",
        "headingPrefix": "Why Businesses Trust Us for",
        "headingSerif": "Website Migration",
        "stats": [
          {
            "value": "500+",
            "label": "Websites Delivered"
          },
          {
            "value": "8+",
            "label": "Years Of Web Development Experience"
          },
          {
            "value": "450+",
            "label": "Global Clients"
          },
          {
            "value": "140+",
            "label": "IT Network"
          }
        ]
      },
      {
        "__component": "sections.svc-approach-grid",
        "pill": "BENEFITS",
        "headingPrefix": "The Business Benefits of Moving from",
        "headingSerif": "HubSpot to WordPress",
        "description": "Take full control of your website, improve flexibility, and build a scalable digital presence with a powerful WordPress platform.",
        "cards": [
          {
            "title": "Easier Website Management",
            "description": "WordPress offers a flexible and user-friendly dashboard that makes managing pages, blogs, media, and website updates simple for teams of all sizes.",
            "icon": "key"
          },
          {
            "title": "Better SEO & Marketing Flexibility",
            "description": "WordPress supports advanced SEO tools, custom optimization, and marketing integrations to help improve search rankings, traffic, and lead generation.",
            "icon": "edit"
          },
          {
            "title": "Greater Design & Customization Freedom",
            "description": "Build fully customized website experiences without the design and functionality limitations often found in closed platforms.",
            "icon": "plug"
          },
          {
            "title": "Improved Performance & Scalability",
            "description": "WordPress allows businesses to scale websites more efficiently with better speed optimization, flexible hosting, and advanced functionality support.",
            "icon": "gauge"
          }
        ]
      },
      {
        "__component": "sections.what-we-migrate",
        "badgeText": "What We Migrate",
        "headingPrefix": "What we Safely Migrate from",
        "headingSerif": "HubSpot to WordPress",
        "intro": "We preserve your content, design structure, and SEO elements to make your migration stress-free and reliable.",
        "items": [
          {
            "label": "Pages & Posts",
            "background": "#f6f7fd",
            "iconName": "pages"
          },
          {
            "label": "Images & Media Files",
            "background": "#fdfeff",
            "iconName": "media"
          },
          {
            "label": "Menus & Navigation",
            "background": "#ffefec",
            "iconName": "menus"
          },
          {
            "label": "SEO Titles",
            "background": "#eef7f3",
            "iconName": "seo"
          },
          {
            "label": "URLs & Redirects",
            "background": "#f9f6ef",
            "iconName": "urls"
          },
          {
            "label": "Blog Content",
            "background": "#f9f6ef",
            "iconName": "blog"
          },
          {
            "label": "Contact Forms",
            "background": "#eef7f3",
            "iconName": "forms"
          },
          {
            "label": "User Data",
            "background": "#ffefec",
            "iconName": "users"
          },
          {
            "label": "Design Layout",
            "background": "#f6f7fd",
            "iconName": "layout"
          },
          {
            "label": "Custom Features",
            "background": "#fdfeff",
            "iconName": "custom"
          }
        ]
      },
      {
        "__component": "sections.faq-section",
        "items": [
          {
            "question": "1. Why should I move from HubSpot to WordPress?",
            "answer": "WordPress offers greater flexibility, better customization, advanced SEO capabilities, and lower long-term website management costs compared to platform-restricted solutions."
          },
          {
            "question": "2. Will my SEO rankings be affected during migration?",
            "answer": "Our migration process follows SEO-safe practices including URL mapping, metadata preservation, and 301 redirects to help protect your rankings and organic traffic."
          },
          {
            "question": "3. Can all my HubSpot content be migrated to WordPress?",
            "answer": "Yes, we can migrate pages, blogs, images, forms, media files, and important website content while maintaining structure and design consistency."
          },
          {
            "question": "4. Will my new WordPress website be mobile-friendly?",
            "answer": "Absolutely. Your WordPress website will be fully responsive and optimized for seamless performance across mobile, tablet, and desktop devices."
          },
          {
            "question": "5. Is WordPress easier to manage after migration?",
            "answer": "Yes. WordPress provides a user-friendly dashboard that makes managing pages, blogs, content, and website updates much easier for non-technical teams."
          },
          {
            "question": "6. Can I customize my website more with WordPress?",
            "answer": "WordPress offers complete customization flexibility with thousands of plugins, themes, and custom development options to support business growth."
          }
        ]
      }
    ]
  },
  {
    "title": "Squarespace to WordPress Migration",
    "slug": "squarespace-to-wordpress",
    "pageType": "service",
    "seoTitle": "Squarespace to WordPress Migration | Walstar Technologies",
    "seoDescription": "Get a Secure, SEO-Safe, and Zero-Downtime Squarespace-to-WordPress Migration Handled by Experienced WordPress Experts.",
    "sections": [
      {
        "__component": "sections.hero",
        "variant": "compact",
        "chip": "Migration Services",
        "headlinePrefix": "Squarespace to WordPress Migration",
        "description": "Get a Secure, SEO-Safe, and Zero-Downtime Squarespace-to-WordPress Migration Handled by Experienced WordPress Experts."
      },
      {
        "__component": "sections.migration-intro",
        "badgeText": "Migrate from Squarespace to WordPress Without Losing SEO or Data",
        "headingPrefix": "Upgrade",
        "headingSerif": "Squarespace Website to WordPress for Better Performance and Security",
        "description": "Get a Secure, SEO-Safe, and Zero-Downtime Squarespace-to-WordPress Migration Handled by Experienced WordPress Experts.",
        "features": [
          {
            "label": "Zero Downtime",
            "iconName": "clock"
          },
          {
            "label": "SEO-Safe Migration",
            "iconName": "target"
          },
          {
            "label": "100% Data Security",
            "iconName": "shield"
          },
          {
            "label": "Faster Website Performance",
            "iconName": "zap"
          }
        ],
        "formTitle": "Squarespace To WordPress Migration",
        "formSubmitLabel": "Get Free Migration Estimate"
      },
      {
        "__component": "sections.partner-strip",
        "logos": [
          {
            "name": "Shopify"
          },
          {
            "name": "BigCommerce"
          },
          {
            "name": "Blacksmith"
          },
          {
            "name": "Zoho Partners"
          },
          {
            "name": "Certified"
          },
          {
            "name": "Razorpay"
          }
        ]
      },
      {
        "__component": "sections.migration-audit",
        "badgeText": "Free Squarespace Migration Audit",
        "headingPrefix": "Let’s Get Started with a",
        "headingSerif": "Free Consultation",
        "description": "Share your project details with us, and our experts will contact you to discuss the best migration strategy for your business.",
        "subtitle": "Why Businesses Trust Walstar for Website Migration",
        "items": [
          {
            "text": "500+ Projects Delivered"
          },
          {
            "text": "8+ Years Web Development Experience"
          },
          {
            "text": "SEO-Safe Migration Process"
          },
          {
            "text": "Dedicated Migration Expert"
          },
          {
            "text": "Post-Migration Support Included"
          }
        ],
        "ctaLabel": "Request Free Squarespace Migration Audit",
        "ctaHref": "#migration-enquiry"
      },
      {
        "__component": "sections.svc-capabilities",
        "pill": "CHALLENGES",
        "headingPrefix": "Why Businesses",
        "headingSerif": "Leave Squarespace",
        "description": "Helping businesses migrate from Squarespace to WordPress with minimal downtime and complete Data Security.",
        "gridColumns": "cols_3",
        "showCardCta": false,
        "capabilityItems": [
          {
            "title": "Limited Customization Flexibility",
            "description": "Squarespace works well for simple websites, but businesses often outgrow its customization limits when they need advanced functionality or unique user experiences.",
            "icon": "settings"
          },
          {
            "title": "Scalability Challenges",
            "description": "As content, traffic, and feature requirements grow, managing a large or complex website inside Squarespace can become restrictive.",
            "icon": "layers"
          },
          {
            "title": "Limited Plugin & Integration Options",
            "description": "Squarespace offers fewer third-party integrations and customization opportunities compared to WordPress’s extensive plugin ecosystem.",
            "icon": "wallet"
          },
          {
            "title": "Content Management Limitations",
            "description": "Growing teams may find Squarespace less flexible for managing dynamic content, multi-author workflows, and large-scale publishing needs.",
            "icon": "megaphone"
          },
          {
            "title": "Restricted SEO Control",
            "description": "While Squarespace includes basic SEO features, businesses may require deeper technical SEO customization and optimization capabilities available in WordPress.",
            "icon": "search"
          },
          {
            "title": "Platform Dependency",
            "description": "Squarespace websites rely heavily on the platform’s ecosystem, limiting flexibility, hosting control, and long-term ownership compared to WordPress.",
            "icon": "headphones"
          }
        ]
      },
      {
        "__component": "sections.svc-benefits",
        "pill": "Our Process",
        "headingPrefix": "Migrate from",
        "headingSerif": "Squarespace to WordPress",
        "benefitItems": [
          {
            "title": "1. Website Analysis & Planning",
            "description": "We begin by reviewing your existing Squarespace website structure, content, pages, and functionality. Our migration experts create a customized migration strategy to ensure a smooth and risk-free transition to WordPress.\n\n• Squarespace Website Audit\n• Migration Strategy Planning\n• Feature & Functionality Analysis\n• SEO & URL Structure Review",
            "icon": "search"
          },
          {
            "title": "2. Secure Backup & Data Preparation",
            "description": "Before starting the migration, we create a complete backup of your Squarespace website to protect all important content, media assets, and website data throughout the migration process.\n\n• Full Website Backup\n• Content & Data Protection\n• Media Asset Security\n• Safe Migration Environment Setup",
            "icon": "shield"
          },
          {
            "title": "3. Content & Media Migration",
            "description": "Our team carefully transfers all website content from Squarespace to WordPress, including pages, blogs, images, videos, galleries, navigation menus, and other essential website data.\n\n• Pages & Blog Migration\n• Images & Media Transfer\n• Navigation & URL Mapping\n• Content Formatting Preservation",
            "icon": "database"
          },
          {
            "title": "4. Theme & Functionality Setup",
            "description": "We recreate or customize your website design in WordPress and rebuild Squarespace functionality using scalable WordPress plugins, integrations, and custom features to improve flexibility and user experience.\n\n• Responsive WordPress Design\n• Plugin & Integration Setup\n• Custom Functionality Development\n• Performance Optimization",
            "icon": "layers"
          }
        ]
      },
      {
        "__component": "sections.migration-comparison",
        "badgeText": "Don’t Let a Poor Migration Affect Your Business",
        "headingPrefix": "Move from Squarespace to WordPress",
        "headingSerif": "with Confidence",
        "intro": "We don’t just migrate Squarespace websites; we modernize them with AI-ready architecture, faster performance, better SEO, and scalable WordPress systems.",
        "cards": [
          {
            "problemTitle": "SEO Preservation",
            "problemDescription": "Your website rankings and organic traffic are valuable. Without proper URL mapping and SEO migration, search visibility can decline after moving from Squarespace to WordPress.",
            "solutionTitle": "How We Protect SEO Performance",
            "solutionDescription": "We preserve metadata, maintain URL structures, implement 301 redirects, and perform detailed SEO testing before launch to help protect your existing rankings and traffic."
          },
          {
            "problemTitle": "Content Accuracy",
            "problemDescription": "Squarespace websites often contain structured pages, blogs, galleries, media assets, and custom layouts that require careful migration into WordPress.",
            "solutionTitle": "How We Maintain Content Structure",
            "solutionDescription": "We accurately migrate pages, blog content, images, navigation, galleries, and media while preserving formatting, structure, and overall user experience."
          },
          {
            "problemTitle": "Website Functionality",
            "problemDescription": "Squarespace’s built-in features and integrations may need to be rebuilt inside WordPress for greater flexibility and scalability.",
            "solutionTitle": "How We Rebuild Functionality",
            "solutionDescription": "We recreate important website functionality using scalable WordPress plugins, custom development, and flexible integrations tailored to your business needs."
          }
        ]
      },
      {
        "__component": "sections.migration-results",
        "badgeText": "Enterprise Squarespace Website Successfully Migrated to WordPress",
        "headingPrefix": "Squarespace to WordPress Migration with",
        "headingSerif": "Better Speed, SEO & Scalability",
        "quote": "“Migrating from Squarespace to WordPress gave us more control over our website, improved content management flexibility, and a scalable platform that better supports our long-term growth.”",
        "authorName": "Kit Sadgrove",
        "authorRole": "Client",
        "highlights": [
          {
            "text": "Website Performance Score Improved Significantly"
          },
          {
            "text": "SEO Rankings & Search Visibility Successfully Preserved"
          },
          {
            "text": "Faster Website Speed & Better Core Web Vitals"
          },
          {
            "text": "Existing Website Design Maintained During Migration"
          },
          {
            "text": "Improved Content Management & Publishing Workflow"
          },
          {
            "text": "Scalable WordPress Architecture for Future Growth"
          }
        ],
        "metrics": [
          {
            "label": "Performance Score",
            "source": "PageSpeed Insights"
          },
          {
            "label": "Core Web Vitals",
            "source": "PageSpeed Insights"
          }
        ],
        "beforeLabel": "Before",
        "beforePlatform": "Squarespace",
        "beforeScore": "46",
        "beforeStatus": "✕ Failed",
        "afterLabel": "After",
        "afterPlatform": "WordPress",
        "afterScore": "96",
        "afterStatus": "✓ Passed"
      },
      {
        "__component": "sections.comparison-table",
        "badgeText": "Comparison",
        "headingPrefix": "Rebuilding your Website",
        "headingSerif": "on Squarespace again?",
        "intro": "Switch from Squarespace to WordPress for Better Flexibility & Growth",
        "leftColumnLabel": "Continue with Squarespace",
        "rightColumnLabel": "Migrate to WordPress",
        "rows": [
          {
            "feature": "Website Management",
            "leftValue": "Managing advanced content structures and scaling functionality can become restrictive over time.",
            "rightValue": "WordPress offers flexible content management with scalable publishing workflows and easier editing experiences."
          },
          {
            "feature": "Maintenance & Updates",
            "leftValue": "Platform limitations may restrict customization and advanced feature development.",
            "rightValue": "WordPress provides greater flexibility with thousands of plugins, integrations, and custom development options."
          },
          {
            "feature": "SEO Flexibility",
            "leftValue": "Advanced technical SEO customization may be limited for growing businesses.",
            "rightValue": "WordPress offers powerful SEO plugins and deeper technical SEO control for better search visibility."
          },
          {
            "feature": "Design & Customization",
            "leftValue": "Custom design flexibility may become limited as website requirements grow.",
            "rightValue": "WordPress enables faster customization with flexible themes, builders, and scalable design systems."
          },
          {
            "feature": "Plugin & Extension Support",
            "leftValue": "Third-party integrations and advanced business tools may be more limited.",
            "rightValue": "WordPress supports thousands of plugins and integrations for scalable website functionality."
          },
          {
            "feature": "Business Scalability",
            "leftValue": "Scaling content, workflows, and advanced functionality can become difficult over time.",
            "rightValue": "WordPress makes scaling easier with flexible hosting, architecture, and enterprise-ready capabilities."
          },
          {
            "feature": "Cost Efficiency",
            "leftValue": "Platform and scaling costs can increase as your website and business grow.",
            "rightValue": "WordPress provides greater ownership and lower long-term operational costs."
          }
        ]
      },
      {
        "__component": "sections.migration-stats",
        "headingPrefix": "Why Businesses Trust Us for",
        "headingSerif": "Website Migration",
        "stats": [
          {
            "value": "500+",
            "label": "Websites Delivered"
          },
          {
            "value": "8+",
            "label": "Years Of Web Development Experience"
          },
          {
            "value": "450+",
            "label": "Global Clients"
          },
          {
            "value": "140+",
            "label": "IT Network"
          }
        ]
      },
      {
        "__component": "sections.svc-approach-grid",
        "pill": "BENEFITS",
        "headingPrefix": "The Business Benefits of Moving from",
        "headingSerif": "Squarespace to WordPress",
        "description": "Own your website, simplify content management, and scale your digital presence with a flexible, future-ready WordPress platform.",
        "cards": [
          {
            "title": "Flexible Content Management",
            "description": "WordPress offers a user-friendly dashboard and scalable content workflows that make managing pages, blogs, media, and dynamic content easier for growing teams.",
            "icon": "key"
          },
          {
            "title": "Better SEO & Marketing Control",
            "description": "WordPress provides advanced SEO tools, marketing integrations, and deeper technical customization to help improve rankings, traffic, and lead generation.",
            "icon": "edit"
          },
          {
            "title": "Unlimited Plugin & Integration Flexibility",
            "description": "Access thousands of WordPress plugins and integrations to extend website functionality without platform limitations or expensive workarounds.",
            "icon": "plug"
          },
          {
            "title": "Improved Scalability & Ownership",
            "description": "WordPress gives businesses greater control over hosting, performance optimization, scalability, and long-term website ownership compared to closed website platforms.",
            "icon": "gauge"
          }
        ]
      },
      {
        "__component": "sections.what-we-migrate",
        "badgeText": "What We Migrate",
        "headingPrefix": "What we Safely Migrate from",
        "headingSerif": "Squarespace to WordPress",
        "intro": "We preserve your content, design structure, and SEO elements to make your migration stress-free and reliable.",
        "items": [
          {
            "label": "Pages & Posts",
            "background": "#f6f7fd",
            "iconName": "pages"
          },
          {
            "label": "Images & Media Files",
            "background": "#fdfeff",
            "iconName": "media"
          },
          {
            "label": "Navigation Menus",
            "background": "#ffefec",
            "iconName": "menus"
          },
          {
            "label": "SEO Metadata",
            "background": "#eef7f3",
            "iconName": "seo"
          },
          {
            "label": "URLs & Redirects",
            "background": "#f9f6ef",
            "iconName": "urls"
          },
          {
            "label": "Blog Content",
            "background": "#f9f6ef",
            "iconName": "blog"
          },
          {
            "label": "Contact Forms",
            "background": "#eef7f3",
            "iconName": "forms"
          },
          {
            "label": "User Data",
            "background": "#ffefec",
            "iconName": "users"
          },
          {
            "label": "Design Layout",
            "background": "#f6f7fd",
            "iconName": "layout"
          },
          {
            "label": "Custom Features",
            "background": "#fdfeff",
            "iconName": "custom"
          }
        ]
      },
      {
        "__component": "sections.faq-section",
        "items": [
          {
            "question": "1. Why should I migrate from Squarespace to WordPress?",
            "answer": "WordPress offers greater flexibility, scalability, SEO control, and customization compared to Squarespace. It’s ideal for businesses that need advanced functionality, better integrations, and full website ownership."
          },
          {
            "question": "2. Will my existing Squarespace design be preserved?",
            "answer": "Yes. We carefully recreate your existing Squarespace design in WordPress while maintaining your branding, layouts, responsiveness, and overall user experience."
          },
          {
            "question": "3. Will my SEO rankings be affected during migration?",
            "answer": "Our migration process is SEO-safe. We preserve metadata, URL structures, redirects, and important SEO elements to help maintain your existing rankings and organic traffic."
          },
          {
            "question": "4. Can I manage my WordPress website after migration?",
            "answer": "Absolutely. WordPress provides a flexible and user-friendly dashboard that makes it easy for your team to manage pages, blogs, media, and website updates without technical expertise."
          },
          {
            "question": "5. Will my website be secure after migrating to WordPress?",
            "answer": "Yes. We follow WordPress security best practices, including secure hosting configurations, plugin management, regular updates, and performance optimization to keep your website protected."
          }
        ]
      }
    ]
  },
  {
    "title": "Magento to Shopify Migration",
    "slug": "magento-to-shopify",
    "pageType": "service",
    "seoTitle": "Magento to Shopify Migration | Walstar Technologies",
    "seoDescription": "Get a Secure, SEO-Safe, and Zero-Downtime Magento-to-Shopify Migration Handled by Experienced Shopify Experts.",
    "sections": [
      {
        "__component": "sections.hero",
        "variant": "compact",
        "chip": "Migration Services",
        "headlinePrefix": "Magento to Shopify Migration",
        "description": "Get a Secure, SEO-Safe, and Zero-Downtime Magento-to-Shopify Migration Handled by Experienced Shopify Experts."
      },
      {
        "__component": "sections.migration-intro",
        "badgeText": "Magento to Shopify Migration Service",
        "headingPrefix": "Migrate your",
        "headingSerif": "Magento Store to Shopify without Data Loss. Scale Faster with Shopify.",
        "description": "Get a Secure, SEO-Safe, and Zero-Downtime Magento-to-Shopify Migration Handled by Experienced Shopify Experts.",
        "features": [
          {
            "label": "Zero Downtime",
            "iconName": "clock"
          },
          {
            "label": "SEO-Safe Migration",
            "iconName": "target"
          },
          {
            "label": "100% Data Security",
            "iconName": "shield"
          },
          {
            "label": "Faster Store Performance",
            "iconName": "zap"
          }
        ],
        "formTitle": "Magento To Shopify Migration",
        "formSubmitLabel": "Get Free Migration Estimate"
      },
      {
        "__component": "sections.partner-strip",
        "logos": [
          {
            "name": "Shopify"
          },
          {
            "name": "BigCommerce"
          },
          {
            "name": "Blacksmith"
          },
          {
            "name": "Zoho Partners"
          },
          {
            "name": "Certified"
          },
          {
            "name": "Razorpay"
          }
        ]
      },
      {
        "__component": "sections.migration-audit",
        "badgeText": "Free Magento Migration Audit",
        "headingPrefix": "Let’s Plan Your",
        "headingSerif": "Shopify Migration",
        "description": "Share your Magento store details with our migration experts. We’ll analyze your current setup and recommend the safest, most scalable migration strategy for your business.",
        "subtitle": "Why Businesses Trust Walstar for Website Migration",
        "items": [
          {
            "text": "500+ Ecommerce Projects Delivered"
          },
          {
            "text": "8+ Years Ecommerce Development Experience"
          },
          {
            "text": "SEO-Safe Migration Process"
          },
          {
            "text": "Dedicated Shopify Migration Experts"
          },
          {
            "text": "Post-Migration Support Included"
          }
        ],
        "ctaLabel": "Request Free Magento Migration Audit",
        "ctaHref": "#migration-enquiry"
      },
      {
        "__component": "sections.svc-capabilities",
        "pill": "CHALLENGES",
        "headingPrefix": "Why Businesses",
        "headingSerif": "Leave Magento",
        "description": "Helping businesses migrate from Magento to Shopify with minimal downtime and complete Data Security.",
        "gridColumns": "cols_3",
        "showCardCta": false,
        "capabilityItems": [
          {
            "title": "Performance & Speed Challenges",
            "description": "Large Magento stores may require extensive optimization and infrastructure management to maintain fast loading speeds and stable performance.",
            "icon": "search"
          },
          {
            "title": "Expensive Maintenance Costs",
            "description": "Magento development, hosting, security updates, and extension maintenance can significantly increase long-term ecommerce operational costs.",
            "icon": "wallet"
          },
          {
            "title": "Complicated Upgrade Process",
            "description": "Magento version upgrades and extension compatibility issues can create redevelopment challenges, downtime risks, and additional maintenance overhead.",
            "icon": "settings"
          },
          {
            "title": "Complex Store Management",
            "description": "Managing Magento stores often requires ongoing technical expertise, server management, and developer support, making daily operations more complex for growing businesses.",
            "icon": "megaphone"
          },
          {
            "title": "Scalability & Operational Complexity",
            "description": "As product catalogs, integrations, and traffic grow, Magento stores can become more resource-intensive to manage and scale efficiently.",
            "icon": "layers"
          },
          {
            "title": "Limited Operational Simplicity",
            "description": "Magento’s technical complexity can slow down everyday store management tasks for marketing, sales, and operations teams.",
            "icon": "headphones"
          }
        ]
      },
      {
        "__component": "sections.svc-benefits",
        "pill": "Our Process",
        "headingPrefix": "Migrate from",
        "headingSerif": "Magento to Shopify",
        "benefitItems": [
          {
            "title": "1. Discovery & Migration Assessment",
            "description": "We analyze your existing Magento store architecture including products, customer data, integrations, custom features, SEO structure, and operational workflows.\n\n• Complete Magento store audit\n• Product catalog & category structure review\n• Customer and order database assessment\n• Third-party integrations evaluation\n• SEO & URL mapping audit\n• Migration risk assessment & planning\n• Delivery roadmap with timeline estimation",
            "icon": "search"
          },
          {
            "title": "2. Shopify Store Architecture Planning",
            "description": "We structure your Shopify store around your ecommerce workflows, customer experience, and operational goals. Magento product structures, categories, attributes, and customer data are carefully rebuilt within Shopify’s ecosystem to create a scalable and easy-to-manage storefront.\n\n• Product catalog and collection architecture planning\n• Shopify product variants and attribute mapping\n• Navigation structure and customer journey optimization\n• Shopify theme architecture and storefront strategy\n• Shopify hosting, scalability, and performance recommendations",
            "icon": "layers"
          },
          {
            "title": "3. Structured Ecommerce Data Migration",
            "description": "Every product, customer record, order, and media asset is migrated with precision — not through unreliable bulk imports. Automated migration scripts handle scale efficiently, while every product detail, image, customer account, and SEO element is validated against the original Magento store before launch.\n\n• Product-level data verification and validation reports\n• Product image migration with duplicate asset cleanup\n• Customer, order, and collection relationship mapping\n• Complete redirect mapping for existing Magento URLs\n• SEO metadata preservation and structured data migration",
            "icon": "database"
          },
          {
            "title": "4. Shopify Integration Setup & Quality Assurance",
            "description": "Every ecommerce integration — payment gateways, shipping providers, CRM systems, analytics tools, marketing automation, and third-party apps — is carefully rebuilt and tested inside Shopify. Your internal team validates real operational workflows before the new store goes live.\n\n• End-to-end Shopify integration testing reports\n• Store performance benchmarking against your current Magento setup\n• Checkout, cart, and customer workflow validation\n• App compatibility and third-party service testing\n• Security, compliance, and mobile responsiveness review",
            "icon": "shield"
          },
          {
            "title": "5. Shopify Store Launch & Post-Migration Support",
            "description": "Your new Shopify store is launched alongside your live Magento environment to minimize disruption and ensure a smooth transition. Launch includes rollback protection, active monitoring, and dedicated post-launch support to keep your ecommerce operations running without interruption.\n\n• Zero-downtime Shopify deployment with rollback readiness\n• Post-launch monitoring and store performance optimization\n• Checkout, payment, and order workflow validation\n• Complete Shopify store documentation handoff\n• Dedicated post-migration support",
            "icon": "rocket"
          }
        ]
      },
      {
        "__component": "sections.migration-comparison",
        "badgeText": "Don’t Let a Failed Migration Undermine It.",
        "headingPrefix": "Moving Away from Magento is",
        "headingSerif": "the Smart Move.",
        "intro": "In Most Magento Migrations, The Same Three Problems Appear Repeatedly. Here’s How We Solve Them.",
        "cards": [
          {
            "problemTitle": "SEO Stability",
            "problemDescription": "Years of organic rankings can disappear without proper redirect planning and URL mapping.",
            "solutionTitle": "How We Protect SEO Performance",
            "solutionDescription": "We map every important URL, preserve metadata, test redirects, and perform full SEO validation before the final launch."
          },
          {
            "problemTitle": "Product & Data Accuracy",
            "problemDescription": "Magento stores often contain complex product structures, attributes, and customer records that can break during migration.",
            "solutionTitle": "How We Protect Data Integrity",
            "solutionDescription": "We validate products, variants, collections, customer records, and order history against the original Magento source before launch."
          },
          {
            "problemTitle": "Operational Simplicity",
            "problemDescription": "Magento often requires ongoing developer support for updates and management.",
            "solutionTitle": "How We Simplify Store Management",
            "solutionDescription": "Shopify provides an easy-to-manage admin interface that allows your team to manage products, orders, and content without technical dependency."
          }
        ]
      },
      {
        "__component": "sections.migration-results",
        "badgeText": "Enterprise Logistics Platform Migrates From",
        "headingPrefix": "Magento to Shopify with",
        "headingSerif": "Major Performance Improvements",
        "quote": "“Moving from Magento to Shopify Plus helped us Simplify operations, Improve Performance, and Scale our Ecommerce Business Faster.”",
        "authorName": "Walter M.",
        "authorRole": "Client",
        "highlights": [
          {
            "text": "Performance score improved from 52 to 95"
          },
          {
            "text": "Faster mobile shopping experience"
          },
          {
            "text": "Reduced maintenance and hosting costs"
          },
          {
            "text": "Improved checkout conversion rate"
          },
          {
            "text": "Existing SEO rankings successfully retained"
          },
          {
            "text": "Migration completed with zero order disruption"
          }
        ],
        "metrics": [
          {
            "label": "Performance Score",
            "source": "PageSpeed Insights"
          },
          {
            "label": "Core Web Vitals",
            "source": "PageSpeed Insights"
          }
        ],
        "beforeLabel": "Before",
        "beforePlatform": "Magento",
        "beforeScore": "52",
        "beforeStatus": "✕ Failed",
        "afterLabel": "After",
        "afterPlatform": "Shopify",
        "afterScore": "95",
        "afterStatus": "✓ Passed"
      },
      {
        "__component": "sections.comparison-table",
        "badgeText": "Comparison",
        "headingPrefix": "Rebuilding on Magento again?",
        "headingSerif": "There’s a Better Alternative.",
        "intro": "Compare the long-term value of staying on Magento vs moving to Shopify.",
        "leftColumnLabel": "Continue with Magento",
        "rightColumnLabel": "Migrate to Shopify",
        "rows": [
          {
            "feature": "Store Management",
            "leftValue": "Managing products, updates, and configurations often requires technical expertise.",
            "rightValue": "Shopify provides a simple and user-friendly dashboard for easy store management."
          },
          {
            "feature": "Maintenance & Hosting",
            "leftValue": "Magento requires ongoing server management, maintenance, and security monitoring.",
            "rightValue": "Shopify offers fully managed hosting, security, and automatic updates."
          },
          {
            "feature": "Performance & Speed",
            "leftValue": "Website speed optimization can require additional development and server resources.",
            "rightValue": "Shopify delivers fast-loading storefronts with optimized cloud infrastructure."
          },
          {
            "feature": "Design & Customization",
            "leftValue": "Theme customization may involve complex coding and higher development costs.",
            "rightValue": "Shopify offers flexible themes and drag-and-drop customization options."
          },
          {
            "feature": "App & Integration Ecosystem",
            "leftValue": "Integrations and extensions can become expensive and difficult to maintain.",
            "rightValue": "Shopify has a large app marketplace for seamless business integrations."
          },
          {
            "feature": "Scalability & Growth",
            "leftValue": "Scaling Magento stores may require advanced infrastructure upgrades.",
            "rightValue": "Shopify scales easily with growing business needs and traffic demands."
          },
          {
            "feature": "Security & Compliance",
            "leftValue": "Security patches and PCI compliance require manual management.",
            "rightValue": "Shopify includes built-in security and PCI compliance support."
          },
          {
            "feature": "Cost Efficiency",
            "leftValue": "Development, hosting, and maintenance costs can increase significantly over time.",
            "rightValue": "Shopify reduces operational costs with simplified management and support."
          }
        ]
      },
      {
        "__component": "sections.migration-stats",
        "headingPrefix": "Why Businesses Trust Us for",
        "headingSerif": "Website Migration",
        "stats": [
          {
            "value": "500+",
            "label": "Websites Delivered"
          },
          {
            "value": "8+",
            "label": "Years Of Web Development Experience"
          },
          {
            "value": "450+",
            "label": "Global Clients"
          },
          {
            "value": "140+",
            "label": "IT Network"
          }
        ]
      },
      {
        "__component": "sections.svc-approach-grid",
        "pill": "BENEFITS",
        "headingPrefix": "The Business Benefits of",
        "headingSerif": "Shopify",
        "description": "Own the Platform, Shape the Roadmap, and Publish Content Without Relying on Developers.",
        "cards": [
          {
            "title": "Fully Managed Ecommerce Platform",
            "description": "No server management or hosting headaches. Shopify handles security, uptime, and platform reliability.",
            "icon": "key"
          },
          {
            "title": "Easier Store Management",
            "description": "Manage products, orders, discounts, pages, and inventory from one simple dashboard.",
            "icon": "edit"
          },
          {
            "title": "Flexible App Ecosystem",
            "description": "Integrate marketing, CRM, shipping, analytics, and automation tools using Shopify’s extensive app marketplace.",
            "icon": "plug"
          },
          {
            "title": "Better Conversion Experience",
            "description": "Optimized checkout experience, fast mobile performance, and modern storefront capabilities help increase revenue.",
            "icon": "gauge"
          }
        ]
      },
      {
        "__component": "sections.what-we-migrate",
        "badgeText": "What We Migrate",
        "headingPrefix": "What We Safely Migrate from",
        "headingSerif": "Magento to Shopify",
        "intro": "We preserve your content, design structure, and SEO elements to make your migration stress-free and reliable.",
        "items": [
          {
            "label": "Products & Categories",
            "background": "#f6f7fd",
            "iconName": "pages"
          },
          {
            "label": "Product Images & Media",
            "background": "#fdfeff",
            "iconName": "media"
          },
          {
            "label": "Menus & Navigation",
            "background": "#ffefec",
            "iconName": "menus"
          },
          {
            "label": "SEO Titles",
            "background": "#eef7f3",
            "iconName": "seo"
          },
          {
            "label": "URLs & Redirects",
            "background": "#f9f6ef",
            "iconName": "urls"
          },
          {
            "label": "Blog Content",
            "background": "#f9f6ef",
            "iconName": "blog"
          },
          {
            "label": "Contact Forms",
            "background": "#eef7f3",
            "iconName": "forms"
          },
          {
            "label": "Customer Accounts",
            "background": "#ffefec",
            "iconName": "users"
          },
          {
            "label": "Order History",
            "background": "#f6f7fd",
            "iconName": "layout"
          },
          {
            "label": "Custom Store Features",
            "background": "#fdfeff",
            "iconName": "custom"
          }
        ]
      },
      {
        "__component": "sections.faq-section",
        "items": [
          {
            "question": "1. Do you provide custom Shopify development?",
            "answer": "Yes, we develop fully customized Shopify stores based on your business requirements."
          },
          {
            "question": "2. Can you redesign my existing Shopify store?",
            "answer": "Absolutely. We provide complete Shopify redesign and optimization services."
          },
          {
            "question": "3. Do you support Shopify app integrations?",
            "answer": "Yes, we integrate third-party apps, APIs, CRM systems, ERP platforms, and marketing tools."
          },
          {
            "question": "4. Is Shopify good for SEO?",
            "answer": "Yes. Shopify provides a strong SEO foundation, and we further optimize stores for better rankings and visibility."
          },
          {
            "question": "5. Do you provide ongoing Shopify support?",
            "answer": "Yes, we offer maintenance, updates, troubleshooting, and long-term Shopify support services."
          }
        ]
      }
    ]
  },
  {
    "title": "BigCommerce to Shopify Migration",
    "slug": "bigcommerce-to-shopify",
    "pageType": "service",
    "seoTitle": "BigCommerce to Shopify Migration | Walstar Technologies",
    "seoDescription": "Get a Secure, SEO-Safe, and Zero-Downtime BigCommerce to Shopify Migration Handled by Experienced eCommerce Experts.",
    "sections": [
      {
        "__component": "sections.hero",
        "variant": "compact",
        "chip": "Migration Services",
        "headlinePrefix": "BigCommerce to Shopify Migration",
        "description": "Get a Secure, SEO-Safe, and Zero-Downtime BigCommerce to Shopify Migration Handled by Experienced Shopify Migration Experts."
      },
      {
        "__component": "sections.migration-intro",
        "badgeText": "Migrate From BigCommerce to Shopify With Zero Downtime & SEO Protection",
        "headingPrefix": "Upgrade your BigCommerce Website to Shopify",
        "headingSerif": "for Better Performance and Security",
        "description": "Get a Secure, SEO-Safe, and Zero-Downtime BigCommerce to Shopify Migration Handled by Experienced Shopify Migration Experts.",
        "features": [
          {
            "label": "Zero Downtime",
            "iconName": "clock"
          },
          {
            "label": "SEO-Safe Migration",
            "iconName": "target"
          },
          {
            "label": "100% Data Security",
            "iconName": "shield"
          },
          {
            "label": "Faster Website Performance",
            "iconName": "zap"
          }
        ],
        "formTitle": "BigCommerce To Shopify Migration",
        "formSubmitLabel": "Get Free Migration Estimate"
      },
      {
        "__component": "sections.partner-strip",
        "logos": [
          {
            "name": "BigCommerce"
          },
          {
            "name": "Shopify"
          },
          {
            "name": "Blacksmith"
          },
          {
            "name": "Razorpay"
          },
          {
            "name": "Certified"
          },
          {
            "name": "Clutch"
          }
        ]
      },
      {
        "__component": "sections.migration-audit",
        "badgeText": "Free Shopify Migration Audit",
        "headingPrefix": "Let’s Get Started with a",
        "headingSerif": "Free Consultation",
        "description": "Share your project details with us, and our experts will contact you to discuss the best migration strategy for your business.",
        "subtitle": "Why Businesses Trust Walstar for Website Migration",
        "items": [
          {
            "text": "500+ Projects Delivered"
          },
          {
            "text": "8+ Years Web Development Experience"
          },
          {
            "text": "SEO-Safe Migration Process"
          },
          {
            "text": "Dedicated Migration Expert"
          },
          {
            "text": "Post-Migration Support Included"
          }
        ],
        "ctaLabel": "Request Free Shopify Migration Audit",
        "ctaHref": "#migration-enquiry"
      },
      {
        "__component": "sections.svc-capabilities",
        "pill": "CHALLENGES",
        "headingPrefix": "Why Businesses",
        "headingSerif": "Leave BigCommerce",
        "description": "Helping businesses migrate from BigCommerce to Shopify with minimal downtime and complete Data Security.",
        "gridColumns": "cols_3",
        "showCardCta": false,
        "capabilityItems": [
          {
            "title": "Complex Store Management",
            "description": "BigCommerce offers strong built-in functionality, but managing advanced customizations and configurations can become complex as stores grow.",
            "icon": "settings"
          },
          {
            "title": "Scalability Challenges",
            "description": "Growing ecommerce brands often need a platform that can scale more efficiently with expanding product catalogs, traffic, and operational workflows.",
            "icon": "wallet"
          },
          {
            "title": "SEO & Performance Optimization Needs",
            "description": "Businesses often move to Shopify for faster storefront performance, streamlined checkout experiences, and easier optimization for conversions and SEO.",
            "icon": "search"
          },
          {
            "title": "Limited App Ecosystem",
            "description": "Compared to Shopify, BigCommerce offers a smaller app marketplace and fewer plug-and-play integrations for marketing, automation, and growth.",
            "icon": "megaphone"
          },
          {
            "title": "Customization Limitations",
            "description": "Advanced design changes and custom ecommerce experiences may require additional development effort and technical maintenance.",
            "icon": "layers"
          },
          {
            "title": "Ongoing Maintenance & Operational Complexity",
            "description": "Managing integrations, custom features, and long-term maintenance often becomes resource-intensive without a streamlined commerce ecosystem.",
            "icon": "headphones"
          }
        ]
      },
      {
        "__component": "sections.svc-benefits",
        "pill": "Our Process",
        "headingPrefix": "Migrate from",
        "headingSerif": "BigCommerce to Shopify",
        "benefitItems": [
          {
            "title": "1. Discovery & Migration Assessment",
            "description": "We analyze your existing BigCommerce store structure including products, catalogs, customer data, integrations, SEO setup, and business workflows.\n• Full BigCommerce store architecture audit\n• Product catalog, variants & category analysis\n• Customer database and order history review\n• Theme, customization & storefront assessment\n• App ecosystem and integration mapping\n• SEO structure, URLs & ranking analysis",
            "icon": "search"
          },
          {
            "title": "2. Shopify Store Architecture Planning",
            "description": "We design your Shopify store structure based on your BigCommerce workflows, customer journey, and scalable ecommerce operations.\n• Product catalog and collection architecture planning\n• Product options, variants & attribute mapping\n• Store navigation and customer journey optimization\n• Shopify theme structure and storefront planning\n• Hosting, scalability & performance recommendations",
            "icon": "layers"
          },
          {
            "title": "3. Structured Ecommerce Data Migration",
            "description": "We securely transfer your BigCommerce store data to Shopify with precision, ensuring accuracy, consistency, and zero data loss.\n• Product data audit and validation checks\n• Catalog and media (images) migration with optimization\n• Customer profiles and order history transfer\n• URL redirection setup for all key pages\n• SEO metadata and structured data preservation",
            "icon": "database"
          },
          {
            "title": "4. Shopify Integration Setup & Quality Assurance",
            "description": "We configure and validate all Shopify integrations while ensuring smooth performance, secure operations, and flawless user experience before launch.\n• End-to-end Shopify integration testing\n• Performance benchmarking and optimization checks\n• Checkout flow and customer journey validation\n• App and third-party tool compatibility testing\n• Security checks and mobile responsiveness review",
            "icon": "shield"
          },
          {
            "title": "5. Shopify Store Launch & Post-Migration Support",
            "description": "We ensure a smooth Shopify launch with careful monitoring, validation, and ongoing support to maintain uninterrupted business operations.\n• Seamless zero-downtime store deployment\n• Post-launch performance monitoring and fixes\n• Checkout, payment & order flow validation\n• Complete Shopify documentation handover\n• Dedicated post-migration support and assistance",
            "icon": "rocket"
          }
        ]
      },
      {
        "__component": "sections.migration-comparison",
        "badgeText": "Don’t Let a Poor Migration Affect Your Business",
        "headingPrefix": "Moving from BigCommerce to Shopify",
        "headingSerif": "is a Smarter Growth Decision.",
        "intro": "We don’t just migrate BigCommerce websites we modernize them with AI-ready ecommerce architecture, faster performance, better SEO, and scalable Shopify systems.",
        "cards": [
          {
            "problemTitle": "SEO Stability",
            "problemDescription": "Years of organic rankings can be impacted if redirects and SEO elements are not properly handled during migration.",
            "solutionTitle": "How We Protect SEO Performance",
            "solutionDescription": "We carefully preserve URLs, implement 301 redirects, migrate metadata, and validate search visibility to ensure strong SEO continuity after moving to Shopify."
          },
          {
            "problemTitle": "Product & Data Accuracy",
            "problemDescription": "BigCommerce stores often include complex catalogs, customer records, integrations, and order histories that require precise handling during migration.",
            "solutionTitle": "How We Protect Data Integrity",
            "solutionDescription": "We accurately transfer products, variants, customers, orders, and store data while validating everything against the original BigCommerce setup before launch."
          },
          {
            "problemTitle": "Operational Simplicity",
            "problemDescription": "BigCommerce can involve layered configurations, app dependencies, and technical maintenance for ongoing store operations.",
            "solutionTitle": "How We Simplify Store Management",
            "solutionDescription": "Shopify provides a clean, intuitive dashboard that simplifies product management, order handling, and store operations without technical complexity."
          }
        ]
      },
      {
        "__component": "sections.migration-results",
        "badgeText": "Growing Ecommerce Brand Migrates from",
        "headingPrefix": "BigCommerce to Shopify with",
        "headingSerif": "Improved Store Performance",
        "quote": "“Switching from BigCommerce to Shopify made our store easier to manage, improved overall performance, and gave us a more flexible platform to scale our online business.”",
        "authorName": "Michael R.",
        "authorRole": "Client",
        "highlights": [
          {
            "text": "Performance score improved from 51 to 96"
          },
          {
            "text": "Noticeably faster mobile shopping experience"
          },
          {
            "text": "Simplified store management and reduced complexity"
          },
          {
            "text": "Higher checkout completion rate"
          },
          {
            "text": "SEO rankings preserved after migration"
          },
          {
            "text": "Smooth migration with zero order disruption"
          }
        ],
        "metrics": [
          {
            "label": "Performance Score",
            "source": "PageSpeed Insights"
          },
          {
            "label": "Core Web Vitals",
            "source": "PageSpeed Insights"
          }
        ],
        "beforeLabel": "Before",
        "beforePlatform": "BigCommerce",
        "beforeScore": "51",
        "beforeStatus": "✕ Failed",
        "afterLabel": "After",
        "afterPlatform": "Shopify",
        "afterScore": "96",
        "afterStatus": "✓ Passed"
      },
      {
        "__component": "sections.comparison-table",
        "badgeText": "Comparison",
        "headingPrefix": "Rebuilding your Website on BigCommerce again?",
        "headingSerif": "",
        "intro": "Switch from BigCommerce to Shopify for Better Flexibility & Growth",
        "leftColumnLabel": "Continue with BigCommerce",
        "rightColumnLabel": "Migrate to Shopify",
        "rows": [
          {
            "feature": "Store Management",
            "leftValue": "BigCommerce offers strong built-in tools, but advanced customization often requires technical configuration.",
            "rightValue": "Shopify provides an intuitive interface that simplifies product, order, and content management for all users."
          },
          {
            "feature": "Maintenance & Hosting",
            "leftValue": "BigCommerce includes managed hosting, but updates and configurations may still require platform-level adjustments.",
            "rightValue": "It delivers fully managed hosting with automatic updates, security patches, and zero server maintenance."
          },
          {
            "feature": "Performance & Speed",
            "leftValue": "Performance depends on theme optimization and app usage.",
            "rightValue": "Shopify ensures consistently fast performance with globally optimized infrastructure."
          },
          {
            "feature": "Design & Customization",
            "leftValue": "BigCommerce offers flexible themes but deeper customization can require developer involvement.",
            "rightValue": "Shopify provides highly customizable themes with easy drag-and-drop editing options."
          },
          {
            "feature": "App & Integration Ecosystem",
            "leftValue": "BigCommerce has a smaller app ecosystem with some integrations requiring custom setup.",
            "rightValue": "Shopify offers a vast app marketplace with easy plug-and-play integrations."
          },
          {
            "feature": "Scalability & Growth",
            "leftValue": "BigCommerce scales well but may require technical tuning for high-growth stores.",
            "rightValue": "Shopify scales effortlessly with traffic growth and expanding product catalogs."
          },
          {
            "feature": "Security & Compliance",
            "leftValue": "BigCommerce provides built-in security and PCI compliance with platform controls.",
            "rightValue": "Shopify includes enterprise-grade security, SSL, and PCI-compliant infrastructure by default."
          },
          {
            "feature": "Cost Efficiency",
            "leftValue": "BigCommerce may involve additional costs for apps, custom development, and scaling needs.",
            "rightValue": "Shopify reduces overall operational costs with an all-in-one managed solution."
          }
        ]
      },
      {
        "__component": "sections.migration-stats",
        "headingPrefix": "Why Businesses Trust Walstar Technologies for",
        "headingSerif": "Website Migration",
        "stats": [
          {
            "value": "500+",
            "label": "Websites Delivered"
          },
          {
            "value": "8+",
            "label": "Years Web Of Development Experience"
          },
          {
            "value": "450+",
            "label": "Global Clients"
          },
          {
            "value": "140+",
            "label": "IT Network"
          }
        ]
      },
      {
        "__component": "sections.svc-approach-grid",
        "pill": "BENEFITS",
        "headingPrefix": "The Business Benefits of Moving from",
        "headingSerif": "BigCommerce to Shopify",
        "description": "Own the Platform, Shape the Roadmap, and Publish Content Without Relying on Developers.",
        "cards": [
          {
            "title": "Fully Managed Ecommerce Platform",
            "description": "Shopify takes care of hosting, security and uptime so you can focus entirely on growing your business.",
            "icon": "gauge"
          },
          {
            "title": "Easier Store Management",
            "description": "Easily manage products, orders, pricing, content & inventory from a clean & intuitive admin panel.",
            "icon": "edit"
          },
          {
            "title": "Flexible App Ecosystem",
            "description": "Extend your store functionality with thousands of apps for marketing, shipping, analytics, CRM, and automation.",
            "icon": "plug"
          },
          {
            "title": "Better Conversion Experience",
            "description": "Fast-loading pages, mobile-first design & streamlined checkout experience help improve conversions & boost sales.",
            "icon": "key"
          }
        ]
      },
      {
        "__component": "sections.what-we-migrate",
        "badgeText": "What We Migrate",
        "headingPrefix": "What We Safely Migrate from",
        "headingSerif": "BigCommerce to Shopify",
        "intro": "We preserve your content, design structure, and SEO elements to make your migration stress-free and reliable.",
        "items": [
          {
            "label": "Products & Categories",
            "background": "#f6f7fd",
            "iconName": "pages"
          },
          {
            "label": "Product Images & Media",
            "background": "#fdfeff",
            "iconName": "media"
          },
          {
            "label": "Menus & Navigation",
            "background": "#ffefec",
            "iconName": "menus"
          },
          {
            "label": "SEO Titles",
            "background": "#eef7f3",
            "iconName": "seo"
          },
          {
            "label": "URLs & Redirects",
            "background": "#f9f6ef",
            "iconName": "urls"
          },
          {
            "label": "Blog Content",
            "background": "#f9f6ef",
            "iconName": "blog"
          },
          {
            "label": "Contact Forms",
            "background": "#eef7f3",
            "iconName": "forms"
          },
          {
            "label": "Customer Accounts",
            "background": "#ffefec",
            "iconName": "users"
          },
          {
            "label": "Order History",
            "background": "#f6f7fd",
            "iconName": "layout"
          },
          {
            "label": "Custom Store Features",
            "background": "#fdfeff",
            "iconName": "custom"
          }
        ]
      },
      {
        "__component": "sections.faq-section",
        "items": [
          {
            "question": "1. Do you provide custom Shopify development?",
            "answer": "Yes, we develop fully customized Shopify stores based on your business requirements."
          },
          {
            "question": "2. Can you redesign my existing Shopify store?",
            "answer": "Absolutely. We provide complete Shopify redesign and optimization services."
          },
          {
            "question": "3. Do you support Shopify app integrations?",
            "answer": "Yes, we integrate third-party apps, APIs, CRM systems, ERP platforms, and marketing tools."
          },
          {
            "question": "4. Is Shopify good for SEO?",
            "answer": "Yes. Shopify provides a strong SEO foundation, and we further optimize stores for better rankings and visibility."
          },
          {
            "question": "5. Do you provide ongoing Shopify support?",
            "answer": "Yes, we offer maintenance, updates, troubleshooting, and long-term Shopify support services."
          }
        ]
      }
    ]
  },
  {
    "title": "doctors-and-hospitals-websites",
    "slug": "doctors-and-hospitals-websites",
    "pageType": "service",
    "sections": [
      {
        "__component": "sections.svc-cta",
        "btn1Label": "Book a Free Consultation",
        "btn1Href": "/contact"
      }
    ]
  },
  {
    "title": "shopify-websites-for-fashion-and-clothing-brands",
    "slug": "shopify-websites-for-fashion-and-clothing-brands",
    "pageType": "service",
    "sections": [
      {
        "__component": "sections.svc-cta",
        "btn1Label": "Book a Free Consultation",
        "btn1Href": "/contact"
      }
    ]
  },
  {
    "title": "ecommerce-retail",
    "slug": "ecommerce-retail",
    "pageType": "service",
    "sections": [
      {
        "__component": "sections.svc-cta",
        "btn1Label": "Book a Free Consultation",
        "btn1Href": "/contact"
      }
    ]
  },
  {
    "title": "logistic-and-transportation",
    "slug": "logistic-and-transportation",
    "pageType": "service",
    "sections": [
      {
        "__component": "sections.svc-cta",
        "btn1Label": "Book a Free Consultation",
        "btn1Href": "/contact"
      }
    ]
  },
  {
    "title": "education-web-solution",
    "slug": "education-web-solution",
    "pageType": "service",
    "sections": [
      {
        "__component": "sections.svc-cta",
        "btn1Label": "Book a Free Consultation",
        "btn1Href": "/contact"
      }
    ]
  },
  {
    "title": "real-estate",
    "slug": "real-estate",
    "pageType": "service",
    "sections": [
      {
        "__component": "sections.svc-cta",
        "btn1Label": "Book a Free Consultation",
        "btn1Href": "/contact"
      }
    ]
  },
  {
    "title": "hospitality-and-travel-web-solution",
    "slug": "hospitality-and-travel-web-solution",
    "pageType": "service",
    "sections": [
      {
        "__component": "sections.svc-cta",
        "btn1Label": "Book a Free Consultation",
        "btn1Href": "/contact"
      }
    ]
  },
  {
    "title": "saas-technology",
    "slug": "saas-technology",
    "pageType": "service",
    "sections": [
      {
        "__component": "sections.svc-cta",
        "btn1Label": "Book a Free Consultation",
        "btn1Href": "/contact"
      }
    ]
  },
  {
    "title": "manufacturing-industry",
    "slug": "manufacturing-industry",
    "pageType": "service",
    "sections": [
      {
        "__component": "sections.svc-cta",
        "btn1Label": "Book a Free Consultation",
        "btn1Href": "/contact"
      }
    ]
  },
  {
    "title": "finance-business-services",
    "slug": "finance-business-services",
    "pageType": "service",
    "sections": [
      {
        "__component": "sections.svc-cta",
        "btn1Label": "Book a Free Consultation",
        "btn1Href": "/contact"
      }
    ]
  },
  {
    "title": "legal-web-solutions",
    "slug": "legal-web-solutions",
    "pageType": "service",
    "sections": [
      {
        "__component": "sections.svc-cta",
        "btn1Label": "Book a Free Consultation",
        "btn1Href": "/contact"
      }
    ]
  },
  {
    "title": "Agency Partners",
    "slug": "agency-partners",
    "pageType": "service",
    "order": 35,
    "seo": {
      "metaTitle": "Agency Partners | Walstar Technologies",
      "metaDescription": "Walstar Technologies becomes your AI-powered white-label execution layer helping you deliver faster, smarter, and at scale without hiring."
    },
    "sections": [
      {
        "__component": "sections.agency-hero",
        "heroPill": "Agency Partners",
        "heroHeadlinePrefix": "Build capacity. Deliver intelligence.",
        "heroHeadlineSerif": "Scale without limits.",
        "heroSubtitle": "Modern agencies don't just need execution. They need speed, flexibility, and intelligent delivery.",
        "heroDescription": "Walstar Technologies becomes your AI-powered execution layer helping you deliver faster, smarter, and at scale—without hiring.",
        "heroPrimaryCtaLabel": "Start Partnership",
        "heroSecondaryCtaLabel": "Book Strategy Call",
        "heroSecondaryCtaHref": "/contact",
        "heroBadges": [
          { "title": "100% White-Label" },
          { "title": "AI-Driven Delivery" },
          { "title": "Scale Without Hiring" }
        ]
      },
      {
        "__component": "sections.agency-orbit",
        "orbitPill": "Who Can Benefit From Walstar Technologies?",
        "orbitHeadingPrefix": "Why Smart Agencies ",
        "orbitHeadingSerif": "Choose Walstar",
        "centerStarImageUrl": "https://strapicrm.walstartechnologies.com/uploads/star_c0a2891fe0.gif",
        "orbitReasons": [
          {
            "title": "Instant Execution Power",
            "description": "Start projects faster. Deliver without delays.",
            "iconUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/Screenshot_2.png"
          },
          {
            "title": "100% White-Label",
            "description": "Fully white-label. Your brand owns everything.",
            "iconUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/Screenshot_3.png"
          },
          {
            "title": "Scale Without Hiring",
            "description": "Expand capacity instantly—no overhead, no risk.",
            "iconUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/Screenshot_4.png"
          },
          {
            "title": "Seamless Team Integration",
            "description": "We plug into your workflow like your internal team.",
            "iconUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/Screenshot_5.png"
          },
          {
            "title": "AI-Driven Delivery",
            "description": "From automation to optimization, we use AI to reduce time, improve output, and increase efficiency.",
            "iconUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/Screenshot_6.png"
          }
        ]
      },
      {
        "__component": "sections.agency-capabilities",
        "capabilitiesPill": "Core Capabilities",
        "capabilitiesHeadingPrefix": "What We Deliver ",
        "capabilitiesHeadingSerif": "Under Your Brand",
        "capabilities": [
          {
            "title": "Web & Product Development",
            "description": "High-performance websites, SaaS platforms, and scalable apps.",
            "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/Screenshot_10.png"
          },
          {
            "title": "AI & Automation Systems",
            "description": "Chatbots, WhatsApp automation, and intelligent workflows.",
            "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/Screenshot_9.png"
          },
          {
            "title": "UI/UX & Conversion Design",
            "description": "Modern, user-first interfaces that drive engagement.",
            "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/Screenshot_8.png"
          },
          {
            "title": "Growth & Performance",
            "description": "SEO, speed optimization, analytics, and CRO strategies.",
            "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/Screenshot_7.png"
          }
        ]
      },
      {
        "__component": "sections.agency-process",
        "processPill": "The Process",
        "processSteps": [
          {
            "num": "01",
            "title": "Share The Opportunity",
            "description": "Send us your scope, goals, and timeline.",
            "iconUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/Screenshot_12-1.png"
          },
          {
            "num": "02",
            "title": "We Execute With Intelligence",
            "description": "AI-assisted workflows + expert team = faster delivery.",
            "iconUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/Screenshot_13-1.png"
          },
          {
            "num": "03",
            "title": "You Win The Client",
            "description": "Deliver confidently, impress clients, and scale revenue.",
            "iconUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/Screenshot_14-1.png"
          }
        ]
      },
      {
        "__component": "sections.agency-benefits",
        "benefitsImageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/Screenshot_15-1.png",
        "benefitsTickIconUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/Screenshot_16-1.png",
        "benefits": [
          { "title": "Take on bigger projects without hesitation" },
          { "title": "Deliver faster with consistent quality" },
          { "title": "Increase profit margins without scaling your team" },
          { "title": "Focus on closing deals, not managing execution" }
        ]
      },
      {
        "__component": "sections.agency-models",
        "modelsPill": "Flexible Models",
        "modelsHeading": "Flexible Engagement Models",
        "engagementModels": [
          {
            "title": "Project-Based",
            "description": "Fixed scope. Clear timelines. Reliable delivery.",
            "iconUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/cropped_circle_image-2.png",
            "featured": false
          },
          {
            "title": "On-Demand Execution",
            "description": "Extra bandwidth when you need it most.",
            "iconUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/cropped_circle_image-3.png",
            "featured": true
          },
          {
            "title": "Dedicated Partnership",
            "description": "Ongoing support with priority access and consistent output.",
            "iconUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/cropped_circle_image-4.png",
            "featured": false
          }
        ]
      },
      {
        "__component": "sections.agency-social-proof",
        "socialProofPill": "Social Proof",
        "socialProofHeadingPrefix": "Trusted Execution. ",
        "socialProofHeadingSerif": "Proven Reliability.",
        "socialProofDescription": "Agencies partner with Walstar because we deliver when it matters most.",
        "socialProofIconUrl": "https://strapicrm.walstartechnologies.com/uploads/half_star_6f4f9fd8fe.png",
        "socialProofItems": [
          { "num": "01", "title": "Consistent Delivery Across Industries" },
          { "num": "02", "title": "Experience With Global Clients" },
          { "num": "03", "title": "Built For Long-Term Partnerships" }
        ]
      },
      {
        "__component": "sections.agency-trust-cta",
        "trustPill": "Trust & Quality",
        "trustHeadingPrefix": "Built On Trust. ",
        "trustHeadingSerif": "Backed By Execution.",
        "trustPillars": [
          {
            "num": "01",
            "title": "Confidential By Default",
            "description": "Your clients, your brand—always protected.",
            "iconUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/cropped_circle_image-5.png"
          },
          {
            "num": "02",
            "title": "Quality Without Compromise",
            "description": "Every delivery meets high performance and design standards.",
            "iconUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/cropped_circle_image-7.png"
          },
          {
            "num": "03",
            "title": "Clear, Fast Communication",
            "description": "No gaps. No delays. Just smooth execution.",
            "iconUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/cropped_circle_image-6.png"
          }
        ],
        "ctaIntroHeadingPrefix": "More Than A Vendor, ",
        "ctaIntroHeadingSerif": "Your Execution Engine",
        "ctaIntroTagline": "We Don't Just Support Your Agency.",
        "ctaIntroDescription": "We Become Your Behind-The-Scenes Growth Infrastructure Aligned, Responsive, And Built To Scale With You.",
        "ctaHeading": "Ready To Scale Without Limits?",
        "ctaDescription": "More deals. Faster delivery. Higher margins. Powered by AI. Delivered by experts.",
        "ctaPrimaryLabel": "Start Your Partnership",
        "ctaSecondaryLabel": "Talk To Our Team",
        "ctaSecondaryHref": "/contact"
      }
    ]
  },
  {
    "title": "Shopify Partner",
    "slug": "shopify-partner",
    "pageType": "service",
    "order": 36,
    "seo": {
      "metaTitle": "Shopify Partner | Walstar Technologies",
      "metaDescription": "Build and scale high-converting Shopify stores with Walstar Technologies—custom store development, redesigns, migrations, and ongoing optimization."
    },
    "sections": [
      {
        "__component": "sections.shopify-hero",
        "heroBadge": "Shopify & Shopify Plus Partner",
        "heroHeadlinePrefix": "Build a Shopify Store That ",
        "heroHeadlineSerif": "Turns Visitors Into Customers",
        "heroDescription": "Build a custom Shopify store that reflects your brand, drives sales, and supports business growth with tailored development, extensions, migrations, and integrations.",
        "heroPrimaryCtaLabel": "Get a Project Estimate",
        "heroSecondaryCtaLabel": "View Our Work",
        "badges": [
          { "title": "Shopify Plus" },
          { "title": "Custom Shopify Development" },
          { "title": "Conversion Focused" }
        ],
        "trustRating": "4.9/5",
        "trustText": "Your Trusted Shopify Development Partner for Global Commerce Brands",
        "previewDomain": "store.walstar-client.com",
        "previewTag": "Shopify Plus",
        "conversionLabel": "Storefront Conversion Lift",
        "conversionValue": "+38.4%",
        "conversionBadge": "↑ Verified",
        "vitalsLabel": "Core Web Vitals",
        "vitalsValue": "98 / 100",
        "uptimeLabel": "Migration Uptime",
        "uptimeValue": "99.9%"
      },
      {
        "__component": "sections.shopify-services",
        "pill": "Shopify Development Services",
        "headingPrefix": "Shopify Development ",
        "headingSerif": "Services",
        "services": [
          {
            "title": "Custom Shopify Store Development",
            "description": "Custom designed Shopify stores built around your brand, products, and business requirements."
          },
          {
            "title": "Shopify Store Redesign",
            "description": "Upgrade your existing store with modern UI/UX, improved navigation, and faster load times."
          },
          {
            "title": "Shopify Theme Customization",
            "description": "Tailor-made Liquid themes, custom sections, and responsive layouts for every device."
          },
          {
            "title": "Shopify Migration",
            "description": "Migrate from WooCommerce, Magento, BigCommerce, or Wix with zero data or SEO loss."
          },
          {
            "title": "Shopify Apps & Integrations",
            "description": "Custom payment gateways, shipping, inventory, ERP, and third-party app integrations."
          }
        ]
      },
      {
        "__component": "sections.shopify-stories",
        "pill": "Selected Shopify Projects",
        "headingPrefix": "Our Shopify ",
        "headingSerif": "Success Stories",
        "ctaLabel": "View Our Work",
        "successStories": [
          {
            "num": "Fashion & Apparel",
            "title": "Ashley Hills",
            "description": "Modern D2C fashion storefront built for high-converting mobile shopping.",
            "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/06/Ashley-hills.jpg"
          },
          {
            "num": "Home & Lifestyle",
            "title": "Devon Wick",
            "description": "Custom bundle builder and subscription-ready Shopify experience.",
            "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/06/Devon-wick.jpg"
          },
          {
            "num": "Cosmetics & Beauty",
            "title": "NAMA",
            "description": "Clean beauty eCommerce store with localized multi-currency checkout.",
            "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/06/NAMA-Shopify.jpg"
          }
        ]
      },
      {
        "__component": "sections.shopify-why-choose",
        "pill": "Why Choose Us",
        "headingPrefix": "Why Choose Walstar For ",
        "headingSerif": "Shopify Development?",
        "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/11/Modern-E-Commerce-Workspace-Still-Life-2.jpg",
        "whyChooseItems": [
          {
            "title": "Experienced Development Team",
            "description": "Dedicated developers, designers and project managers."
          },
          {
            "title": "Custom Store Experiences",
            "description": "No generic designs. Development aligned with your brand."
          },
          {
            "title": "Mobile-First Development",
            "description": "Responsive storefronts optimized for mobile shoppers."
          },
          {
            "title": "Business Integrations",
            "description": "Connect Shopify with your existing business systems."
          },
          {
            "title": "Reliable Development",
            "description": "Testing, deployment and technical support."
          },
          {
            "title": "Ongoing Support",
            "description": "Assistance beyond the initial store launch."
          }
        ]
      },
      {
        "__component": "sections.shopify-feature-band",
        "heading": "Shopify Stores Built For Speed, Simplicity & Scale",
        "features": [
          { "title": "Faster Mobile Experience" },
          { "title": "Simplified Product Discovery" },
          { "title": "Scalable Store Architecture" }
        ]
      },
      {
        "__component": "sections.shopify-testimonials",
        "pill": "Testimonials",
        "headingPrefix": "Designs That Look Great And ",
        "headingSerif": "Convert Better",
        "testimonials": [
          {
            "title": "Saurabh Singh",
            "num": "Founder, UrbanCraft Apparel",
            "description": "\"We partnered with Walstar Technologies for our Shopify store redesign. Their team delivered a fast, modern storefront that immediately improved our conversion rate and mobile checkout experience.\"",
            "imageUrl": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=160&q=80"
          },
          {
            "title": "Girish Gangod",
            "num": "Head of eCommerce, PureVeda",
            "description": "\"From custom metafields to ERP integration, Walstar handled our entire Shopify migration seamlessly. Zero downtime and great post-launch support.\"",
            "imageUrl": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=80"
          },
          {
            "title": "Ananya Deshmukh",
            "num": "Director of Digital, Lumina Skin",
            "description": "\"Their Shopify Plus architecture cut our page load time in half and made international multi-currency selling effortless across the US and UK.\"",
            "imageUrl": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=160&q=80"
          },
          {
            "title": "Marcus Vance",
            "num": "COO, PeakGear Outdoors",
            "description": "\"Clean code, proactive communication, and a design that actually converts. Walstar feels like an extension of our internal product team.\"",
            "imageUrl": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=160&q=80"
          }
        ]
      },
      {
        "__component": "sections.shopify-process",
        "pill": "Our Process",
        "headingPrefix": "A Simple, ",
        "headingSerif": "Transparent Process",
        "processSteps": [
          {
            "num": "1",
            "title": "Discover",
            "description": "Understand your goals & requirements"
          },
          {
            "num": "2",
            "title": "Design",
            "description": "Create a custom conversion-ready UI"
          },
          {
            "num": "3",
            "title": "Develop",
            "description": "Build, integrate & test your store"
          },
          {
            "num": "4",
            "title": "Launch & Support",
            "description": "Go live smoothly with ongoing support"
          }
        ]
      },
      {
        "__component": "sections.shopify-form",
        "pill": "Get Started Today",
        "headingPrefix": "Let's Build Your ",
        "headingSerif": "Shopify Store",
        "description": "Tell us about your project. Our team will review your requirements and get back to you.",
        "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/11/Isometric-E-Commerce-Laptop-Illustration.png",
        "buttonLabel": "Request My Estimate →",
        "serviceOptions": [
          { "title": "Custom Shopify Store Development" },
          { "title": "Shopify Store Redesign" },
          { "title": "Shopify Theme Customization" },
          { "title": "Shopify Migration" },
          { "title": "Shopify Apps & Integrations" }
        ]
      }
    ]
  },
  {
    "title": "Startups & SMEs",
    "slug": "startups-and-smes",
    "pageType": "service",
    "order": 37,
    "seo": {
      "metaTitle": "Startups & SMEs Website Development | Walstar Technologies",
      "metaDescription": "Agile, scalable websites and web applications built to help startups and growing businesses launch faster, validate ideas, and convert early adopters."
    },
    "sections": [
      {
        "__component": "sections.hero",
        "variant": "compact",
        "chip": "Startups & SMEs",
        "headlinePrefix": "Launch faster and scale with ",
        "headlineSerif": "conversion-ready",
        "headlineSuffix": " digital products",
        "description": "We help startups and growing SMEs validate ideas, launch high-converting websites and MVPs, and turn early traffic into paying customers.",
        "primaryCtaLabel": "Start Your Project",
        "primaryCtaHref": "/contact",
        "secondaryCtaLabel": "Explore Packages",
        "secondaryCtaHref": "#packages"
      },
      {
        "__component": "sections.svc-cta",
        "pill": "Start Your Build",
        "headingPrefix": "Ready to launch your ",
        "headingSerif": "next big idea?",
        "description1": "Share your product vision and timeline, and we will send a clear roadmap and estimate within one business day.",
        "btn1Label": "Get free consultation",
        "btn1Href": "/contact"
      }
    ]
  },
  {
    title: 'Career',
    slug: 'career',
    isHomepage: false,
    pageType: 'standard',
    pageCategory: 'Company',
    summary:
      'Build your career at Walstar Technologies. Explore open roles, our people-first culture, and growth opportunities.',
    order: 35,
    sections: [
      {
        __component: 'sections.hero',
        variant: 'compact',
        eyebrow: 'CAREERS',
        headline: 'Build Your Career At',
        highlightText: 'Walstar Technologies',
        subheadline: '',
        primaryCtaLabel: 'View open roles',
        primaryCtaHref: '#open-roles',
      },
      {
        __component: 'sections.svc-intro',
        pill: 'CREATE. INNOVATE. GROW',
        headingPrefix: 'Your Ideas Matter ',
        headingSerif: 'Your Work Creates Impact',
        description:
          'Join a team where your ideas matter, your growth is prioritized, and your work creates real impact.',
        primaryCtaLabel: 'View open roles',
        primaryCtaHref: '#open-roles',
        secondaryCtaLabel: 'Send Your Resume',
        secondaryCtaHref: '#lets-connect',
      },
      {
        __component: 'sections.svc-benefits',
        pill: 'WHY WALSTAR?',
        headingPrefix: 'We Believe Great Products Come ',
        headingSerif: 'From Empowered People',
        benefitItems: [
          {
            title: 'Flexible Work Environment',
            description:
              'Work in a way that suits you: flexible hours and remote-friendly culture.',
          },
          {
            isDark: true,
            title: 'Growth-Driven Mindset',
            description:
              'We invest in your learning through challenges, mentorship, and growth.',
          },
          {
            title: 'Meaningful Work',
            description:
              'Build impactful products across industries, from startups to global clients.',
          },
          {
            title: 'People-First Culture',
            description:
              'Collaborate with a supportive team that values ideas, creativity, and ownership.',
          },
          {
            title: 'Perks & Benefits',
            description:
              'Paid time off, performance bonuses, and a culture that values balance.',
          },
        ],
      },
      {
        __component: 'sections.svc-process',
        layoutVariant: 'split_grid',
        pill: 'YOUR GROWTH JOURNEY STARTS HERE',
        headingPrefix: 'Your Career Is Not Just A Job\n',
        headingSerif: "It's A Journey",
        description: "You'll get opportunities to:",
        steps: [
          {
            stepNumber: '01',
            title: 'Work on real-world, high-impact projects',
          },
          {
            stepNumber: '02',
            title: 'Learn modern technologies and tools',
          },
          {
            stepNumber: '03',
            title: 'Collaborate with experienced professionals',
          },
          {
            stepNumber: '04',
            title: 'Grow into leadership roles',
          },
        ],
      },
      {
        __component: 'sections.svc-capabilities',
        pill: 'CURRENT OPPORTUNITIES',
        headingPrefix: "We're Always Looking For\n",
        headingSerif: 'Passionate Individuals',
        gridColumns: 'cols_3',
        showOverlapBanner: false,
        capabilityItems: [
          {
            title: 'Web Development',
            description: 'Location: Kolhapur · Full-time',
            ctaLabel: 'Apply now',
            ctaHref: '#lets-connect',
          },
          {
            title: 'UI/UX Design',
            description: 'Location: Kolhapur · Full-time',
            ctaLabel: 'Apply now',
            ctaHref: '#lets-connect',
          },
          {
            title: 'Digital Marketing',
            description: 'Location: Kolhapur · Full-time',
            ctaLabel: 'Apply now',
            ctaHref: '#lets-connect',
          },
          {
            title: 'Full Stack Development',
            description: 'Location: Kolhapur · Full-time',
            ctaLabel: 'Apply now',
            ctaHref: '#lets-connect',
          },
          {
            title: 'QA & Testing',
            description: 'Location: Kolhapur · Full-time',
            ctaLabel: 'Apply now',
            ctaHref: '#lets-connect',
          },
          {
            title: "Don't See Your Role?",
            description: 'We still want to hear from you.',
            ctaLabel: 'Share your resume',
            ctaHref: '#lets-connect',
          },
        ],
      },
      {
        __component: 'sections.faq-section',
        pill: 'FAQS',
        headingPrefix: 'Frequently Asked ',
        headingSerif: 'Questions',
        faqs: [
          {
            question: 'How is the interview process conducted?',
            answer:
              'Simple and transparent, focused on your skills, thinking, and problem-solving approach.',
          },
          {
            question: 'What are the working days?',
            answer:
              'We follow a 5-day workweek (Monday to Friday) with flexible working hours.',
          },
          {
            question: 'Do you offer only full-time roles?',
            answer:
              'While most of our openings are full-time, we also offer internships and project-based opportunities.',
          },
          {
            question: 'Is remote work allowed?',
            answer:
              'Yes, we support hybrid and remote-friendly arrangements depending on the role and team requirements.',
          },
        ],
      },
      {
        __component: 'sections.contact-section',
        pill: 'CONTACT',
        headingPrefix: "Let's ",
        headingSerif: 'Connect',
        description:
          'Have questions or ready to apply? Share your details and our talent team will get in touch with you.',
        submitLabel: 'Submit Application',
      },
      {
        __component: 'sections.cta-band',
        pill: 'JOIN US',
        heading: 'Join Walstar. Build the Future.',
        description:
          'Explore our open positions and take the next step in your career.',
        ctaLabel: 'Apply Now',
        ctaHref: '#lets-connect',
      },
    ],
  },
  {
    title: 'Blogs',
    slug: 'blogs',
    pageType: 'standard',
    pageCategory: 'Other',
    seoTitle: 'Blogs | Walstar Technologies',
    seoDescription:
      'Insights, guides, and engineering perspectives on web design, mobile app development, and digital transformation.',
    sections: [
      {
        __component: 'sections.hero',
        variant: 'compact',
        chip: 'Our Blog',
        headlinePrefix: 'Insights, Ideas & ',
        headlineSerif: 'Engineering Stories',
        description:
          'Practical guides and perspectives on mobile app development, modern web design, and digital growth.',
      },
    ],
  },
];

export const INITIAL_NAVBAR = {
  name: 'Primary Navbar',
  slug: 'main',
  isDefault: true,
  logoHref: '/',
  items: [
    {
      label: 'Home',
      route: '/',
      hasDropdown: false,
      isHighlighted: false,
      openInNewTab: false,
      subItems: [],
    },
    {
      label: 'Services',
      route: '/services',
      hasDropdown: true,
      isHighlighted: false,
      openInNewTab: false,
      subItems: [],
    },
    {
      label: 'Products',
      route: '/products',
      hasDropdown: true,
      isHighlighted: false,
      openInNewTab: false,
      subItems: [],
    },
    {
      label: 'Industries',
      route: '/all-industries',
      hasDropdown: true,
      isHighlighted: false,
      openInNewTab: false,
      subItems: [
        { label: 'Healthcare & Medical', description: 'Doctors, clinics & hospitals', route: '/doctors-and-hospitals-websites', openInNewTab: false },
        { label: 'eCommerce & Retail', description: 'Online stores & retail brands', route: '/ecommerce-retail', openInNewTab: false },
        { label: 'Hospitality & Travel', description: 'Hotels, resorts & tour operators', route: '/hospitality-and-travel-web-solution', openInNewTab: false },
        { label: 'Fashion & Apparel', description: 'Lookbooks & D2C storefronts', route: '/shopify-websites-for-fashion-and-clothing-brands', openInNewTab: false },
        { label: 'Logistics & Transportation', description: 'Fleet, freight & supply chain', route: '/logistic-and-transportation', openInNewTab: false },
        { label: 'Education & E-Learning', description: 'Schools, EdTech & courses', route: '/education-web-solution', openInNewTab: false },
        { label: 'Real Estate & Property', description: 'Developers, brokers & listings', route: '/real-estate', openInNewTab: false },
        { label: 'SaaS & Technology', description: 'Software & AI products', route: '/saas-technology', openInNewTab: false },
        { label: 'Manufacturing & Industrial', description: 'B2B catalogs & RFQ portals', route: '/manufacturing-industry', openInNewTab: false },
        { label: 'Finance & Business Services', description: 'Advisory, accounting & FinTech', route: '/finance-business-services', openInNewTab: false },
        { label: 'Legal Services', description: 'Law firms & attorneys', route: '/legal-web-solutions', openInNewTab: false },
      ],
    },
    {
      label: 'Case Studies',
      route: 'case-studies',
      hasDropdown: false,
      isHighlighted: false,
      openInNewTab: false,
      subItems: [],
    },
    {
      label: 'About Us',
      route: '/about-us',
      hasDropdown: false,
      isHighlighted: false,
      openInNewTab: false,
      subItems: [],
    },
    {
      label: 'Contact',
      route: '/contact',
      hasDropdown: false,
      isHighlighted: false,
      openInNewTab: false,
      subItems: [],
    },
  ],
  ctaShow: true,
  ctaLabel: 'Book a strategy call',
  ctaRoute: '/contact',
  ctaOpenInNewTab: false,
};


export const INITIAL_INDUSTRIES = [
  { title: 'Healthcare & Medical', slug: 'doctors-and-hospitals-websites', description: 'Doctors, clinics & hospitals', route: '/doctors-and-hospitals-websites', order: 1 },
  { title: 'Fashion & Apparel', slug: 'shopify-websites-for-fashion-and-clothing-brands', description: 'Clothing, footwear & lifestyle brands', route: '/shopify-websites-for-fashion-and-clothing-brands', order: 2 },
  { title: 'eCommerce & Retail', slug: 'ecommerce-retail', description: 'Online stores & retail brands', route: '/ecommerce-retail', order: 3 },
  { title: 'Logistics & Transportation', slug: 'logistic-and-transportation', description: 'Freight, 3PL & fleet portals', route: '/logistic-and-transportation', order: 4 },
  { title: 'Education & E-Learning', slug: 'education-web-solution', description: 'Schools, academies & EdTech', route: '/education-web-solution', order: 5 },
  { title: 'Real Estate', slug: 'real-estate', description: 'Developers, brokers & property', route: '/real-estate', order: 6 },
  { title: 'Hospitality & Travel', slug: 'hospitality-and-travel-web-solution', description: 'Hotels, resorts & tour operators', route: '/hospitality-and-travel-web-solution', order: 7 },
  { title: 'SaaS & Technology', slug: 'saas-technology', description: 'Software, AI & tech companies', route: '/saas-technology', order: 8 },
  { title: 'Manufacturing & Industrial', slug: 'manufacturing-industry', description: 'B2B catalogs & RFQ workflows', route: '/manufacturing-industry', order: 9 },
  { title: 'Finance & Business Services', slug: 'finance-business-services', description: 'Advisors, accounting & consulting', route: '/finance-business-services', order: 10 },
  { title: 'Legal Services', slug: 'legal-web-solutions', description: 'Law firms & legal practices', route: '/legal-web-solutions', order: 11 },
  { title: 'Startups & SMEs', slug: 'startups-and-smes', description: 'MVPs, growth & digital launchpads', route: '/startups-and-smes', order: 12 },
];

export const INITIAL_MIGRATIONS = [
  { title: 'Drupal to WordPress', slug: 'drupal-to-wordpress', description: 'Seamless Drupal to WordPress CMS migration', route: '/drupal-to-wordpress', order: 1 },
  { title: 'Joomla to WordPress', slug: 'joomla-to-wordpress', description: 'Zero-downtime Joomla to WordPress migration', route: '/joomla-to-wordpress', order: 2 },
  { title: 'HubSpot to WordPress', slug: 'hubspot-to-wordpress', description: 'HubSpot CMS to WordPress with SEO preserved', route: '/hubspot-to-wordpress', order: 3 },
  { title: 'Squarespace to WordPress', slug: 'squarespace-to-wordpress', description: 'Squarespace to custom WordPress migration', route: '/squarespace-to-wordpress', order: 4 },
  { title: 'Magento to Shopify', slug: 'magento-to-shopify', description: 'Magento store, catalog & order migration to Shopify', route: '/magento-to-shopify', order: 5 },
  { title: 'BigCommerce to Shopify', slug: 'bigcommerce-to-shopify', description: 'BigCommerce to Shopify Plus migration', route: '/bigcommerce-to-shopify', order: 6 },
];

export { INITIAL_BLOG_POSTS } from './blog-posts';
