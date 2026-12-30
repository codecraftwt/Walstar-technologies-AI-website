import type { Metadata } from 'next';
import { getStrapiMediaUrl } from '@/lib/strapi';
import type { SeoMetadata } from '@/types/strapi';

export function buildStrapiMetadata(
  seo: SeoMetadata | null | undefined,
  fallback: {
    title: string;
    description: string;
    ogImageUrl?: string;
  }
): Metadata {
  const title = seo?.metaTitle?.trim() || fallback.title;
  const description = seo?.metaDescription?.trim() || fallback.description;
  const ogImage =
    getStrapiMediaUrl(seo?.ogImage?.url) || fallback.ogImageUrl || undefined;

  return {
    title,
    description,
    openGraph: {
      siteName: 'Walstar Technologies',
      type: 'website',
      title,
      description,
      ...(ogImage ? { images: [{ url: ogImage }] } : {}),
    },
    twitter: {
      card: ogImage ? 'summary_large_image' : 'summary',
      title,
      description,
      ...(ogImage ? { images: [ogImage] } : {}),
    },
  };
}
