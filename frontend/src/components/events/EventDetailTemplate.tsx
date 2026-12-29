import { HeroBlock } from '@/components/common/HeroBlock';
import { WalstarTopbar } from '@/components/common/WalstarBranding';
import { WalstarButton } from '@/components/common/WalstarButton';
import { WalstarFooter } from '@/components/layout/WalstarFooter';
import type {
  FooterData,
  HeroSection,
  NavbarData,
  ProductItem,
  ServiceItem,
  SiteSetting,
} from '@/types/strapi';
import type { EventDetailData } from './events-data';

interface EventDetailTemplateProps {
  event: EventDetailData;
  navbar?: NavbarData | null;
  siteSetting: SiteSetting;
  footer?: FooterData | null;
  services?: ServiceItem[];
  products?: ProductItem[];
}

export function EventDetailTemplate({
  event,
  navbar,
  siteSetting,
  footer,
  services,
  products,
}: EventDetailTemplateProps) {
  const titleParts = event.title.split('|');
  const headlinePrefix =
    titleParts.length > 1 ? `${titleParts[0].trim()} | ` : '';
  const headlineSerif =
    titleParts.length > 1 ? titleParts.slice(1).join('|').trim() : event.title;

  const heroSection: HeroSection = {
    id: 0,
    __component: 'sections.hero',
    variant: 'compact',
    chip: event.category,
    headlinePrefix,
    headlineSerif,
    description: event.shortDescription,
    backgroundImage: {
      id: 0,
      url: event.imageUrl || '/images/contact-hero-building.jpg',
      alternativeText: event.title,
    },
  };

  return (
    <>
      <WalstarTopbar siteSetting={siteSetting} />
      <HeroBlock
        section={heroSection}
        navbar={navbar}
        siteSetting={siteSetting}
        includeNavbar={true}
        currentPath={`/event/${event.slug}`}
        pageType="about"
        services={services}
        products={products}
      />

      <main className="w-full bg-[#F3F4F6] py-6 sm:py-10">
        <div className="section-container-80">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Main Content */}
            <div className="space-y-6 lg:col-span-8">
              <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-sm sm:p-6">
                <div className="aspect-[16/9] w-full overflow-hidden rounded-xl bg-[#F3F4F6]">
                  <img
                    src={event.imageUrl || '/images/contact-hero-building.jpg'}
                    alt={event.title}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full bg-[#E5EFF8] px-3.5 py-1 text-xs font-medium text-[#1E3A5F]">
                    {event.date}
                  </span>
                  <span className="rounded-full bg-[#E5EFF8] px-3.5 py-1 text-xs font-medium text-[#1E3A5F]">
                    {event.time}
                  </span>
                  <span className="rounded-full bg-[#E5EFF8] px-3.5 py-1 text-xs font-medium text-[#1E3A5F]">
                    {event.mode}
                  </span>
                  <span className="rounded-full bg-[#E5EFF8] px-3.5 py-1 text-xs font-medium text-[#1E3A5F]">
                    {event.language}
                  </span>
                </div>

                <h1 className="section-heading mt-5 text-md font-semibold sm:text-3xl">
                  {headlinePrefix}
                  {headlineSerif ? (
                    <span className="font-serif italic text-[#0A76E8]">
                      {headlineSerif}
                    </span>
                  ) : null}
                </h1>

                <div className="mt-4 space-y-4 text-base leading-relaxed text-[#374151]">
                  {event.paragraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>

                {event.highlights.length > 0 && (
                  <div className="mt-8 border-t border-[#E5E7EB] pt-6">
                    <h2 className="text-lg font-semibold text-[#111827]">
                      Key Highlights & Takeaways
                    </h2>
                    <ul className="mt-4 space-y-3">
                      {event.highlights.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-3 text-sm leading-relaxed text-[#374151] sm:text-base"
                        >
                          <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#0A76E8]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {event.sections && event.sections.length > 0 && (
                  <div className="mt-8 space-y-6 border-t border-[#E5E7EB] pt-6">
                    {event.sections.map((sec, sIdx) => (
                      <div key={sIdx}>
                        <h2 className="text-lg font-semibold text-[#111827]">
                          {sec.heading}
                        </h2>
                        {sec.body && (
                          <p className="mt-2 text-sm leading-relaxed text-[#374151] sm:text-base">
                            {sec.body}
                          </p>
                        )}
                        {sec.items && sec.items.length > 0 && (
                          <ul className="mt-3 space-y-2.5">
                            {sec.items.map((item, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-3 text-sm leading-relaxed text-[#374151] sm:text-base"
                              >
                                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#0A76E8]" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {event.closingNote && (
                  <div className="mt-8 rounded-xl bg-[#E5EFF8] px-5 py-4 text-sm font-semibold text-[#143B5F] sm:text-base">
                    {event.closingNote}
                  </div>
                )}
              </div>
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-4">
              <div className="sticky top-24 overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white text-[#111827] shadow-sm">
                <div className="border-b border-[#E5E7EB] bg-gradient-to-r from-[#E5EFF8] to-[#F8FAFC] px-6 py-5">
                  <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#0A76E8] shadow-xs">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#0A76E8]" />
                    {event.category}
                  </span>
                  <h2 className="mt-3 text-xl font-semibold text-[#111827]">
                    Event Details
                  </h2>
                </div>

                <div className="p-6">
                  <dl className="space-y-3.5 text-sm">
                    <div className="flex items-center justify-between gap-4 border-b border-[#F3F4F6] pb-3">
                      <dt className="text-[#6B7280]">Date</dt>
                      <dd className="font-semibold text-[#111827]">{event.date}</dd>
                    </div>
                    <div className="flex items-center justify-between gap-4 border-b border-[#F3F4F6] pb-3">
                      <dt className="text-[#6B7280]">Time</dt>
                      <dd className="font-semibold text-[#111827]">{event.time}</dd>
                    </div>
                    <div className="flex items-center justify-between gap-4 border-b border-[#F3F4F6] pb-3">
                      <dt className="text-[#6B7280]">Mode</dt>
                      <dd className="font-semibold text-[#111827]">{event.mode}</dd>
                    </div>
                    <div className="flex items-center justify-between gap-4 pb-1">
                      <dt className="text-[#6B7280]">Language</dt>
                      <dd className="font-semibold text-[#111827]">{event.language}</dd>
                    </div>
                  </dl>

                  <div className="mt-6">
                    <WalstarButton
                      href={event.ctaHref || '/contact'}
                      variant="blue"
                      className="w-full justify-center"
                    >
                      {event.ctaLabel || 'Register / Contact Us'}
                    </WalstarButton>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>

      <WalstarFooter footer={footer} siteSetting={siteSetting} />
    </>
  );
}
