import Image from 'next/image';
import { notFound } from 'next/navigation';
import { connection } from 'next/server';
import type { Metadata } from 'next';
import { Suspense } from 'react';
import { buildStrapiMetadata } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pageRes = await getResolvedPageBySlug(slug);
  const page = pageRes.data?.page;
  return buildStrapiMetadata(page?.seo, {
    title: page?.title
      ? `${page.title} | Walstar Technologies`
      : 'Products | Walstar Technologies',
    description:
      'Explore SaaS and enterprise software products built by Walstar Technologies.',
  });
}
import { DetailShell } from '@/components/common/DetailShell';
import { ProductActionButtons } from '@/components/products/ProductActionButtons';
import { getLandingData, getProductBySlug, getResolvedPageBySlug, getStrapiMediaUrl } from '@/lib/strapi';
import { ChatWalstargroupScreen } from '@/screens/products/ChatWalstargroupScreen';
import { MultispecialtyHospitalScreen } from '@/screens/products/MultispecialtyHospitalScreen';
import { NricircleScreen } from '@/screens/products/NricircleScreen';
import { PanchayatProScreen } from '@/screens/products/PanchayatProScreen';
import { SmartAptitudeScreen } from '@/screens/products/SmartAptitudeScreen';
import { SwiftReachScreen } from '@/screens/products/SwiftReachScreen';
import { Talk2siteScreen } from '@/screens/products/Talk2siteScreen';
import { TeamTrackifyScreen } from '@/screens/products/TeamTrackifyScreen';

async function ProductContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(decodeURIComponent(slug));

  if (!product) {
    notFound();
  }

  const fallbackProductImage = '/images/placeholder.png';
  const imageUrl = getStrapiMediaUrl(product.image?.url) || fallbackProductImage;

  return (
    <article className="overflow-hidden rounded-2xl border border-[#e3e8f2] bg-white shadow-sm">
      <div
        className="relative h-56 w-full"
        style={{
          background:
            product.accentGradient ||
            'linear-gradient(135deg,#0d1230,#1a2b6b 60%,#2f80ff)',
        }}
      >
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={product.image?.alternativeText || product.name}
            fill
            sizes="100vw"
            className="object-cover"
          />
        ) : null}
      </div>
      <div className="space-y-4 p-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#2f80ff]">
          Walstar Product
        </p>
        <h1 className="text-3xl font-semibold text-[#12123a]">{product.name}</h1>
        {product.tagline ? (
          <p className="text-sm font-medium text-[#5d6280]">{product.tagline}</p>
        ) : null}
        <p className="leading-relaxed text-[#5d6280]">{product.description}</p>
        <ProductActionButtons
          productName={product.name}
          exploreMoreLabel={product.exploreMoreLabel}
          exploreMoreUrl={product.exploreMoreUrl}
        />
      </div>
    </article>
  );
}

const PRODUCT_SCREENS = {
  'nri-circle': NricircleScreen,
  talk2site: Talk2siteScreen,
  'panchayat-pro': PanchayatProScreen,
  'smart-aptitude': SmartAptitudeScreen,
  'multispecialty-hospital': MultispecialtyHospitalScreen,
  'swift-reach': SwiftReachScreen,
  'chat-walstargroup': ChatWalstargroupScreen,
  'chat-walstarrelio': ChatWalstargroupScreen,
  'team-trackify': TeamTrackifyScreen,
} as const;

async function ProductRouteContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  await connection();
  const { slug } = await params;
  const decodedSlug = decodeURIComponent(slug);
  const product = await getProductBySlug(decodedSlug);
  const templateKey = product?.template?.trim() || decodedSlug;
  const Screen = PRODUCT_SCREENS[templateKey as keyof typeof PRODUCT_SCREENS];
  if (Screen) {
    const [landingData, pageRes] = await Promise.all([
      getLandingData(),
      getResolvedPageBySlug(decodedSlug),
    ]);
    return <Screen data={landingData.data} page={pageRes.data?.page} />;
  }

  return (
    <DetailShell backHref="/#prod" backLabel="← Back to Products">
      <ProductContent params={params} />
    </DetailShell>
  );
}

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen animate-pulse bg-[#F3F4F6]" />}>
      <ProductRouteContent params={params} />
    </Suspense>
  );
}
