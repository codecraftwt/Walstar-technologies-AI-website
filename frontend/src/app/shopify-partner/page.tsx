import { buildStrapiMetadata } from '@/lib/seo';
import type { Metadata } from 'next';
import Script from 'next/script';
import { ShopifyPartnerClient } from '@/components/shopify-partner/ShopifyPartnerClient';
import { getResolvedPageBySlug } from '@/lib/strapi';
import type { ShopifyPartnerSection } from '@/types/strapi';

export async function generateMetadata(): Promise<Metadata> {
  const pageRes = await getResolvedPageBySlug('shopify-partner');
  return buildStrapiMetadata(pageRes.data?.page?.seo, {
  title: 'Shopify Partner | Walstar Technologies',
  description:
    'Build a custom Shopify store that reflects your brand, drives sales, and supports business growth with tailored development, extensions, migrations, and integrations.',
});
}

export default async function ShopifyPartnerPage() {
  const { data, source } = await getResolvedPageBySlug('shopify-partner').catch(
    () => ({
      data: null,
      source: 'fallback' as const,
    })
  );

  const footer = data?.footer ?? data?.page?.footer ?? null;
  const siteSetting = data?.siteSetting ?? undefined;
  const sections = data?.page?.sections ?? [];
  const section = sections.find(
    (s): s is ShopifyPartnerSection =>
      s.__component === 'sections.shopify-partner'
  );

  return (
    <>
      <Script
        src="https://www.googletagmanager.com/gtm.js?id=GTM-P39JPDXM"
        strategy="afterInteractive"
      />
      <Script id="gtm-p39jpdxm-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date());`}
      </Script>
      <ShopifyPartnerClient
      section={section}
      sections={sections}
      footer={footer}
      siteSetting={siteSetting}
      source={source}
    />
    </>
  );
}
