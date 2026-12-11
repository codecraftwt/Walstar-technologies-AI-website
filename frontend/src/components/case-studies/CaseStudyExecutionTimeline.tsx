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
    <section className="relative w-full overflow-hidden bg-[#001930] py-14 text-white sm:py-20">
      {/* Subtle ambient glow for glassmorphism depth */}
      <div
        className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-[#41A3FF]/15 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 right-1/4 h-96 w-96 rounded-full bg-[#E96D01]/10 blur-[120px]"
        aria-hidden="true"
      />

      <div className="section-container-80 relative z-10">
        <header className="mb-10 max-w-2xl">
          <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#7cc4ff] backdrop-blur-md">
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
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-white/[0.06] p-6 shadow-[0_8px_32px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-[#7cc4ff]/45 hover:bg-white/[0.11] hover:shadow-[0_20px_48px_rgba(65,163,255,0.18),inset_0_1px_0_rgba(255,255,255,0.25)]"
            >
              <span
                className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-[#41A3FF] to-[#E96D01] transition-transform duration-300 group-hover:scale-x-100"
                aria-hidden="true"
              />
              <div>
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#41A3FF]/90 font-['Georgia',serif] lining-nums tabular-nums text-base font-semibold text-white shadow-[0_4px_14px_rgba(65,163,255,0.35)] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#E96D01] group-hover:shadow-[0_0_20px_rgba(233,109,1,0.45)]">
                    {step.number}
                  </span>
                  <span
                    className="h-px flex-1 bg-gradient-to-r from-white/25 to-transparent transition-colors duration-300 group-hover:from-[#7cc4ff]/60"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mt-5 text-lg font-semibold leading-snug text-white transition-colors duration-300 group-hover:text-[#7cc4ff]">
                  {step.title.replace(/\n/g, ' ')}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/75 transition-colors duration-300 group-hover:text-white/90">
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
