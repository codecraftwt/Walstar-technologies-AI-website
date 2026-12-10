export interface CaseStudyMetaItem {
  title: string;
  description: string;
}

export function CaseStudyMetaBar({ items }: { items: CaseStudyMetaItem[] }) {
  if (!items || items.length === 0) return null;

  return (
    <section className="w-full bg-[#f5f6f8] pb-12 sm:pb-16">
      <div className="section-container-80">
        <div className="grid grid-cols-1 divide-y divide-[#e3e8f2] overflow-hidden rounded-2xl border border-[#dce4f0] bg-white shadow-[0_8px_24px_rgba(0,25,48,0.04)] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {items.map((item, idx) => (
            <div
              key={`${item.title}-${idx}`}
              className="group relative px-6 py-5 transition-colors hover:bg-[#f8fafd]"
            >
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#E96D01]" />
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#41A3FF]">
                  {item.title}
                </p>
              </div>
              <p className="mt-2 text-sm font-semibold leading-snug text-[#0b1d36] sm:text-[15px]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
