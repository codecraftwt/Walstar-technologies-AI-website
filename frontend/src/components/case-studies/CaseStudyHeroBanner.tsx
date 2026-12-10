import { renderHeadingParts } from '@/components/common/SectionPrimitives';
import { WalstarHeaderNav } from '@/components/common/WalstarBranding';
import type { NavbarData, ProductItem, ServiceItem, SiteSetting } from '@/types/strapi';

export interface CaseStudyMetaItem {
  title: string;
  description: string;
}

export function CaseStudyHeroBanner({
  chip = 'CASE STUDY',
  headlinePrefix,
  headlineSerif,
  headlineSuffix = '',
  subtitle,
  metaItems,
  navbar,
  siteSetting,
  services,
  products,
}: {
  chip?: string;
  headlinePrefix: string;
  headlineSerif: string;
  headlineSuffix?: string;
  subtitle?: string;
  metaItems: CaseStudyMetaItem[];
  navbar?: NavbarData | null;
  siteSetting: SiteSetting;
  services: ServiceItem[];
  products: ProductItem[];
}) {
  return (
    <section className="relative w-full overflow-hidden bg-[#061326] text-white">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 18% 20%, rgba(0, 115, 222, 0.28), transparent 45%), radial-gradient(circle at 82% 75%, rgba(255, 115, 36, 0.16), transparent 42%), linear-gradient(135deg, #040d1a 0%, #091d38 55%, #0d274a 100%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10">
        <WalstarHeaderNav
          navbar={navbar}
          siteSetting={siteSetting}
          services={services}
          products={products}
        />
      </div>

      <div className="section-container-80 relative z-10 pt-10 pb-14 sm:pt-14 sm:pb-20">
        <div className="max-w-4xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7cc4ff] backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E96D01]" />
            {chip}
          </span>

          <h1 className="mt-5 font-[var(--font-body)] text-3xl font-semibold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-[54px]">
            {renderHeadingParts(headlinePrefix, headlineSerif, headlineSuffix)}
          </h1>

          {subtitle ? (
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
              {subtitle}
            </p>
          ) : null}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {metaItems.map((item, idx) => (
            <div
              key={`${item.title}-${idx}`}
              className="rounded-2xl border border-white/12 bg-white/[0.06] px-5 py-4 backdrop-blur-md transition-colors hover:bg-white/[0.1]"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7cc4ff]">
                {item.title}
              </p>
              <p className="mt-1.5 text-sm font-medium text-white sm:text-[15px]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
