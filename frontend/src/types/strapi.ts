export interface StrapiPagination {
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
}

export interface StrapiResponse<T> {
  data: T;
  meta?: {
    pagination?: StrapiPagination;
  };
}

export interface StrapiMedia {
  id?: number;
  documentId?: string;
  url: string;
  alternativeText?: string | null;
  mime?: string | null;
  width?: number | null;
  height?: number | null;
}

export interface SharedLink {
  id?: number;
  label: string;
  href: string;
  hasDropdown?: boolean;
}

export interface SocialLink {
  id?: number;
  platform: string;
  href: string;
  icon?: StrapiMedia | null;
  openInNewTab?: boolean;
}

export interface PartnerLogo {
  id?: number;
  name: string;
  image?: StrapiMedia | null;
  iconImage?: StrapiMedia | null;
  href?: string | null;
}

export interface ProcessStep {
  id?: number;
  stepNumber: number;
  title: string;
  description: string;
  isHighlighted?: boolean;
}

export interface SeoMetadata {
  id?: number;
  metaTitle?: string | null;
  metaDescription?: string | null;
  ogImage?: StrapiMedia | null;
}

export interface SiteSetting {
  id?: number;
  documentId?: string;
  siteName: string;
  googleSiteVerification?: string | null;
  googleAnalyticsId?: string | null;
  caseStudyFilterCategories?: Array<{ text?: string | null }> | null;
  siteLogo?: StrapiMedia | null;
  favicon?: StrapiMedia | null;
  logoAccentText: string;
  footerLogoAccentText: string;
  topbarEmail: string;
  topbarEmailIcon?: StrapiMedia | null;
  topbarPhone: string;
  topbarPhoneIcon?: StrapiMedia | null;
  socialLinks: SocialLink[];
  navLinks: SharedLink[];
  headerCtaLabel: string;
  headerCtaHref: string;
  tagline?: string | null;
  heroTitle?: string | null;
  heroSubtitle?: string | null;
  contactEmail: string;
  footerAbout: string;
  footerAboutLogo?: StrapiMedia | null;
  footerNewsletterTitle: string;
  footerNewsletterSubtitle: string;
  footerNewsletterButtonLabel: string;
  footerBigPrefix: string;
  footerBigSerif: string;
  footerBigSuffix: string;
  footerCtaLabel: string;
  footerCtaHref: string;
  footerPrimaryLinks: SharedLink[];
  footerSecondaryLinks: SharedLink[];
  officeAddress: string;
  officePhones: string;
  copyrightText: string;
}

export interface ServiceItem {
  id?: number;
  documentId: string;
  title: string;
  slug: string;
  description: string;
  tag?: string | null;
  more?: string | null;
  moreLabel?: string | null;
  moreHref?: string | null;
  isWide?: boolean | null;
  icon: string;
  iconImage?: StrapiMedia | null;
  themeVariant: 'a' | 'b' | 'c' | 'd';
  bgColor?: 'lavender' | 'sky' | 'peach' | 'mint' | 'cream' | 'grey' | null;
  image?: StrapiMedia | null;
  megaMenuImage?: StrapiMedia | null;
  order: number;
  template?: string | null;
}

export interface ProductItem {
  id?: number;
  documentId: string;
  name: string;
  slug: string;
  tagline?: string | null;
  description: string;
  isFeatured: boolean;
  accentGradient?: string | null;
  image?: StrapiMedia | null;
  megaMenuImage?: StrapiMedia | null;
  iconImage?: StrapiMedia | null;
  ctaLabel?: string | null;
  ctaUrl?: string | null;
  exploreMoreLabel?: string | null;
  exploreMoreUrl?: string | null;
  order: number;
  template?: string | null;
}

export interface CaseStudyItem {
  id?: number;
  documentId: string;
  title: string;
  slug: string;
  category: string;
  filterCategory?: string | null;
  featured?: boolean | null;
  featuredLayout?: 'wide' | 'compact' | null;
  metaOneLabel?: string | null;
  metaOneValue?: string | null;
  metaTwoLabel?: string | null;
  metaTwoValue?: string | null;
  metaThreeLabel?: string | null;
  metaThreeValue?: string | null;
  summary?: string | null;
  content?: string | null;
  themeVariant: 'a' | 'b';
  coverImage?: StrapiMedia | null;
  order: number;
}

export interface TestimonialItem {
  id?: number;
  documentId: string;
  authorName: string;
  quote: string;
  companyName: string;
  rating: number;
  isHighlighted: boolean;
  avatar?: StrapiMedia | null;
  order: number;
}

export interface HeroSection {
  __component: 'sections.hero';
  id?: number;
  variant?: 'default' | 'compact';
  chip?: string | null;
  headlinePrefix?: string | null;
  headlineSerif?: string | null;
  headlineSuffix?: string | null;
  description?: string | null;
  primaryCtaLabel?: string | null;
  primaryCtaHref?: string | null;
  secondaryCtaLabel?: string | null;
  secondaryCtaHref?: string | null;
  backgroundImage?: StrapiMedia | null;
  backgroundVideo?: StrapiMedia | null;
  backgroundVideoUrl?: string | null;
}

export interface PartnerStripSection {
  __component: 'sections.partner-strip';
  id?: number;
  ariaLabel?: string | null;
  animationDurationSeconds?: number | null;
  scrollDirection?: 'left' | 'right' | null;
  logos?: PartnerLogo[];
}

export interface RatingPlatformItem {
  id?: number;
  name: string;
  logo?: StrapiMedia | null;
  href?: string | null;
}

export interface AboutSection {
  __component: 'sections.about';
  id?: number;
  tag?: string | null;
  headingPrefix?: string | null;
  headingSerif?: string | null;
  headingSuffix?: string | null;
  description?: string | null;
  ratingStars?: number | null;
  ratingLabel?: string | null;
  ratingPlatforms?: RatingPlatformItem[];
  stats?: StatCounterItem[];
  highlightTitle?: string | null;
  highlightDescription?: string | null;
  highlightIcon?: StrapiMedia | null;
  ctaLabel?: string | null;
  ctaHref?: string | null;
  metaItems?: SvcBenefitItem[] | null;
  clientOverviewPill?: string | null;
  clientOverviewHeadingPrefix?: string | null;
  clientOverviewHeadingSerif?: string | null;
  clientOverviewCards?: SvcBenefitItem[] | null;
  primaryImage?: StrapiMedia | null;
  secondaryImage?: StrapiMedia | null;
}

export interface CapabilitiesSection {
  __component: 'sections.capabilities';
  id?: number;
  pill?: string | null;
  headingPrefix?: string | null;
  headingSerif?: string | null;
  headingSuffix?: string | null;
  subtitle?: string | null;
  descriptionTwo?: string | null;
  showAllServices?: boolean | null;
  showCardCta?: boolean | null;
  showOverlapBanner?: boolean | null;
  useSection80Width?: boolean | null;
  gridColumns?: 'cols_4' | 'cols_3' | 'cols_2' | null;
  services?: ServiceItem[];
  overlapBannerTitle?: string | null;
  overlapBannerDescription?: string | null;
  overlapBannerCtaLabel?: string | null;
  overlapBannerCtaHref?: string | null;
}

export interface ProcessSection {
  __component: 'sections.process';
  id?: number;
  pill?: string | null;
  headingPrefix?: string | null;
  headingSerif?: string | null;
  headingSuffix?: string | null;
  note?: string | null;
  hasTopOverlap?: boolean | null;
  steps?: ProcessStep[];
}

export interface ProductsShowcaseSection {
  __component: 'sections.products-showcase';
  id?: number;
  tag?: string | null;
  headingPrefix?: string | null;
  headingSerif?: string | null;
  subtitle?: string | null;
  showAllProducts?: boolean | null;
  products?: ProductItem[];
  industries?: MegaMenuCollectionItem[];
  migrations?: MegaMenuCollectionItem[];
}

export interface TrustBannerSection {
  __component: 'sections.trust-banner';
  id?: number;
  tag?: string | null;
  headingPrefix?: string | null;
  headingSerif?: string | null;
  headingSuffix?: string | null;
  topRowLogos?: PartnerLogo[];
  bottomRowLogos?: PartnerLogo[];
  logos?: PartnerLogo[];
  topRowDurationSeconds?: number | null;
  topRowDirection?: 'left' | 'right' | null;
  bottomRowDurationSeconds?: number | null;
  bottomRowDirection?: 'left' | 'right' | null;
  animationDurationSeconds?: number | null;
  scrollDirection?: 'left' | 'right' | null;
}

export interface CaseStudiesSection {
  __component: 'sections.case-studies';
  id?: number;
  tag?: string | null;
  headingPrefix?: string | null;
  headingSerif?: string | null;
  subtitle?: string | null;
  ctaLabel?: string | null;
  ctaHref?: string | null;
  metaItems?: SvcBenefitItem[] | null;
  clientOverviewPill?: string | null;
  clientOverviewHeadingPrefix?: string | null;
  clientOverviewHeadingSerif?: string | null;
  clientOverviewCards?: SvcBenefitItem[] | null;
  showAllCaseStudies?: boolean | null;
  caseStudies?: CaseStudyItem[];
  ctaBannerTitle?: string | null;
  ctaBannerDescription?: string | null;
  ctaBannerLabel?: string | null;
  ctaBannerHref?: string | null;
}

export interface DigitalSolutionsSection {
  __component: 'sections.digital-solutions';
  id?: number;
  tag?: string | null;
  headingPrefix?: string | null;
  headingSerif?: string | null;
  description?: string | null;
  items?: Array<{
    id?: number;
    title: string;
    href?: string | null;
    color?: string | null;
    icon?: StrapiMedia | null;
  }>;
}

export interface TestimonialsSection {
  __component: 'sections.testimonials';
  id?: number;
  tag?: string | null;
  headingPrefix?: string | null;
  headingSerif?: string | null;
  description?: string | null;
  showAllTestimonials?: boolean | null;
  testimonials?: TestimonialItem[];
}

export interface BeforeAfterSection {
  __component: 'sections.before-after';
  id?: number;
  beforeEyebrow?: string | null;
  beforeTitle?: string | null;
  beforeCaption?: string | null;
  beforeImage?: StrapiMedia | null;
  afterEyebrow?: string | null;
  afterTitle?: string | null;
  afterCaption?: string | null;
  afterImage?: StrapiMedia | null;
}

export interface AgencyCardItem {
  id?: number;
  num?: string | null;
  title: string;
  description?: string | null;
  featured?: boolean | null;
  featuredLayout?: 'wide' | 'compact' | null;
  iconName?: string | null;
  icon?: StrapiMedia | null;
  iconUrl?: string | null;
  image?: StrapiMedia | null;
  imageUrl?: string | null;
}

export interface ShopifyPartnerSection {
  __component:
    | 'sections.shopify-partner'
    | 'sections.shopify-hero'
    | 'sections.shopify-services'
    | 'sections.shopify-stories'
    | 'sections.shopify-why-choose'
    | 'sections.shopify-feature-band'
    | 'sections.shopify-testimonials'
    | 'sections.shopify-process'
    | 'sections.shopify-form';
  id?: number;
  heroBadge?: string | null;
  heroHeadlinePrefix?: string | null;
  heroHeadlineSerif?: string | null;
  heroDescription?: string | null;
  heroPrimaryCtaLabel?: string | null;
  heroSecondaryCtaLabel?: string | null;
  badges?: AgencyCardItem[];
  trustRating?: string | null;
  trustText?: string | null;
  previewDomain?: string | null;
  previewTag?: string | null;
  conversionLabel?: string | null;
  conversionValue?: string | null;
  conversionBadge?: string | null;
  vitalsLabel?: string | null;
  vitalsValue?: string | null;
  uptimeLabel?: string | null;
  uptimeValue?: string | null;
  pill?: string | null;
  headingPrefix?: string | null;
  headingSerif?: string | null;
  heading?: string | null;
  ctaLabel?: string | null;
  description?: string | null;
  image?: StrapiMedia | null;
  imageUrl?: string | null;
  buttonLabel?: string | null;
  services?: AgencyCardItem[];
  whyChooseItems?: AgencyCardItem[];
  processSteps?: AgencyCardItem[];
  successStories?: AgencyCardItem[];
  testimonials?: AgencyCardItem[];
  features?: AgencyCardItem[];
  serviceOptions?: AgencyCardItem[];
  formHeading?: string | null;
  formDescription?: string | null;
  formButtonLabel?: string | null;
}

export interface AgencyPartnersSection {
  __component:
    | 'sections.agency-partners'
    | 'sections.agency-hero'
    | 'sections.agency-orbit'
    | 'sections.agency-capabilities'
    | 'sections.agency-process'
    | 'sections.agency-benefits'
    | 'sections.agency-models'
    | 'sections.agency-social-proof'
    | 'sections.agency-trust-cta';
  id?: number;
  heroPill?: string | null;
  heroHeadlinePrefix?: string | null;
  heroHeadlineSerif?: string | null;
  heroSubtitle?: string | null;
  heroDescription?: string | null;
  heroPrimaryCtaLabel?: string | null;
  heroSecondaryCtaLabel?: string | null;
  heroSecondaryCtaHref?: string | null;
  heroBadges?: AgencyCardItem[];
  orbitPill?: string | null;
  orbitHeadingPrefix?: string | null;
  orbitHeadingSerif?: string | null;
  centerStarImage?: StrapiMedia | null;
  centerStarImageUrl?: string | null;
  orbitReasons?: AgencyCardItem[];
  capabilitiesPill?: string | null;
  capabilitiesHeadingPrefix?: string | null;
  capabilitiesHeadingSerif?: string | null;
  capabilities?: AgencyCardItem[];
  processPill?: string | null;
  processSteps?: AgencyCardItem[];
  successStories?: AgencyCardItem[];
  testimonials?: AgencyCardItem[];
  benefitsImage?: StrapiMedia | null;
  benefitsImageUrl?: string | null;
  benefitsTickIcon?: StrapiMedia | null;
  benefitsTickIconUrl?: string | null;
  benefits?: AgencyCardItem[];
  modelsPill?: string | null;
  modelsHeading?: string | null;
  engagementModels?: AgencyCardItem[];
  socialProofPill?: string | null;
  socialProofHeadingPrefix?: string | null;
  socialProofHeadingSerif?: string | null;
  socialProofDescription?: string | null;
  socialProofIcon?: StrapiMedia | null;
  socialProofIconUrl?: string | null;
  socialProofItems?: AgencyCardItem[];
  trustPill?: string | null;
  trustHeadingPrefix?: string | null;
  trustHeadingSerif?: string | null;
  trustPillars?: AgencyCardItem[];
  ctaIntroHeadingPrefix?: string | null;
  ctaIntroHeadingSerif?: string | null;
  ctaIntroTagline?: string | null;
  ctaIntroDescription?: string | null;
  ctaHeading?: string | null;
  ctaDescription?: string | null;
  ctaPrimaryLabel?: string | null;
  ctaSecondaryLabel?: string | null;
  ctaSecondaryHref?: string | null;
}

export interface CtaBandSection {
  __component: 'sections.cta-band';
  id?: number;
  heading: string;
  subheading?: string | null;
  buttonLabel?: string | null;
  buttonHref?: string | null;
}

export interface RichContentSection {
  __component: 'sections.rich-content';
  id?: number;
  tag?: string | null;
  headingPrefix?: string | null;
  headingSerif?: string | null;
  body?: string | null;
  ctaLabel?: string | null;
  ctaHref?: string | null;
  metaItems?: SvcBenefitItem[] | null;
  clientOverviewPill?: string | null;
  clientOverviewHeadingPrefix?: string | null;
  clientOverviewHeadingSerif?: string | null;
  clientOverviewCards?: SvcBenefitItem[] | null;
}

export interface InterestOptionItem {
  id?: number;
  label: string;
}

export interface ContactSectionBlock {
  __component: 'sections.contact-section';
  id?: number;
  tag?: string | null;
  headingPrefix?: string | null;
  headingSerif?: string | null;
  subtitle?: string | null;
  showOfficeDetails?: boolean | null;
  callLabel?: string | null;
  callIcon?: StrapiMedia | null;
  callPhones?: string | null;
  emailLabel?: string | null;
  emailIcon?: StrapiMedia | null;
  emailAddresses?: string | null;
  formTitle?: string | null;
  formSubtitle?: string | null;
  formButtonLabel?: string | null;
  formSource?: string | null;
  budgetOptions?: InterestOptionItem[];
  serviceOptions?: InterestOptionItem[];
}

export interface ContactInterestSection {
  __component: 'sections.contact-interest';
  id?: number;
  tag?: string | null;
  headingPrefix?: string | null;
  headingSerif?: string | null;
  headingSuffix?: string | null;
  subtitle?: string | null;
  image?: StrapiMedia | null;
  iconImage?: StrapiMedia | null;
  options?: InterestOptionItem[];
}

export interface JourneyMilestone {
  id?: number;
  era: string;
  title: string;
  description: string;
  isCurrent?: boolean;
}

export interface StatCounterItem {
  id?: number;
  value: string;
  label: string;
}

export interface SolutionCardItem {
  id?: number;
  number: string;
  title: string;
  category?: string | null;
  href?: string | null;
}

export interface WhyChooseReason {
  id?: number;
  icon?: string | null;
  iconImage?: StrapiMedia | { url: string; alternativeText?: string } | null;
  title: string;
  description: string;
}

export interface TickerLabelItem {
  id?: number;
  label: string;
  iconImage?: StrapiMedia | { url: string; alternativeText?: string } | null;
}

export interface TeamMemberItem {
  id?: number;
  name?: string | null;
  role?: string | null;
  linkedinUrl?: string | null;
  linkedinIcon?: StrapiMedia | null;
  photo?: StrapiMedia | null;
}

export interface OfficeLocationItem {
  id?: number;
  country?: string | null;
  regionLabel: string;
  title: string;
  cityRegion?: string | null;
  address: string;
  mapUrl?: string | null;
  isHeadquarters?: boolean;
  countryPreset?: string | null;
  latitude?: number | null;
  longitude?: number | null;
}

export interface WorldMapPinItem {
  id?: number;
  label: string;
  leftPercent?: number;
  topPx?: number;
  flagVariant?: string | null;
  countryPreset?: string | null;
  latitude?: number | null;
  longitude?: number | null;
}

export interface WhoWeAreSection {
  __component: 'sections.who-we-are';
  id?: number;
  pill?: string | null;
  headingPrefix?: string | null;
  headingSerif?: string | null;
  headingSuffix?: string | null;
  description?: string | null;
  ctaLabel?: string | null;
  ctaHref?: string | null;
  metaItems?: SvcBenefitItem[] | null;
  clientOverviewPill?: string | null;
  clientOverviewHeadingPrefix?: string | null;
  clientOverviewHeadingSerif?: string | null;
  clientOverviewCards?: SvcBenefitItem[] | null;
  image?: StrapiMedia | null;
  iconImage?: StrapiMedia | null;
}

export interface JourneyStatsSection {
  __component: 'sections.journey-stats';
  id?: number;
  pill?: string | null;
  headingPrefix?: string | null;
  headingSerif?: string | null;
  headingSuffix?: string | null;
  description?: string | null;
  milestones?: JourneyMilestone[];
  stats?: StatCounterItem[];
}

export interface SolutionsGridSection {
  __component: 'sections.solutions-grid';
  id?: number;
  pill?: string | null;
  headingPrefix?: string | null;
  headingSerif?: string | null;
  headingSuffix?: string | null;
  subtitle?: string | null;
  hasTopOverlap?: boolean | null;
  direction?: 'left' | 'right' | null;
  speedSeconds?: number | null;
  items?: SolutionCardItem[];
}

export interface WhyChooseSection {
  __component: 'sections.why-choose';
  id?: number;
  pill?: string | null;
  headingPrefix?: string | null;
  headingSerif?: string | null;
  headingSuffix?: string | null;
  reasons?: WhyChooseReason[];
  tickerItems?: TickerLabelItem[];
}

export interface VisionMissionSection {
  __component: 'sections.vision-mission';
  id?: number;
  pill?: string | null;
  headingPrefix?: string | null;
  headingSerif?: string | null;
  headingSuffix?: string | null;
  visionIcon?: string | null;
  visionTitle?: string | null;
  visionDescription?: string | null;
  visionCtaLabel?: string | null;
  visionCtaHref?: string | null;
  missionIcon?: string | null;
  missionTitle?: string | null;
  missionDescription?: string | null;
}

export interface TeamShowcaseSection {
  __component: 'sections.team-showcase';
  id?: number;
  pill?: string | null;
  headingPrefix?: string | null;
  headingSerif?: string | null;
  headingSuffix?: string | null;
  executiveLabel?: string | null;
  executiveQuote?: string | null;
  executiveQuoteAuthor?: string | null;
  quoteIcon?: StrapiMedia | null;
  executives?: TeamMemberItem[];
  advisoryTitle?: string | null;
  advisoryMembers?: TeamMemberItem[];
  salesTitle?: string | null;
  salesMembers?: TeamMemberItem[];
}

export interface GlobalOfficesSection {
  __component: 'sections.global-offices';
  id?: number;
  pill?: string | null;
  headingPrefix?: string | null;
  headingSerif?: string | null;
  headingSuffix?: string | null;
  showWorldMap?: boolean | null;
  image?: StrapiMedia | null;
  iconImage?: StrapiMedia | null;
  mapPins?: WorldMapPinItem[];
  offices?: OfficeLocationItem[];
}


/* ─── Service page sub-items ─────────────────────────────────────── */
export interface SvcChallengeItem {
  id?: number;
  icon?: string | null;
  iconImage?: StrapiMedia | null;
  title: string;
  description?: string | null;
}

export interface SvcCapabilityItem {
  id?: number;
  icon?: string | null;
  iconImage?: StrapiMedia | null;
  title: string;
  description?: string | null;
  tag?: string | null;
  more?: string | null;
  isWide?: boolean | null;
  bgColor?: 'lavender' | 'sky' | 'peach' | 'mint' | 'cream' | 'grey' | null;
  customBgColor?: string | null;
  contentAlignment?: 'left' | 'center' | 'right' | null;
  ctaStyle?: 'none' | 'link' | 'button' | null;
  ctaAlignment?: 'left' | 'center' | 'right' | null;
  isDark?: boolean | null;
  ctaLabel?: string | null;
  ctaHref?: string | null;
  metaItems?: SvcBenefitItem[] | null;
  clientOverviewPill?: string | null;
  clientOverviewHeadingPrefix?: string | null;
  clientOverviewHeadingSerif?: string | null;
  clientOverviewCards?: SvcBenefitItem[] | null;
}

export interface SvcBenefitItem {
  id?: number;
  icon?: string | null;
  iconImage?: StrapiMedia | null;
  title: string;
  description?: string | null;
  contentAlignment?: 'left' | 'center' | 'right' | null;
  isDark?: boolean | null;
}

export interface SvcProcessStepItem {
  id?: number;
  number: string;
  title: string;
  description?: string | null;
  contentAlignment?: 'left' | 'center' | 'right' | null;
}

export interface SvcGetItem {
  id?: number;
  label: string;
  icon?: string | null;
  iconImage?: StrapiMedia | null;
}

/* ─── Service page sections ──────────────────────────────────────── */
export type ServiceLayoutVariant =
  | 'ai-solutions'
  | 'custom-software'
  | 'digital-marketing'
  | 'web-saas'
  | 'mobile-app';

export interface SvcIntroSection {
  __component: 'sections.svc-intro';
  id?: number;
  layoutVariant?: ServiceLayoutVariant | null;
  pill?: string | null;
  headingPrefix?: string | null;
  headingSerif?: string | null;
  headingSuffix?: string | null;
  description?: string | null;
  ctaLabel?: string | null;
  ctaHref?: string | null;
  secondaryCtaLabel?: string | null;
  secondaryCtaHref?: string | null;
  metaItems?: SvcBenefitItem[] | null;
  clientOverviewPill?: string | null;
  clientOverviewHeadingPrefix?: string | null;
  clientOverviewHeadingSerif?: string | null;
  clientOverviewCards?: SvcBenefitItem[] | null;
  image?: StrapiMedia | null;
  iconImage?: StrapiMedia | null;
}

export interface SvcChallengesSection {
  __component: 'sections.svc-challenges';
  id?: number;
  pill?: string | null;
  headingPrefix?: string | null;
  headingSerif?: string | null;
  headingSuffix?: string | null;
  description1?: string | null;
  description2?: string | null;
  bodyOne?: string | null;
  bodyTwo?: string | null;
  challengeItems?: SvcChallengeItem[];
}

export interface SvcCapabilitiesSection {
  __component: 'sections.svc-capabilities';
  id?: number;
  layoutVariant?: ServiceLayoutVariant | null;
  pill?: string | null;
  headingPrefix?: string | null;
  headingSerif?: string | null;
  headingSuffix?: string | null;
  description?: string | null;
  descriptionTwo?: string | null;
  showCardCta?: boolean | null;
  useSection80Width?: boolean | null;
  gridColumns?: 'cols_4' | 'cols_3' | 'cols_2' | null;
  capabilityItems?: SvcCapabilityItem[];
}

export interface SvcBenefitsSection {
  __component: 'sections.svc-benefits';
  id?: number;
  layoutVariant?: ServiceLayoutVariant | null;
  pill?: string | null;
  headingPrefix?: string | null;
  headingSerif?: string | null;
  headingSuffix?: string | null;
  description?: string | null;
  benefitItems?: SvcBenefitItem[];
  benefitCards?: SvcBenefitItem[];
}

export interface SvcProcessSection {
  __component: 'sections.svc-process';
  id?: number;
  layoutVariant?: ServiceLayoutVariant | null;
  pill?: string | null;
  headingPrefix?: string | null;
  headingSerif?: string | null;
  headingSuffix?: string | null;
  description?: string | null;
  steps?: SvcProcessStepItem[];
  ctaCard?: {
    title?: string;
    description?: string;
    ctaLabel?: string;
    ctaHref?: string;
  } | null;
}

export interface SvcApproachSection {
  __component: 'sections.svc-approach';
  id?: number;
  layoutVariant?: ServiceLayoutVariant | null;
  pill?: string | null;
  headingPrefix?: string | null;
  headingSerif?: string | null;
  headingSuffix?: string | null;
  description1?: string | null;
  description2?: string | null;
  bodyOne?: string | null;
  bodyTwo?: string | null;
  question?: string | null;
  questionPoints?: SvcGetItem[];
  getBoxTitle?: string | null;
  getBoxItems?: SvcGetItem[];
}

export interface SvcApproachCardItem {
  id?: number;
  icon?: string | null;
  iconImage?: StrapiMedia | null;
  title: string;
  description?: string | null;
  point1?: string | null;
  point2?: string | null;
  point3?: string | null;
  point4?: string | null;
  point5?: string | null;
}

export interface SvcApproachGridSection {
  __component: 'sections.svc-approach-grid';
  id?: number;
  pill?: string | null;
  headingPrefix?: string | null;
  headingSerif?: string | null;
  headingSuffix?: string | null;
  description?: string | null;
  columns?: 'cols_2' | 'cols_3' | null;
  bulletedDescription?: boolean | null;
  cards?: SvcApproachCardItem[];
  image?: StrapiMedia | null;
}

export interface SvcFlexibilitySection {
  __component: 'sections.svc-flexibility';
  id?: number;
  pill?: string | null;
  headingPrefix?: string | null;
  headingSerif?: string | null;
  headingSuffix?: string | null;
  description?: string | null;
  cards?: SvcApproachCardItem[];
  image?: StrapiMedia | null;
}

export interface SvcCtaSection {
  __component: 'sections.svc-cta';
  id?: number;
  layoutVariant?: ServiceLayoutVariant | null;
  pill?: string | null;
  headingPrefix?: string | null;
  headingSerif?: string | null;
  headingSuffix?: string | null;
  description1?: string | null;
  description2?: string | null;
  bodyOne?: string | null;
  bodyTwo?: string | null;
  btn1Label?: string | null;
  btn1Href?: string | null;
  btn2Label?: string | null;
  btn2Href?: string | null;
  ctaLabel?: string | null;
  ctaHref?: string | null;
  metaItems?: SvcBenefitItem[] | null;
  clientOverviewPill?: string | null;
  clientOverviewHeadingPrefix?: string | null;
  clientOverviewHeadingSerif?: string | null;
  clientOverviewCards?: SvcBenefitItem[] | null;
  secondaryCtaLabel?: string | null;
  secondaryCtaHref?: string | null;
}

export interface FaqItemData {
  id?: number;
  question: string;
  answer: string;
  defaultOpen?: boolean | null;
}

export interface FaqSectionData {
  __component: 'sections.faq-section';
  id?: number;
  badgeText?: string | null;
  heading?: string | null;
  headingAccent?: string | null;
  image?: StrapiMedia | null;
  iconImage?: StrapiMedia | null;
  items?: FaqItemData[];
}

export interface ServiceGridSection {
  __component: 'sections.service-grid';
  id?: number;
  pill?: string | null;
  headingPrefix?: string | null;
  headingSerif?: string | null;
  headingSuffix?: string | null;
  description?: string | null;
  showAllServices?: boolean | null;
  showCardCta?: boolean | null;
  showCtaBanner?: boolean | null;
  useSection80Width?: boolean | null;
  services?: ServiceItem[];
}

export interface CsOverviewSection {
  id?: number;
  __component: 'sections.cs-overview';
  pill?: string | null;
  headingPrefix?: string | null;
  headingSerif?: string | null;
  headingSuffix?: string | null;
  description?: string | null;
  ctaLabel?: string | null;
  ctaHref?: string | null;
  image?: StrapiMedia | null;
  metaItems?: { id?: number; label?: string | null; value?: string | null }[];
  clientOverviewCards?: { id?: number; title?: string | null; description?: string | null }[];
}

export interface CsChallengesSection {
  id?: number;
  __component: 'sections.cs-challenges';
  pill?: string | null;
  headingPrefix?: string | null;
  headingSerif?: string | null;
  businessChallenges?: { id?: number; title?: string | null; description?: string | null }[];
  technicalChallenges?: { id?: number; title?: string | null; description?: string | null }[];
}

export interface CsSolutionSection {
  id?: number;
  __component: 'sections.cs-solution';
  pill?: string | null;
  headingPrefix?: string | null;
  headingSerif?: string | null;
  steps?: { id?: number; number?: string | null; title?: string | null; description?: string | null }[];
}

export interface CsResultsSection {
  id?: number;
  __component: 'sections.cs-results';
  pill?: string | null;
  headingPrefix?: string | null;
  headingSerif?: string | null;
  description?: string | null;
  items?: { id?: number; value?: string | null; label?: string | null; description?: string | null }[];
}

export interface CsOutcomesSection {
  id?: number;
  __component: 'sections.cs-outcomes';
  pill?: string | null;
  headingPrefix?: string | null;
  headingSerif?: string | null;
  businessImpact?: { id?: number; title?: string | null; description?: string | null }[];
  technicalOutcomes?: { id?: number; title?: string | null; description?: string | null }[];
}

export interface CsCapabilitiesSection {
  id?: number;
  __component: 'sections.cs-capabilities';
  pill?: string | null;
  headingPrefix?: string | null;
  headingSerif?: string | null;
  description?: string | null;
  items?: { id?: number; title?: string | null; description?: string | null }[];
}

export interface CsPlatformSection {
  id?: number;
  __component: 'sections.cs-platform';
  pill?: string | null;
  headingPrefix?: string | null;
  headingSerif?: string | null;
  description?: string | null;
  cards?: { id?: number; title?: string | null; description?: string | null }[];
  ctaHeadingPrefix?: string | null;
  ctaHeadingSerif?: string | null;
  ctaDescription?: string | null;
  ctaLabel?: string | null;
  ctaHref?: string | null;
}

export type PageSection =
  | HeroSection
  | WhatWeMigrateSection
  | PartnerStripSection
  | AboutSection
  | CapabilitiesSection
  | ProcessSection
  | ProductsShowcaseSection
  | TrustBannerSection
  | CaseStudiesSection
  | DigitalSolutionsSection
  | TestimonialsSection
  | BeforeAfterSection
  | CtaBandSection
  | AgencyPartnersSection
  | ShopifyPartnerSection
  | RichContentSection
  | ContactSectionBlock
  | ContactInterestSection
  | WhoWeAreSection
  | JourneyStatsSection
  | SolutionsGridSection
  | WhyChooseSection
  | VisionMissionSection
  | TeamShowcaseSection
  | GlobalOfficesSection
  | SvcIntroSection
  | SvcChallengesSection
  | SvcCapabilitiesSection
  | SvcBenefitsSection
  | SvcProcessSection
  | SvcApproachSection
  | SvcApproachGridSection
  | SvcFlexibilitySection
  | SvcCtaSection
  | ServiceGridSection
  | FaqSectionData
  | CsOverviewSection
  | CsChallengesSection
  | CsSolutionSection
  | CsResultsSection
  | CsOutcomesSection
  | CsCapabilitiesSection
  | CsPlatformSection;

export interface WhatWeMigrateSection {
  id?: number;
  __component: 'sections.what-we-migrate';
  badgeText?: string | null;
  headingPrefix?: string | null;
  headingSerif?: string | null;
  intro?: string | null;
  items?: {
    id?: number;
    label: string;
    background?: string | null;
    iconName?: string | null;
    iconImage?: StrapiMedia | null;
  }[];
}

export type PageType = 'homepage' | 'about' | 'contact' | 'service' | 'standard';


export interface NavPageRef {
  id?: number;
  documentId?: string;
  title?: string;
  slug?: string;
  isHomepage?: boolean;
}

export interface SubNavItem {
  id?: number;
  label: string;
  description?: string | null;
  route?: string | null;
  page?: NavPageRef | null;
  badge?: string | null;
  openInNewTab?: boolean;
  icon?: StrapiMedia | null;
}

export interface NavItem {
  id?: number;
  label: string;
  route?: string | null;
  page?: NavPageRef | null;
  hasDropdown?: boolean;
  isHighlighted?: boolean;
  openInNewTab?: boolean;
  subItems?: SubNavItem[];
}

export interface NavbarData {
  id?: number;
  documentId?: string;
  name: string;
  slug: string;
  isDefault?: boolean;
  megaMenuIconTheme?: 'dark' | 'light' | null;
  logoImage?: StrapiMedia | null;
  logoHref?: string | null;
  items: NavItem[];
  ctaShow?: boolean;
  ctaLabel?: string | null;
  ctaRoute?: string | null;
  ctaOpenInNewTab?: boolean;
  consultationPopupTheme?: 'dark' | 'light' | null;
  ctaBandShow?: boolean;
  ctaBandHeading?: string | null;
  ctaBandSubheading?: string | null;
  ctaBandButtonLabel?: string | null;
  ctaBandButtonHref?: string | null;
}

export interface FooterLink {
  id?: number;
  label: string;
  route?: string | null;
  page?: NavPageRef | null;
  openInNewTab?: boolean;
}

export interface FooterColumn {
  id?: number;
  title?: string | null;
  links?: FooterLink[];
}

export interface FooterData {
  id?: number;
  documentId?: string;
  name: string;
  slug: string;
  isDefault?: boolean;
  megaMenuIconTheme?: 'dark' | 'light' | null;
  logoImage?: StrapiMedia | null;
  logoAccentText?: string | null;
  aboutText?: string | null;
  aboutLogo?: StrapiMedia | null;
  certificateImages?: StrapiMedia[] | null;
  consultationShow?: boolean;
  consultationTitle?: string | null;
  consultationSubtitle?: string | null;
  consultationButtonLabel?: string | null;
  headlinePrefix?: string | null;
  headlineSerif?: string | null;
  headlineSuffix?: string | null;
  ctaLabel?: string | null;
  ctaRoute?: string | null;
  ctaOpenInNewTab?: boolean;
  consultationPopupTheme?: 'dark' | 'light' | null;
  ctaBandShow?: boolean;
  ctaBandHeading?: string | null;
  ctaBandSubheading?: string | null;
  ctaBandButtonLabel?: string | null;
  ctaBandButtonHref?: string | null;
  linkColumns?: FooterColumn[];
  officeAddress?: string | null;
  officePhones?: string | null;
  contactEmail?: string | null;
  socialLinks?: SocialLink[];
  copyrightText?: string | null;
}

export interface PageItem {
  id?: number;
  documentId: string;
  title: string;
  slug: string;
  isHomepage?: boolean;
  pageType?: PageType;
  caseStudyLayout?: 'layout_1' | 'layout_2';
  summary?: string | null;
  content?: string | null;
  order?: number;
  navbar?: NavbarData | null;
  footer?: FooterData | null;
  seo?: SeoMetadata | null;
  sections?: PageSection[];
}

export interface PageSummary {
  id?: number;
  documentId: string;
  title: string;
  slug: string;
  pageType?: PageType;
  caseStudyLayout?: 'layout_1' | 'layout_2';
  isHomepage?: boolean;
  order?: number;
}

export interface MegaMenuCollectionItem {
  id: number;
  title: string;
  slug: string;
  description?: string | null;
  route?: string | null;
  order?: number;
  icon?: StrapiMedia | null;
  featuredImage?: StrapiMedia | null;
  megaMenuImage?: StrapiMedia | null;
}

export interface LandingPayload {
  navbar?: NavbarData | null;
  footer?: FooterData | null;
  siteSetting: SiteSetting;
  page: PageItem;
  services: ServiceItem[];
  products: ProductItem[];
  industries?: MegaMenuCollectionItem[];
  migrations?: MegaMenuCollectionItem[];
  caseStudies: CaseStudyItem[];
  testimonials: TestimonialItem[];
  pages?: PageSummary[];
}

export interface StrapiHealthStatus {
  ok: boolean;
  status: 'healthy' | 'unhealthy' | 'unreachable';
  service: string;
  database: {
    client: string;
    connected: boolean;
    error?: string;
  };
  timestamp: string;
}

export type PopupTheme = 'dark' | 'light';

export interface ConsultationPopupSettings {
  title?: string | null;
  subtitle?: string | null;
  buttonLabel?: string | null;
  theme?: PopupTheme | null;
  websiteUrlRequired?: boolean | null;
}

export interface ServiceQuotePopupSettings {
  title?: string | null;
  buttonLabel?: string | null;
  theme?: PopupTheme | null;
  addressRequired?: boolean | null;
  messageRequired?: boolean | null;
}

export interface ProductQuotePopupSettings {
  title?: string | null;
  buttonLabel?: string | null;
  theme?: PopupTheme | null;
  messageRequired?: boolean | null;
}

export interface IndustryConsultationPopupSettings {
  title?: string | null;
  subtitle?: string | null;
  buttonLabel?: string | null;
  theme?: PopupTheme | null;
}

export interface AgencyPartnerPopupSettings {
  badgeLabel?: string | null;
  title?: string | null;
  buttonLabel?: string | null;
  theme?: PopupTheme | null;
  websiteUrlRequired?: boolean | null;
  messageRequired?: boolean | null;
}

export interface EventRegistrationPopupSettings {
  buttonLabel?: string | null;
  theme?: PopupTheme | null;
  occupationRequired?: boolean | null;
  locationRequired?: boolean | null;
}

export interface PopupFormSettings {
  consultation?: ConsultationPopupSettings | null;
  services?: ServiceQuotePopupSettings | null;
  products?: ProductQuotePopupSettings | null;
  industries?: IndustryConsultationPopupSettings | null;
  agencyPartner?: AgencyPartnerPopupSettings | null;
  eventRegistration?: EventRegistrationPopupSettings | null;
}
