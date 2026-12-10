import {
  cleanPill,
  renderHeadingParts,
  renderTextWithBreaks,
} from '@/components/common/SectionPrimitives';
import { WalstarButton } from '@/components/common/WalstarButton';
import { renderNamedSvgIcon } from '@/components/services/ServiceIcons';
import { getStrapiMediaUrl } from '@/lib/strapi';
import type { CaseStudyItem } from '@/types/strapi';

export interface CaseStudyGridEntry {
  slug: string;
  title: string;
  category: string;
  description: string;
  imageUrl?: string;
}

export const DEFAULT_CASE_STUDY_GRID_ITEMS: CaseStudyGridEntry[] = [
  {
    slug: 'rapid-recovery-clinic',
    title: 'Rapid Recovery Clinic – Local Growth Campaign',
    category: 'SEO • Local SEO • GMB',
    description:
      'Dominating Google Maps and local search for a physiotherapy and recovery clinic across multiple Australian locations.',
  },
  {
    slug: 'steadfast-golf',
    title: 'Steadfast Golf',
    category: 'Shopify • E-Commerce • UI/UX',
    description:
      'High-performing Shopify e-commerce experience built for a modern golf equipment and lifestyle brand.',
  },
  {
    slug: 'terra-bella-flowers',
    title: 'Terra Bella Flowers',
    category: 'Shopify • E-Commerce • SEO',
    description:
      'Elevated online floral storefront with streamlined ordering, visual storytelling, and local search visibility.',
  },
  {
    slug: 'mirai-clinical-organic-growth',
    title: 'Mirai Clinical Organic Growth',
    category: 'SEO • Organic Growth • Content',
    description:
      'Organic search and content strategy driving qualified traffic and sustainable growth for a clinical skincare brand.',
  },
  {
    slug: 'jockey-australia-e-commerce-website-revamp-mothers-day-campaign',
    title: "Jockey Australia – Mother's Day Campaign",
    category: 'E-Commerce Revamp • Campaign • UI/UX',
    description:
      'E-commerce website revamp and seasonal campaign experience tailored for high-traffic retail conversion.',
  },
  {
    slug: 'building-a-high-conversion-patient-financing-website-for-ophthalmology',
    title: 'Patient Capital – Ophthalmology Financing',
    category: 'Web Development • Conversion Optimization',
    description:
      'High-conversion patient financing platform designed to simplify medical payment workflows for ophthalmology clinics.',
  },
  {
    slug: 'fred-ai-ai-strategy-automation-website',
    title: 'Fred.ai – AI Strategy & Automation',
    category: 'Web Design • AI Strategy • Development',
    description:
      'Modern digital presence for an AI strategy and automation consultancy showcasing intelligent business workflows.',
  },
  {
    slug: 'building-a-high-converting-shopify-store-for-a-fast-growing-wellness-brand',
    title: 'AlcoEaze – Wellness Shopify Store',
    category: 'Shopify • CRO • E-Commerce',
    description:
      'High-converting Shopify storefront engineered for a fast-growing health and wellness brand.',
  },
  {
    slug: 'elevating-a-premium-activewear-brand-through-modern-e-commerce-experiences',
    title: 'NAMA – Premium Activewear',
    category: 'Shopify • UI/UX • E-Commerce',
    description:
      'Modern e-commerce experience elevating a premium activewear brand with refined visuals and smooth checkout.',
  },
  {
    slug: 'building-a-luxury-shopify-experience-for-a-global-fashion-brand',
    title: 'Ever by X – Luxury Fashion',
    category: 'Shopify Plus • Custom Theme • UI/UX',
    description:
      'Luxury Shopify experience crafted for a global fashion brand with editorial lookbooks and bespoke interactions.',
  },
  {
    slug: 'building-a-premium-e-commerce-experience-for-a-modern-wellness-brand',
    title: 'AGE Defy – Modern Wellness',
    category: 'Shopify • E-Commerce • Branding',
    description:
      'Premium e-commerce storefront designed to communicate trust, science, and longevity for a modern wellness brand.',
  },
  {
    slug: 'building-a-premium-brand-presence-for-a-global-creative-agency',
    title: 'Macwell – Global Creative Agency',
    category: 'Web Design • WordPress • Performance',
    description:
      'Bold, high-performance brand presence built for a global creative agency to showcase its portfolio and services.',
  },
  {
    slug: 'itinerary-insiders-travel-planning-itinerary-website',
    title: 'Itinerary Insiders – Travel Planning',
    category: 'Web Development • UI/UX • CMS',
    description:
      'Interactive travel planning and itinerary website connecting travelers with curated destination guides.',
  },
  {
    slug: 'onhand-solution-business-digitalization-website',
    title: 'Onhand Solution – Business Digitalization',
    category: 'Web Development • Digitalization',
    description:
      'Streamlined corporate website highlighting digital transformation and operational efficiency solutions.',
  },
  {
    slug: 'building-a-modern-e-commerce-experience-for-modular-storage-solutions',
    title: 'Ezyrack – Modular Storage Solutions',
    category: 'Shopify • E-Commerce • UI/UX',
    description:
      'Modern e-commerce platform for modular storage systems with clear product configuration and fast performance.',
  },
  {
    slug: 'siro-strategic-growth-advisory-website',
    title: 'SIRO – Strategic Growth Advisory',
    category: 'Web Design • Strategy • Development',
    description:
      'Executive-ready advisory website built to position SIRO as a trusted partner for strategic business growth.',
  },
  {
    slug: 'ai-fitness-coaching-platform-transforming-personal-training-with-smart-technology',
    title: 'AI Fitness Coaching Platform',
    category: 'Web Platform • AI Integration • UI/UX',
    description:
      'Smart fitness coaching platform transforming personal training with AI-driven insights and workout tracking.',
  },
  {
    slug: 'fast-website-delivery-building-online-presence-for-family-business',
    title: 'Konduskar Kia – Automotive Presence',
    category: 'Web Development • Fast Delivery',
    description:
      'Rapidly delivered automotive dealership website establishing a strong local digital presence.',
  },
  {
    slug: 'top-tutors-connect',
    title: 'Top Tutors For Us',
    category: 'Web Platform • Marketplace • UI/UX',
    description:
      'EdTech tutoring marketplace connecting students with qualified educators through an intuitive booking flow.',
  },
  {
    slug: 'ecostravel-blog-website',
    title: 'EcosTravel – Travel & Media',
    category: 'WordPress • Blog • SEO',
    description:
      'Content-rich eco-travel blog and media platform optimized for organic discovery and reader engagement.',
  },
  {
    slug: 'roverdent',
    title: 'RoverDent – Pet Dental Care',
    category: 'Web Development • E-Commerce',
    description:
      'Dedicated pet dental care storefront built for clarity, trust, and effortless online purchasing.',
  },
];

export function CaseStudyGrid({
  caseStudies,
  pill = 'CASE STUDIES',
  headingPrefix = 'Explore Our ',
  headingSerif = 'Client Success Stories',
  description = 'Discover how Walstar Technologies partners with brands worldwide to build high-performing websites, scalable e-commerce stores, and measurable growth campaigns.',
}: {
  caseStudies?: CaseStudyItem[];
  pill?: string;
  headingPrefix?: string;
  headingSerif?: string;
  description?: string;
}) {
  const items: CaseStudyGridEntry[] =
    caseStudies && caseStudies.length > 0
      ? caseStudies.map((cs) => ({
          slug: cs.slug,
          title: cs.title,
          category: cs.category,
          description: cs.summary || '',
          imageUrl: getStrapiMediaUrl(cs.coverImage?.url) || undefined,
        }))
      : DEFAULT_CASE_STUDY_GRID_ITEMS;

  return (
    <section className="w-full bg-[#f5f6f8] py-6 sm:py-14">
      <div className="section-container-80">
        <header className="mb-6 flex flex-col items-center text-center">
          <span className="section-pill">{cleanPill(pill) || 'CASE STUDIES'}</span>
          <h2 className="section-heading mt-2 text-center">
            {renderHeadingParts(headingPrefix, headingSerif)}
          </h2>
          {description ? (
            <p className="section-description mt-2 max-w-[680px] text-center">
              {renderTextWithBreaks(description)}
            </p>
          ) : null}
        </header>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {items.map((item, idx) => {
            const href = `/case-studies/${item.slug}`;

            return (
              <article
                key={`${item.slug}-${idx}`}
                className="group relative flex min-h-[220px] flex-col items-start overflow-hidden rounded-[22px] bg-[#edf6ff] p-6 shadow-[0_8px_24px_rgba(0,25,48,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_rgba(0,25,48,0.14)] sm:min-h-[260px] sm:p-8"
              >
                <div
                  className="pointer-events-none absolute inset-0 scale-105 bg-cover bg-center opacity-0 transition-[opacity,transform] duration-[450ms] ease-out group-focus-within:scale-100 group-focus-within:opacity-100 group-hover:scale-100 group-hover:opacity-100 motion-reduce:transform-none motion-reduce:transition-none"
                  style={{
                    backgroundImage: item.imageUrl
                      ? `linear-gradient(180deg, rgba(0, 26, 51, 0.55), rgba(0, 26, 51, 0.88)), url('${item.imageUrl}')`
                      : 'linear-gradient(180deg, rgba(0, 26, 51, 0.55), rgba(0, 26, 51, 0.88)), radial-gradient(circle at 80% 28%, rgba(59, 158, 255, 0.38), transparent 46%), linear-gradient(135deg, #0b2b52, #001a33)',
                  }}
                  aria-hidden="true"
                />

                <div
                  className="relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#001a33] text-white transition-colors duration-400 group-focus-within:bg-white group-focus-within:text-[#001a33] group-hover:bg-white group-hover:text-[#001a33] motion-reduce:transition-none [&>svg]:h-6 [&>svg]:w-6"
                  aria-hidden="true"
                >
                  {renderNamedSvgIcon(undefined, idx, item.title)}
                </div>

                <h3 className="relative z-10 mt-[22px] mb-[6px] font-[var(--font-body)] text-[19px] font-medium leading-[1.35] text-[#0b1d36] transition-colors duration-400 group-focus-within:text-white group-hover:text-white motion-reduce:transition-none sm:text-[21px]">
                  {item.title}
                </h3>

                {item.category ? (
                  <p className="relative z-10 mb-[8px] text-[11px] font-semibold uppercase tracking-wider text-[#41A3FF] transition-colors duration-400 group-focus-within:text-[#93c5fd] group-hover:text-[#93c5fd]">
                    {item.category}
                  </p>
                ) : null}

                {item.description ? (
                  <p className="relative z-10 m-0 font-[var(--font-body)] text-[13px] leading-[21px] text-[#5d6478] transition-colors duration-400 group-focus-within:text-white group-hover:text-white motion-reduce:transition-none">
                    {renderTextWithBreaks(item.description)}
                  </p>
                ) : null}

                <WalstarButton
                  variant="orange"
                  href={href}
                  arrowWidth={16}
                  arrowHeight={16}
                  arrowStrokeWidth={1.6}
                  className="!static relative z-10 mt-[18px] !min-h-0 !min-w-0 self-start !px-[18px] !py-3 !text-[13px] !font-medium !text-white after:absolute after:inset-0 after:rounded-[inherit] after:content-[''] sm:!px-[22px] sm:!py-[14px] sm:!text-[14px] [&_.walstar-btn-label]:!text-[13px] [&_.walstar-btn-label]:!font-medium [&_.walstar-btn-label]:!text-white sm:[&_.walstar-btn-label]:!text-[14px] group-focus-within:[&_.walstar-btn-arrow]:![transform:rotate(0deg)_translateX(3px)] group-hover:[&_.walstar-btn-arrow]:![transform:rotate(0deg)_translateX(3px)] motion-reduce:[&_.walstar-btn-arrow]:!transition-none"
                >
                  Read case study
                </WalstarButton>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
