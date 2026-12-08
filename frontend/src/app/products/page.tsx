import type { Metadata } from 'next';
import { connection } from 'next/server';
import { Suspense } from 'react';
import { PageLoadingSkeleton } from '@/components/common/PageLoadingSkeleton';
import { getLandingData } from '@/lib/strapi';
import { ProductsScreen } from '@/screens/products/ProductsScreen';

export const metadata: Metadata = {
  title: 'Our Products | Walstar Technologies',
  description:
    'Explore digital products and SaaS platforms built by Walstar Technologies.',
};

async function ProductsOverviewContent() {
  await connection();
  const { data } = await getLandingData();
  return <ProductsScreen data={data} />;
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<PageLoadingSkeleton />}>
      <ProductsOverviewContent />
    </Suspense>
  );
}
