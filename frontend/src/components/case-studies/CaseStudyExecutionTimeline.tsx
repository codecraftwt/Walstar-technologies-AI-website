import { cleanPill, renderHeadingParts } from '@/components/common/SectionPrimitives';

export interface ExecutionStep {
  number: string;
  title: string;
  description: string;
}

export function CaseStudyExecutionTimeline({
  pill = 'STRATEGY',
  headingPrefix = "Built Around Google's\nLocal ",
  headingSerif = 'Ranking Factors',
  steps,
}: {
  pill?: string;
  headingPrefix?: string;
  headingSerif?: string;
  steps: ExecutionStep[];
}) {
  return (
    <section className="w-full bg-[#001930] py-14 text-white sm:py-20">
      <div className="section-container-80">
        <header className="mb-10 max-w-2xl">
          <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#7cc4ff]">
            {cleanPill(pill)}
          </span>
          <h2 className="mt-4 font-[var(--font-body)] text-3xl font-semibold leading-tight text-white sm:text-4xl">
            {renderHeadingParts(headingPrefix, headingSerif)}
          </h2>
        </header>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, idx) => (
            <div
              key={`${step.number}-${idx}`}
              className="group flex flex-col justify-between rounded-2xl border border-white/12 bg-white/[0.04] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#7cc4ff]/40 hover:bg-white/[0.08]"
            >
              <div>
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#41A3FF] font-['Georgia',serif] lining-nums tabular-nums text-base font-semibold text-white">
                    {step.number}
                  </span>
                  <span className="h-px flex-1 bg-white/12" aria-hidden="true" />
                </div>

                <h3 className="mt-5 text-lg font-semibold leading-snug text-white">
                  {step.title.replace(/\n/g, ' ')}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
