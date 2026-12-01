import {
  cleanPill,
  renderHeadingParts,
  renderTextWithBreaks,
} from '@/components/common/SectionPrimitives';
import { WalstarButton } from '@/components/common/WalstarButton';
import { renderNamedSvgIcon } from '@/components/services/ServiceIcons';
import type { SvcCapabilitiesSection, SvcCapabilityItem } from '@/types/strapi';

function AiCapabilityCard({
  item,
  index,
  totalCount,
}: {
  item: SvcCapabilityItem;
  index: number;
  totalCount: number;
}) {
  const hasCta = Boolean(item.ctaLabel || item.isDark);
  const isWideCta =
    hasCta &&
    (totalCount === 11 || item.title.toLowerCase().includes('accelerate your digital growth'));

  if (hasCta) {
    return (
      <article
        className={`flex min-h-[260px] flex-col items-start justify-center rounded-[20px] bg-[#E8F2FC] p-7 text-[#001930] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_14px_28px_rgba(0,0,0,0.16)] ${
          isWideCta ? 'sm:col-span-2' : ''
        }`}
      >
        <h3 className="mb-3 text-[20px] font-semibold leading-[1.3] tracking-[-0.01em] text-[#001930] lg:text-[22px]">
          {renderTextWithBreaks(item.title)}
        </h3>
        {item.description ? (
          <p className="mb-5 text-[13.5px] leading-[1.55] text-[#495B70]">
            {renderTextWithBreaks(item.description)}
          </p>
        ) : null}
        <WalstarButton variant="orange" href={item.ctaHref || '#contact-form'}>
          {item.ctaLabel || (isWideCta ? 'Get Started ↗' : 'Discuss Your Project ↗')}
        </WalstarButton>
      </article>
    );
  }

  return (
    <article className="flex min-h-[260px] flex-col items-start justify-start rounded-[20px] bg-[#E8F2FC] p-7 text-[#001930] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_14px_28px_rgba(0,0,0,0.16)]">
      <span
        className="mb-5 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#001930] text-white [&>svg]:h-[22px] [&>svg]:w-[22px] [&>svg]:stroke-white"
        aria-hidden="true"
      >
        {renderNamedSvgIcon(item.icon, index, item.title)}
      </span>
      <h3 className="mb-3 text-[18px] font-semibold leading-[1.28] tracking-[-0.01em] text-[#001930] lg:text-[20px]">
        {renderTextWithBreaks(item.title)}
      </h3>
      {item.description ? (
        <p className="text-[13.5px] leading-[1.55] text-[#495B70]">
          {renderTextWithBreaks(item.description)}
        </p>
      ) : null}
    </article>
  );
}

/**
 * Tailwind-styled Capabilities grid section for the AI Solutions screen.
 */
export function AiCapabilitiesSection({ section }: { section: SvcCapabilitiesSection }) {
  const incomingItems = section.capabilityItems ?? [];
  const pillText = cleanPill(section.pill) || 'Capabilities';
  const prefix = section.headingPrefix?.trim() || 'What we';
  const serif = section.headingSerif?.trim() || 'Build';
  const suffix = section.headingSuffix?.trim() || '';

  return (
    <section className="my-8 w-full md:my-12" aria-label={pillText}>
      <div className="section-container-90 rounded-[20px] bg-[#001930] px-5 py-14 text-white sm:px-8 md:rounded-[28px] lg:px-11 lg:py-20">
        <div className="mb-10 flex flex-col items-center text-center md:mb-12">
          <span className="section-pill">{pillText}</span>
          <h2 className="font-[Urbanist,Poppins,system-ui,sans-serif] text-[clamp(28px,2.7vw,44px)] font-semibold leading-[1.2] tracking-[-0.015em] text-white [&_.serif]:font-[Georgia,'Instrument_Serif',serif] [&_.serif]:font-normal [&_.serif]:italic [&_.serif]:text-[#2f80ff]">
            {renderHeadingParts(prefix, serif, suffix)}
          </h2>
          {section.description ? (
            <p className="mx-auto mt-4 max-w-[840px] text-center text-[14px] leading-relaxed text-[#cbd5e1] md:text-[15px]">
              {renderTextWithBreaks(section.description)}
            </p>
          ) : null}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {incomingItems.map((item, idx) => (
            <AiCapabilityCard
              key={`${item.title}-${item.id ?? idx}`}
              item={item}
              index={idx}
              totalCount={incomingItems.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
