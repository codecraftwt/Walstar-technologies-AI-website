import { notFound, redirect } from 'next/navigation';
import { ModernBlogLayout } from '@/components/blog/ModernBlogLayout';
import { DetailShell } from '@/components/common/DetailShell';
import { PageSectionsRenderer } from '@/components/page-renderer/PageSectionsRenderer';
import { AboutScreen } from '@/screens/about/AboutScreen';
import { CareerScreen, DEFAULT_CAREER_PAYLOAD } from '@/screens/career/CareerScreen';
import { AiScreen } from '@/screens/services/ai/AiScreen';
import { AmazonEbcScreen } from '@/screens/services/amazon-ebc/AmazonEbcScreen';
import { CloudDevopsScreen } from '@/screens/services/cloud-devops/CloudDevopsScreen';
import { ContactScreen } from '@/screens/contact/ContactScreen';
import { CustomSoftwareScreen } from '@/screens/services/custom-software/CustomSoftwareScreen';
import { CybersecurityScreen } from '@/screens/services/cybersecurity/CybersecurityScreen';
import { DigitalMarketingScreen } from '@/screens/services/digital-marketing/DigitalMarketingScreen';
import { EcommerceScreen } from '@/screens/services/ecommerce/EcommerceScreen';
import { MobileScreen } from '@/screens/services/mobile/MobileScreen';
import { WebSaasScreen } from '@/screens/services/web-saas/WebSaasScreen';
import { HomeScreen } from '@/screens/homepage/HomeScreen';
import { ServicesScreen } from '@/screens/services/ServicesScreen';
import { UIUXScreen } from '@/screens/services/ui-ux/UIUXScreen';
import { WhiteLabelScreen } from '@/screens/services/white-label/WhiteLabelScreen';
import { resolveCanonicalServiceSlug } from '@/lib/cms-routes';
import {
  buildModernBlogFromStrapi,
  getBlogPostBySlug,
  getLandingData,
  getResolvedPageBySlug,
} from '@/lib/strapi';

export async function ResolvedPageView({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const decodedSlug = decodeURIComponent(slug).trim();

  // If a service page is requested at root /[slug], redirect cleanly to /services/[slug]
  const canonicalServiceSlug = resolveCanonicalServiceSlug(decodedSlug);
  if (canonicalServiceSlug) {
    redirect(`/services/${encodeURIComponent(canonicalServiceSlug)}`);
  }

  const { data, source, error } = await getResolvedPageBySlug(decodedSlug);

  if (error) {
    return (
      <DetailShell>
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-6 text-sm text-amber-900">
          <p className="font-semibold">Unable to reach Strapi CMS</p>
          <p className="mt-1">{error}</p>
        </div>
      </DetailShell>
    );
  }

  if (!data) {
    if (decodedSlug === 'career' || decodedSlug === 'careers') {
      const homeFallback = await getResolvedPageBySlug('home');
      const careerPayload = homeFallback.data
        ? {
            ...homeFallback.data,
            page: {
              ...DEFAULT_CAREER_PAYLOAD.page,
              navbar: homeFallback.data.navbar ?? homeFallback.data.page.navbar,
              footer: homeFallback.data.footer ?? homeFallback.data.page.footer,
            },
          }
        : DEFAULT_CAREER_PAYLOAD;
      return (
        <CareerScreen
          data={careerPayload}
          source="fallback"
          currentPath={`/${encodeURIComponent(decodedSlug)}`}
        />
      );
    }

    const blogPost = await getBlogPostBySlug(decodedSlug);
    if (blogPost) {
      const { data: landingData } = await getLandingData();
      return (
        <ModernBlogLayout
          content={buildModernBlogFromStrapi(blogPost)}
          navbar={landingData.navbar}
          footer={landingData.footer}
          siteSetting={landingData.siteSetting}
          services={landingData.services}
          products={landingData.products}
        />
      );
    }

    notFound();
  }

  // If the resolved page is a service detail page, route to /services/[slug]
  if (data.page.pageType === 'service' && data.page.slug !== 'services') {
    redirect(`/services/${encodeURIComponent(data.page.slug)}`);
  }

  const currentPath = `/${encodeURIComponent(decodedSlug)}`;

  if (data.page.isHomepage || data.page.slug === 'home') {
    return <HomeScreen data={data} source={source} />;
  }

  if (data.page.pageType === 'about' || data.page.slug === 'about' || data.page.slug === 'about-us') {
    return <AboutScreen data={data} source={source} currentPath={currentPath} />;
  }

  if (data.page.pageType === 'contact' || data.page.slug === 'contact') {
    return <ContactScreen data={data} source={source} currentPath={currentPath} />;
  }

  if (data.page.slug === 'career' || data.page.slug === 'careers') {
    return <CareerScreen data={data} source={source} currentPath={currentPath} />;
  }

  if (
    data.page.slug === 'ai-solutions-business-automation' ||
    data.page.slug === 'service-1'
  ) {
    return <AiScreen data={data} source={source} currentPath={currentPath} />;
  }

  if (
    data.page.slug === 'custom-software-development' ||
    data.page.slug === 'service-2'
  ) {
    return <CustomSoftwareScreen data={data} source={source} currentPath={currentPath} />;
  }

  if (
    data.page.slug === 'digital-marketing-performance-growth' ||
    data.page.slug === 'service-3'
  ) {
    return <DigitalMarketingScreen data={data} source={source} currentPath={currentPath} />;
  }

  if (
    data.page.slug === 'web-saas-product-development' ||
    data.page.slug === 'service-4'
  ) {
    return <WebSaasScreen data={data} source={source} currentPath={currentPath} />;
  }

  if (
    data.page.slug === 'mobile-app-development' ||
    data.page.slug === 'service-5'
  ) {
    return <MobileScreen data={data} source={source} currentPath={currentPath} />;
  }

  if (
    data.page.slug === 'ecommerce-shopify-solutions' ||
    data.page.slug === 'service-6'
  ) {
    return <EcommerceScreen data={data} source={source} currentPath={currentPath} />;
  }

  if (
    data.page.slug === 'amazon-ebc-brand-content' ||
    data.page.slug === 'service-7'
  ) {
    return <AmazonEbcScreen data={data} source={source} currentPath={currentPath} />;
  }

  if (
    data.page.slug === 'cloud-devops-platform-engineering' ||
    data.page.slug === 'service-8'
  ) {
    return <CloudDevopsScreen data={data} source={source} currentPath={currentPath} />;
  }

  if (
    data.page.slug === 'cybersecurity-managed-it' ||
    data.page.slug === 'service-9'
  ) {
    return <CybersecurityScreen data={data} source={source} currentPath={currentPath} />;
  }

  if (
    data.page.slug === 'ui-ux-product-design' ||
    data.page.slug === 'service-10'
  ) {
    return <UIUXScreen data={data} source={source} currentPath={currentPath} />;
  }

  if (
    data.page.slug === 'white-label-development-dedicated-teams' ||
    data.page.slug === 'service-11'
  ) {
    return <WhiteLabelScreen data={data} source={source} currentPath={currentPath} />;
  }

  if (data.page.pageType === 'service' || data.page.slug === 'services') {
    return <ServicesScreen data={data} source={source} currentPath={currentPath} />;
  }

  return (
    <PageSectionsRenderer
      data={data}
      source={source}
      currentPath={currentPath}
    />
  );
}
