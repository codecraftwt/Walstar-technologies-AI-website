'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { ConsultationPopupModal } from '@/components/contact/ConsultationPopupModal';
import { WalstarFooter } from '@/components/layout/WalstarFooter';
import type { CtaBandSection, FooterData, SiteSetting } from '@/types/strapi';

export function CaseStudiesFooterWithModal({
  footer,
  siteSetting,
  trailingCta,
}: {
  footer?: FooterData | null;
  siteSetting?: SiteSetting;
  trailingCta?: CtaBandSection | null;
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const slugSegment =
    (pathname || '').replace(/^\/+|\/+$/g, '').split('/').pop() || 'case-studies';

  return (
    <>
      <WalstarFooter
        footer={footer}
        siteSetting={siteSetting}
        trailingCta={trailingCta}
        onCtaClick={() => setOpen(true)}
      />
      <ConsultationPopupModal
        isOpen={open}
        onClose={() => setOpen(false)}
        source={`case-study-${slugSegment}`}
      />
    </>
  );
}
