'use client';

import { useState } from 'react';
import { WalstarButton } from '@/components/common/WalstarButton';
import { ProductQuotePopupModal } from '@/components/products/ProductQuotePopupModal';

export function ProductActionButtons({
  productName,
  exploreMoreLabel,
  exploreMoreUrl,
  exploreMoreTarget = '_blank',
}: {
  productName: string;
  exploreMoreLabel?: string | null;
  exploreMoreUrl?: string | null;
  exploreMoreTarget?: string | null;
}) {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const resolvedTarget = exploreMoreTarget === '_self' ? '_self' : '_blank';

  return (
    <div className="flex flex-wrap items-center gap-3 pt-4">
      {exploreMoreUrl ? (
        <WalstarButton
          variant="orange"
          href={exploreMoreUrl}
          target={resolvedTarget}
          rel={resolvedTarget === '_blank' ? 'noopener noreferrer' : undefined}
        >
          {exploreMoreLabel || 'Explore More'}
        </WalstarButton>
      ) : null}
      <WalstarButton
        variant="blue"
        type="button"
        onClick={() => setQuoteOpen(true)}
      >
        Book Consultation
      </WalstarButton>
      <ProductQuotePopupModal
        isOpen={quoteOpen}
        onClose={() => setQuoteOpen(false)}
        defaultProduct={productName}
        source={`product-${productName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
      />
    </div>
  );
}
