import { buildStrapiMetadata } from '@/lib/seo';
import type { Metadata } from 'next';
import { connection } from 'next/server';
import { Suspense } from 'react';
import { PageLoadingSkeleton } from '@/components/common/PageLoadingSkeleton';
import { getLandingData, getResolvedPageBySlug } from '@/lib/strapi';
import { ProductsScreen } from '@/screens/products/ProductsScreen';

export async function generateMetadata(): Promise<Metadata> {
  const pageRes = await getResolvedPageBySlug('products');
  return buildStrapiMetadata(pageRes.data?.page?.seo, {
  title: 'Our Products | Walstar Technologies',
  description:
    'Explore digital products and SaaS platforms built by Walstar Technologies.',
});
}

async function ProductsOverviewContent() {
  await connection();
  const [{ data }, pageRes] = await Promise.all([
    getLandingData(),
    getResolvedPageBySlug('products'),
  ]);
  return <ProductsScreen data={data} page={pageRes.data?.page} />;
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<PageLoadingSkeleton />}>
      <ProductsOverviewContent />
    </Suspense>
  );
}
