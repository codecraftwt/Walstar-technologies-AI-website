import { CaseStudyRenderer } from '@/components/case-studies/CaseStudyRenderer';
import type { CaseStudyDefaults } from '@/components/case-studies/CaseStudyRenderer';
import type { CaseStudyItem, LandingPayload, PageItem } from '@/types/strapi';

export function DynamicCaseStudyScreen({
  data,
  caseStudy,
  page,
}: {
  data: LandingPayload;
  caseStudy?: CaseStudyItem | null;
  page?: PageItem | null;
}) {
  const title = caseStudy?.title || page?.title || 'Case Study';
  const summary = caseStudy?.summary || page?.summary || '';
  const content = caseStudy?.content || page?.content || summary;

  const metaItems: { title: string; description: string }[] = [];
  if (caseStudy?.metaOneLabel || caseStudy?.metaOneValue) {
    metaItems.push({
      title: caseStudy.metaOneLabel || 'INDUSTRY',
      description: caseStudy.metaOneValue || '',
    });
  }
  if (caseStudy?.metaTwoLabel || caseStudy?.metaTwoValue) {
    metaItems.push({
      title: caseStudy.metaTwoLabel || 'REGION',
      description: caseStudy.metaTwoValue || '',
    });
  }

  const defaults: CaseStudyDefaults = {
    hero: {
      __component: 'sections.hero',
      variant: 'compact',
      chip: caseStudy?.category || 'CASE STUDY',
      headlinePrefix: title,
      headlineSerif: '',
      headlineSuffix: '',
      description: summary,
      primaryCtaLabel: '',
      primaryCtaHref: '',
      secondaryCtaLabel: '',
      secondaryCtaHref: '',
      backgroundImage: caseStudy?.coverImage ?? undefined,
    },
    intro: {
      __component: 'sections.svc-intro',
      pill: 'CASE STUDY OVERVIEW',
      headingPrefix: title,
      headingSerif: '',
      headingSuffix: '',
      description: content,
      ctaLabel: 'Discuss a Similar Project',
      ctaHref: '#footer-consultation',
      metaItems,
    },
    meta: metaItems,
    capabilities: {
      __component: 'sections.svc-capabilities',
      pill: '',
      headingPrefix: '',
      headingSerif: '',
      headingSuffix: '',
      description: '',
    },
    cta: {
      __component: 'sections.svc-cta',
      headingPrefix: 'Ready to build something similar?',
      headingSerif: '',
      description1: 'Let’s discuss your project goals and how we can help.',
      ctaLabel: 'Discuss a Similar Project',
      ctaHref: '#footer-consultation',
    },
  };

  return <CaseStudyRenderer data={data} page={page} defaults={defaults} />;
}
