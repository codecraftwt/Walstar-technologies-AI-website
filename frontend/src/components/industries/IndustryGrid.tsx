import {
  cleanPill,
  renderHeadingParts,
  renderTextWithBreaks,
} from '@/components/common/SectionPrimitives';
import { WalstarButton } from '@/components/common/WalstarButton';
import { renderNamedSvgIcon } from '@/components/services/ServiceIcons';

export interface IndustryGridItem {
  slug: string;
  name: string;
  tagline?: string;
  description: string;
  href: string;
  imageUrl?: string;
  iconUrl?: string;
  ctaLabel?: string;
}

export const ALL_INDUSTRIES: IndustryGridItem[] = [
  {
    slug: 'doctors-and-hospitals-websites',
    name: 'Healthcare & Medical',
    tagline: 'Doctors, Clinics & Hospitals',
    description:
      'Secure, fast websites for doctors, clinics, and hospitals with online appointment booking, doctor profiles, and local medical SEO.',
    href: '/doctors-and-hospitals-websites',
    imageUrl: '/images/contact-hero-building.jpg',
  },
  {
    slug: 'ecommerce-retail',
    name: 'eCommerce & Retail',
    tagline: 'Online Stores & Brands',
    description:
      'Custom-built WooCommerce and Shopify storefronts designed for seamless mobile shopping, secure payments, and higher conversions.',
    href: '/ecommerce-retail',
    imageUrl: 'https://walstartechnologies.com/wp-content/uploads/2026/05/bubly-1024x491.png',
  },
  {
    slug: 'hospitality-and-travel-web-solution',
    name: 'Hospitality & Travel',
    tagline: 'Hotels, Resorts & Tour Operators',
    description:
      'Conversion-focused travel websites with destination pages, tour package itineraries, booking forms, and WhatsApp integration.',
    href: '/hospitality-and-travel-web-solution',
    imageUrl: 'https://walstartechnologies.com/wp-content/uploads/2026/05/bloomfieldbali-1024x491.png',
  },
  {
    slug: 'fashion-ecommerce',
    name: 'Fashion & Apparel',
    tagline: 'Lookbooks & D2C Storefronts',
    description:
      'Editorial-grade fashion and apparel websites built for visual storytelling, size guides, fast mobile checkout, and brand loyalty.',
    href: '/shopify-websites-for-fashion-and-clothing-brands',
    imageUrl: '/images/contact-hero-building.jpg',
  },
  {
    slug: 'logistics-transportation',
    name: 'Logistics & Transportation',
    tagline: 'Fleet, Freight & Supply Chain',
    description:
      'Modern B2B logistics websites with shipment tracking portals, quote request workflows, and service coverage directories.',
    href: '/logistic-and-transportation',
    imageUrl: '/images/contact-hero-building.jpg',
  },
  {
    slug: 'education-elearning',
    name: 'Education & E-Learning',
    tagline: 'Schools, EdTech & Courses',
    description:
      'Engaging websites and LMS portals for schools, universities, coaching institutes, and online course creators.',
    href: '/education-web-solution',
    imageUrl: '/images/contact-hero-building.jpg',
  },
  {
    slug: 'real-estate',
    name: 'Real Estate & Property',
    tagline: 'Developers, Brokers & Listings',
    description:
      'High-converting property showcase websites with interactive listings, floor plans, virtual tour embeds, and lead capture.',
    href: '/real-estate',
    imageUrl: '/images/contact-hero-building.jpg',
  },
  {
    slug: 'saas-technology',
    name: 'SaaS & Technology',
    tagline: 'Software & AI Products',
    description:
      'Clean, high-velocity marketing sites and product portals built to explain complex software, drive demos, and convert trials.',
    href: '/saas-technology',
    imageUrl: '/images/contact-hero-building.jpg',
  },
  {
    slug: 'manufacturing-industry',
    name: 'Manufacturing & Industrial',
    tagline: 'B2B Catalogs & RFQ Portals',
    description:
      'Structured B2B industrial websites with product specification sheets, distributor portals, and streamlined RFQ workflows.',
    href: '/manufacturing-industry',
    imageUrl: '/images/contact-hero-building.jpg',
  },
  {
    slug: 'finance-business-services',
    name: 'Finance & Business Services',
    tagline: 'Advisory, Accounting & FinTech',
    description:
      'Trust-building websites for financial advisors, accounting firms, and consulting practices with secure client intake.',
    href: '/finance-business-services',
    imageUrl: '/images/contact-hero-building.jpg',
  },
  {
    slug: 'legal-services',
    name: 'Legal Services',
    tagline: 'Law Firms & Attorneys',
    description:
      'Authoritative websites for law firms and legal practices featuring practice areas, attorney bios, and confidential consultation forms.',
    href: '/legal-web-solutions',
    imageUrl: '/images/contact-hero-building.jpg',
  },
  {
    slug: 'startups-and-smes',
    name: 'Startups & SMEs',
    tagline: 'MVPs, Growth & Digital Launchpads',
    description:
      'Agile, scalable websites and web applications built to help startups and growing businesses launch faster, validate ideas, and convert early adopters.',
    href: '/startups-and-smes',
    imageUrl: '/images/contact-hero-building.jpg',
  },
];

export function IndustryGrid({
  industries = ALL_INDUSTRIES,
  pill = 'INDUSTRIES',
  headingPrefix = 'Industries We ',
  headingSerif = 'Serve',
  description = 'Discover tailored web, eCommerce, and digital solutions built for the specific workflows and growth goals of your industry.',
}: {
  industries?: IndustryGridItem[];
  pill?: string;
  headingPrefix?: string;
  headingSerif?: string;
  description?: string;
}) {
  return (
    <section className="w-full bg-[#F3F4F6] py-6 sm:py-14">
      <div className="section-container-80">
        <header className="mb-6 flex flex-col items-center text-center">
          <span className="section-pill">{cleanPill(pill) || 'INDUSTRIES'}</span>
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
          {industries.map((item, idx) => {
            const titleText = item.tagline ? `${item.name} – ${item.tagline}` : item.name;
            return (
              <article
                key={item.slug}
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
                  {item.iconUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={item.iconUrl}
                      alt=""
                      className="h-6 w-6 object-contain brightness-0 invert transition-all duration-400 group-focus-within:brightness-100 group-focus-within:invert-0 group-hover:brightness-100 group-hover:invert-0"
                    />
                  ) : (
                    renderNamedSvgIcon(undefined, idx, item.name)
                  )}
                </div>

                <h3 className="relative z-10 mt-[22px] mb-[10px] font-[var(--font-body)] text-[19px] font-medium leading-[1.35] text-[#0b1d36] transition-colors duration-400 group-focus-within:text-white group-hover:text-white motion-reduce:transition-none sm:text-[21px]">
                  {titleText}
                </h3>

                <p className="relative z-10 m-0 font-[var(--font-body)] text-[13px] leading-[21px] text-[#5d6478] transition-colors duration-400 group-focus-within:text-white group-hover:text-white motion-reduce:transition-none">
                  {renderTextWithBreaks(item.description)}
                </p>

                <WalstarButton
                  variant="orange"
                  href={item.href}
                  arrowWidth={16}
                  arrowHeight={16}
                  arrowStrokeWidth={1.6}
                  className="!static relative z-10 mt-[18px] !min-h-0 !min-w-0 self-start !px-[18px] !py-3 !text-[13px] !font-medium !text-white after:absolute after:inset-0 after:rounded-[inherit] after:content-[''] sm:!px-[22px] sm:!py-[14px] sm:!text-[14px] [&_.walstar-btn-label]:!text-[13px] [&_.walstar-btn-label]:!font-medium [&_.walstar-btn-label]:!text-white sm:[&_.walstar-btn-label]:!text-[14px] group-focus-within:[&_.walstar-btn-arrow]:![transform:rotate(0deg)_translateX(3px)] group-hover:[&_.walstar-btn-arrow]:![transform:rotate(0deg)_translateX(3px)] motion-reduce:[&_.walstar-btn-arrow]:!transition-none"
                >
                  {item.ctaLabel?.trim() || 'Explore Solutions'}
                </WalstarButton>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
