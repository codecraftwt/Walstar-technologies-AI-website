import {
  cleanPill,
  renderHeadingParts,
  renderTextWithBreaks,
} from '@/components/common/SectionPrimitives';
import type { SvcProcessSection } from '@/types/strapi';

export interface ProcessGridDefaults {
  pill?: string;
  headingPrefix?: string;
  headingSerif?: string;
  headingSuffix?: string;
}

const STEP_ALIGN_CLASS: Record<'left' | 'center' | 'right', string> = {
  left: 'items-start text-left',
  center: 'items-center text-center',
  right: 'items-end text-right',
};

/**
 * Reusable Tailwind-styled 3-column Process Grid section inside a rounded sky-blue panel.
 */
export function ProcessGridSection({
  section,
  defaults,
}: {
  section: SvcProcessSection;
  defaults?: ProcessGridDefaults;
}) {
  const steps = section.steps ?? [];
  const pillText = cleanPill(section.pill) || defaults?.pill || 'Process';

  const prefix = section.headingPrefix?.trim()
    ? section.headingPrefix
    : defaults?.headingPrefix || 'Our Custom Software\n';
  const serif = section.headingSerif?.trim()
    ? section.headingSerif
    : defaults?.headingSerif || 'Development Process';
  const suffix = section.headingSuffix?.trim()
    ? section.headingSuffix
    : defaults?.headingSuffix;

  return (
    <section className="w-full bg-[#F3F4F6] py-5 md:py-9">
      <div className="section-container-90 rounded-[28px] bg-[#DCEEFF] py-14 md:rounded-[44px] md:py-[72px]">
        <div className="section-container-80">
          <header className="flex flex-col items-center text-center">
            <p className="section-pill">{pillText}</p>
            <h2 className="section-heading mt-2 text-center">
              {renderHeadingParts(prefix, serif, suffix)}
            </h2>
            {section.description ? (
              <p className="section-description mt-3 max-w-2xl text-center">
                {renderTextWithBreaks(section.description)}
              </p>
            ) : null}
          </header>

          {steps.length > 0 ? (
            <div className="mt-9 grid grid-cols-1 gap-[19px] sm:grid-cols-2 lg:grid-cols-3">
              {steps.map((step, idx) => {
                const alignClass =
                  STEP_ALIGN_CLASS[step.contentAlignment || 'left'];
                return (
                  <article
                    key={`${step.number}-${step.id ?? idx}`}
                    className={`flex min-h-[241px] flex-col rounded-[16px] bg-white px-6 py-7 shadow-[0_4px_14px_rgba(0,25,48,0.03)] transition-all duration-200 hover:-translate-y-[3px] hover:shadow-[0_10px_24px_rgba(0,25,48,0.08)] md:px-[34px] md:py-8 ${alignClass}`}
                  >
                    <p className="mb-[18px] font-[var(--font-accent)] text-[40px] font-normal italic leading-none text-[#e8700a]">
                      {step.number}
                    </p>
                    <h3 className="mb-2.5 font-[var(--font-heading)] text-[18px] font-medium leading-[25px] text-[#0b1d36]">
                      {renderTextWithBreaks(step.title)}
                    </h3>
                    {step.description ? (
                      <p className="m-0 font-[var(--font-body)] text-[13px] leading-[20px] text-[#5d6478]">
                        {renderTextWithBreaks(step.description)}
                      </p>
                    ) : null}
                  </article>
                );
              })}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
