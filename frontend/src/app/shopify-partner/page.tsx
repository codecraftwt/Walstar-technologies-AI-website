import type { Metadata } from 'next';
import { ShopifyPartnerClient } from '@/components/shopify-partner/ShopifyPartnerClient';
import { getResolvedPageBySlug } from '@/lib/strapi';

export const metadata: Metadata = {
  title: 'Shopify Partner | Walstar Technologies',
  description:
    'Build a custom Shopify store that reflects your brand, drives sales, and supports business growth with tailored development, extensions, migrations, and integrations.',
};

export default async function ShopifyPartnerPage() {
  const { data, source } = await getResolvedPageBySlug('services').catch(
    () => ({
      data: null,
      source: 'fallback' as const,
    })
  );

  const footer = data?.footer ?? data?.page?.footer ?? null;
  const siteSetting = data?.siteSetting ?? undefined;

  return (
    <ShopifyPartnerClient
      footer={footer}
      siteSetting={siteSetting}
      source={source}
    />
  );
}
