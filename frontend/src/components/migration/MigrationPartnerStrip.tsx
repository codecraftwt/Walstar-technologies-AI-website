import { PartnerStripBlock } from '@/components/home/PartnerStripBlock';
import type { PartnerStripSection } from '@/types/strapi';

export interface MigrationPartnerStripProps {
  section: PartnerStripSection;
  pillText?: string;
}

export function MigrationPartnerStrip({
  section,
  pillText = 'PARTNERS WITH',
}: MigrationPartnerStripProps) {
  return (
    <section className="bg-[#f3f4f6] py-6 font-[Poppins,sans-serif]">
      <div className="section-container-90 mx-auto rounded-[32px] bg-[#ddeeff] px-6 py-10 md:rounded-[40px] md:px-10 md:py-12">
        <div className="mb-6 text-center">
          <p className="section-pill">
            {pillText}
          </p>
          <h2 className="section-heading mt-3 text-[#04152d]">
            Trusted by the world’s{' '}
            <em className="font-['Source_Serif_4',Georgia,serif] font-normal italic text-[#43a3ff]">
              leading brands
            </em>
          </h2>
        </div>

        <PartnerStripBlock section={section} />
      </div>
    </section>
  );
}
