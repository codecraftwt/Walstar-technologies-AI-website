import { CaseStudyGrid } from '@/components/case-studies/CaseStudyGrid';
import { HeroBlock } from '@/components/common/HeroBlock';
import { CaseStudiesLetsTalkWithModal } from '@/components/case-studies/CaseStudiesLetsTalkWithModal';
import { WalstarTopbar } from '@/components/common/WalstarBranding';
import { CaseStudiesFooterWithModal } from '@/components/case-studies/CaseStudiesFooterWithModal';
import { getStrapiMediaUrl } from '@/lib/strapi';
import type {
  HeroSection,
  LandingPayload,
  PageItem,
  SvcCtaSection,
} from '@/types/strapi';

const CASE_STUDIES_HERO: HeroSection = {
  __component: 'sections.hero',
  variant: 'compact',
  chip: 'CASE STUDIES',
  headlinePrefix: 'Real-World Projects &\n',
  headlineSerif: 'Client Success Stories',
  headlineSuffix: '',
  description:
    'Explore how Walstar Technologies helps global brands scale with high-converting websites, Shopify stores, AI automation, and organic growth.',
  primaryCtaLabel: '',
  primaryCtaHref: '',
  secondaryCtaLabel: '',
  secondaryCtaHref: '',
};

const CASE_STUDIES_CTA: SvcCtaSection = {
  __component: 'sections.svc-cta',
  pill: "LET'S TALK",
  headingPrefix: "Let's Build Your ",
  headingSerif: 'Digital Future',
  description1:
    'Have a project in mind? Let our team design and engineer a tailored solution that drives measurable growth.',
  btn1Label: 'Get free consultation',
  btn1Href: '/contact',
  btn2Label: 'Get a free consultation ↗',
  btn2Href: '/contact',
};

export function CaseStudiesScreen({
  data,
  page,
}: {
  data: LandingPayload;
  page?: PageItem | null;
}) {
  const sections = page?.sections ?? [];
  const heroSection =
    (sections.find((s) => s.__component === 'sections.hero') as HeroSection | undefined) ??
    CASE_STUDIES_HERO;
  const ctaSection =
    (sections.find((s) => s.__component === 'sections.svc-cta') as SvcCtaSection | undefined) ??
    CASE_STUDIES_CTA;

  const strapiImages: Record<string, string> = {};
  for (const cs of data.caseStudies ?? []) {
    const url = getStrapiMediaUrl(cs.coverImage?.url);
    if (cs.slug && url) {
      strapiImages[cs.slug] = url;
    }
  }

  return (
    <div className="min-h-screen bg-[#F3F4F6] text-[#11142d]">
      <WalstarTopbar siteSetting={data.siteSetting} />

      <HeroBlock
        section={heroSection}
        navbar={data.navbar}
        siteSetting={data.siteSetting}
        services={data.services}
        products={data.products}
        includeNavbar={true}
        pageType="case-studies"
      />

      <CaseStudyGrid
        caseStudies={data.caseStudies}
        strapiImages={strapiImages}
        filters={
          data.siteSetting?.caseStudyFilterCategories
            ?.map((c) => c?.text?.trim() || '')
            .filter(Boolean) || undefined
        }
      />

      <CaseStudiesLetsTalkWithModal
        section={{
          ...ctaSection,
          btn1Label: 'Get free consultation',
          btn1Href: '/contact',
          btn2Label: undefined,
          btn2Href: undefined,
        }}
      />

      <CaseStudiesFooterWithModal
        footer={data.footer}
        siteSetting={data.siteSetting}
      />
    </div>
  );
}
