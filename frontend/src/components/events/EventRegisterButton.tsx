'use client';

import { useState } from 'react';
import { WalstarButton } from '@/components/common/WalstarButton';
import { EventRegistrationPopupModal } from './EventRegistrationPopupModal';

export function EventRegisterButton({
  eventTitle,
  label = 'Register / Contact Us',
}: {
  eventTitle: string;
  label?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <WalstarButton
        type="button"
        variant="blue"
        className="w-full justify-center"
        onClick={() => setOpen(true)}
      >
        {label}
      </WalstarButton>
      <EventRegistrationPopupModal
        isOpen={open}
        onClose={() => setOpen(false)}
        eventTitle={eventTitle}
      />
    </>
  );
}
