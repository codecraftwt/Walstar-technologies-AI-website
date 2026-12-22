export const INITIAL_SITE_SETTING: any = {};
export const INITIAL_SERVICES: any[] = [];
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
          { "label": "Zero Downtime", "iconName": "clock" },
          { "label": "SEO-Safe Migration", "iconName": "target" },
          { "label": "100% Data Security", "iconName": "shield" },
          { "label": "Faster Website Performance", "iconName": "zap" }
        ],
        "formTitle": "Drupal To WordPress Migration",
        "formSubmitLabel": "Get free migration estimate"
      },
      {
        "__component": "sections.partner-strip",
        "logos": [
          { "name": "BigCommerce" },
          { "name": "Shopify" },
          { "name": "Blacksmith" },
          { "name": "Razorpay" },
          { "name": "Certified" },
          { "name": "Clutch" }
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
          { "text": "500+ Projects Delivered" },
          { "text": "8+ Years Web Development Experience" },
          { "text": "SEO-Safe Migration Process" },
          { "text": "Dedicated Migration Expert" },
          { "text": "Post-Migration Support Included" }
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
          { "text": "500+ Projects Delivered" },
          { "text": "8+ Years Web Development Experience" },
          { "text": "SEO-Safe Migration Process" },
          { "text": "Dedicated Migration Expert" },
          { "text": "Post-Migration Support Included" }
        ],
        "metrics": [
          { "label": "Performance Score", "source": "PageSpeed Insights" },
          { "label": "Core Web Vitals", "source": "PageSpeed Insights" }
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
          { "value": "500+", "label": "Projects Delivered" },
          { "value": "8+", "label": "Years Of Web Development Experience" },
          { "value": "460+", "label": "Happy Clients Worldwide" },
          { "value": "140+", "label": "IT Network" }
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
          { "label": "Pages & Posts", "background": "#f6f7fd", "iconName": "pages" },
          { "label": "Images & Media Files", "background": "#fdfeff", "iconName": "media" },
          { "label": "Menus & Navigation", "background": "#ffefec", "iconName": "menus" },
          { "label": "SEO Titles", "background": "#eef7f3", "iconName": "seo" },
          { "label": "URLs & Redirects", "background": "#f9f6ef", "iconName": "urls" },
          { "label": "Blog Content", "background": "#f9f6ef", "iconName": "blog" },
          { "label": "Contact Forms", "background": "#eef7f3", "iconName": "forms" },
          { "label": "User Data", "background": "#ffefec", "iconName": "users" },
          { "label": "Design Layout", "background": "#f6f7fd", "iconName": "layout" },
          { "label": "Custom Features", "background": "#fdfeff", "iconName": "custom" }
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
          { "label": "Zero Downtime", "iconName": "clock" },
          { "label": "SEO-Safe Migration", "iconName": "target" },
          { "label": "100% Data Security", "iconName": "shield" },
          { "label": "Faster Website Performance", "iconName": "zap" }
        ],
        "formTitle": "Joomla to WordPress Migration",
        "formSubmitLabel": "Get Free Migration Estimate"
      },
      {
        "__component": "sections.partner-strip",
        "logos": [
          { "name": "BigCommerce" },
          { "name": "Shopify" },
          { "name": "Blacksmith" },
          { "name": "Razorpay" },
          { "name": "Certified" },
          { "name": "Clutch" }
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
          { "text": "500+ Projects Delivered" },
          { "text": "8+ Years Web Development Experience" },
          { "text": "SEO-Safe Migration Process" },
          { "text": "Dedicated Migration Expert" },
          { "text": "Post-Migration Support Included" }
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
          { "text": "Website Performance Score Improved Significantly" },
          { "text": "SEO Rankings & Search Visibility Successfully Preserved" },
          { "text": "Faster Website Speed & Better Core Web Vitals" },
          { "text": "Existing Website Design Maintained During Migration" },
          { "text": "Improved Content Management & Publishing Workflow" },
          { "text": "Scalable WordPress Architecture for Future Growth" }
        ],
        "metrics": [
          { "label": "Performance Score", "source": "PageSpeed Insights" },
          { "label": "Core Web Vitals", "source": "PageSpeed Insights" }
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
          { "value": "500+", "label": "Website Delivered" },
          { "value": "8+", "label": "Years Of Web Development Experience" },
          { "value": "450+", "label": "Global Clients" },
          { "value": "140+", "label": "IT Network" }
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
          { "label": "Pages & Posts", "background": "#f6f7fd", "iconName": "pages" },
          { "label": "Images & Media Files", "background": "#fdfeff", "iconName": "media" },
          { "label": "Menus & Navigation", "background": "#ffefec", "iconName": "menus" },
          { "label": "SEO Titles", "background": "#eef7f3", "iconName": "seo" },
          { "label": "URLs & Redirects", "background": "#f9f6ef", "iconName": "urls" },
          { "label": "Blog Content", "background": "#f9f6ef", "iconName": "blog" },
          { "label": "Contact Forms", "background": "#eef7f3", "iconName": "forms" },
          { "label": "User Data", "background": "#ffefec", "iconName": "users" },
          { "label": "Design Layout", "background": "#f6f7fd", "iconName": "layout" },
          { "label": "Custom Features", "background": "#fdfeff", "iconName": "custom" }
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
          { "label": "SEO-Safe Website Transfer", "iconName": "target" },
          { "label": "Secure Content And Data Migration", "iconName": "shield" },
          { "label": "Faster Website Performance", "iconName": "zap" },
          { "label": "Better Customization And Flexibility", "iconName": "clock" }
        ],
        "formTitle": "HubSpot to WordPress Migration",
        "formSubmitLabel": "Get Free Migration Estimate"
      },
      {
        "__component": "sections.partner-strip",
        "logos": [
          { "name": "Shopify" },
          { "name": "BigCommerce" },
          { "name": "Blacksmith" },
          { "name": "Zoho Partners" },
          { "name": "Certified" },
          { "name": "Razorpay" }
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
          { "text": "500+ Projects Delivered" },
          { "text": "8+ Years Web Development Experience" },
          { "text": "SEO-Safe Migration Process" },
          { "text": "Dedicated Migration Expert" },
          { "text": "Post-Migration Support Included" }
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
          { "text": "Website Performance Improved Significantly" },
          { "text": "SEO Rankings & Search Visibility Successfully Preserved" },
          { "text": "Faster Website Speed & Better Core Web Vitals" },
          { "text": "Existing Website Design Maintained During Migration" },
          { "text": "Easier Content Management & Publishing Workflow" },
          { "text": "Scalable WordPress Architecture for Future Growth" }
        ],
        "metrics": [
          { "label": "Performance Score", "source": "PageSpeed Insights" },
          { "label": "Core Web Vitals", "source": "PageSpeed Insights" }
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
          { "value": "500+", "label": "Websites Delivered" },
          { "value": "8+", "label": "Years Of Web Development Experience" },
          { "value": "450+", "label": "Global Clients" },
          { "value": "140+", "label": "IT Network" }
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
          { "label": "Pages & Posts", "background": "#f6f7fd", "iconName": "pages" },
          { "label": "Images & Media Files", "background": "#fdfeff", "iconName": "media" },
          { "label": "Menus & Navigation", "background": "#ffefec", "iconName": "menus" },
          { "label": "SEO Titles", "background": "#eef7f3", "iconName": "seo" },
          { "label": "URLs & Redirects", "background": "#f9f6ef", "iconName": "urls" },
          { "label": "Blog Content", "background": "#f9f6ef", "iconName": "blog" },
          { "label": "Contact Forms", "background": "#eef7f3", "iconName": "forms" },
          { "label": "User Data", "background": "#ffefec", "iconName": "users" },
          { "label": "Design Layout", "background": "#f6f7fd", "iconName": "layout" },
          { "label": "Custom Features", "background": "#fdfeff", "iconName": "custom" }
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
          { "label": "Zero Downtime", "iconName": "clock" },
          { "label": "SEO-Safe Migration", "iconName": "target" },
          { "label": "100% Data Security", "iconName": "shield" },
          { "label": "Faster Website Performance", "iconName": "zap" }
        ],
        "formTitle": "Squarespace To WordPress Migration",
        "formSubmitLabel": "Get Free Migration Estimate"
      },
      {
        "__component": "sections.partner-strip",
        "logos": [
          { "name": "Shopify" },
          { "name": "BigCommerce" },
          { "name": "Blacksmith" },
          { "name": "Zoho Partners" },
          { "name": "Certified" },
          { "name": "Razorpay" }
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
          { "text": "500+ Projects Delivered" },
          { "text": "8+ Years Web Development Experience" },
          { "text": "SEO-Safe Migration Process" },
          { "text": "Dedicated Migration Expert" },
          { "text": "Post-Migration Support Included" }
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
          { "text": "Website Performance Score Improved Significantly" },
          { "text": "SEO Rankings & Search Visibility Successfully Preserved" },
          { "text": "Faster Website Speed & Better Core Web Vitals" },
          { "text": "Existing Website Design Maintained During Migration" },
          { "text": "Improved Content Management & Publishing Workflow" },
          { "text": "Scalable WordPress Architecture for Future Growth" }
        ],
        "metrics": [
          { "label": "Performance Score", "source": "PageSpeed Insights" },
          { "label": "Core Web Vitals", "source": "PageSpeed Insights" }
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
          { "value": "500+", "label": "Websites Delivered" },
          { "value": "8+", "label": "Years Of Web Development Experience" },
          { "value": "450+", "label": "Global Clients" },
          { "value": "140+", "label": "IT Network" }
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
          { "label": "Pages & Posts", "background": "#f6f7fd", "iconName": "pages" },
          { "label": "Images & Media Files", "background": "#fdfeff", "iconName": "media" },
          { "label": "Navigation Menus", "background": "#ffefec", "iconName": "menus" },
          { "label": "SEO Metadata", "background": "#eef7f3", "iconName": "seo" },
          { "label": "URLs & Redirects", "background": "#f9f6ef", "iconName": "urls" },
          { "label": "Blog Content", "background": "#f9f6ef", "iconName": "blog" },
          { "label": "Contact Forms", "background": "#eef7f3", "iconName": "forms" },
          { "label": "User Data", "background": "#ffefec", "iconName": "users" },
          { "label": "Design Layout", "background": "#f6f7fd", "iconName": "layout" },
          { "label": "Custom Features", "background": "#fdfeff", "iconName": "custom" }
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
          { "label": "Zero Downtime", "iconName": "clock" },
          { "label": "SEO-Safe Migration", "iconName": "target" },
          { "label": "100% Data Security", "iconName": "shield" },
          { "label": "Faster Store Performance", "iconName": "zap" }
        ],
        "formTitle": "Magento To Shopify Migration",
        "formSubmitLabel": "Get Free Migration Estimate"
      },
      {
        "__component": "sections.partner-strip",
        "logos": [
          { "name": "Shopify" },
          { "name": "BigCommerce" },
          { "name": "Blacksmith" },
          { "name": "Zoho Partners" },
          { "name": "Certified" },
          { "name": "Razorpay" }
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
          { "text": "500+ Ecommerce Projects Delivered" },
          { "text": "8+ Years Ecommerce Development Experience" },
          { "text": "SEO-Safe Migration Process" },
          { "text": "Dedicated Shopify Migration Experts" },
          { "text": "Post-Migration Support Included" }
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
          { "text": "Performance score improved from 52 to 95" },
          { "text": "Faster mobile shopping experience" },
          { "text": "Reduced maintenance and hosting costs" },
          { "text": "Improved checkout conversion rate" },
          { "text": "Existing SEO rankings successfully retained" },
          { "text": "Migration completed with zero order disruption" }
        ],
        "metrics": [
          { "label": "Performance Score", "source": "PageSpeed Insights" },
          { "label": "Core Web Vitals", "source": "PageSpeed Insights" }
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
          { "value": "500+", "label": "Websites Delivered" },
          { "value": "8+", "label": "Years Of Web Development Experience" },
          { "value": "450+", "label": "Global Clients" },
          { "value": "140+", "label": "IT Network" }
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
          { "label": "Products & Categories", "background": "#f6f7fd", "iconName": "pages" },
          { "label": "Product Images & Media", "background": "#fdfeff", "iconName": "media" },
          { "label": "Menus & Navigation", "background": "#ffefec", "iconName": "menus" },
          { "label": "SEO Titles", "background": "#eef7f3", "iconName": "seo" },
          { "label": "URLs & Redirects", "background": "#f9f6ef", "iconName": "urls" },
          { "label": "Blog Content", "background": "#f9f6ef", "iconName": "blog" },
          { "label": "Contact Forms", "background": "#eef7f3", "iconName": "forms" },
          { "label": "Customer Accounts", "background": "#ffefec", "iconName": "users" },
          { "label": "Order History", "background": "#f6f7fd", "iconName": "layout" },
          { "label": "Custom Store Features", "background": "#fdfeff", "iconName": "custom" }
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
          { "label": "Zero Downtime", "iconName": "clock" },
          { "label": "SEO-Safe Migration", "iconName": "target" },
          { "label": "100% Data Security", "iconName": "shield" },
          { "label": "Faster Website Performance", "iconName": "zap" }
        ],
        "formTitle": "BigCommerce To Shopify Migration",
        "formSubmitLabel": "Get Free Migration Estimate"
      },
      {
        "__component": "sections.partner-strip",
        "logos": [
          { "name": "BigCommerce" },
          { "name": "Shopify" },
          { "name": "Blacksmith" },
          { "name": "Razorpay" },
          { "name": "Certified" },
          { "name": "Clutch" }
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
          { "text": "500+ Projects Delivered" },
          { "text": "8+ Years Web Development Experience" },
          { "text": "SEO-Safe Migration Process" },
          { "text": "Dedicated Migration Expert" },
          { "text": "Post-Migration Support Included" }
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
          { "text": "Performance score improved from 51 to 96" },
          { "text": "Noticeably faster mobile shopping experience" },
          { "text": "Simplified store management and reduced complexity" },
          { "text": "Higher checkout completion rate" },
          { "text": "SEO rankings preserved after migration" },
          { "text": "Smooth migration with zero order disruption" }
        ],
        "metrics": [
          { "label": "Performance Score", "source": "PageSpeed Insights" },
          { "label": "Core Web Vitals", "source": "PageSpeed Insights" }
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
          { "value": "500+", "label": "Websites Delivered" },
          { "value": "8+", "label": "Years Web Of Development Experience" },
          { "value": "450+", "label": "Global Clients" },
          { "value": "140+", "label": "IT Network" }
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
          { "label": "Products & Categories", "background": "#f6f7fd", "iconName": "pages" },
          { "label": "Product Images & Media", "background": "#fdfeff", "iconName": "media" },
          { "label": "Menus & Navigation", "background": "#ffefec", "iconName": "menus" },
          { "label": "SEO Titles", "background": "#eef7f3", "iconName": "seo" },
          { "label": "URLs & Redirects", "background": "#f9f6ef", "iconName": "urls" },
          { "label": "Blog Content", "background": "#f9f6ef", "iconName": "blog" },
          { "label": "Contact Forms", "background": "#eef7f3", "iconName": "forms" },
          { "label": "Customer Accounts", "background": "#ffefec", "iconName": "users" },
          { "label": "Order History", "background": "#f6f7fd", "iconName": "layout" },
          { "label": "Custom Store Features", "background": "#fdfeff", "iconName": "custom" }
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
    "title": "eCommerce & Retail Website Development",
    "slug": "ecommerce-retail",
    "pageType": "service",
    "seoTitle": "Walstar Technologies | eCommerce & Retail Website Development",
    "seoDescription": "Custom-built eCommerce solutions for retail brands and online stores focused on delivering seamless shopping experiences and increasing conversions.",
    "sections": [
      {
        "__component": "sections.hero",
        "variant": "compact",
        "chip": "eCommerce & Retail",
        "headlinePrefix": "Grow Your Retail Business With a",
        "headlineSerif": "High-Performance",
        "headlineSuffix": "eCommerce Website",
        "description": "Custom-built eCommerce solutions for retail brands and online stores focused on delivering seamless shopping experiences and increasing conversions.",
        "primaryCtaLabel": "Speak With Our Team",
        "primaryCtaHref": "#contact",
        "secondaryCtaLabel": "View Portfolio",
        "secondaryCtaHref": "#work"
      },
      {
        "__component": "sections.industry-highlights",
        "heroPoints": [
          { "text": "Mobile-Friendly Shopping Experience" },
          { "text": "Secure Payment Gateway Integration" },
          { "text": "Fast Loading & Scalable Infrastructure" },
          { "text": "Inventory Management Support" }
        ],
        "stats": [
          { "index": "01", "value": "5–21", "unit": "Days", "label": "From kickoff to live launch" },
          { "index": "02", "value": "02", "unit": "Platforms", "label": "Shopify & WordPress ecosystems" },
          { "index": "03", "value": "100", "unit": "SKUs", "label": "Products uploaded in our top tier" },
          { "index": "04", "value": "30", "unit": "Days", "label": "Dedicated post-launch support" }
        ],
        "showcasePill": "Powerful eCommerce & Retail Websites That Drive More Sales",
        "showcaseHeadingPrefix": "Grow Your",
        "showcaseHeadingAccent": "Retail Business",
        "showcaseHeadingSuffix": "With a High-Performance eCommerce Website",
        "showcaseDescription": "Custom-built eCommerce solutions for retail brands and online stores focused on delivering seamless shopping experiences and increasing conversions.",
        "showcaseFrameLabel": "Flagship Storefront Architecture",
        "showcaseFrameMeta": "01 / Commerce",
        "showcaseImageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/Retail-Business-1024x819.webp",
        "showcaseSpec1Title": "Secure Checkout",
        "showcaseSpec1Desc": "Trusted global payment gateways",
        "showcaseSpec2Title": "Shopify & WordPress",
        "showcaseSpec2Desc": "Built for your catalog scale"
      },
      {
        "__component": "sections.svc-capabilities",
        "pill": "We offer web design services worldwide.",
        "headingPrefix": "WordPress & Shopify Websites for",
        "headingSerif": "eCommerce & Retail Businesses",
        "description": "We design high-converting websites for online stores, retail brands, wholesalers, and eCommerce businesses — built to attract customers, showcase products, and increase online sales globally.",
        "gridColumns": "cols_4",
        "showCardCta": false,
        "collagePrimaryImageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/full-shot-woman-looking-clothes-thrift-shop.webp",
        "collagePrimaryLabel": "Retail Experience",
        "collagePrimaryTag": "Omnichannel",
        "collageSecondaryImageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/online-shopping-cart-e-commers-concept-1024x692.webp",
        "collagePlaqueLabel": "End-to-End Delivery",
        "collagePlaqueText": "Storefront to checkout, engineered as one cohesive system.",
        "capabilityItems": [
          {
            "title": "Custom Storefront UI/UX",
            "description": "Conversion-focused product pages, intuitive navigation, and mobile-first checkout flows.",
            "icon": "layout"
          },
          {
            "title": "WordPress & Shopify Builds",
            "description": "Flexible WooCommerce or Shopify architectures tailored to your catalog size and growth goals.",
            "icon": "bag"
          },
          {
            "title": "Secure Payment Gateways",
            "description": "Seamless integration with trusted global payment providers for safe, friction-free checkout.",
            "icon": "shield"
          },
          {
            "title": "Inventory & Category Setup",
            "description": "Structured product collections, SKU management, and real-time stock tracking.",
            "icon": "boxes"
          }
        ]
      },
      {
        "__component": "sections.svc-challenges",
        "pill": "Challenges & Solutions",
        "headingPrefix": "Built to solve modern",
        "headingSerif": "retail bottlenecks",
        "description1": "The three friction points we encounter most often in growing online stores — and the architecture that resolves each one.",
        "challengeItems": [
          {
            "title": "High cart abandonment on mobile",
            "description": "Streamlined mobile-responsive checkout with fast page loads and clear CTAs.",
            "icon": "Mobile Conversion"
          },
          {
            "title": "Disconnected inventory & orders",
            "description": "Centralized catalog, SKU tracking, and order notifications built into your admin.",
            "icon": "Operations"
          },
          {
            "title": "Low buyer trust at payment step",
            "description": "SSL security, verified payment badges, and trusted global payment gateways.",
            "icon": "Buyer Confidence"
          }
        ]
      },
      {
        "__component": "sections.industry-portfolio",
        "pill": "Selected Work",
        "headingPrefix": "Our eCommerce & Retail",
        "headingAccent": "Website Portfolio",
        "intro": "Explore some of the high-performing eCommerce and retail websites we’ve designed and developed for online stores, retail brands, and growing businesses — built with modern UI/UX, seamless shopping experiences, mobile responsiveness, secure payment integration, and conversion-focused strategies.",
        "items": [
          {
            "index": "01",
            "title": "Bubly",
            "subtitle": "Retail & eCommerce",
            "platform": "Custom Storefront",
            "href": "https://bubly.co.uk/",
            "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/bubly-1024x491.png"
          },
          {
            "index": "02",
            "title": "UvenGames",
            "subtitle": "Retail & eCommerce",
            "platform": "Digital Catalog",
            "href": "https://uven.com/",
            "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/uven-1024x491.png"
          },
          {
            "index": "03",
            "title": "Tumbleweed Houses",
            "subtitle": "Retail & eCommerce",
            "platform": "Brand Commerce",
            "href": "https://tumbleweedhouses.com/",
            "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/tumbleweedhouses-1024x491.png"
          },
          {
            "index": "04",
            "title": "Myriam Shope Hemp",
            "subtitle": "Retail & eCommerce",
            "platform": "DTC Flagship",
            "href": "https://www.myriamshopehemp.com/",
            "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/myriamshopehemp-1024x491.png"
          }
        ]
      },
      {
        "__component": "sections.svc-process",
        "pill": "How We Work",
        "headingPrefix": "From store concept to",
        "headingSerif": "live checkout",
        "description": "Four disciplined stages, one dedicated team, and transparent milestones from day one.",
        "steps": [
          {
            "number": "01",
            "title": "Strategy & Planning",
            "description": "Define your catalog, target buyers, and growth roadmap before writing a line of code."
          },
          {
            "number": "02",
            "title": "Design & Architecture",
            "description": "Craft high-converting product pages, intuitive category navigation, and responsive UI."
          },
          {
            "number": "03",
            "title": "Development & Testing",
            "description": "Build on WordPress or Shopify with payment gateways, tax rules, and full QA testing."
          },
          {
            "number": "04",
            "title": "Deploy & Scale",
            "description": "Go live smoothly with speed optimization, security hardening, and ongoing support."
          }
        ]
      },
      {
        "__component": "sections.industry-packages",
        "pill": "Our Packages",
        "headingPrefix": "Healthcare Website",
        "headingAccent": "Packages",
        "intro": "Features",
        "items": [
          {
            "tier": "Tier 01",
            "name": "Starter",
            "price": "$299",
            "unit": "One-time",
            "sub": "5 Pages · 20 Product Uploads · 5–7 Days",
            "popular": false,
            "cta": "Start with Starter",
            "features": [
              { "label": "5 Pages", "included": true },
              { "label": "Mobile Responsive", "included": true },
              { "label": "Basic SEO", "included": true },
              { "label": "SEO Optimization Plus", "included": false },
              { "label": "20 Product Uploads", "included": true },
              { "label": "Category Setup", "included": false },
              { "label": "Payment Gateway Setup", "included": false },
              { "label": "WhatsApp Integration", "included": false },
              { "label": "Inventory Management Setup", "included": false },
              { "label": "Security & Backup", "included": true },
              { "label": "1 Revision Round", "included": true },
              { "label": "7 Days Support", "included": true },
              { "label": "5–7 Days Delivery Time", "included": true }
            ]
          },
          {
            "tier": "Tier 02 · Recommended",
            "name": "Business",
            "price": "$499",
            "unit": "One-time",
            "sub": "10 Pages · 50 Product Uploads · 10–14 Days",
            "popular": true,
            "cta": "Choose Business",
            "features": [
              { "label": "10 Pages", "included": true },
              { "label": "Mobile Responsive", "included": true },
              { "label": "Basic SEO", "included": true },
              { "label": "SEO Optimization Plus", "included": false },
              { "label": "50 Product Uploads", "included": true },
              { "label": "Category Setup", "included": true },
              { "label": "Payment Gateway Setup", "included": true },
              { "label": "WhatsApp Integration", "included": true },
              { "label": "Inventory Management Setup", "included": true },
              { "label": "Security & Backup", "included": true },
              { "label": "2 Revision Rounds", "included": true },
              { "label": "15 Days Support", "included": true },
              { "label": "10–14 Days Delivery Time", "included": true }
            ]
          },
          {
            "tier": "Tier 03",
            "name": "Professional",
            "price": "$699",
            "unit": "One-time",
            "sub": "20 Pages · 100 Product Uploads · 14–21 Days",
            "popular": false,
            "cta": "Go Professional",
            "features": [
              { "label": "20 Pages", "included": true },
              { "label": "Mobile Responsive", "included": true },
              { "label": "Basic SEO", "included": true },
              { "label": "SEO Optimization Plus", "included": true },
              { "label": "100 Product Uploads", "included": true },
              { "label": "Category Setup", "included": true },
              { "label": "Payment Gateway Setup", "included": true },
              { "label": "WhatsApp Integration", "included": true },
              { "label": "Inventory Management Setup", "included": true },
              { "label": "Security & Backup", "included": true },
              { "label": "3 Revision Rounds", "included": true },
              { "label": "30 Days Support", "included": true },
              { "label": "14–21 Days Delivery Time", "included": true }
            ]
          }
        ]
      },
      {
        "__component": "sections.faq-section",
        "badgeText": "Frequently Asked Questions",
        "heading": "Frequently Asked",
        "headingAccent": "Questions",
        "items": [
          {
            "question": "1. What types of eCommerce and retail websites do you build?",
            "answer": "We build custom online stores for retail brands, wholesalers, D2C businesses, and multi-category eCommerce companies."
          },
          {
            "question": "2. Do you offer Shopify and WordPress eCommerce development?",
            "answer": "Yes, we develop eCommerce websites using both Shopify and WordPress (WooCommerce) tailored to your catalog size and goals."
          },
          {
            "question": "3. Can you integrate secure online payment gateways?",
            "answer": "Yes, we integrate trusted, SSL-secured payment gateways so customers can complete purchases smoothly and safely."
          },
          {
            "question": "4. Will my online store be mobile-friendly?",
            "answer": "Yes, every eCommerce website we build is fully responsive and optimized for fast shopping on mobile, tablet, and desktop."
          },
          {
            "question": "5. Can you help with product categories and inventory management?",
            "answer": "Yes. We can organize products into categories, set up inventory management systems, and create a streamlined shopping experience for your customers."
          },
          {
            "question": "6. How long does it take to launch an eCommerce website?",
            "answer": "Depending on the package, Starter takes 5–7 days, Business takes 10–14 days, and Professional takes 14–21 days."
          }
        ]
      },
      {
        "__component": "sections.svc-cta",
        "pill": "Start Your Build",
        "headingPrefix": "Ready to launch or scale your",
        "headingSerif": "eCommerce store?",
        "description1": "Tell us about your products and goals, and we'll send a tailored plan within one business day.",
        "btn1Label": "Book a Free Consultation",
        "btn1Href": "mailto:sales@walstartechnologies.com",
        "btn2Label": "Compare Packages",
        "btn2Href": "#plans"
      }
    ]
  },
  {
    "title": "Healthcare Websites for Doctors & Hospitals",
    "slug": "doctors-and-hospitals-websites",
    "pageType": "service",
    "seoTitle": "Professional Hospital & Clinic Website Solutions",
    "seoDescription": "Walstar Technologies provides professional doctors and hospitals website development services with appointment booking, responsive design, SEO, and healthcare digital solutions.",
    "sections": [
      {
        "__component": "sections.hero",
        "variant": "compact",
        "chip": "Growth Engine",
        "headlinePrefix": "Professional Websites for",
        "headlineSerif": "Doctors, Clinics",
        "headlineSuffix": "& Hospitals",
        "description": "Healthcare Websites Designed to Build Patient Trust & Increase Appointments",
        "primaryCtaLabel": "Speak With Our Team",
        "primaryCtaHref": "#contact",
        "secondaryCtaLabel": "View Portfolio",
        "secondaryCtaHref": "#work"
      },
      {
        "__component": "sections.industry-highlights",
        "heroPoints": [
          { "text": "Mobile Responsive Design" },
          { "text": "Online Appointment Integration" },
          { "text": "SEO Optimized Healthcare Websites" },
          { "text": "Fast & Secure Hosting Support" }
        ],
        "stats": [
          { "index": "01", "value": "5–21", "unit": "Days", "label": "Website delivery timeline" },
          { "index": "02", "value": "3", "unit": "Plans", "label": "Healthcare website packages" },
          { "index": "03", "value": "24/7", "unit": "Access", "label": "Patients can find your practice online" },
          { "index": "04", "value": "100%", "unit": "Responsive", "label": "Designed for mobile, tablet, and desktop" }
        ],
        "showcasePill": "Hospital Websites with WordPress",
        "showcaseHeadingPrefix": "Reliable, Secure & Patient-Friendly",
        "showcaseHeadingAccent": "Healthcare Website Solutions",
        "showcaseDescription": "Healthcare Websites Designed to Build Patient Trust & Increase Appointments",
        "showcaseFrameLabel": "Healthcare Website Solutions",
        "showcaseFrameMeta": "01 / Healthcare",
        "showcaseImageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/Healthcare-11.png",
        "showcaseSpec1Title": "Online Appointments",
        "showcaseSpec1Desc": "Make it easier for patients to request a visit",
        "showcaseSpec2Title": "Patient-Friendly",
        "showcaseSpec2Desc": "Responsive access to healthcare information"
      },
      {
        "__component": "sections.svc-capabilities",
        "pill": "Healthcare Website Solutions",
        "headingPrefix": "Reliable, Secure & Patient-Friendly",
        "headingSerif": "Healthcare Websites",
        "description": "Professional websites for doctors, clinics, and hospitals designed to build patient trust and increase appointments.",
        "gridColumns": "cols_4",
        "showCardCta": false,
        "collagePrimaryImageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/Healthcare-11.png",
        "collagePrimaryLabel": "Patient Experience",
        "collagePrimaryTag": "Healthcare",
        "collageSecondaryImageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/Healthcare-11.png",
        "collagePlaqueLabel": "Healthcare Website Solutions",
        "collagePlaqueText": "Clear information and convenient appointment access for patients.",
        "capabilityItems": [
          { "title": "Doctor & Staff Profile Pages", "description": "Help patients learn about your doctors, staff, services, and healthcare practice.", "icon": "layout" },
          { "title": "Appointment Booking System", "description": "Let patients request appointments and consultations through your website.", "icon": "bag" },
          { "title": "Patient Inquiry Forms", "description": "Give patients a direct way to ask questions and contact your practice.", "icon": "shield" },
          { "title": "SEO & Responsive Design", "description": "Make your healthcare website easier to find and use across mobile, tablet, and desktop.", "icon": "boxes" }
        ]
      },
      {
        "__component": "sections.svc-challenges",
        "pill": "Built for Healthcare",
        "headingPrefix": "A better online experience for",
        "headingSerif": "patients and providers",
        "description1": "Reliable, secure, and patient-friendly healthcare website solutions help practices share essential information and make appointments easier to request.",
        "challengeItems": [
          { "title": "Patients need a simple way to request appointments", "description": "Add online appointment booking and patient inquiry forms to your website.", "icon": "Appointments" },
          { "title": "Patients need to find the right doctor or service", "description": "Present doctor and staff profiles alongside clear information about your practice.", "icon": "Patient Information" },
          { "title": "Visitors need a usable website on every device", "description": "Use responsive design and SEO foundations to support patient access and discovery.", "icon": "Responsive Access" }
        ]
      },
      {
        "__component": "sections.industry-portfolio",
        "pill": "Our Healthcare Website Portfolio",
        "headingPrefix": "Our Healthcare Website",
        "headingAccent": "Portfolio",
        "intro": "Our Healthcare Website Portfolio",
        "items": [
          { "index": "01", "title": "Nuvo Health", "subtitle": "Doctors & Hospitals", "platform": "Healthcare Website", "href": "https://nuvohealth.com.au/", "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/Healthcare-11.png" },
          { "index": "02", "title": "West Coast Spine Center", "subtitle": "Doctors & Hospitals", "platform": "Healthcare Website", "href": "https://www.westcoastspinecenter.com/", "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/Healthcare-11.png" },
          { "index": "03", "title": "Atlantis Health Care Group", "subtitle": "Doctors & Hospitals", "platform": "Healthcare Website", "href": "https://atlantishgi.com/", "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/Healthcare-11.png" },
          { "index": "04", "title": "A2A MedNet", "subtitle": "Doctors & Hospitals", "platform": "Healthcare Website", "href": "https://a2a-mednet.com/", "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/Healthcare-11.png" },
          { "index": "05", "title": "New Beginnings", "subtitle": "Doctors & Hospitals", "platform": "Healthcare Website", "href": "https://newbeginningsmh.com/", "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/Healthcare-11.png" },
          { "index": "06", "title": "Physiotherapie Benjamin Schulze", "subtitle": "Doctors & Hospitals", "platform": "Healthcare Website", "href": "https://schulze.physio/", "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/Healthcare-11.png" }
        ]
      },
      {
        "__component": "sections.svc-process",
        "pill": "Our Process",
        "headingPrefix": "From practice brief to",
        "headingSerif": "patient-ready website",
        "description": "A clear process keeps your healthcare website focused on patient trust, useful information, and appointment access.",
        "steps": [
          { "number": "01", "title": "Understand Your Practice", "description": "Gather your services, practice details, patient needs, and website requirements." },
          { "number": "02", "title": "Design the Patient Experience", "description": "Plan responsive pages that make healthcare information clear and easy to access." },
          { "number": "03", "title": "Build Website Features", "description": "Develop your pages with doctor profiles, appointment booking, and patient inquiry forms." },
          { "number": "04", "title": "Launch Your Website", "description": "Prepare your responsive healthcare website for patients across devices." }
        ]
      },
      {
        "__component": "sections.industry-packages",
        "pill": "Our Packages",
        "headingPrefix": "Our",
        "headingAccent": "Packages",
        "intro": "Features",
        "items": [
          { "tier": "Tier 01", "name": "Starter", "price": "$299", "unit": "One-time", "sub": "5 Pages · 5–7 Days", "popular": false, "cta": "Start with Starter", "features": [{ "label": "Mobile Responsive", "included": true }, { "label": "5 Pages", "included": true }, { "label": "Basic SEO", "included": true }, { "label": "SEO Optimization Plus", "included": false }, { "label": "Doctor/Staff Profile Pages", "included": true }, { "label": "Appointment Booking System", "included": true }, { "label": "Patient Inquiry Form", "included": true }, { "label": "WhatsApp Integration", "included": false }, { "label": "Fee Payment Setup", "included": false }, { "label": "Security & Backup", "included": true }, { "label": "1 Revision Round", "included": true }, { "label": "7 Days Support", "included": true }, { "label": "5–7 Days", "included": true }] },
          { "tier": "Tier 02 · Recommended", "name": "Business", "price": "$499", "unit": "One-time", "sub": "10 Pages · 10–14 Days", "popular": true, "cta": "Choose Business", "features": [{ "label": "Mobile Responsive", "included": true }, { "label": "10 Pages", "included": true }, { "label": "Basic SEO", "included": true }, { "label": "SEO Optimization Plus", "included": true }, { "label": "Doctor/Staff Profile Pages", "included": true }, { "label": "Appointment Booking System", "included": true }, { "label": "Patient Inquiry Form", "included": true }, { "label": "Fee Payment Setup", "included": true }, { "label": "WhatsApp Integration", "included": true }, { "label": "Security & Backup", "included": true }, { "label": "2 Revision Rounds", "included": true }, { "label": "15 Days Support", "included": true }, { "label": "10–14 Days", "included": true }] },
          { "tier": "Tier 03", "name": "Professional", "price": "$699", "unit": "One-time", "sub": "20 Pages · 14–21 Days", "popular": false, "cta": "Go Professional", "features": [{ "label": "20 Pages", "included": true }, { "label": "Mobile Responsive", "included": true }, { "label": "Basic SEO", "included": true }, { "label": "SEO Optimization Plus", "included": true }, { "label": "Doctor/Staff Profile Pages", "included": true }, { "label": "Appointment Booking System", "included": true }, { "label": "Patient Inquiry Form", "included": true }, { "label": "WhatsApp Integration", "included": true }, { "label": "Fee Payment Setup", "included": true }, { "label": "Security & Backup", "included": true }, { "label": "3 Revision Rounds", "included": true }, { "label": "30 Days Support", "included": true }, { "label": "14–21 Days", "included": true }] }
        ]
      },
      {
        "__component": "sections.faq-section",
        "badgeText": "Frequently Asked Questions",
        "heading": "Frequently Asked",
        "headingAccent": "Questions",
        "items": [
          { "question": "1. Why does a healthcare business need a professional website?", "answer": "A professional healthcare website helps build patient trust, improve online visibility, provide important information, and make it easier for patients to book appointments online." },
          { "question": "2. Can you create websites for doctors, clinics, and hospitals?", "answer": "Yes. We design websites for individual doctors, medical clinics, dental practices, healthcare centers, and hospitals of all sizes." },
          { "question": "3. Do you offer online appointment booking integration?", "answer": "Yes. We can integrate appointment booking systems that allow patients to schedule consultations directly through your website." },
          { "question": "4. Will my healthcare website be mobile-friendly and SEO optimized?", "answer": "Absolutely. Every website we build is fully responsive and optimized for search engines to help patients find your practice online." },
          { "question": "5. Can you add doctor profiles and patient inquiry forms?", "answer": "Yes. We can create dedicated doctor profile pages, patient inquiry forms, contact forms, and other features to improve patient engagement." },
          { "question": "6. How long does it take to build a healthcare website?", "answer": "Depending on the package and project requirements, healthcare websites are typically completed within 5–21 days." }
        ]
      },
      {
        "__component": "sections.svc-cta",
        "pill": "Get Started",
        "headingPrefix": "Need a Website That Brings More",
        "headingSerif": "Patient Appointments?",
        "description1": "We create high-converting websites for doctors, clinics, and hospitals designed to improve visibility, patient engagement, and online bookings.",
        "btn1Label": "Speak With Our Team",
        "btn1Href": "#contact",
        "btn2Label": "View Our Packages",
        "btn2Href": "#plans"
      }
    ]
  },
  {
      "title":  "Fashion \u0026 Clothing Shopify Website Development",
      "slug":  "shopify-websites-for-fashion-and-clothing-brands",
      "pageType":  "service",
      "seoTitle":  "Walstar Technologies | Fashion \u0026 Clothing Shopify Website Development",
      "seoDescription":  "Shopify stores for fashion and apparel brands, designed to showcase collections, simplify shopping and grow online sales.",
      "sections":  [
                       {
                           "__component":  "sections.hero",
                           "variant":  "compact",
                           "chip":  "Fashion \u0026 Clothing",
                           "headlinePrefix":  "Grow Your Fashion Label With a",
                           "headlineSerif":  "Style-Led",
                           "headlineSuffix":  "Shopify Store",
                           "description":  "Shopify stores for fashion and apparel brands, designed to showcase collections, simplify shopping and grow online sales.",
                           "primaryCtaLabel":  "Speak With Our Team",
                           "primaryCtaHref":  "#contact",
                           "secondaryCtaLabel":  "View Portfolio",
                           "secondaryCtaHref":  "#work"
                       },
                       {
                           "__component":  "sections.industry-highlights",
                           "heroPoints":  [
                                              {
                                                  "text":  "Phone-First Store Design"
                                              },
                                              {
                                                  "text":  "Online Appointment Booking"
                                              },
                                              {
                                                  "text":  "Search-Friendly Store Setup"
                                              },
                                              {
                                                  "text":  "Fast \u0026 Secure Hosting Support"
                                              }
                                          ],
                           "stats":  [
                                         {
                                             "index":  "01",
                                             "value":  "5–21",
                                             "unit":  "Days",
                                             "label":  "Typical time to launch"
                                         },
                                         {
                                             "index":  "02",
                                             "value":  "20",
                                             "unit":  "Pages",
                                             "label":  "Pages in our top tier"
                                         },
                                         {
                                             "index":  "03",
                                             "value":  "100",
                                             "unit":  "SKUs",
                                             "label":  "Product uploads in our top tier"
                                         },
                                         {
                                             "index":  "04",
                                             "value":  "30",
                                             "unit":  "Days",
                                             "label":  "Support in our top tier"
                                         }
                                     ],
                           "showcasePill":  "Fashion Commerce Studio",
                           "showcaseHeadingPrefix":  "Launch Your",
                           "showcaseHeadingAccent":  "Fashion Brand",
                           "showcaseHeadingSuffix":  "With a Premium Shopify Store",
                           "showcaseDescription":  "We design and build Shopify stores that put your clothing first and make buying feel effortless.",
                           "showcaseFrameLabel":  "Signature Lookbook Storefront",
                           "showcaseFrameMeta":  "01 / Fashion",
                           "showcaseImageUrl":  "https://walstartechnologies.com/wp-content/uploads/2026/05/fashion-beauty-clothing-costume-designer-model-concept-scaled.webp",
                           "showcaseSpec1Title":  "Easy Size Selection",
                           "showcaseSpec1Desc":  "Clear guides for confident buying",
                           "showcaseSpec2Title":  "Built on Shopify",
                           "showcaseSpec2Desc":  "Ready to grow with your collections",
                       },
                       {
                           "__component":  "sections.svc-capabilities",
                           "pill":  "Capabilities",
                           "headingPrefix":  "Everything your fashion store needs to",
                           "headingSerif":  "stand out",
                           "description":  "Storefronts designed around your brand, your collections and your shoppers.",
                           "gridColumns":  "cols_4",
                           "showCardCta":  false,
                           "collagePrimaryImageUrl":  "https://walstartechnologies.com/wp-content/uploads/2026/05/shopify-1-1024x683.webp",
                           "collagePrimaryLabel":  "Shopping Experience",
                           "collagePrimaryTag":  "Mobile First",
                           "collageSecondaryImageUrl":  "https://walstartechnologies.com/wp-content/uploads/2026/05/Kusuma-1024x632.png",
                           "collagePlaqueLabel":  "Design to Launch",
                           "collagePlaqueText":  "Branding, collections and checkout planned as one experience.",
                           "capabilityItems":  [
                                                   {
                                                       "title":  "Custom Brand Design",
                                                       "description":  "Layouts, colours and product pages shaped around your label\u0027s identity.",
                                                       "icon":  "layout"
                                                   },
                                                   {
                                                       "title":  "Collections \u0026 Product Uploads",
                                                       "description":  "Organised categories and listings that help shoppers find their style.",
                                                       "icon":  "bag"
                                                   },
                                                   {
                                                       "title":  "Size Guide Setup",
                                                       "description":  "Simple sizing information placed where buyers need it.",
                                                       "icon":  "boxes"
                                                   },
                                                   {
                                                       "title":  "Social Selling Integrations",
                                                       "description":  "Connect Instagram Shop and WhatsApp to reach more customers.",
                                                       "icon":  "shield"
                                                   }
                                               ]
                       },
                       {
                           "__component":  "sections.svc-challenges",
                           "pill":  "Challenges \u0026 Solutions",
                           "headingPrefix":  "Built to solve common",
                           "headingSerif":  "fashion store hurdles",
                           "description1":  "Three problems that hold apparel stores back, and how we address each one.",
                           "challengeItems":  [
                                                  {
                                                      "title":  "Visitors browse but don\u0027t buy",
                                                      "description":  "Clearer product pages, stronger calls to action and a simpler path to checkout.",
                                                      "icon":  "Mobile Conversion"
                                                  },
                                                  {
                                                      "title":  "Slow, awkward mobile shopping",
                                                      "description":  "Lighter pages and thumb-friendly layouts for smoother browsing.",
                                                      "icon":  "Operations"
                                                  },
                                                  {
                                                      "title":  "Shoppers unsure about sizing",
                                                      "description":  "Easy-to-read size guides that reduce hesitation before purchase.",
                                                      "icon":  "Buyer Confidence"
                                                  }
                                              ]
                       },
                       {
                           "__component":  "sections.industry-portfolio",
                           "pill":  "Selected Work",
                           "headingPrefix":  "Our Fashion \u0026 Clothing",
                           "headingAccent":  "Website Portfolio",
                           "intro":  "A look at Shopify and eCommerce projects for fashion, clothing and lifestyle brands.",
                           "items":  [
                                         {
                                             "index":  "01",
                                             "title":  "SIGNET",
                                             "subtitle":  "Fashion \u0026 Clothing",
                                             "platform":  "Menswear Storefront",
                                             "href":  "https://signetsunday.com/",
                                             "imageUrl":  "https://walstartechnologies.com/wp-content/uploads/2026/05/signet-1024x543.png"
                                         },
                                         {
                                             "index":  "02",
                                             "title":  "XO, Tina",
                                             "subtitle":  "Fashion \u0026 Clothing",
                                             "platform":  "Boutique Store",
                                             "href":  "https://www.xotina.co/",
                                             "imageUrl":  "https://walstartechnologies.com/wp-content/uploads/2026/05/Screenshot_1-1024x726.png"
                                         },
                                         {
                                             "index":  "03",
                                             "title":  "ODD Bird",
                                             "subtitle":  "Fashion \u0026 Clothing",
                                             "platform":  "Sustainable Label",
                                             "href":  "https://www.oddbirdco.com/",
                                             "imageUrl":  "https://walstartechnologies.com/wp-content/uploads/2026/05/odd-1024x615.png"
                                         },
                                         {
                                             "index":  "04",
                                             "title":  "KUSUMA",
                                             "subtitle":  "Fashion \u0026 Clothing",
                                             "platform":  "Ethnic Fashion",
                                             "href":  "https://kusumacollection.com/",
                                             "imageUrl":  "https://walstartechnologies.com/wp-content/uploads/2026/05/Kusuma-1024x632.png"
                                         },
                                         {
                                             "index":  "05",
                                             "title":  "Lola the Boys",
                                             "subtitle":  "Fashion \u0026 Clothing",
                                             "platform":  "Kidswear Store",
                                             "href":  "https://lolaandtheboys.com/",
                                             "imageUrl":  "https://walstartechnologies.com/wp-content/uploads/2026/05/barbie-1024x662.png"
                                         },
                                         {
                                             "index":  "06",
                                             "title":  "Gloverall",
                                             "subtitle":  "Fashion \u0026 Clothing",
                                             "platform":  "Heritage Outerwear",
                                             "href":  "https://www.gloverall.com/",
                                             "imageUrl":  "https://walstartechnologies.com/wp-content/uploads/2026/05/Gloverall-1-1024x733.png"
                                         }
                                     ]
                       },
                       {
                           "__component":  "sections.svc-process",
                           "pill":  "How We Work",
                           "headingPrefix":  "From brand idea to",
                           "headingSerif":  "live store",
                           "description":  "Four clear stages that keep your launch organised.",
                           "steps":  [
                                         {
                                             "number":  "01",
                                             "title":  "Discovery \u0026 Planning",
                                             "description":  "Understand your brand, audience and collections."
                                         },
                                         {
                                             "number":  "02",
                                             "title":  "Design \u0026 Layout",
                                             "description":  "Shape the look, navigation and product pages."
                                         },
                                         {
                                             "number":  "03",
                                             "title":  "Build \u0026 Testing",
                                             "description":  "Set up Shopify, add products and check every device."
                                         },
                                         {
                                             "number":  "04",
                                             "title":  "Launch \u0026 Support",
                                             "description":  "Go live and get help during your support period."
                                         }
                                     ]
                       },
                       {
                           "__component":  "sections.industry-packages",
                           "pill":  "Pricing \u0026 Packages",
                           "headingPrefix":  "Packages sized for",
                           "headingAccent":  "every fashion brand",
                           "intro":  "Choose a plan that matches your catalogue and goals.",
                           "items":  [
                                         {
                                             "tier":  "Tier 01",
                                             "name":  "Starter",
                                             "price":  "$299",
                                             "unit":  "One-time",
                                             "sub":  "5 pages, 20 products, delivered in 5–7 days",
                                             "popular":  false,
                                             "cta":  "Start with Starter",
                                             "features":  [
                                                              {
                                                                  "label":  "Mobile Responsive",
                                                                  "included":  true
                                                              },
                                                              {
                                                                  "label":  "Basic SEO",
                                                                  "included":  true
                                                              },
                                                              {
                                                                  "label":  "20 Products Upload",
                                                                  "included":  true
                                                              },
                                                              {
                                                                  "label":  "Collection Setup",
                                                                  "included":  true
                                                              },
                                                              {
                                                                  "label":  "Size Guide Setup",
                                                                  "included":  false
                                                              },
                                                              {
                                                                  "label":  "WhatsApp Integration",
                                                                  "included":  false
                                                              },
                                                              {
                                                                  "label":  "Instagram Shop Integration",
                                                                  "included":  false
                                                              },
                                                              {
                                                                  "label":  "SEO Optimization Plus",
                                                                  "included":  false
                                                              },
                                                              {
                                                                  "label":  "Security \u0026 Backup",
                                                                  "included":  true
                                                              },
                                                              {
                                                                  "label":  "1 Revision Round, 7 Days Support",
                                                                  "included":  true
                                                              }
                                                          ]
                                         },
                                         {
                                             "tier":  "Tier 02 · Recommended",
                                             "name":  "Business",
                                             "price":  "$499",
                                             "unit":  "One-time",
                                             "sub":  "10 pages, 50 products, delivered in 10–14 days",
                                             "popular":  true,
                                             "cta":  "Choose Business",
                                             "features":  [
                                                              {
                                                                  "label":  "Mobile Responsive",
                                                                  "included":  true
                                                              },
                                                              {
                                                                  "label":  "Basic SEO",
                                                                  "included":  true
                                                              },
                                                              {
                                                                  "label":  "50 Products Upload",
                                                                  "included":  true
                                                              },
                                                              {
                                                                  "label":  "Collection Setup",
                                                                  "included":  true
                                                              },
                                                              {
                                                                  "label":  "Size Guide Setup",
                                                                  "included":  true
                                                              },
                                                              {
                                                                  "label":  "WhatsApp Integration",
                                                                  "included":  true
                                                              },
                                                              {
                                                                  "label":  "Instagram Shop Integration",
                                                                  "included":  true
                                                              },
                                                              {
                                                                  "label":  "SEO Optimization Plus",
                                                                  "included":  false
                                                              },
                                                              {
                                                                  "label":  "Security \u0026 Backup",
                                                                  "included":  true
                                                              },
                                                              {
                                                                  "label":  "2 Revision Rounds, 15 Days Support",
                                                                  "included":  true
                                                              }
                                                          ]
                                         },
                                         {
                                             "tier":  "Tier 03",
                                             "name":  "Professional",
                                             "price":  "$699",
                                             "unit":  "One-time",
                                             "sub":  "20 pages, 100 products, delivered in 14–21 days",
                                             "popular":  false,
                                             "cta":  "Go Professional",
                                             "features":  [
                                                              {
                                                                  "label":  "Mobile Responsive",
                                                                  "included":  true
                                                              },
                                                              {
                                                                  "label":  "SEO Optimization Plus",
                                                                  "included":  true
                                                              },
                                                              {
                                                                  "label":  "100 Products Upload",
                                                                  "included":  true
                                                              },
                                                              {
                                                                  "label":  "Collection Setup",
                                                                  "included":  true
                                                              },
                                                              {
                                                                  "label":  "Size Guide Setup",
                                                                  "included":  true
                                                              },
                                                              {
                                                                  "label":  "WhatsApp Integration",
                                                                  "included":  true
                                                              },
                                                              {
                                                                  "label":  "Instagram Shop Integration",
                                                                  "included":  true
                                                              },
                                                              {
                                                                  "label":  "Security \u0026 Backup",
                                                                  "included":  true
                                                              },
                                                              {
                                                                  "label":  "3 Revision Rounds, 30 Days Support",
                                                                  "included":  true
                                                              }
                                                          ]
                                         }
                                     ]
                       },
                       {
                           "__component":  "sections.faq-section",
                           "badgeText":  "FAQ",
                           "heading":  "Frequently asked",
                           "headingAccent":  "questions",
                           "items":  [
                                         {
                                             "question":  "Why choose Shopify for a clothing brand?",
                                             "answer":  "It makes managing products and taking payments simple, and it can grow with you."
                                         },
                                         {
                                             "question":  "Can the store match my brand?",
                                             "answer":  "Yes, we tailor the design to your identity, collections and sales goals."
                                         },
                                         {
                                             "question":  "Will it work well on phones?",
                                             "answer":  "Yes, the store is responsive across mobiles, tablets and desktops."
                                         },
                                         {
                                             "question":  "Can you add products and size guides?",
                                             "answer":  "Yes, we help with uploads, collections and size guides based on your package."
                                         },
                                         {
                                             "question":  "How long does a fashion store take?",
                                             "answer":  "Most projects take 5 to 21 days, depending on the plan and requirements."
                                         }
                                     ]
                       },
                       {
                           "__component":  "sections.svc-cta",
                           "pill":  "Start Your Build",
                           "headingPrefix":  "Ready to take your",
                           "headingSerif":  "fashion brand online?",
                           "description1":  "Share your collection and goals, and we\u0027ll suggest the right plan.",
                           "btn1Label":  "Book a Free Consultation",
                           "btn1Href":  "mailto:sales@walstartechnologies.com",
                           "btn2Label":  "Compare Packages",
                           "btn2Href":  "#plans"
                       }
                   ]
  },
  {
    "title": "Hospitality & Travel Web Solutions",
    "slug": "hospitality-and-travel-web-solution",
    "pageType": "service",
    "seoTitle": "Walstar Technologies | Hospitality & Travel Web Solutions",
    "seoDescription": "Attract more travelers, showcase your destinations, and grow your travel business with modern, fast, and conversion-focused travel websites.",
    "sections": [
      {
        "__component": "sections.hero",
        "variant": "compact",
        "chip": "Hospitality & Travel",
        "headlinePrefix": "Increase Bookings & Build",
        "headlineSerif": "Traveler Trust",
        "headlineSuffix": "With a Modern Travel Website",
        "description": "Attract more travelers, showcase your destinations, and grow your travel business with modern, fast, and conversion-focused travel websites.",
        "primaryCtaLabel": "Speak With Our Team",
        "primaryCtaHref": "#contact",
        "secondaryCtaLabel": "View Portfolio",
        "secondaryCtaHref": "#work"
      },
      {
        "__component": "sections.industry-highlights",
        "heroPoints": [
          { "text": "Rich Destination & Itinerary Pages" },
          { "text": "Custom Booking & Inquiry Forms" },
          { "text": "One-Tap WhatsApp Traveler Chat" },
          { "text": "Fast, Mobile-First & SEO-Ready" }
        ],
        "stats": [
          { "index": "01", "value": "5–21", "unit": "Days", "label": "From kickoff to live launch" },
          { "index": "02", "value": "30", "unit": "Pages", "label": "Destination pages in our top tier" },
          { "index": "03", "value": "25+", "unit": "Tours", "label": "Tour packages structured for booking" },
          { "index": "04", "value": "30", "unit": "Days", "label": "Dedicated post-launch support" }
        ],
        "showcasePill": "Selected Work",
        "showcaseHeadingPrefix": "Our Hospitality & Travel",
        "showcaseHeadingAccent": "Website Portfolio",
        "showcaseDescription": "Explore flagship hotel, resort, and tour operator websites we've designed and engineered for growing travel brands.",
        "showcaseFrameLabel": "Destination Portfolio",
        "showcaseFrameMeta": "01 / Travel",
        "showcaseImageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/bloomfieldbali-1024x491.png",
        "showcaseSpec1Title": "Tour Package Pages",
        "showcaseSpec1Desc": "Itineraries, galleries, inclusions, and pricing laid out so travelers can compare and book with confidence.",
        "showcaseSpec2Title": "Destination Pages",
        "showcaseSpec2Desc": "Editorial-quality destination pages that rank on search and move visitors toward a package."
      },
      {
        "__component": "sections.svc-capabilities",
        "pill": "Capabilities",
        "headingPrefix": "Everything your travel brand needs to",
        "headingSerif": "inspire & convert",
        "description": "Purpose-built hospitality and tourism websites engineered for itinerary discovery, direct inquiries, and search visibility.",
        "gridColumns": "cols_4",
        "showCardCta": false,
        "collagePrimaryImageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/bloomfieldbali-1024x491.png",
        "collagePrimaryLabel": "Traveler Experience",
        "collagePrimaryTag": "Hospitality",
        "collageSecondaryImageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/rockypointownerdirect-1024x491.png",
        "collagePlaqueLabel": "Destination Portfolio",
        "collagePlaqueText": "Hotel, resort, and tour operator websites built to convert travelers.",
        "capabilityItems": [
          { "title": "Tour Package Pages", "description": "Itineraries, galleries, inclusions, and pricing laid out so travelers can compare and book with confidence.", "icon": "layout" },
          { "title": "Destination Pages", "description": "Editorial-quality destination pages that rank on search and move visitors toward a package.", "icon": "bag" },
          { "title": "Booking & Inquiry Forms", "description": "Custom booking, inquiry, and lead-capture forms that turn visits into real conversations.", "icon": "shield" },
          { "title": "WhatsApp & Reviews", "description": "One-tap WhatsApp chat and verified traveler testimonials placed right where booking decisions happen.", "icon": "boxes" }
        ]
      },
      {
        "__component": "sections.svc-challenges",
        "pill": "Challenges & Solutions",
        "headingPrefix": "Built to solve modern",
        "headingSerif": "travel booking bottlenecks",
        "description1": "The three friction points we encounter most often on hospitality and tour websites — and the architecture that resolves each one.",
        "challengeItems": [
          { "title": "Low inquiry conversion on mobile", "description": "Mobile-first itinerary layouts with sticky booking CTAs and one-tap WhatsApp chat.", "icon": "Direct Bookings" },
          { "title": "Destinations buried in search results", "description": "Structured destination and tour package pages built for organic travel search intent.", "icon": "Discovery & SEO" },
          { "title": "Visitors hesitate before booking", "description": "Verified traveler reviews, transparent inclusions, and fast-loading visual galleries.", "icon": "Traveler Trust" }
        ]
      },
      {
        "__component": "sections.industry-portfolio",
        "pill": "Selected Work",
        "headingPrefix": "Our Hospitality & Travel",
        "headingAccent": "Website Portfolio",
        "intro": "Explore flagship hotel, resort, and tour operator websites we've designed and engineered for growing travel brands.",
        "items": [
          { "index": "01", "title": "Bloom Field Bali", "subtitle": "Travel & Hospitality", "platform": "Tour Packages", "href": "https://bloomfieldbali.com/", "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/bloomfieldbali-1024x491.png" },
          { "index": "02", "title": "Rocky Point Owner Direct", "subtitle": "Vacation Rentals", "platform": "Direct Bookings", "href": "https://rockypointownerdirect.com/", "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/rockypointownerdirect-1024x491.png" },
          { "index": "03", "title": "Clemonte Hotel", "subtitle": "Hotel & Hospitality", "platform": "Resort Flagship", "href": "https://clemonte-hotel.com/", "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/clemonte-1024x491.png" },
          { "index": "04", "title": "Ecos Travel", "subtitle": "Travel Agency, WordPress", "platform": "Destination Portal", "href": "https://ecostravel.com/", "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/travel-trip-vacation-holiday-journey-tourism-1024x646.webp" },
          { "index": "05", "title": "Etched By Travel", "subtitle": "Travel & Tourism, WordPress", "platform": "Boutique Travel", "href": "https://etchedbytravel.com/", "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/two-women-are-holding-map-while-waiting-train-tourism-concept-1024x683.webp" }
        ]
      },
      {
        "__component": "sections.svc-process",
        "pill": "How We Work",
        "headingPrefix": "From destination concept to",
        "headingSerif": "live bookings",
        "description": "Four disciplined stages, one dedicated team, and transparent milestones from day one.",
        "steps": [
          { "number": "01", "title": "Strategy & Planning", "description": "Define your destinations, audience, and booking goals, then map a roadmap for measurable growth." },
          { "number": "02", "title": "Design & Architecture", "description": "Create user flows, wireframes, and a responsive, brand-aligned travel experience." },
          { "number": "03", "title": "Development & Testing", "description": "Build with clean code and continuous feedback, tested across devices and browsers." },
          { "number": "04", "title": "Deploy & Scale", "description": "Launch securely, optimize performance, and keep improving to grow bookings." }
        ]
      },
      {
        "__component": "sections.industry-packages",
        "pill": "Pricing & Packages",
        "headingPrefix": "Packages sized for",
        "headingAccent": "every travel brand",
        "intro": "Transparent, fixed-scope builds with clear deliverables and zero surprise fees.",
        "items": [
          {
            "tier": "Tier 01",
            "name": "Starter",
            "price": "$299",
            "unit": "One-time",
            "sub": "10 tour packages, delivered in 5–7 days",
            "popular": false,
            "cta": "Start with Starter",
            "features": [
              { "label": "Mobile Responsive", "included": true },
              { "label": "Basic SEO", "included": true },
              { "label": "10 Tour Packages Upload", "included": true },
              { "label": "5 Destination Pages Setup", "included": true },
              { "label": "Basic Testimonials & Reviews", "included": true },
              { "label": "1 Booking / Inquiry Form", "included": true },
              { "label": "Security & Backup", "included": true },
              { "label": "WhatsApp Integration", "included": false },
              { "label": "SEO Optimization Plus", "included": false },
              { "label": "1 Revision Round, 7 Days Support", "included": true }
            ]
          },
          {
            "tier": "Tier 02 · Recommended",
            "name": "Business",
            "price": "$499",
            "unit": "One-time",
            "sub": "25 tour packages, delivered in 10–14 days",
            "popular": true,
            "cta": "Choose Business",
            "features": [
              { "label": "Mobile Responsive", "included": true },
              { "label": "Basic SEO", "included": true },
              { "label": "25 Tour Packages Upload", "included": true },
              { "label": "15 Destination Pages Setup", "included": true },
              { "label": "Advanced Testimonials & Reviews", "included": true },
              { "label": "5 Booking / Inquiry Forms", "included": true },
              { "label": "WhatsApp Integration", "included": true },
              { "label": "Security & Backup", "included": true },
              { "label": "SEO Optimization Plus", "included": false },
              { "label": "2 Revision Rounds, 15 Days Support", "included": true }
            ]
          },
          {
            "tier": "Tier 03",
            "name": "Professional",
            "price": "$699",
            "unit": "One-time",
            "sub": "20+ tour packages, delivered in 14–21 days",
            "popular": false,
            "cta": "Go Professional",
            "features": [
              { "label": "Mobile Responsive", "included": true },
              { "label": "SEO Optimization Plus", "included": true },
              { "label": "20+ Tour Packages Upload", "included": true },
              { "label": "30 Destination Pages Setup", "included": true },
              { "label": "Premium Testimonials & Reviews", "included": true },
              { "label": "Unlimited Booking / Inquiry Forms", "included": true },
              { "label": "WhatsApp Integration", "included": true },
              { "label": "Security & Backup", "included": true },
              { "label": "3 Revision Rounds, 30 Days Support", "included": true }
            ]
          }
        ]
      },
      {
        "__component": "sections.faq-section",
        "badgeText": "FAQ",
        "heading": "Frequently asked",
        "headingAccent": "questions",
        "items": [
          { "question": "What types of travel and hospitality businesses do you build websites for?", "answer": "We create websites for travel agencies, tour operators, hotels, resorts, vacation rental businesses, tourism companies, and hospitality brands." },
          { "question": "Can you showcase tour packages and travel destinations on the website?", "answer": "Yes. We can create dedicated tour package pages and destination pages with detailed itineraries, images, pricing information, and booking options." },
          { "question": "Do you provide booking and inquiry form integration?", "answer": "Absolutely. We can integrate custom booking forms, inquiry forms, and lead capture forms to help convert website visitors into customers." },
          { "question": "Will my travel website be mobile-friendly and SEO optimized?", "answer": "Yes. Every website we build is fully responsive and optimized for search engines to help attract more travelers and improve online visibility." },
          { "question": "Can you add customer reviews and WhatsApp integration?", "answer": "Yes. We can include testimonial and review sections, along with WhatsApp integration, to build trust and make it easier for travelers to contact your team." }
        ]
      },
      {
        "__component": "sections.svc-cta",
        "pill": "Start Your Build",
        "headingPrefix": "Ready to launch or scale your",
        "headingSerif": "travel website?",
        "description1": "Tell us about your destinations, packages, and booking goals, and we'll send a tailored plan within one business day.",
        "btn1Label": "Book a Free Consultation",
        "btn1Href": "#contact",
        "btn2Label": "Compare Packages",
        "btn2Href": "#plans"
      }
    ]
  },
  {
    "title": "Logistics & Transportation",
    "slug": "logistic-and-transportation",
    "pageType": "service",
    "seoTitle": "Walstar Technologies | Logistics & Transportation",
    "seoDescription": "Modern B2B logistics and freight websites featuring shipment quote workflows, service coverage maps, and fleet credibility.",
    "sections": [
      {
        "__component": "sections.hero",
        "variant": "compact",
        "chip": "Logistics & Transportation",
        "headlinePrefix": "Streamline Operations With a",
        "headlineSerif": "High-Trust",
        "headlineSuffix": "Logistics Website",
        "description": "Modern B2B logistics and freight websites featuring shipment quote workflows, service coverage maps, and fleet credibility.",
        "primaryCtaLabel": "Speak With Our Team",
        "primaryCtaHref": "#contact",
        "secondaryCtaLabel": "View Portfolio",
        "secondaryCtaHref": "#work"
      },
      {
        "__component": "sections.industry-highlights",
        "heroPoints": [
          {
            "text": "Instant Freight & Quote Forms"
          },
          {
            "text": "Service Lanes & Fleet Showcase"
          },
          {
            "text": "Fast, Reliable B2B Experience"
          },
          {
            "text": "SEO-Ready Regional Landing Pages"
          }
        ],
        "stats": [
          {
            "index": "01",
            "value": "5–21",
            "unit": "Days",
            "label": "From kickoff to live launch"
          },
          {
            "index": "02",
            "value": "24/7",
            "unit": "Quotes",
            "label": "Automated RFQ & lead capture"
          },
          {
            "index": "03",
            "value": "100%",
            "unit": "Mobile",
            "label": "Responsive for dispatch & clients"
          },
          {
            "index": "04",
            "value": "30",
            "unit": "Days",
            "label": "Dedicated post-launch support"
          }
        ],
        "showcasePill": "Logistics & Transportation",
        "showcaseHeadingPrefix": "Built for",
        "showcaseHeadingAccent": "High-Conversion",
        "showcaseHeadingSuffix": "Growth",
        "showcaseDescription": "Modern B2B logistics and freight websites featuring shipment quote workflows, service coverage maps, and fleet credibility.",
        "showcaseFrameLabel": "Flagship Architecture",
        "showcaseFrameMeta": "01 / Overview",
        "showcaseImageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/bubly-1024x491.png",
        "showcaseSpec1Title": "Secure & Reliable",
        "showcaseSpec1Desc": "Enterprise-grade architecture",
        "showcaseSpec2Title": "Built to Scale",
        "showcaseSpec2Desc": "Fast, mobile-first & SEO-ready"
      },
      {
        "__component": "sections.svc-capabilities",
        "pill": "Capabilities",
        "headingPrefix": "Everything your logistics brand needs to",
        "headingSerif": "win B2B contracts",
        "description": "Purpose-built freight, 3PL, and fleet websites engineered for RFQ conversion and enterprise credibility.",
        "gridColumns": "cols_4",
        "showCardCta": false,
        "collagePrimaryImageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/uven-1024x491.png",
        "collagePrimaryLabel": "Logistics & Transportation",
        "collagePrimaryTag": "Experience",
        "collageSecondaryImageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/tumbleweedhouses-1024x491.png",
        "collagePlaqueLabel": "End-to-End Delivery",
        "collagePlaqueText": "Design to deployment, engineered as one cohesive system.",
        "capabilityItems": [
          {
            "title": "RFQ & Quote Workflows",
            "description": "Structured freight quote forms capturing origin, destination, weight, and cargo type.",
            "icon": "layout"
          },
          {
            "title": "Service & Lane Pages",
            "description": "Dedicated pages for air, ocean, road, warehousing, and cold-chain services.",
            "icon": "bag"
          },
          {
            "title": "Enterprise Security",
            "description": "SSL-hardened forms, compliance badges, and reliable cloud hosting.",
            "icon": "shield"
          },
          {
            "title": "Tracking & Portal Links",
            "description": "Clean integration hooks for existing TMS, ERP, or shipment tracking portals.",
            "icon": "boxes"
          }
        ]
      },
      {
        "__component": "sections.svc-challenges",
        "pill": "Challenges & Solutions",
        "headingPrefix": "Built to solve modern",
        "headingSerif": "logistics lead bottlenecks",
        "description1": "The three friction points we encounter most often on logistics websites — and how we resolve each one.",
        "challengeItems": [
          {
            "title": "Generic contact forms miss cargo details",
            "description": "Tailored RFQ forms that capture lane, volume, and timeline upfront.",
            "icon": "Lead Quality"
          },
          {
            "title": "Buyers cannot tell which regions you serve",
            "description": "Clear service-lane matrices, fleet specs, and regional SEO landing pages.",
            "icon": "Service Clarity"
          },
          {
            "title": "Outdated sites hurt enterprise RFPs",
            "description": "Clean, authoritative design highlighting certifications, SLAs, and case studies.",
            "icon": "B2B Trust"
          }
        ]
      },
      {
        "__component": "sections.industry-portfolio",
        "pill": "Selected Work",
        "headingPrefix": "Our Logistics & B2B",
        "headingAccent": "Website Portfolio",
        "intro": "Explore B2B service and logistics platforms we've designed and engineered.",
        "items": [
          {
            "index": "01",
            "title": "Bubly",
            "subtitle": "Digital Flagship",
            "platform": "Custom Web",
            "href": "",
            "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/bubly-1024x491.png"
          },
          {
            "index": "02",
            "title": "UvenGames",
            "subtitle": "Interactive Platform",
            "platform": "Web Portal",
            "href": "",
            "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/uven-1024x491.png"
          },
          {
            "index": "03",
            "title": "Tumbleweed Houses",
            "subtitle": "Brand Experience",
            "platform": "Lead Generation",
            "href": "",
            "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/tumbleweedhouses-1024x491.png"
          }
        ]
      },
      {
        "__component": "sections.svc-process",
        "pill": "How We Work",
        "headingPrefix": "From discovery to",
        "headingSerif": "live freight portal",
        "description": "Four disciplined stages, one dedicated team, and transparent milestones from day one.",
        "steps": [
          {
            "number": "01",
            "title": "Service & Lane Mapping",
            "description": "Audit your freight offerings, target industries, and RFQ requirements."
          },
          {
            "number": "02",
            "title": "B2B UI/UX Architecture",
            "description": "Design clear navigation, fleet showcases, and conversion-focused quote flows."
          },
          {
            "number": "03",
            "title": "Development & Integrations",
            "description": "Build fast, secure pages connected to your CRM or tracking tools."
          },
          {
            "number": "04",
            "title": "Deploy & Scale",
            "description": "Launch with full QA, SEO setup, and ongoing technical support."
          }
        ]
      },
      {
        "__component": "sections.industry-packages",
        "pill": "Pricing & Packages",
        "headingPrefix": "Packages sized for",
        "headingAccent": "every growth stage",
        "intro": "Transparent, fixed-scope builds with clear deliverables and zero surprise fees.",
        "items": [
          {
            "tier": "Tier 01",
            "name": "Starter",
            "price": "$299",
            "unit": "One-time",
            "sub": "Essential logistics website, delivered in 5–7 days",
            "popular": false,
            "cta": "Start with Starter",
            "features": [
              {
                "label": "Mobile Responsive",
                "included": true
              },
              {
                "label": "Basic SEO",
                "included": true
              },
              {
                "label": "Up to 5 Core Pages",
                "included": true
              },
              {
                "label": "1 Lead / Inquiry Form",
                "included": true
              },
              {
                "label": "WhatsApp Integration",
                "included": false
              },
              {
                "label": "Security & Backup",
                "included": true
              },
              {
                "label": "1 Revision Round, 7 Days Support",
                "included": true
              }
            ]
          },
          {
            "tier": "Tier 02 · Recommended",
            "name": "Business",
            "price": "$499",
            "unit": "One-time",
            "sub": "Growth logistics website, delivered in 10–14 days",
            "popular": true,
            "cta": "Choose Business",
            "features": [
              {
                "label": "Mobile Responsive",
                "included": true
              },
              {
                "label": "Technical & Local SEO",
                "included": true
              },
              {
                "label": "Up to 15 Core Pages",
                "included": true
              },
              {
                "label": "Multi-Step Inquiry Forms",
                "included": true
              },
              {
                "label": "WhatsApp Integration",
                "included": true
              },
              {
                "label": "Security & Backup",
                "included": true
              },
              {
                "label": "2 Revision Rounds, 15 Days Support",
                "included": true
              }
            ]
          },
          {
            "tier": "Tier 03",
            "name": "Professional",
            "price": "$699",
            "unit": "One-time",
            "sub": "Enterprise logistics build, delivered in 14–21 days",
            "popular": false,
            "cta": "Go Professional",
            "features": [
              {
                "label": "Mobile Responsive",
                "included": true
              },
              {
                "label": "SEO Optimization Plus",
                "included": true
              },
              {
                "label": "30+ Custom Pages",
                "included": true
              },
              {
                "label": "Unlimited Forms & Integrations",
                "included": true
              },
              {
                "label": "WhatsApp Integration",
                "included": true
              },
              {
                "label": "Security & Backup",
                "included": true
              },
              {
                "label": "3 Revision Rounds, 30 Days Support",
                "included": true
              }
            ]
          }
        ]
      },
      {
        "__component": "sections.faq-section",
        "badgeText": "FAQ",
        "heading": "Frequently asked",
        "headingAccent": "questions",
        "items": [
          {
            "question": "Can you build custom freight quote (RFQ) forms?",
            "answer": "Yes. We build multi-field quote forms tailored to your cargo types, lanes, and CRM routing."
          },
          {
            "question": "Can you link our existing shipment tracking portal?",
            "answer": "Yes. We can embed or link directly to your TMS/tracking portal from the header and dedicated tracking pages."
          },
          {
            "question": "Is the site optimized for regional B2B search?",
            "answer": "Yes. We structure service and corridor pages for strong local and industry SEO."
          }
        ]
      },
      {
        "__component": "sections.svc-cta",
        "pill": "Start Your Build",
        "headingPrefix": "Ready to modernize your",
        "headingSerif": "logistics website?",
        "description1": "Tell us about your fleet and service lanes, and we'll send a tailored plan within one business day.",
        "btn1Label": "Book a Free Consultation",
        "btn1Href": "mailto:sales@walstartechnologies.com",
        "btn2Label": "Compare Packages",
        "btn2Href": "#plans"
      }
    ]
  },
  {
    "title": "Education & E-Learning",
    "slug": "education-web-solution",
    "pageType": "service",
    "seoTitle": "Walstar Technologies | Education & E-Learning",
    "seoDescription": "Modern websites for schools, academies, and EdTech platforms featuring course catalogs, admissions inquiries, and LMS readiness.",
    "sections": [
      {
        "__component": "sections.hero",
        "variant": "compact",
        "chip": "Education & E-Learning",
        "headlinePrefix": "Inspire Learners With an",
        "headlineSerif": "Engaging",
        "headlineSuffix": "Education Website",
        "description": "Modern websites for schools, academies, and EdTech platforms featuring course catalogs, admissions inquiries, and LMS readiness.",
        "primaryCtaLabel": "Speak With Our Team",
        "primaryCtaHref": "#contact",
        "secondaryCtaLabel": "View Portfolio",
        "secondaryCtaHref": "#work"
      },
      {
        "__component": "sections.industry-highlights",
        "heroPoints": [
          {
            "text": "Course & Program Catalogs"
          },
          {
            "text": "Admissions & Inquiry Forms"
          },
          {
            "text": "Mobile-First Student Experience"
          },
          {
            "text": "SEO-Ready Academic Pages"
          }
        ],
        "stats": [
          {
            "index": "01",
            "value": "5–21",
            "unit": "Days",
            "label": "From kickoff to live launch"
          },
          {
            "index": "02",
            "value": "30+",
            "unit": "Courses",
            "label": "Structured program & syllabus pages"
          },
          {
            "index": "03",
            "value": "24/7",
            "unit": "Intake",
            "label": "Automated student enrollment leads"
          },
          {
            "index": "04",
            "value": "30",
            "unit": "Days",
            "label": "Dedicated post-launch support"
          }
        ],
        "showcasePill": "Education & E-Learning",
        "showcaseHeadingPrefix": "Built for",
        "showcaseHeadingAccent": "High-Conversion",
        "showcaseHeadingSuffix": "Growth",
        "showcaseDescription": "Modern websites for schools, academies, and EdTech platforms featuring course catalogs, admissions inquiries, and LMS readiness.",
        "showcaseFrameLabel": "Flagship Architecture",
        "showcaseFrameMeta": "01 / Overview",
        "showcaseImageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/bubly-1024x491.png",
        "showcaseSpec1Title": "Secure & Reliable",
        "showcaseSpec1Desc": "Enterprise-grade architecture",
        "showcaseSpec2Title": "Built to Scale",
        "showcaseSpec2Desc": "Fast, mobile-first & SEO-ready"
      },
      {
        "__component": "sections.svc-capabilities",
        "pill": "Capabilities",
        "headingPrefix": "Everything your institution needs to",
        "headingSerif": "attract & enroll",
        "description": "Purpose-built education websites engineered for program discovery, parent/student trust, and enrollment conversion.",
        "gridColumns": "cols_4",
        "showCardCta": false,
        "collagePrimaryImageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/uven-1024x491.png",
        "collagePrimaryLabel": "Education & E-Learning",
        "collagePrimaryTag": "Experience",
        "collageSecondaryImageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/tumbleweedhouses-1024x491.png",
        "collagePlaqueLabel": "End-to-End Delivery",
        "collagePlaqueText": "Design to deployment, engineered as one cohesive system.",
        "capabilityItems": [
          {
            "title": "Course & Syllabus Pages",
            "description": "Clear curriculum breakdowns, faculty bios, and batch schedules.",
            "icon": "layout"
          },
          {
            "title": "Admissions & Lead Forms",
            "description": "Streamlined inquiry and counseling booking forms for prospective students.",
            "icon": "bag"
          },
          {
            "title": "Safe & Accessible UI",
            "description": "Fast, accessible, SSL-secured pages for students and parents on any device.",
            "icon": "shield"
          },
          {
            "title": "Events & Notice Boards",
            "description": "Easy-to-update announcements, academic calendars, and resource downloads.",
            "icon": "boxes"
          }
        ]
      },
      {
        "__component": "sections.svc-challenges",
        "pill": "Challenges & Solutions",
        "headingPrefix": "Built to solve modern",
        "headingSerif": "enrollment bottlenecks",
        "description1": "The three friction points we encounter most often on education websites — and how we resolve each one.",
        "challengeItems": [
          {
            "title": "Students struggle to compare programs",
            "description": "Clean filterable course catalogs with clear outcomes and fee/schedule info.",
            "icon": "Discovery"
          },
          {
            "title": "Lengthy PDFs deter online inquiries",
            "description": "Mobile-friendly 60-second admission inquiry and callback forms.",
            "icon": "Admissions"
          },
          {
            "title": "Staff rely on developers for notices",
            "description": "Intuitive CMS sections so your team can publish updates in minutes.",
            "icon": "Updates"
          }
        ]
      },
      {
        "__component": "sections.industry-portfolio",
        "pill": "Selected Work",
        "headingPrefix": "Our Education & EdTech",
        "headingAccent": "Website Portfolio",
        "intro": "Explore academic and e-learning platforms we've designed and engineered.",
        "items": [
          {
            "index": "01",
            "title": "Bubly",
            "subtitle": "Digital Flagship",
            "platform": "Custom Web",
            "href": "",
            "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/bubly-1024x491.png"
          },
          {
            "index": "02",
            "title": "UvenGames",
            "subtitle": "Interactive Platform",
            "platform": "Web Portal",
            "href": "",
            "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/uven-1024x491.png"
          },
          {
            "index": "03",
            "title": "Tumbleweed Houses",
            "subtitle": "Brand Experience",
            "platform": "Lead Generation",
            "href": "",
            "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/tumbleweedhouses-1024x491.png"
          }
        ]
      },
      {
        "__component": "sections.svc-process",
        "pill": "How We Work",
        "headingPrefix": "From curriculum map to",
        "headingSerif": "live campus portal",
        "description": "Four disciplined stages, one dedicated team, and transparent milestones from day one.",
        "steps": [
          {
            "number": "01",
            "title": "Program & Audience Audit",
            "description": "Map your courses, admissions funnel, and student personas."
          },
          {
            "number": "02",
            "title": "Academic UI/UX Design",
            "description": "Create intuitive navigation for students, parents, and faculty."
          },
          {
            "number": "03",
            "title": "Development & CMS Setup",
            "description": "Build fast pages with course templates, forms, and WhatsApp support."
          },
          {
            "number": "04",
            "title": "Deploy & Support",
            "description": "Launch smoothly with SEO optimization and team training."
          }
        ]
      },
      {
        "__component": "sections.industry-packages",
        "pill": "Pricing & Packages",
        "headingPrefix": "Packages sized for",
        "headingAccent": "every growth stage",
        "intro": "Transparent, fixed-scope builds with clear deliverables and zero surprise fees.",
        "items": [
          {
            "tier": "Tier 01",
            "name": "Starter",
            "price": "$299",
            "unit": "One-time",
            "sub": "Essential education website, delivered in 5–7 days",
            "popular": false,
            "cta": "Start with Starter",
            "features": [
              {
                "label": "Mobile Responsive",
                "included": true
              },
              {
                "label": "Basic SEO",
                "included": true
              },
              {
                "label": "Up to 5 Core Pages",
                "included": true
              },
              {
                "label": "1 Lead / Inquiry Form",
                "included": true
              },
              {
                "label": "WhatsApp Integration",
                "included": false
              },
              {
                "label": "Security & Backup",
                "included": true
              },
              {
                "label": "1 Revision Round, 7 Days Support",
                "included": true
              }
            ]
          },
          {
            "tier": "Tier 02 · Recommended",
            "name": "Business",
            "price": "$499",
            "unit": "One-time",
            "sub": "Growth education website, delivered in 10–14 days",
            "popular": true,
            "cta": "Choose Business",
            "features": [
              {
                "label": "Mobile Responsive",
                "included": true
              },
              {
                "label": "Technical & Local SEO",
                "included": true
              },
              {
                "label": "Up to 15 Core Pages",
                "included": true
              },
              {
                "label": "Multi-Step Inquiry Forms",
                "included": true
              },
              {
                "label": "WhatsApp Integration",
                "included": true
              },
              {
                "label": "Security & Backup",
                "included": true
              },
              {
                "label": "2 Revision Rounds, 15 Days Support",
                "included": true
              }
            ]
          },
          {
            "tier": "Tier 03",
            "name": "Professional",
            "price": "$699",
            "unit": "One-time",
            "sub": "Enterprise education build, delivered in 14–21 days",
            "popular": false,
            "cta": "Go Professional",
            "features": [
              {
                "label": "Mobile Responsive",
                "included": true
              },
              {
                "label": "SEO Optimization Plus",
                "included": true
              },
              {
                "label": "30+ Custom Pages",
                "included": true
              },
              {
                "label": "Unlimited Forms & Integrations",
                "included": true
              },
              {
                "label": "WhatsApp Integration",
                "included": true
              },
              {
                "label": "Security & Backup",
                "included": true
              },
              {
                "label": "3 Revision Rounds, 30 Days Support",
                "included": true
              }
            ]
          }
        ]
      },
      {
        "__component": "sections.faq-section",
        "badgeText": "FAQ",
        "heading": "Frequently asked",
        "headingAccent": "questions",
        "items": [
          {
            "question": "Can we list multiple courses and downloadable syllabi?",
            "answer": "Yes. We create structured course pages with curriculum tabs, faculty info, and brochure downloads."
          },
          {
            "question": "Can you integrate admissions inquiry forms with WhatsApp?",
            "answer": "Yes. Prospective students can submit forms or start a WhatsApp chat with your admissions team."
          },
          {
            "question": "Will our staff be able to update notices and events easily?",
            "answer": "Yes. We build clean CMS controls so your team can publish updates without coding."
          }
        ]
      },
      {
        "__component": "sections.svc-cta",
        "pill": "Start Your Build",
        "headingPrefix": "Ready to grow your",
        "headingSerif": "student enrollments?",
        "description1": "Tell us about your programs and goals, and we'll send a tailored plan within one business day.",
        "btn1Label": "Book a Free Consultation",
        "btn1Href": "mailto:sales@walstartechnologies.com",
        "btn2Label": "Compare Packages",
        "btn2Href": "#plans"
      }
    ]
  },
  {
    "title": "Real Estate & Property",
    "slug": "real-estate",
    "pageType": "service",
    "seoTitle": "Walstar Technologies | Real Estate & Property",
    "seoDescription": "High-converting websites for developers, brokers, and agencies featuring property showcases, floor plans, and site-visit booking.",
    "sections": [
      {
        "__component": "sections.hero",
        "variant": "compact",
        "chip": "Real Estate & Property",
        "headlinePrefix": "Showcase Properties & Capture",
        "headlineSerif": "Qualified Leads",
        "headlineSuffix": "With a Modern Real Estate Site",
        "description": "High-converting websites for developers, brokers, and agencies featuring property showcases, floor plans, and site-visit booking.",
        "primaryCtaLabel": "Speak With Our Team",
        "primaryCtaHref": "#contact",
        "secondaryCtaLabel": "View Portfolio",
        "secondaryCtaHref": "#work"
      },
      {
        "__component": "sections.industry-highlights",
        "heroPoints": [
          {
            "text": "Property & Project Showcases"
          },
          {
            "text": "Floor Plans & Brochure Downloads"
          },
          {
            "text": "Site-Visit & Callback Forms"
          },
          {
            "text": "Local Real Estate SEO Ready"
          }
        ],
        "stats": [
          {
            "index": "01",
            "value": "5–21",
            "unit": "Days",
            "label": "From kickoff to live launch"
          },
          {
            "index": "02",
            "value": "30+",
            "unit": "Listings",
            "label": "Project & property detail pages"
          },
          {
            "index": "03",
            "value": "24/7",
            "unit": "Visits",
            "label": "Automated site-visit scheduling"
          },
          {
            "index": "04",
            "value": "30",
            "unit": "Days",
            "label": "Dedicated post-launch support"
          }
        ],
        "showcasePill": "Real Estate & Property",
        "showcaseHeadingPrefix": "Built for",
        "showcaseHeadingAccent": "High-Conversion",
        "showcaseHeadingSuffix": "Growth",
        "showcaseDescription": "High-converting websites for developers, brokers, and agencies featuring property showcases, floor plans, and site-visit booking.",
        "showcaseFrameLabel": "Flagship Architecture",
        "showcaseFrameMeta": "01 / Overview",
        "showcaseImageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/bubly-1024x491.png",
        "showcaseSpec1Title": "Secure & Reliable",
        "showcaseSpec1Desc": "Enterprise-grade architecture",
        "showcaseSpec2Title": "Built to Scale",
        "showcaseSpec2Desc": "Fast, mobile-first & SEO-ready"
      },
      {
        "__component": "sections.svc-capabilities",
        "pill": "Capabilities",
        "headingPrefix": "Everything your real estate brand needs to",
        "headingSerif": "sell faster",
        "description": "Purpose-built property websites engineered for visual impact, neighborhood SEO, and qualified buyer inquiries.",
        "gridColumns": "cols_4",
        "showCardCta": false,
        "collagePrimaryImageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/uven-1024x491.png",
        "collagePrimaryLabel": "Real Estate & Property",
        "collagePrimaryTag": "Experience",
        "collageSecondaryImageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/tumbleweedhouses-1024x491.png",
        "collagePlaqueLabel": "End-to-End Delivery",
        "collagePlaqueText": "Design to deployment, engineered as one cohesive system.",
        "capabilityItems": [
          {
            "title": "Property & Project Pages",
            "description": "Galleries, amenities, location maps, and floor plans laid out cleanly.",
            "icon": "layout"
          },
          {
            "title": "Site-Visit Booking",
            "description": "High-converting callback, brochure download, and tour scheduling forms.",
            "icon": "bag"
          },
          {
            "title": "Fast & Secure Hosting",
            "description": "Optimized media delivery and SSL security for buyer confidence.",
            "icon": "shield"
          },
          {
            "title": "Neighborhood SEO",
            "description": "Location-targeted pages built to rank for local property searches.",
            "icon": "boxes"
          }
        ]
      },
      {
        "__component": "sections.svc-challenges",
        "pill": "Challenges & Solutions",
        "headingPrefix": "Built to solve modern",
        "headingSerif": "property lead bottlenecks",
        "description1": "The three friction points we encounter most often on real estate websites — and how we resolve each one.",
        "challengeItems": [
          {
            "title": "Slow galleries frustrate mobile buyers",
            "description": "Compressed, responsive property galleries that load fast on cellular networks.",
            "icon": "Mobile Buyers"
          },
          {
            "title": "Visitors browse without inquiring",
            "description": "Sticky site-visit CTAs, WhatsApp chat, and gated floor-plan downloads.",
            "icon": "Lead Capture"
          },
          {
            "title": "Unclear project specs reduce inquiries",
            "description": "Structured amenities, RERA/compliance details, and builder track-record blocks.",
            "icon": "Trust"
          }
        ]
      },
      {
        "__component": "sections.industry-portfolio",
        "pill": "Selected Work",
        "headingPrefix": "Our Real Estate & Property",
        "headingAccent": "Website Portfolio",
        "intro": "Explore real estate and property platforms we've designed and engineered.",
        "items": [
          {
            "index": "01",
            "title": "Bubly",
            "subtitle": "Digital Flagship",
            "platform": "Custom Web",
            "href": "",
            "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/bubly-1024x491.png"
          },
          {
            "index": "02",
            "title": "UvenGames",
            "subtitle": "Interactive Platform",
            "platform": "Web Portal",
            "href": "",
            "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/uven-1024x491.png"
          },
          {
            "index": "03",
            "title": "Tumbleweed Houses",
            "subtitle": "Brand Experience",
            "platform": "Lead Generation",
            "href": "",
            "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/tumbleweedhouses-1024x491.png"
          }
        ]
      },
      {
        "__component": "sections.svc-process",
        "pill": "How We Work",
        "headingPrefix": "From blueprint to",
        "headingSerif": "booked site visits",
        "description": "Four disciplined stages, one dedicated team, and transparent milestones from day one.",
        "steps": [
          {
            "number": "01",
            "title": "Project & Buyer Mapping",
            "description": "Define your properties, buyer personas, and lead-capture goals."
          },
          {
            "number": "02",
            "title": "Property UI/UX Design",
            "description": "Craft immersive project pages, galleries, and clear floor-plan layouts."
          },
          {
            "number": "03",
            "title": "Development & CRM Forms",
            "description": "Build fast pages with inquiry forms, maps, and WhatsApp integration."
          },
          {
            "number": "04",
            "title": "Deploy & Scale",
            "description": "Launch with local SEO setup and ongoing technical support."
          }
        ]
      },
      {
        "__component": "sections.industry-packages",
        "pill": "Pricing & Packages",
        "headingPrefix": "Packages sized for",
        "headingAccent": "every growth stage",
        "intro": "Transparent, fixed-scope builds with clear deliverables and zero surprise fees.",
        "items": [
          {
            "tier": "Tier 01",
            "name": "Starter",
            "price": "$299",
            "unit": "One-time",
            "sub": "Essential real estate website, delivered in 5–7 days",
            "popular": false,
            "cta": "Start with Starter",
            "features": [
              {
                "label": "Mobile Responsive",
                "included": true
              },
              {
                "label": "Basic SEO",
                "included": true
              },
              {
                "label": "Up to 5 Core Pages",
                "included": true
              },
              {
                "label": "1 Lead / Inquiry Form",
                "included": true
              },
              {
                "label": "WhatsApp Integration",
                "included": false
              },
              {
                "label": "Security & Backup",
                "included": true
              },
              {
                "label": "1 Revision Round, 7 Days Support",
                "included": true
              }
            ]
          },
          {
            "tier": "Tier 02 · Recommended",
            "name": "Business",
            "price": "$499",
            "unit": "One-time",
            "sub": "Growth real estate website, delivered in 10–14 days",
            "popular": true,
            "cta": "Choose Business",
            "features": [
              {
                "label": "Mobile Responsive",
                "included": true
              },
              {
                "label": "Technical & Local SEO",
                "included": true
              },
              {
                "label": "Up to 15 Core Pages",
                "included": true
              },
              {
                "label": "Multi-Step Inquiry Forms",
                "included": true
              },
              {
                "label": "WhatsApp Integration",
                "included": true
              },
              {
                "label": "Security & Backup",
                "included": true
              },
              {
                "label": "2 Revision Rounds, 15 Days Support",
                "included": true
              }
            ]
          },
          {
            "tier": "Tier 03",
            "name": "Professional",
            "price": "$699",
            "unit": "One-time",
            "sub": "Enterprise real estate build, delivered in 14–21 days",
            "popular": false,
            "cta": "Go Professional",
            "features": [
              {
                "label": "Mobile Responsive",
                "included": true
              },
              {
                "label": "SEO Optimization Plus",
                "included": true
              },
              {
                "label": "30+ Custom Pages",
                "included": true
              },
              {
                "label": "Unlimited Forms & Integrations",
                "included": true
              },
              {
                "label": "WhatsApp Integration",
                "included": true
              },
              {
                "label": "Security & Backup",
                "included": true
              },
              {
                "label": "3 Revision Rounds, 30 Days Support",
                "included": true
              }
            ]
          }
        ]
      },
      {
        "__component": "sections.faq-section",
        "badgeText": "FAQ",
        "heading": "Frequently asked",
        "headingAccent": "questions",
        "items": [
          {
            "question": "Can we showcase multiple residential or commercial projects?",
            "answer": "Yes. We create dedicated project pages with galleries, amenities, floor plans, and location maps."
          },
          {
            "question": "Can leads be sent directly to our sales team or CRM?",
            "answer": "Yes. Inquiry and site-visit forms can route to email, WhatsApp, or your CRM."
          },
          {
            "question": "Is the site optimized for local property searches?",
            "answer": "Yes. We structure location and project pages for strong local Google visibility."
          }
        ]
      },
      {
        "__component": "sections.svc-cta",
        "pill": "Start Your Build",
        "headingPrefix": "Ready to generate more",
        "headingSerif": "property inquiries?",
        "description1": "Tell us about your projects and goals, and we'll send a tailored plan within one business day.",
        "btn1Label": "Book a Free Consultation",
        "btn1Href": "mailto:sales@walstartechnologies.com",
        "btn2Label": "Compare Packages",
        "btn2Href": "#plans"
      }
    ]
  },
  {
    "title": "SaaS & Technology",
    "slug": "saas-technology",
    "pageType": "service",
    "seoTitle": "Walstar Technologies | SaaS & Technology",
    "seoDescription": "Clean, modern marketing websites for SaaS, AI, and tech companies built to explain complex products and drive demos.",
    "sections": [
      {
        "__component": "sections.hero",
        "variant": "compact",
        "chip": "SaaS & Technology",
        "headlinePrefix": "Convert More Trials With a",
        "headlineSerif": "High-Velocity",
        "headlineSuffix": "SaaS Website",
        "description": "Clean, modern marketing websites for SaaS, AI, and tech companies built to explain complex products and drive demos.",
        "primaryCtaLabel": "Speak With Our Team",
        "primaryCtaHref": "#contact",
        "secondaryCtaLabel": "View Portfolio",
        "secondaryCtaHref": "#work"
      },
      {
        "__component": "sections.industry-highlights",
        "heroPoints": [
          {
            "text": "Product & Feature Showcases"
          },
          {
            "text": "Demo & Free-Trial Funnels"
          },
          {
            "text": "Pricing & Comparison Tables"
          },
          {
            "text": "Fast Core Web Vitals & SEO"
          }
        ],
        "stats": [
          {
            "index": "01",
            "value": "5–21",
            "unit": "Days",
            "label": "From kickoff to live launch"
          },
          {
            "index": "02",
            "value": "95+",
            "unit": "Speed",
            "label": "Performance-first architecture"
          },
          {
            "index": "03",
            "value": "24/7",
            "unit": "Demos",
            "label": "Automated demo & trial capture"
          },
          {
            "index": "04",
            "value": "30",
            "unit": "Days",
            "label": "Dedicated post-launch support"
          }
        ],
        "showcasePill": "SaaS & Technology",
        "showcaseHeadingPrefix": "Built for",
        "showcaseHeadingAccent": "High-Conversion",
        "showcaseHeadingSuffix": "Growth",
        "showcaseDescription": "Clean, modern marketing websites for SaaS, AI, and tech companies built to explain complex products and drive demos.",
        "showcaseFrameLabel": "Flagship Architecture",
        "showcaseFrameMeta": "01 / Overview",
        "showcaseImageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/bubly-1024x491.png",
        "showcaseSpec1Title": "Secure & Reliable",
        "showcaseSpec1Desc": "Enterprise-grade architecture",
        "showcaseSpec2Title": "Built to Scale",
        "showcaseSpec2Desc": "Fast, mobile-first & SEO-ready"
      },
      {
        "__component": "sections.svc-capabilities",
        "pill": "Capabilities",
        "headingPrefix": "Everything your tech product needs to",
        "headingSerif": "convert buyers",
        "description": "Purpose-built SaaS marketing sites engineered for clarity, speed, and pipeline generation.",
        "gridColumns": "cols_4",
        "showCardCta": false,
        "collagePrimaryImageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/uven-1024x491.png",
        "collagePrimaryLabel": "SaaS & Technology",
        "collagePrimaryTag": "Experience",
        "collageSecondaryImageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/tumbleweedhouses-1024x491.png",
        "collagePlaqueLabel": "End-to-End Delivery",
        "collagePlaqueText": "Design to deployment, engineered as one cohesive system.",
        "capabilityItems": [
          {
            "title": "Product & UI Showcases",
            "description": "Crisp feature sections, workflow diagrams, and use-case pages.",
            "icon": "layout"
          },
          {
            "title": "Pricing & Plan Tables",
            "description": "Clear tier comparisons, FAQ accordions, and enterprise CTA flows.",
            "icon": "bag"
          },
          {
            "title": "Security & Compliance",
            "description": "Fast static/edge delivery, SSL hardening, and trust-center sections.",
            "icon": "shield"
          },
          {
            "title": "CRM & Analytics Ready",
            "description": "Seamless hooks for HubSpot, Calendly, GA4, and product sign-up flows.",
            "icon": "boxes"
          }
        ]
      },
      {
        "__component": "sections.svc-challenges",
        "pill": "Challenges & Solutions",
        "headingPrefix": "Built to solve modern",
        "headingSerif": "SaaS conversion bottlenecks",
        "description1": "The three friction points we encounter most often on tech websites — and how we resolve each one.",
        "challengeItems": [
          {
            "title": "Visitors do not grasp the product value fast",
            "description": "Sharp hero positioning, scannable use-case cards, and visual product blocks.",
            "icon": "Clarity"
          },
          {
            "title": "Demo requests drop off on long forms",
            "description": "Frictionless 3-field demo & trial CTAs placed at key decision points.",
            "icon": "Pipeline"
          },
          {
            "title": "Marketing waits on engineers for landing pages",
            "description": "Modular CMS sections so your team can ship new pages rapidly.",
            "icon": "Agility"
          }
        ]
      },
      {
        "__component": "sections.industry-portfolio",
        "pill": "Selected Work",
        "headingPrefix": "Our SaaS & Technology",
        "headingAccent": "Website Portfolio",
        "intro": "Explore software and AI product websites we've designed and engineered.",
        "items": [
          {
            "index": "01",
            "title": "Bubly",
            "subtitle": "Digital Flagship",
            "platform": "Custom Web",
            "href": "",
            "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/bubly-1024x491.png"
          },
          {
            "index": "02",
            "title": "UvenGames",
            "subtitle": "Interactive Platform",
            "platform": "Web Portal",
            "href": "",
            "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/uven-1024x491.png"
          },
          {
            "index": "03",
            "title": "Tumbleweed Houses",
            "subtitle": "Brand Experience",
            "platform": "Lead Generation",
            "href": "",
            "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/tumbleweedhouses-1024x491.png"
          }
        ]
      },
      {
        "__component": "sections.svc-process",
        "pill": "How We Work",
        "headingPrefix": "From positioning to",
        "headingSerif": "live product launch",
        "description": "Four disciplined stages, one dedicated team, and transparent milestones from day one.",
        "steps": [
          {
            "number": "01",
            "title": "Positioning & Funnel Audit",
            "description": "Align your messaging, ICPs, and demo/trial conversion goals."
          },
          {
            "number": "02",
            "title": "Modern SaaS UI/UX",
            "description": "Design crisp product visuals, pricing tables, and responsive layouts."
          },
          {
            "number": "03",
            "title": "Fast Web Build & QA",
            "description": "Ship clean, SEO-ready code with CRM and analytics integrations."
          },
          {
            "number": "04",
            "title": "Deploy & Iterate",
            "description": "Launch smoothly with Core Web Vitals tuning and ongoing support."
          }
        ]
      },
      {
        "__component": "sections.industry-packages",
        "pill": "Pricing & Packages",
        "headingPrefix": "Packages sized for",
        "headingAccent": "every growth stage",
        "intro": "Transparent, fixed-scope builds with clear deliverables and zero surprise fees.",
        "items": [
          {
            "tier": "Tier 01",
            "name": "Starter",
            "price": "$299",
            "unit": "One-time",
            "sub": "Essential SaaS website, delivered in 5–7 days",
            "popular": false,
            "cta": "Start with Starter",
            "features": [
              {
                "label": "Mobile Responsive",
                "included": true
              },
              {
                "label": "Basic SEO",
                "included": true
              },
              {
                "label": "Up to 5 Core Pages",
                "included": true
              },
              {
                "label": "1 Lead / Inquiry Form",
                "included": true
              },
              {
                "label": "WhatsApp Integration",
                "included": false
              },
              {
                "label": "Security & Backup",
                "included": true
              },
              {
                "label": "1 Revision Round, 7 Days Support",
                "included": true
              }
            ]
          },
          {
            "tier": "Tier 02 · Recommended",
            "name": "Business",
            "price": "$499",
            "unit": "One-time",
            "sub": "Growth SaaS website, delivered in 10–14 days",
            "popular": true,
            "cta": "Choose Business",
            "features": [
              {
                "label": "Mobile Responsive",
                "included": true
              },
              {
                "label": "Technical & Local SEO",
                "included": true
              },
              {
                "label": "Up to 15 Core Pages",
                "included": true
              },
              {
                "label": "Multi-Step Inquiry Forms",
                "included": true
              },
              {
                "label": "WhatsApp Integration",
                "included": true
              },
              {
                "label": "Security & Backup",
                "included": true
              },
              {
                "label": "2 Revision Rounds, 15 Days Support",
                "included": true
              }
            ]
          },
          {
            "tier": "Tier 03",
            "name": "Professional",
            "price": "$699",
            "unit": "One-time",
            "sub": "Enterprise SaaS build, delivered in 14–21 days",
            "popular": false,
            "cta": "Go Professional",
            "features": [
              {
                "label": "Mobile Responsive",
                "included": true
              },
              {
                "label": "SEO Optimization Plus",
                "included": true
              },
              {
                "label": "30+ Custom Pages",
                "included": true
              },
              {
                "label": "Unlimited Forms & Integrations",
                "included": true
              },
              {
                "label": "WhatsApp Integration",
                "included": true
              },
              {
                "label": "Security & Backup",
                "included": true
              },
              {
                "label": "3 Revision Rounds, 30 Days Support",
                "included": true
              }
            ]
          }
        ]
      },
      {
        "__component": "sections.faq-section",
        "badgeText": "FAQ",
        "heading": "Frequently asked",
        "headingAccent": "questions",
        "items": [
          {
            "question": "Can you build our SaaS marketing site on Next.js or WordPress?",
            "answer": "Yes. We build on Next.js with headless CMS (Strapi) or WordPress depending on your team workflow."
          },
          {
            "question": "Can you integrate Calendly, HubSpot, or our signup app?",
            "answer": "Yes. We connect demo booking, CRM forms, and trial signup links seamlessly."
          },
          {
            "question": "Will our marketing team be able to launch new pages?",
            "answer": "Yes. We structure reusable page sections so your team can publish campaigns quickly."
          }
        ]
      },
      {
        "__component": "sections.svc-cta",
        "pill": "Start Your Build",
        "headingPrefix": "Ready to accelerate your",
        "headingSerif": "SaaS pipeline?",
        "description1": "Tell us about your product and growth goals, and we'll send a tailored plan within one business day.",
        "btn1Label": "Book a Free Consultation",
        "btn1Href": "mailto:sales@walstartechnologies.com",
        "btn2Label": "Compare Packages",
        "btn2Href": "#plans"
      }
    ]
  },
  {
    "title": "Manufacturing & Industrial",
    "slug": "manufacturing-industry",
    "pageType": "service",
    "seoTitle": "Walstar Technologies | Manufacturing & Industrial",
    "seoDescription": "Structured B2B manufacturing websites featuring product specification catalogs, ISO/quality credentials, and RFQ workflows.",
    "sections": [
      {
        "__component": "sections.hero",
        "variant": "compact",
        "chip": "Manufacturing & Industrial",
        "headlinePrefix": "Win Industrial Contracts With a",
        "headlineSerif": "Modern",
        "headlineSuffix": "Manufacturing Website",
        "description": "Structured B2B manufacturing websites featuring product specification catalogs, ISO/quality credentials, and RFQ workflows.",
        "primaryCtaLabel": "Speak With Our Team",
        "primaryCtaHref": "#contact",
        "secondaryCtaLabel": "View Portfolio",
        "secondaryCtaHref": "#work"
      },
      {
        "__component": "sections.industry-highlights",
        "heroPoints": [
          {
            "text": "Product & Spec Sheet Catalogs"
          },
          {
            "text": "RFQ & Distributor Inquiry Forms"
          },
          {
            "text": "ISO & Quality Certifications"
          },
          {
            "text": "B2B Search & Export Ready"
          }
        ],
        "stats": [
          {
            "index": "01",
            "value": "5–21",
            "unit": "Days",
            "label": "From kickoff to live launch"
          },
          {
            "index": "02",
            "value": "100+",
            "unit": "SKUs",
            "label": "Industrial products & spec sheets"
          },
          {
            "index": "03",
            "value": "24/7",
            "unit": "RFQs",
            "label": "Global distributor & buyer inquiries"
          },
          {
            "index": "04",
            "value": "30",
            "unit": "Days",
            "label": "Dedicated post-launch support"
          }
        ],
        "showcasePill": "Manufacturing & Industrial",
        "showcaseHeadingPrefix": "Built for",
        "showcaseHeadingAccent": "High-Conversion",
        "showcaseHeadingSuffix": "Growth",
        "showcaseDescription": "Structured B2B manufacturing websites featuring product specification catalogs, ISO/quality credentials, and RFQ workflows.",
        "showcaseFrameLabel": "Flagship Architecture",
        "showcaseFrameMeta": "01 / Overview",
        "showcaseImageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/bubly-1024x491.png",
        "showcaseSpec1Title": "Secure & Reliable",
        "showcaseSpec1Desc": "Enterprise-grade architecture",
        "showcaseSpec2Title": "Built to Scale",
        "showcaseSpec2Desc": "Fast, mobile-first & SEO-ready"
      },
      {
        "__component": "sections.svc-capabilities",
        "pill": "Capabilities",
        "headingPrefix": "Everything your plant or brand needs to",
        "headingSerif": "win B2B buyers",
        "description": "Purpose-built industrial websites engineered for technical buyers, procurement teams, and global distributors.",
        "gridColumns": "cols_4",
        "showCardCta": false,
        "collagePrimaryImageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/uven-1024x491.png",
        "collagePrimaryLabel": "Manufacturing & Industrial",
        "collagePrimaryTag": "Experience",
        "collageSecondaryImageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/tumbleweedhouses-1024x491.png",
        "collagePlaqueLabel": "End-to-End Delivery",
        "collagePlaqueText": "Design to deployment, engineered as one cohesive system.",
        "capabilityItems": [
          {
            "title": "Technical Catalogs",
            "description": "Organized product categories with dimensions, tolerances, and PDF datasheets.",
            "icon": "layout"
          },
          {
            "title": "RFQ & Bulk Quotes",
            "description": "Custom quote forms capturing part numbers, quantities, and delivery specs.",
            "icon": "bag"
          },
          {
            "title": "Quality & Compliance",
            "description": "Dedicated sections for ISO certifications, testing labs, and plant capacity.",
            "icon": "shield"
          },
          {
            "title": "Global B2B SEO",
            "description": "Search-structured product pages built to attract domestic and export buyers.",
            "icon": "boxes"
          }
        ]
      },
      {
        "__component": "sections.svc-challenges",
        "pill": "Challenges & Solutions",
        "headingPrefix": "Built to solve modern",
        "headingSerif": "industrial sales bottlenecks",
        "description1": "The three friction points we encounter most often on manufacturing sites — and how we resolve each one.",
        "challengeItems": [
          {
            "title": "Buyers cannot find part specs online",
            "description": "Clean category hierarchies with downloadable datasheets and clear spec tables.",
            "icon": "Product Discovery"
          },
          {
            "title": "Sales teams get incomplete inquiries",
            "description": "Structured RFQ forms with part, quantity, and compliance fields.",
            "icon": "RFQ Quality"
          },
          {
            "title": "Outdated sites undersell plant scale",
            "description": "Modern industrial UI showcasing machinery, certifications, and client sectors.",
            "icon": "Credibility"
          }
        ]
      },
      {
        "__component": "sections.industry-portfolio",
        "pill": "Selected Work",
        "headingPrefix": "Our Manufacturing & B2B",
        "headingAccent": "Website Portfolio",
        "intro": "Explore industrial and B2B platforms we've designed and engineered.",
        "items": [
          {
            "index": "01",
            "title": "Bubly",
            "subtitle": "Digital Flagship",
            "platform": "Custom Web",
            "href": "",
            "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/bubly-1024x491.png"
          },
          {
            "index": "02",
            "title": "UvenGames",
            "subtitle": "Interactive Platform",
            "platform": "Web Portal",
            "href": "",
            "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/uven-1024x491.png"
          },
          {
            "index": "03",
            "title": "Tumbleweed Houses",
            "subtitle": "Brand Experience",
            "platform": "Lead Generation",
            "href": "",
            "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/tumbleweedhouses-1024x491.png"
          }
        ]
      },
      {
        "__component": "sections.svc-process",
        "pill": "How We Work",
        "headingPrefix": "From product catalog to",
        "headingSerif": "live RFQ engine",
        "description": "Four disciplined stages, one dedicated team, and transparent milestones from day one.",
        "steps": [
          {
            "number": "01",
            "title": "Catalog & Buyer Audit",
            "description": "Organize your product lines, industries served, and RFQ requirements."
          },
          {
            "number": "02",
            "title": "Industrial UI/UX Design",
            "description": "Create clear technical navigation, spec layouts, and trust sections."
          },
          {
            "number": "03",
            "title": "Development & Datasheet Setup",
            "description": "Build fast, SEO-ready pages with PDF downloads and RFQ routing."
          },
          {
            "number": "04",
            "title": "Deploy & Support",
            "description": "Launch smoothly with security hardening and ongoing support."
          }
        ]
      },
      {
        "__component": "sections.industry-packages",
        "pill": "Pricing & Packages",
        "headingPrefix": "Packages sized for",
        "headingAccent": "every growth stage",
        "intro": "Transparent, fixed-scope builds with clear deliverables and zero surprise fees.",
        "items": [
          {
            "tier": "Tier 01",
            "name": "Starter",
            "price": "$299",
            "unit": "One-time",
            "sub": "Essential manufacturing website, delivered in 5–7 days",
            "popular": false,
            "cta": "Start with Starter",
            "features": [
              {
                "label": "Mobile Responsive",
                "included": true
              },
              {
                "label": "Basic SEO",
                "included": true
              },
              {
                "label": "Up to 5 Core Pages",
                "included": true
              },
              {
                "label": "1 Lead / Inquiry Form",
                "included": true
              },
              {
                "label": "WhatsApp Integration",
                "included": false
              },
              {
                "label": "Security & Backup",
                "included": true
              },
              {
                "label": "1 Revision Round, 7 Days Support",
                "included": true
              }
            ]
          },
          {
            "tier": "Tier 02 · Recommended",
            "name": "Business",
            "price": "$499",
            "unit": "One-time",
            "sub": "Growth manufacturing website, delivered in 10–14 days",
            "popular": true,
            "cta": "Choose Business",
            "features": [
              {
                "label": "Mobile Responsive",
                "included": true
              },
              {
                "label": "Technical & Local SEO",
                "included": true
              },
              {
                "label": "Up to 15 Core Pages",
                "included": true
              },
              {
                "label": "Multi-Step Inquiry Forms",
                "included": true
              },
              {
                "label": "WhatsApp Integration",
                "included": true
              },
              {
                "label": "Security & Backup",
                "included": true
              },
              {
                "label": "2 Revision Rounds, 15 Days Support",
                "included": true
              }
            ]
          },
          {
            "tier": "Tier 03",
            "name": "Professional",
            "price": "$699",
            "unit": "One-time",
            "sub": "Enterprise manufacturing build, delivered in 14–21 days",
            "popular": false,
            "cta": "Go Professional",
            "features": [
              {
                "label": "Mobile Responsive",
                "included": true
              },
              {
                "label": "SEO Optimization Plus",
                "included": true
              },
              {
                "label": "30+ Custom Pages",
                "included": true
              },
              {
                "label": "Unlimited Forms & Integrations",
                "included": true
              },
              {
                "label": "WhatsApp Integration",
                "included": true
              },
              {
                "label": "Security & Backup",
                "included": true
              },
              {
                "label": "3 Revision Rounds, 30 Days Support",
                "included": true
              }
            ]
          }
        ]
      },
      {
        "__component": "sections.faq-section",
        "badgeText": "FAQ",
        "heading": "Frequently asked",
        "headingAccent": "questions",
        "items": [
          {
            "question": "Can we upload PDF datasheets and technical specifications?",
            "answer": "Yes. Every product page can include specification tables and downloadable PDF datasheets."
          },
          {
            "question": "Can buyers request bulk quotes (RFQs) online?",
            "answer": "Yes. We configure custom RFQ forms tailored to your parts, quantities, and sales routing."
          },
          {
            "question": "Is the website optimized for B2B Google searches?",
            "answer": "Yes. We structure product and industry pages for strong organic B2B visibility."
          }
        ]
      },
      {
        "__component": "sections.svc-cta",
        "pill": "Start Your Build",
        "headingPrefix": "Ready to modernize your",
        "headingSerif": "manufacturing website?",
        "description1": "Tell us about your product lines and B2B goals, and we'll send a tailored plan within one business day.",
        "btn1Label": "Book a Free Consultation",
        "btn1Href": "mailto:sales@walstartechnologies.com",
        "btn2Label": "Compare Packages",
        "btn2Href": "#plans"
      }
    ]
  },
  {
    "title": "Finance & Business Services",
    "slug": "finance-business-services",
    "pageType": "service",
    "seoTitle": "Walstar Technologies | Finance & Business Services",
    "seoDescription": "Authoritative websites for financial advisors, accounting firms, and business consultants designed for trust and client intake.",
    "sections": [
      {
        "__component": "sections.hero",
        "variant": "compact",
        "chip": "Finance & Business Services",
        "headlinePrefix": "Build Client Confidence With a",
        "headlineSerif": "Trusted",
        "headlineSuffix": "Financial Website",
        "description": "Authoritative websites for financial advisors, accounting firms, and business consultants designed for trust and client intake.",
        "primaryCtaLabel": "Speak With Our Team",
        "primaryCtaHref": "#contact",
        "secondaryCtaLabel": "View Portfolio",
        "secondaryCtaHref": "#work"
      },
      {
        "__component": "sections.industry-highlights",
        "heroPoints": [
          {
            "text": "Service & Advisory Pages"
          },
          {
            "text": "Secure Consultation Booking"
          },
          {
            "text": "Credentials & Case Results"
          },
          {
            "text": "Fast, SSL-Hardened & SEO-Ready"
          }
        ],
        "stats": [
          {
            "index": "01",
            "value": "5–21",
            "unit": "Days",
            "label": "From kickoff to live launch"
          },
          {
            "index": "02",
            "value": "100%",
            "unit": "SSL",
            "label": "Encrypted client inquiry workflows"
          },
          {
            "index": "03",
            "value": "24/7",
            "unit": "Booking",
            "label": "Consultation & callback scheduling"
          },
          {
            "index": "04",
            "value": "30",
            "unit": "Days",
            "label": "Dedicated post-launch support"
          }
        ],
        "showcasePill": "Finance & Business Services",
        "showcaseHeadingPrefix": "Built for",
        "showcaseHeadingAccent": "High-Conversion",
        "showcaseHeadingSuffix": "Growth",
        "showcaseDescription": "Authoritative websites for financial advisors, accounting firms, and business consultants designed for trust and client intake.",
        "showcaseFrameLabel": "Flagship Architecture",
        "showcaseFrameMeta": "01 / Overview",
        "showcaseImageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/bubly-1024x491.png",
        "showcaseSpec1Title": "Secure & Reliable",
        "showcaseSpec1Desc": "Enterprise-grade architecture",
        "showcaseSpec2Title": "Built to Scale",
        "showcaseSpec2Desc": "Fast, mobile-first & SEO-ready"
      },
      {
        "__component": "sections.svc-capabilities",
        "pill": "Capabilities",
        "headingPrefix": "Everything your firm needs to",
        "headingSerif": "earn client trust",
        "description": "Purpose-built financial and consulting websites engineered for authority, clarity, and qualified consultations.",
        "gridColumns": "cols_4",
        "showCardCta": false,
        "collagePrimaryImageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/uven-1024x491.png",
        "collagePrimaryLabel": "Finance & Business Services",
        "collagePrimaryTag": "Experience",
        "collageSecondaryImageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/tumbleweedhouses-1024x491.png",
        "collagePlaqueLabel": "End-to-End Delivery",
        "collagePlaqueText": "Design to deployment, engineered as one cohesive system.",
        "capabilityItems": [
          {
            "title": "Advisory & Service Pages",
            "description": "Clear breakdowns of tax, audit, wealth, and business consulting services.",
            "icon": "layout"
          },
          {
            "title": "Consultation Scheduling",
            "description": "Streamlined discovery-call booking and confidential client intake forms.",
            "icon": "bag"
          },
          {
            "title": "Compliance & Security",
            "description": "SSL encryption, privacy-first forms, and reliable daily backups.",
            "icon": "shield"
          },
          {
            "title": "Insights & Resources",
            "description": "Clean blog and resource sections to publish market updates and guides.",
            "icon": "boxes"
          }
        ]
      },
      {
        "__component": "sections.svc-challenges",
        "pill": "Challenges & Solutions",
        "headingPrefix": "Built to solve modern",
        "headingSerif": "advisory lead bottlenecks",
        "description1": "The three friction points we encounter most often on financial websites — and how we resolve each one.",
        "challengeItems": [
          {
            "title": "Generic templates undermine firm credibility",
            "description": "Editorial typography, partner bios, and verified client outcomes.",
            "icon": "Trust"
          },
          {
            "title": "Prospects hesitate to share sensitive details",
            "description": "Concise, SSL-secured consultation forms with clear privacy reassurance.",
            "icon": "Intake"
          },
          {
            "title": "Complex services feel overwhelming",
            "description": "Structured service pillars tailored by client type and business stage.",
            "icon": "Clarity"
          }
        ]
      },
      {
        "__component": "sections.industry-portfolio",
        "pill": "Selected Work",
        "headingPrefix": "Our Finance & Advisory",
        "headingAccent": "Website Portfolio",
        "intro": "Explore consulting and financial service websites we've designed and engineered.",
        "items": [
          {
            "index": "01",
            "title": "Bubly",
            "subtitle": "Digital Flagship",
            "platform": "Custom Web",
            "href": "",
            "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/bubly-1024x491.png"
          },
          {
            "index": "02",
            "title": "UvenGames",
            "subtitle": "Interactive Platform",
            "platform": "Web Portal",
            "href": "",
            "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/uven-1024x491.png"
          },
          {
            "index": "03",
            "title": "Tumbleweed Houses",
            "subtitle": "Brand Experience",
            "platform": "Lead Generation",
            "href": "",
            "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/tumbleweedhouses-1024x491.png"
          }
        ]
      },
      {
        "__component": "sections.svc-process",
        "pill": "How We Work",
        "headingPrefix": "From firm positioning to",
        "headingSerif": "booked consultations",
        "description": "Four disciplined stages, one dedicated team, and transparent milestones from day one.",
        "steps": [
          {
            "number": "01",
            "title": "Practice & Client Audit",
            "description": "Map your advisory services, target clients, and consultation funnel."
          },
          {
            "number": "02",
            "title": "Executive UI/UX Design",
            "description": "Craft calm, authoritative layouts that reflect your firm’s standards."
          },
          {
            "number": "03",
            "title": "Development & Intake Setup",
            "description": "Build fast, secure pages with booking forms and SEO structure."
          },
          {
            "number": "04",
            "title": "Deploy & Support",
            "description": "Launch smoothly with security hardening and ongoing care."
          }
        ]
      },
      {
        "__component": "sections.industry-packages",
        "pill": "Pricing & Packages",
        "headingPrefix": "Packages sized for",
        "headingAccent": "every growth stage",
        "intro": "Transparent, fixed-scope builds with clear deliverables and zero surprise fees.",
        "items": [
          {
            "tier": "Tier 01",
            "name": "Starter",
            "price": "$299",
            "unit": "One-time",
            "sub": "Essential finance & advisory website, delivered in 5–7 days",
            "popular": false,
            "cta": "Start with Starter",
            "features": [
              {
                "label": "Mobile Responsive",
                "included": true
              },
              {
                "label": "Basic SEO",
                "included": true
              },
              {
                "label": "Up to 5 Core Pages",
                "included": true
              },
              {
                "label": "1 Lead / Inquiry Form",
                "included": true
              },
              {
                "label": "WhatsApp Integration",
                "included": false
              },
              {
                "label": "Security & Backup",
                "included": true
              },
              {
                "label": "1 Revision Round, 7 Days Support",
                "included": true
              }
            ]
          },
          {
            "tier": "Tier 02 · Recommended",
            "name": "Business",
            "price": "$499",
            "unit": "One-time",
            "sub": "Growth finance & advisory website, delivered in 10–14 days",
            "popular": true,
            "cta": "Choose Business",
            "features": [
              {
                "label": "Mobile Responsive",
                "included": true
              },
              {
                "label": "Technical & Local SEO",
                "included": true
              },
              {
                "label": "Up to 15 Core Pages",
                "included": true
              },
              {
                "label": "Multi-Step Inquiry Forms",
                "included": true
              },
              {
                "label": "WhatsApp Integration",
                "included": true
              },
              {
                "label": "Security & Backup",
                "included": true
              },
              {
                "label": "2 Revision Rounds, 15 Days Support",
                "included": true
              }
            ]
          },
          {
            "tier": "Tier 03",
            "name": "Professional",
            "price": "$699",
            "unit": "One-time",
            "sub": "Enterprise finance & advisory build, delivered in 14–21 days",
            "popular": false,
            "cta": "Go Professional",
            "features": [
              {
                "label": "Mobile Responsive",
                "included": true
              },
              {
                "label": "SEO Optimization Plus",
                "included": true
              },
              {
                "label": "30+ Custom Pages",
                "included": true
              },
              {
                "label": "Unlimited Forms & Integrations",
                "included": true
              },
              {
                "label": "WhatsApp Integration",
                "included": true
              },
              {
                "label": "Security & Backup",
                "included": true
              },
              {
                "label": "3 Revision Rounds, 30 Days Support",
                "included": true
              }
            ]
          }
        ]
      },
      {
        "__component": "sections.faq-section",
        "badgeText": "FAQ",
        "heading": "Frequently asked",
        "headingAccent": "questions",
        "items": [
          {
            "question": "Can clients book consultations directly on the website?",
            "answer": "Yes. We integrate consultation request forms and calendar booking links."
          },
          {
            "question": "Can we showcase partner profiles and credentials?",
            "answer": "Yes. We create dedicated leadership and team bio sections with qualifications."
          },
          {
            "question": "Is the website secure for client inquiries?",
            "answer": "Yes. All sites are SSL-encrypted with secure form handling and regular backups."
          }
        ]
      },
      {
        "__component": "sections.svc-cta",
        "pill": "Start Your Build",
        "headingPrefix": "Ready to elevate your",
        "headingSerif": "firm’s online presence?",
        "description1": "Tell us about your practice and goals, and we'll send a tailored plan within one business day.",
        "btn1Label": "Book a Free Consultation",
        "btn1Href": "mailto:sales@walstartechnologies.com",
        "btn2Label": "Compare Packages",
        "btn2Href": "#plans"
      }
    ]
  },
  {
    "title": "Legal Services",
    "slug": "legal-web-solutions",
    "pageType": "service",
    "seoTitle": "Walstar Technologies | Legal Services",
    "seoDescription": "Professional websites for law firms and attorneys featuring practice area pages, attorney profiles, and confidential case evaluations.",
    "sections": [
      {
        "__component": "sections.hero",
        "variant": "compact",
        "chip": "Legal Services",
        "headlinePrefix": "Attract High-Value Cases With an",
        "headlineSerif": "Authoritative",
        "headlineSuffix": "Law Firm Website",
        "description": "Professional websites for law firms and attorneys featuring practice area pages, attorney profiles, and confidential case evaluations.",
        "primaryCtaLabel": "Speak With Our Team",
        "primaryCtaHref": "#contact",
        "secondaryCtaLabel": "View Portfolio",
        "secondaryCtaHref": "#work"
      },
      {
        "__component": "sections.industry-highlights",
        "heroPoints": [
          {
            "text": "Practice Area & Case Pages"
          },
          {
            "text": "Attorney & Partner Profiles"
          },
          {
            "text": "Confidential Consultation Forms"
          },
          {
            "text": "Local Legal SEO Ready"
          }
        ],
        "stats": [
          {
            "index": "01",
            "value": "5–21",
            "unit": "Days",
            "label": "From kickoff to live launch"
          },
          {
            "index": "02",
            "value": "100%",
            "unit": "Private",
            "label": "SSL-secured case intake forms"
          },
          {
            "index": "03",
            "value": "24/7",
            "unit": "Intake",
            "label": "Round-the-clock client inquiries"
          },
          {
            "index": "04",
            "value": "30",
            "unit": "Days",
            "label": "Dedicated post-launch support"
          }
        ],
        "showcasePill": "Legal Services",
        "showcaseHeadingPrefix": "Built for",
        "showcaseHeadingAccent": "High-Conversion",
        "showcaseHeadingSuffix": "Growth",
        "showcaseDescription": "Professional websites for law firms and attorneys featuring practice area pages, attorney profiles, and confidential case evaluations.",
        "showcaseFrameLabel": "Flagship Architecture",
        "showcaseFrameMeta": "01 / Overview",
        "showcaseImageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/bubly-1024x491.png",
        "showcaseSpec1Title": "Secure & Reliable",
        "showcaseSpec1Desc": "Enterprise-grade architecture",
        "showcaseSpec2Title": "Built to Scale",
        "showcaseSpec2Desc": "Fast, mobile-first & SEO-ready"
      },
      {
        "__component": "sections.svc-capabilities",
        "pill": "Capabilities",
        "headingPrefix": "Everything your law firm needs to",
        "headingSerif": "win client trust",
        "description": "Purpose-built legal websites engineered for authority, practice-area visibility, and confidential client intake.",
        "gridColumns": "cols_4",
        "showCardCta": false,
        "collagePrimaryImageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/uven-1024x491.png",
        "collagePrimaryLabel": "Legal Services",
        "collagePrimaryTag": "Experience",
        "collageSecondaryImageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/tumbleweedhouses-1024x491.png",
        "collagePlaqueLabel": "End-to-End Delivery",
        "collagePlaqueText": "Design to deployment, engineered as one cohesive system.",
        "capabilityItems": [
          {
            "title": "Practice Area Pages",
            "description": "Clear, structured pages for each legal specialty and jurisdiction.",
            "icon": "layout"
          },
          {
            "title": "Attorney Bios",
            "description": "Credible profiles highlighting bar admissions, experience, and notable wins.",
            "icon": "bag"
          },
          {
            "title": "Confidential Intake",
            "description": "SSL-encrypted case evaluation forms with clear disclaimer notices.",
            "icon": "shield"
          },
          {
            "title": "Local Legal SEO",
            "description": "Search-ready structure built to rank for local attorney and practice queries.",
            "icon": "boxes"
          }
        ]
      },
      {
        "__component": "sections.svc-challenges",
        "pill": "Challenges & Solutions",
        "headingPrefix": "Built to solve modern",
        "headingSerif": "legal intake bottlenecks",
        "description1": "The three friction points we encounter most often on law firm websites — and how we resolve each one.",
        "challengeItems": [
          {
            "title": "Prospective clients cannot reach you fast",
            "description": "Sticky consultation CTAs, click-to-call, and WhatsApp/callback options.",
            "icon": "Urgency"
          },
          {
            "title": "Outdated design weakens firm credibility",
            "description": "Refined editorial typography, case results, and client testimonials.",
            "icon": "Authority"
          },
          {
            "title": "Practice areas buried in local search",
            "description": "Dedicated, SEO-structured pages for each practice area and office city.",
            "icon": "Visibility"
          }
        ]
      },
      {
        "__component": "sections.industry-portfolio",
        "pill": "Selected Work",
        "headingPrefix": "Our Legal & Professional",
        "headingAccent": "Website Portfolio",
        "intro": "Explore professional service websites we've designed and engineered.",
        "items": [
          {
            "index": "01",
            "title": "Bubly",
            "subtitle": "Digital Flagship",
            "platform": "Custom Web",
            "href": "",
            "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/bubly-1024x491.png"
          },
          {
            "index": "02",
            "title": "UvenGames",
            "subtitle": "Interactive Platform",
            "platform": "Web Portal",
            "href": "",
            "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/uven-1024x491.png"
          },
          {
            "index": "03",
            "title": "Tumbleweed Houses",
            "subtitle": "Brand Experience",
            "platform": "Lead Generation",
            "href": "",
            "imageUrl": "https://walstartechnologies.com/wp-content/uploads/2026/05/tumbleweedhouses-1024x491.png"
          }
        ]
      },
      {
        "__component": "sections.svc-process",
        "pill": "How We Work",
        "headingPrefix": "From firm audit to",
        "headingSerif": "live client intake",
        "description": "Four disciplined stages, one dedicated team, and transparent milestones from day one.",
        "steps": [
          {
            "number": "01",
            "title": "Practice & Market Audit",
            "description": "Map your practice areas, target clients, and intake requirements."
          },
          {
            "number": "02",
            "title": "Authoritative Legal UI",
            "description": "Craft clean, reassuring layouts for attorneys and practice areas."
          },
          {
            "number": "03",
            "title": "Development & Intake Setup",
            "description": "Build fast, secure pages with confidential forms and local SEO."
          },
          {
            "number": "04",
            "title": "Deploy & Support",
            "description": "Launch smoothly with security hardening and ongoing support."
          }
        ]
      },
      {
        "__component": "sections.industry-packages",
        "pill": "Pricing & Packages",
        "headingPrefix": "Packages sized for",
        "headingAccent": "every growth stage",
        "intro": "Transparent, fixed-scope builds with clear deliverables and zero surprise fees.",
        "items": [
          {
            "tier": "Tier 01",
            "name": "Starter",
            "price": "$299",
            "unit": "One-time",
            "sub": "Essential law firm website, delivered in 5–7 days",
            "popular": false,
            "cta": "Start with Starter",
            "features": [
              {
                "label": "Mobile Responsive",
                "included": true
              },
              {
                "label": "Basic SEO",
                "included": true
              },
              {
                "label": "Up to 5 Core Pages",
                "included": true
              },
              {
                "label": "1 Lead / Inquiry Form",
                "included": true
              },
              {
                "label": "WhatsApp Integration",
                "included": false
              },
              {
                "label": "Security & Backup",
                "included": true
              },
              {
                "label": "1 Revision Round, 7 Days Support",
                "included": true
              }
            ]
          },
          {
            "tier": "Tier 02 · Recommended",
            "name": "Business",
            "price": "$499",
            "unit": "One-time",
            "sub": "Growth law firm website, delivered in 10–14 days",
            "popular": true,
            "cta": "Choose Business",
            "features": [
              {
                "label": "Mobile Responsive",
                "included": true
              },
              {
                "label": "Technical & Local SEO",
                "included": true
              },
              {
                "label": "Up to 15 Core Pages",
                "included": true
              },
              {
                "label": "Multi-Step Inquiry Forms",
                "included": true
              },
              {
                "label": "WhatsApp Integration",
                "included": true
              },
              {
                "label": "Security & Backup",
                "included": true
              },
              {
                "label": "2 Revision Rounds, 15 Days Support",
                "included": true
              }
            ]
          },
          {
            "tier": "Tier 03",
            "name": "Professional",
            "price": "$699",
            "unit": "One-time",
            "sub": "Enterprise law firm build, delivered in 14–21 days",
            "popular": false,
            "cta": "Go Professional",
            "features": [
              {
                "label": "Mobile Responsive",
                "included": true
              },
              {
                "label": "SEO Optimization Plus",
                "included": true
              },
              {
                "label": "30+ Custom Pages",
                "included": true
              },
              {
                "label": "Unlimited Forms & Integrations",
                "included": true
              },
              {
                "label": "WhatsApp Integration",
                "included": true
              },
              {
                "label": "Security & Backup",
                "included": true
              },
              {
                "label": "3 Revision Rounds, 30 Days Support",
                "included": true
              }
            ]
          }
        ]
      },
      {
        "__component": "sections.faq-section",
        "badgeText": "FAQ",
        "heading": "Frequently asked",
        "headingAccent": "questions",
        "items": [
          {
            "question": "Can we have dedicated pages for each practice area?",
            "answer": "Yes. We structure individual pages for every practice area to improve clarity and local SEO."
          },
          {
            "question": "Are case evaluation forms secure and mobile-friendly?",
            "answer": "Yes. All forms are SSL-encrypted and optimized for quick submission on mobile."
          },
          {
            "question": "Can we showcase attorney bios and client testimonials?",
            "answer": "Yes. We include structured attorney profile sections and verified client reviews."
          }
        ]
      },
      {
        "__component": "sections.svc-cta",
        "pill": "Start Your Build",
        "headingPrefix": "Ready to grow your",
        "headingSerif": "legal practice online?",
        "description1": "Tell us about your practice areas and goals, and we'll send a tailored plan within one business day.",
        "btn1Label": "Book a Free Consultation",
        "btn1Href": "mailto:sales@walstartechnologies.com",
        "btn2Label": "Compare Packages",
        "btn2Href": "#plans"
      }
    ]
  }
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
