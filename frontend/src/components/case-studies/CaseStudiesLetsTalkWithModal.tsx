'use client';

import { useState } from 'react';
import { LetsTalkSection } from '@/components/common/LetsTalkSection';
import { ConsultationPopupModal } from '@/components/contact/ConsultationPopupModal';
import type { SvcCtaSection } from '@/types/strapi';

export function CaseStudiesLetsTalkWithModal({
  section,
}: {
  section: SvcCtaSection;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <LetsTalkSection section={section} onBtn1Click={() => setOpen(true)} />
      <ConsultationPopupModal
        isOpen={open}
        onClose={() => setOpen(false)}
        source="case-studies"
      />
    </>
  );
}
