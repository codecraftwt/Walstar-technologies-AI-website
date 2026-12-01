import {
  cleanPill,
  renderHeadingParts,
  resolveHeadingText,
} from '@/components/common/SectionPrimitives';
import { GlobalOfficesWorldMap } from '@/components/contact/GlobalOfficesWorldMap';
import type { GlobalOfficesSection } from '@/types/strapi';

export function GlobalOfficesBlock({ section }: { section: GlobalOfficesSection }) {
  const rawPill = section.pill?.trim() || 'Global Reach';
  const pillText = cleanPill(rawPill) || 'Global Reach';

  const officesPrefix = resolveHeadingText(section.headingPrefix, 'Our global');
  const officesSerif = resolveHeadingText(section.headingSerif, 'offices');
  const officesSuffix = resolveHeadingText(section.headingSuffix);

  return (
    <section className="w-full bg-[#F3F4F6] pt-10 pb-2 md:pt-14 md:-pb-14" id="offices">
      <div className="section-container-80">
        <div className="mb-8 flex flex-col items-center text-center">
          <span className="section-pill">{pillText}</span>
          <h2 className="section-heading mt-2 text-center">
            {renderHeadingParts(officesPrefix, officesSerif, officesSuffix)}
          </h2>
        </div>
      </div>

      {section.showWorldMap !== false ? (
        <GlobalOfficesWorldMap section={section} />
      ) : null}
    </section>
  );
}
