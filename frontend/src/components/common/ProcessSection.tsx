import {
  cleanPill,
  renderHeadingParts,
  renderMultilineText,
} from '@/components/common/SectionPrimitives';
import type { SvcProcessSection } from '@/types/strapi';

const STEP_CARD_ALIGN_CLASS: Record<'left' | 'center' | 'right', string> = {
  left: 'items-start text-left',
  center: 'items-center text-center',
  right: 'items-end text-right',
};

/**
 * Reusable Tailwind-styled 5-step Process timeline section for service and landing pages.
 */
export function ProcessSection({ section }: { section: SvcProcessSection }) {
  const steps = section.steps ?? [];
  const pillText = cleanPill(section.pill) || 'How we work';

  return (
    <section className="w-full bg-[#DDEFFF] py-6 md:py-12">
      <div className="section-container-80">
        <div className="mb-6 flex flex-col items-center text-center md:mb-14">
          <span className="section-pill">{pillText}</span>
          <h2 className="section-heading text-center">
            {renderHeadingParts(
              section.headingPrefix?.trim()
                ? section.headingPrefix
                : 'Our AI Development &',
              section.headingSerif?.trim()
                ? section.headingSerif
                : '\nAutomation Process',
              section.headingSuffix
            )}
          </h2>
          {section.description ? (
            <p className="section-description mt-3 max-w-2xl text-center">
              {renderMultilineText(section.description)}
            </p>
          ) : null}
        </div>

        {steps.length > 0 ? (
          <div className="relative grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <svg
              className="pointer-events-none absolute left-[10%] top-[25.5px] hidden h-[2px] w-[80%] lg:block"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <line
                x1="0"
                y1="1"
                x2="100%"
                y2="1"
                stroke="#41A3FF"
                strokeWidth="1"
                strokeDasharray="4 4"
              />
            </svg>
            {steps.map((step, idx) => {
              const alignClass =
                STEP_CARD_ALIGN_CLASS[step.contentAlignment || 'center'];
              return (
                <div
                  key={`${step.number}-${step.id ?? idx}`}
                  className="group relative flex h-full flex-col items-center text-center"
                >
                  <b className="relative z-10 mb-6 grid h-[52px] w-[52px] shrink-0 place-items-center rounded-full bg-[#2B92F3] text-[17px] font-semibold text-white transition-all duration-300 group-hover:-translate-y-0.5 group-hover:scale-105 group-hover:bg-[#e96d01] group-hover:shadow-[0_6px_14px_rgba(233,109,1,0.28)]">
                    {step.number}
                  </b>
                  <div
                    className={`flex h-full w-full flex-col justify-start gap-2 rounded-2xl border border-[#D2D2D2] bg-white px-4 py-7 shadow-[0_4px_14px_rgba(0,25,48,0.03)] transition-all duration-300 group-hover:-translate-y-1.5 group-hover:border-[#B8D5FA] group-hover:shadow-[0_16px_32px_rgba(0,25,48,0.1)] md:min-h-[260px] ${alignClass}`}
                  >
                    <h4 className="text-[18px] font-medium leading-snug text-[#001930]">
                      {step.title}
                    </h4>
                    {step.description ? (
                      <p className="text-[13.5px] leading-relaxed text-[#666666]">
                        {renderMultilineText(step.description)}
                      </p>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        ) : null}
      </div>
    </section>
  );
}
