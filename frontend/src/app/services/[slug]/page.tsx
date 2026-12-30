import Image from 'next/image';
import { notFound, redirect } from 'next/navigation';
import type { Metadata } from 'next';
import { Suspense } from 'react';
import { buildStrapiMetadata } from '@/lib/seo';
import { getResolvedPageBySlug } from '@/lib/strapi';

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
      : 'Services | Walstar Technologies',
    description:
      'Explore AI, custom software, web, mobile, cloud, cybersecurity, and digital growth services from Walstar Technologies.',
  });
}
import { DetailShell } from '@/components/common/DetailShell';
import { PageLoadingSkeleton } from '@/components/common/PageLoadingSkeleton';
import { WalstarButton } from '@/components/common/WalstarButton';
import { PageSectionsRenderer } from '@/components/page-renderer/PageSectionsRenderer';
import { AiScreen } from '@/screens/services/ai/AiScreen';
import { AmazonEbcScreen } from '@/screens/services/amazon-ebc/AmazonEbcScreen';
import { CloudDevopsScreen } from '@/screens/services/cloud-devops/CloudDevopsScreen';
import { CustomSoftwareScreen } from '@/screens/services/custom-software/CustomSoftwareScreen';
import { CybersecurityScreen } from '@/screens/services/cybersecurity/CybersecurityScreen';
import { DigitalMarketingScreen } from '@/screens/services/digital-marketing/DigitalMarketingScreen';
import { EcommerceScreen } from '@/screens/services/ecommerce/EcommerceScreen';
import { MobileScreen } from '@/screens/services/mobile/MobileScreen';
import { UIUXScreen } from '@/screens/services/ui-ux/UIUXScreen';
import { WebSaasScreen } from '@/screens/services/web-saas/WebSaasScreen';
import { WhiteLabelScreen } from '@/screens/services/white-label/WhiteLabelScreen';
import {
  CANONICAL_SERVICE_PAGE_SLUGS,
  resolveCanonicalServiceSlug,
} from '@/lib/cms-routes';
import { getResolvedPageBySlug, getServiceBySlug, getStrapiMediaUrl } from '@/lib/strapi';

const NON_SERVICE_ROOT_SLUGS = new Set([
  'drupal-to-wordpress',
  'joomla-to-wordpress',
  'hubspot-to-wordpress',
  'squarespace-to-wordpress',
  'magento-to-shopify',
  'bigcommerce-to-shopify',
  'doctors-and-hospitals-websites',
  'ecommerce-retail',
  'hospitality-and-travel-web-solution',
  'shopify-websites-for-fashion-and-clothing-brands',
  'logistic-and-transportation',
  'education-web-solution',
  'real-estate',
  'saas-technology',
  'manufacturing-industry',
  'finance-business-services',
  'legal-web-solutions',
]);

async function ServiceContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const decodedSlug = decodeURIComponent(slug).trim();

  if (NON_SERVICE_ROOT_SLUGS.has(decodedSlug)) {
    notFound();
  }

  const canonicalSlug = resolveCanonicalServiceSlug(decodedSlug);
  if (canonicalSlug && canonicalSlug !== decodedSlug) {
    redirect(`/services/${encodeURIComponent(canonicalSlug)}`);
  }

  // Dynamically resolve full Page Dynamic Zone sections matching the exact slug stored in Strapi
  const { data: pageData, source } = await getResolvedPageBySlug(decodedSlug);
  if (
    pageData &&
    pageData.page?.sections &&
    pageData.page.sections.length > 0 &&
    (pageData.page.pageType === 'service' || CANONICAL_SERVICE_PAGE_SLUGS.has(decodedSlug))
  ) {
    if (
      decodedSlug === 'ai-solutions-business-automation' ||
      pageData.page.slug === 'ai-solutions-business-automation'
    ) {
      return (
        <AiScreen
          data={pageData}
          source={source}
          currentPath={`/services/${encodeURIComponent(decodedSlug)}`}
        />
      );
    }

    if (
      decodedSlug === 'custom-software-development' ||
      pageData.page.slug === 'custom-software-development'
    ) {
      return (
        <CustomSoftwareScreen
          data={pageData}
          source={source}
          currentPath={`/services/${encodeURIComponent(decodedSlug)}`}
        />
      );
    }

    if (
      decodedSlug === 'digital-marketing-performance-growth' ||
      pageData.page.slug === 'digital-marketing-performance-growth'
    ) {
      return (
        <DigitalMarketingScreen
          data={pageData}
          source={source}
          currentPath={`/services/${encodeURIComponent(decodedSlug)}`}
        />
      );
    }

    if (
      decodedSlug === 'web-saas-product-development' ||
      pageData.page.slug === 'web-saas-product-development'
    ) {
      return (
        <WebSaasScreen
          data={pageData}
          source={source}
          currentPath={`/services/${encodeURIComponent(decodedSlug)}`}
        />
      );
    }

    if (
      decodedSlug === 'mobile-app-development' ||
      pageData.page.slug === 'mobile-app-development'
    ) {
      return (
        <MobileScreen
          data={pageData}
          source={source}
          currentPath={`/services/${encodeURIComponent(decodedSlug)}`}
        />
      );
    }

    if (
      decodedSlug === 'ecommerce-shopify-solutions' ||
      pageData.page.slug === 'ecommerce-shopify-solutions'
    ) {
      return (
        <EcommerceScreen
          data={pageData}
          source={source}
          currentPath={`/services/${encodeURIComponent(decodedSlug)}`}
        />
      );
    }

    if (
      decodedSlug === 'amazon-ebc-brand-content' ||
      pageData.page.slug === 'amazon-ebc-brand-content'
    ) {
      return (
        <AmazonEbcScreen
          data={pageData}
          source={source}
          currentPath={`/services/${encodeURIComponent(decodedSlug)}`}
        />
      );
    }

    if (
      decodedSlug === 'cloud-devops-platform-engineering' ||
      pageData.page.slug === 'cloud-devops-platform-engineering'
    ) {
      return (
        <CloudDevopsScreen
          data={pageData}
          source={source}
          currentPath={`/services/${encodeURIComponent(decodedSlug)}`}
        />
      );
    }

    if (
      decodedSlug === 'cybersecurity-managed-it' ||
      pageData.page.slug === 'cybersecurity-managed-it'
    ) {
      return (
        <CybersecurityScreen
          data={pageData}
          source={source}
          currentPath={`/services/${encodeURIComponent(decodedSlug)}`}
        />
      );
    }

    if (
      decodedSlug === 'ui-ux-product-design' ||
      pageData.page.slug === 'ui-ux-product-design'
    ) {
      return (
        <UIUXScreen
          data={pageData}
          source={source}
          currentPath={`/services/${encodeURIComponent(decodedSlug)}`}
        />
      );
    }

    if (
      decodedSlug === 'white-label-development-dedicated-teams' ||
      pageData.page.slug === 'white-label-development-dedicated-teams'
    ) {
      return (
        <WhiteLabelScreen
          data={pageData}
          source={source}
          currentPath={`/services/${encodeURIComponent(decodedSlug)}`}
        />
      );
    }

    return (
      <PageSectionsRenderer
        data={pageData}
        source={source}
        currentPath={`/services/${encodeURIComponent(decodedSlug)}`}
      />
    );
  }

  // Otherwise, load from individual services collection
  const service = await getServiceBySlug(decodedSlug);

  if (!service) {
    notFound();
  }

  const fallbackServiceImage = '/images/placeholder.png';
  const imageUrl = getStrapiMediaUrl(service.image?.url) || fallbackServiceImage;
  const iconImgUrl = getStrapiMediaUrl(service.iconImage?.url);

  return (
    <DetailShell backHref="/services" backLabel="← Back to Services">
      <article className="overflow-hidden rounded-2xl border border-[#e3e8f2] bg-white shadow-sm">
        <div className="relative h-52 bg-gradient-to-br from-[#1b1b55] via-[#4b2bb5] to-[#0e0f3a]">
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={service.image?.alternativeText || service.title}
              fill
              sizes="100vw"
              className="object-cover"
            />
          ) : null}
        </div>
        <div className="space-y-4 p-8">
          <span className="inline-grid h-12 w-12 place-items-center overflow-hidden rounded-full bg-[#0b1033] p-2.5 text-lg text-white">
            {iconImgUrl ? (
              <Image
                src={iconImgUrl}
                alt=""
                width={26}
                height={26}
                className="h-full w-full object-contain"
              />
            ) : (
              service.icon
            )}
          </span>
          <h1 className="text-3xl font-semibold text-[#12123a]">{service.title}</h1>
          <p className="leading-relaxed text-[#5d6280]">{service.description}</p>
          <div className="pt-4">
            <WalstarButton variant="orange" href="/#footer-consultation">
              Book a Strategy Call
            </WalstarButton>
          </div>
        </div>
      </article>
    </DetailShell>
  );
}

export default function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<PageLoadingSkeleton />}>
      <ServiceContent params={params} />
    </Suspense>
  );
}
