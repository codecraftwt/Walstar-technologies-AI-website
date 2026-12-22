import type { Schema, Struct } from '@strapi/strapi';

export interface AboutMapPin extends Struct.ComponentSchema {
  collectionName: 'components_about_map_pins';
  info: {
    displayName: 'World Map Pin';
    icon: 'earth';
  };
  attributes: {
    countryPreset: Schema.Attribute.Enumeration<
      [
        'india_kolhapur_hq',
        'india_pune',
        'india_mumbai',
        'india_delhi',
        'india_bengaluru',
        'india_hyderabad',
        'usa_dallas',
        'usa_newyork',
        'usa_sanfrancisco',
        'usa_chicago',
        'usa_seattle',
        'usa_austin',
        'uk_london',
        'uk_manchester',
        'uk_edinburgh',
        'australia_brisbane',
        'australia_sydney',
        'australia_melbourne',
        'australia_perth',
        'uae_dubai',
        'uae_abudhabi',
        'saudi_arabia_riyadh',
        'qatar_doha',
        'singapore',
        'japan_tokyo',
        'malaysia_kualalumpur',
        'newzealand_auckland',
        'germany_berlin',
        'germany_frankfurt',
        'france_paris',
        'netherlands_amsterdam',
        'switzerland_zurich',
        'ireland_dublin',
        'canada_toronto',
        'canada_vancouver',
        'brazil_saopaulo',
        'south_africa_capetown',
        'custom_coordinates',
      ]
    >;
    flagVariant: Schema.Attribute.Enumeration<
      [
        'us',
        'in',
        'au',
        'uk',
        'ae',
        'sg',
        'ca',
        'de',
        'fr',
        'jp',
        'sa',
        'za',
        'br',
      ]
    > &
      Schema.Attribute.DefaultTo<'in'>;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    latitude: Schema.Attribute.Decimal;
    leftPercent: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<50>;
    longitude: Schema.Attribute.Decimal;
    topPx: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<14>;
  };
}

export interface AboutMilestone extends Struct.ComponentSchema {
  collectionName: 'components_about_milestones';
  info: {
    displayName: 'Journey Milestone';
    icon: 'clock';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    era: Schema.Attribute.String & Schema.Attribute.Required;
    isCurrent: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface AboutOfficeLocation extends Struct.ComponentSchema {
  collectionName: 'components_about_office_locations';
  info: {
    displayName: 'Office Location';
    icon: 'pinMap';
  };
  attributes: {
    address: Schema.Attribute.Text & Schema.Attribute.Required;
    cityRegion: Schema.Attribute.String;
    country: Schema.Attribute.Enumeration<
      [
        'United States',
        'India',
        'United Kingdom',
        'Australia',
        'United Arab Emirates',
        'Canada',
        'Germany',
        'Singapore',
        'France',
        'Japan',
        'Saudi Arabia',
        'Qatar',
        'Malaysia',
        'New Zealand',
        'Netherlands',
        'Switzerland',
        'Ireland',
        'Brazil',
        'South Africa',
        'Other',
      ]
    >;
    countryPreset: Schema.Attribute.Enumeration<
      [
        'usa_dover_nh',
        'usa',
        'uk',
        'australia',
        'india',
        'india_kolhapur_hq',
        'india_pune',
        'india_mumbai',
        'india_delhi',
        'india_bengaluru',
        'india_hyderabad',
        'usa_dallas',
        'usa_newyork',
        'usa_sanfrancisco',
        'usa_chicago',
        'usa_seattle',
        'usa_austin',
        'uk_london',
        'uk_manchester',
        'uk_edinburgh',
        'australia_brisbane',
        'australia_sydney',
        'australia_melbourne',
        'australia_perth',
        'uae_dubai',
        'uae_abudhabi',
        'saudi_arabia_riyadh',
        'qatar_doha',
        'singapore',
        'japan_tokyo',
        'malaysia_kualalumpur',
        'newzealand_auckland',
        'germany_berlin',
        'germany_frankfurt',
        'france_paris',
        'netherlands_amsterdam',
        'switzerland_zurich',
        'ireland_dublin',
        'canada_toronto',
        'canada_vancouver',
        'brazil_saopaulo',
        'south_africa_capetown',
        'custom_coordinates',
      ]
    >;
    isHeadquarters: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
    latitude: Schema.Attribute.Decimal;
    longitude: Schema.Attribute.Decimal;
    mapUrl: Schema.Attribute.String;
    regionLabel: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface AboutRatingPlatform extends Struct.ComponentSchema {
  collectionName: 'components_about_rating_platforms';
  info: {
    displayName: 'Rating Platform';
    icon: 'star';
  };
  attributes: {
    href: Schema.Attribute.String;
    logo: Schema.Attribute.Media<'images'>;
    name: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface AboutSolutionItem extends Struct.ComponentSchema {
  collectionName: 'components_about_solution_items';
  info: {
    displayName: 'Solution Card';
    icon: 'grid';
  };
  attributes: {
    category: Schema.Attribute.String;
    href: Schema.Attribute.String & Schema.Attribute.DefaultTo<'/service-1'>;
    number: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface AboutStatItem extends Struct.ComponentSchema {
  collectionName: 'components_about_stat_items';
  info: {
    displayName: 'Stat Counter';
    icon: 'chartBubble';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    value: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface AboutTeamMember extends Struct.ComponentSchema {
  collectionName: 'components_about_team_members';
  info: {
    displayName: 'Team Member';
    icon: 'user';
  };
  attributes: {
    linkedinIcon: Schema.Attribute.Media<'images'>;
    linkedinUrl: Schema.Attribute.String;
    name: Schema.Attribute.String;
    photo: Schema.Attribute.Media<'images'>;
    role: Schema.Attribute.Text;
  };
}

export interface AboutTickerItem extends Struct.ComponentSchema {
  collectionName: 'components_about_ticker_items';
  info: {
    displayName: 'Ticker Item';
    icon: 'check';
  };
  attributes: {
    iconImage: Schema.Attribute.Media<'images'>;
    label: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface AboutWhyReason extends Struct.ComponentSchema {
  collectionName: 'components_about_why_reasons';
  info: {
    displayName: 'Why Choose Reason';
    icon: 'star';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    iconImage: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface CaseStudyCapabilityItem extends Struct.ComponentSchema {
  collectionName: 'components_case_study_capability_items';
  info: {
    displayName: 'Case Study Capability Item';
    icon: 'check';
  };
  attributes: {
    description: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface CaseStudyChallengeItem extends Struct.ComponentSchema {
  collectionName: 'components_case_study_challenge_items';
  info: {
    displayName: 'Case Study Challenge Item';
    icon: 'alertTriangle';
  };
  attributes: {
    description: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface CaseStudyMetaItem extends Struct.ComponentSchema {
  collectionName: 'components_case_study_meta_items';
  info: {
    displayName: 'Case Study Meta Item';
    icon: 'tag';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    value: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface CaseStudyOutcomeItem extends Struct.ComponentSchema {
  collectionName: 'components_case_study_outcome_items';
  info: {
    displayName: 'Case Study Outcome Item';
    icon: 'checkCircle';
  };
  attributes: {
    description: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface CaseStudyOverviewCard extends Struct.ComponentSchema {
  collectionName: 'components_case_study_overview_cards';
  info: {
    displayName: 'Case Study Overview Card';
    icon: 'file';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    title: Schema.Attribute.String;
  };
}

export interface CaseStudyResultItem extends Struct.ComponentSchema {
  collectionName: 'components_case_study_result_items';
  info: {
    displayName: 'Case Study Result Item';
    icon: 'chartBubble';
  };
  attributes: {
    description: Schema.Attribute.Text;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    value: Schema.Attribute.String;
  };
}

export interface CaseStudySolutionStep extends Struct.ComponentSchema {
  collectionName: 'components_case_study_solution_steps';
  info: {
    displayName: 'Case Study Solution Step';
    icon: 'bulletList';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    number: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ElementsDigitalSolutionItem extends Struct.ComponentSchema {
  collectionName: 'components_elements_digital_solution_items';
  info: {
    displayName: 'Digital Solution Item';
    icon: 'apps';
  };
  attributes: {
    color: Schema.Attribute.String & Schema.Attribute.DefaultTo<'bg-[#DFF1FF]'>;
    icon: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface FooterFooterColumn extends Struct.ComponentSchema {
  collectionName: 'components_footer_footer_columns';
  info: {
    displayName: 'Footer Column';
    icon: 'bulletList';
  };
  attributes: {
    links: Schema.Attribute.Component<'footer.footer-link', true>;
    title: Schema.Attribute.String;
  };
}

export interface FooterFooterLink extends Struct.ComponentSchema {
  collectionName: 'components_footer_footer_links';
  info: {
    displayName: 'Footer Link';
    icon: 'link';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    openInNewTab: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    page: Schema.Attribute.Relation<'oneToOne', 'api::page.page'>;
    route: Schema.Attribute.String;
  };
}

export interface HomeProcessStep extends Struct.ComponentSchema {
  collectionName: 'components_home_process_steps';
  info: {
    displayName: 'Process Step';
    icon: 'bulletList';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    isHighlighted: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    stepNumber: Schema.Attribute.Integer & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface IndustryMetricItem extends Struct.ComponentSchema {
  collectionName: 'components_industry_metric_items';
  info: {
    displayName: 'Industry Metric Item';
  };
  attributes: {
    index: Schema.Attribute.String;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    unit: Schema.Attribute.String;
    value: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface IndustryPackageFeature extends Struct.ComponentSchema {
  collectionName: 'components_industry_package_features';
  info: {
    displayName: 'Package Feature';
  };
  attributes: {
    included: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    label: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface IndustryPortfolioItem extends Struct.ComponentSchema {
  collectionName: 'components_industry_portfolio_items';
  info: {
    displayName: 'Industry Portfolio Item';
  };
  attributes: {
    href: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images'>;
    imageUrl: Schema.Attribute.String;
    index: Schema.Attribute.String;
    platform: Schema.Attribute.String;
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface IndustryPricingPackage extends Struct.ComponentSchema {
  collectionName: 'components_industry_pricing_packages';
  info: {
    displayName: 'Industry Pricing Package';
  };
  attributes: {
    cta: Schema.Attribute.String;
    features: Schema.Attribute.Component<'industry.package-feature', true>;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    popular: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    price: Schema.Attribute.String & Schema.Attribute.Required;
    sub: Schema.Attribute.String;
    tier: Schema.Attribute.String;
    unit: Schema.Attribute.String;
  };
}

export interface MigrationComparisonCard extends Struct.ComponentSchema {
  collectionName: 'components_migration_comparison_cards';
  info: {
    displayName: 'Comparison Card';
  };
  attributes: {
    problemDescription: Schema.Attribute.Text & Schema.Attribute.Required;
    problemIcon: Schema.Attribute.String;
    problemTitle: Schema.Attribute.String & Schema.Attribute.Required;
    solutionDescription: Schema.Attribute.Text & Schema.Attribute.Required;
    solutionIcon: Schema.Attribute.String;
    solutionTitle: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface MigrationComparisonRow extends Struct.ComponentSchema {
  collectionName: 'components_migration_comparison_rows';
  info: {
    displayName: 'Comparison Row';
  };
  attributes: {
    feature: Schema.Attribute.String & Schema.Attribute.Required;
    leftValue: Schema.Attribute.Text & Schema.Attribute.Required;
    rightValue: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface MigrationFeatureItem extends Struct.ComponentSchema {
  collectionName: 'components_migration_feature_items';
  info: {
    displayName: 'Feature Item';
  };
  attributes: {
    iconName: Schema.Attribute.String;
    label: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface MigrationMigrateItem extends Struct.ComponentSchema {
  collectionName: 'components_migration_migrate_items';
  info: {
    displayName: 'Migrate Item';
  };
  attributes: {
    background: Schema.Attribute.String;
    iconImage: Schema.Attribute.Media<'images'>;
    iconName: Schema.Attribute.String;
    label: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface MigrationResultMetric extends Struct.ComponentSchema {
  collectionName: 'components_migration_result_metrics';
  info: {
    displayName: 'Result Metric';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    source: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface MigrationStatItem extends Struct.ComponentSchema {
  collectionName: 'components_migration_stat_items';
  info: {
    displayName: 'Stat Item';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    value: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface NavigationNavItem extends Struct.ComponentSchema {
  collectionName: 'components_navigation_nav_items';
  info: {
    displayName: 'Nav Item';
    icon: 'bulletList';
  };
  attributes: {
    hasDropdown: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    isHighlighted: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    openInNewTab: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    page: Schema.Attribute.Relation<'oneToOne', 'api::page.page'>;
    route: Schema.Attribute.String;
    subItems: Schema.Attribute.Component<'navigation.sub-nav-item', true>;
  };
}

export interface NavigationSubNavItem extends Struct.ComponentSchema {
  collectionName: 'components_navigation_sub_nav_items';
  info: {
    displayName: 'Sub Nav Item';
    icon: 'arrowRight';
  };
  attributes: {
    badge: Schema.Attribute.String;
    description: Schema.Attribute.String;
    icon: Schema.Attribute.Media<'images'>;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    openInNewTab: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    page: Schema.Attribute.Relation<'oneToOne', 'api::page.page'>;
    route: Schema.Attribute.String;
  };
}

export interface SectionsAbout extends Struct.ComponentSchema {
  collectionName: 'components_sections_abouts';
  info: {
    displayName: 'About Section';
    icon: 'information';
  };
  attributes: {
    ctaHref: Schema.Attribute.String & Schema.Attribute.DefaultTo<'/about-us'>;
    ctaLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'More About Us \u2197'>;
    description: Schema.Attribute.Text;
    headingPrefix: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'The team behind'>;
    headingSerif: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'smarter'>;
    headingSuffix: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'automation'>;
    highlightDescription: Schema.Attribute.Text;
    highlightIcon: Schema.Attribute.Media<'images'>;
    highlightTitle: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Engineering an Intelligent Future'>;
    primaryImage: Schema.Attribute.Media<'images'>;
    ratingLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Rated 4.7/5 on'>;
    ratingPlatforms: Schema.Attribute.Component<'about.rating-platform', true>;
    ratingStars: Schema.Attribute.Float &
      Schema.Attribute.SetMinMax<
        {
          max: 5;
          min: 0;
        },
        number
      > &
      Schema.Attribute.DefaultTo<5>;
    secondaryImage: Schema.Attribute.Media<'images'>;
    stats: Schema.Attribute.Component<'about.stat-item', true>;
    tag: Schema.Attribute.String & Schema.Attribute.DefaultTo<'About us'>;
  };
}

export interface SectionsBeforeAfter extends Struct.ComponentSchema {
  collectionName: 'components_sections_before_afters';
  info: {
    displayName: 'Before & After Comparison';
    icon: 'contrast';
  };
  attributes: {
    afterCaption: Schema.Attribute.Text;
    afterEyebrow: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'The Solution'>;
    afterImage: Schema.Attribute.Media<'images'>;
    afterTitle: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'With Walstar'>;
    beforeCaption: Schema.Attribute.Text;
    beforeEyebrow: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'The Problem'>;
    beforeImage: Schema.Attribute.Media<'images'>;
    beforeTitle: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Before Walstar'>;
  };
}

export interface SectionsCapabilities extends Struct.ComponentSchema {
  collectionName: 'components_sections_capabilities';
  info: {
    displayName: 'Capabilities';
    icon: 'cog';
  };
  attributes: {
    descriptionTwo: Schema.Attribute.Text;
    gridColumns: Schema.Attribute.Enumeration<['cols_4', 'cols_3']> &
      Schema.Attribute.DefaultTo<'cols_4'>;
    headingPrefix: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'What we'>;
    headingSerif: Schema.Attribute.String & Schema.Attribute.DefaultTo<'do'>;
    headingSuffix: Schema.Attribute.String;
    overlapBannerCtaHref: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'/contact'>;
    overlapBannerCtaLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Discuss Your Project \u2197'>;
    overlapBannerDescription: Schema.Attribute.Text;
    overlapBannerTitle: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<"Have a Project in Mind? Let's Build It Together.">;
    pill: Schema.Attribute.String & Schema.Attribute.DefaultTo<'Capabilities'>;
    services: Schema.Attribute.Relation<'oneToMany', 'api::service.service'>;
    showAllServices: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<true>;
    showCardCta: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    showOverlapBanner: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<true>;
    subtitle: Schema.Attribute.Text;
    useSection80Width: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
  };
}

export interface SectionsCaseStudies extends Struct.ComponentSchema {
  collectionName: 'components_sections_case_studies';
  info: {
    displayName: 'Case Studies Section';
    icon: 'briefcase';
  };
  attributes: {
    caseStudies: Schema.Attribute.Relation<
      'oneToMany',
      'api::case-study.case-study'
    >;
    ctaBannerDescription: Schema.Attribute.Text;
    ctaBannerHref: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'/contact'>;
    ctaBannerLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Discuss Your Project'>;
    ctaBannerTitle: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<"Let's Turn Your Idea Into Something Exceptional.">;
    ctaHref: Schema.Attribute.String & Schema.Attribute.DefaultTo<'#cta'>;
    ctaLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Discover all Projects \u2197'>;
    headingPrefix: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Results That'>;
    headingSerif: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Speak for Themselves'>;
    showAllCaseStudies: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<true>;
    subtitle: Schema.Attribute.Text;
    tag: Schema.Attribute.String & Schema.Attribute.DefaultTo<'Case Study'>;
  };
}

export interface SectionsComparisonTable extends Struct.ComponentSchema {
  collectionName: 'components_sections_comparison_tables';
  info: {
    displayName: 'Comparison Table';
  };
  attributes: {
    badgeText: Schema.Attribute.String;
    headingPrefix: Schema.Attribute.String;
    headingSerif: Schema.Attribute.String;
    intro: Schema.Attribute.Text;
    leftColumnLabel: Schema.Attribute.String;
    rightColumnLabel: Schema.Attribute.String;
    rows: Schema.Attribute.Component<'migration.comparison-row', true>;
  };
}

export interface SectionsContactInterest extends Struct.ComponentSchema {
  collectionName: 'components_sections_contact_interests';
  info: {
    displayName: 'Contact Interest';
    icon: 'handHeart';
  };
  attributes: {
    headingPrefix: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<"Let's build something">;
    headingSerif: Schema.Attribute.String & Schema.Attribute.DefaultTo<'great'>;
    headingSuffix: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'together'>;
    image: Schema.Attribute.Media<'images'>;
    options: Schema.Attribute.Component<'shared.interest-option', true>;
    subtitle: Schema.Attribute.Text;
    tag: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Contact Walstar'>;
  };
}

export interface SectionsContactSection extends Struct.ComponentSchema {
  collectionName: 'components_sections_contact_sections';
  info: {
    displayName: 'Contact Section';
    icon: 'envelop';
  };
  attributes: {
    budgetOptions: Schema.Attribute.Component<'shared.interest-option', true>;
    callIcon: Schema.Attribute.Media<'images'>;
    callLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Call Us :'>;
    callPhones: Schema.Attribute.Text;
    emailAddresses: Schema.Attribute.Text;
    emailIcon: Schema.Attribute.Media<'images'>;
    emailLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Email Us :'>;
    formButtonLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Send Message \u2197'>;
    formSource: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'contact-page'>;
    formSubtitle: Schema.Attribute.Text;
    formTitle: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<"Let's Get Started">;
    headingPrefix: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Reach out'>;
    headingSerif: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'directly'>;
    serviceOptions: Schema.Attribute.Component<'shared.interest-option', true>;
    showOfficeDetails: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<true>;
    subtitle: Schema.Attribute.Text;
    tag: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<"Let's talk about your business">;
  };
}

export interface SectionsCsCapabilities extends Struct.ComponentSchema {
  collectionName: 'components_sections_cs_capabilities';
  info: {
    displayName: 'Case Study Capabilities';
    icon: 'grid';
  };
  attributes: {
    description: Schema.Attribute.Text;
    headingPrefix: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'What the Project '>;
    headingSerif: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Delivers'>;
    items: Schema.Attribute.Component<'case-study.capability-item', true>;
    pill: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'KEY CAPABILITIES'>;
  };
}

export interface SectionsCsChallenges extends Struct.ComponentSchema {
  collectionName: 'components_sections_cs_challenges';
  info: {
    displayName: 'Case Study Challenges';
    icon: 'shield';
  };
  attributes: {
    businessChallenges: Schema.Attribute.Component<
      'case-study.challenge-item',
      true
    >;
    headingPrefix: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Business & '>;
    headingSerif: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Technical Challenges'>;
    pill: Schema.Attribute.String & Schema.Attribute.DefaultTo<'CHALLENGES'>;
    technicalChallenges: Schema.Attribute.Component<
      'case-study.challenge-item',
      true
    >;
  };
}

export interface SectionsCsOutcomes extends Struct.ComponentSchema {
  collectionName: 'components_sections_cs_outcomes';
  info: {
    displayName: 'Case Study Outcomes';
    icon: 'checkCircle';
  };
  attributes: {
    businessImpact: Schema.Attribute.Component<'case-study.outcome-item', true>;
    headingPrefix: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Business Impact & '>;
    headingSerif: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Technical Outcomes'>;
    pill: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'PROJECT OUTCOMES'>;
    technicalOutcomes: Schema.Attribute.Component<
      'case-study.outcome-item',
      true
    >;
  };
}

export interface SectionsCsOverview extends Struct.ComponentSchema {
  collectionName: 'components_sections_cs_overviews';
  info: {
    displayName: 'Case Study Overview';
    icon: 'feather';
  };
  attributes: {
    clientOverviewCards: Schema.Attribute.Component<
      'case-study.overview-card',
      true
    >;
    ctaHref: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'#footer-consultation'>;
    ctaLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Visit the website \u2197'>;
    description: Schema.Attribute.Text;
    headingPrefix: Schema.Attribute.String;
    headingSerif: Schema.Attribute.String;
    headingSuffix: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images'>;
    metaItems: Schema.Attribute.Component<'case-study.meta-item', true>;
    pill: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'CASE STUDY OVERVIEW'>;
  };
}

export interface SectionsCsPlatform extends Struct.ComponentSchema {
  collectionName: 'components_sections_cs_platforms';
  info: {
    displayName: 'Case Study Platform';
    icon: 'server';
  };
  attributes: {
    cards: Schema.Attribute.Component<'case-study.overview-card', true>;
    ctaDescription: Schema.Attribute.Text;
    ctaHeadingPrefix: Schema.Attribute.String;
    ctaHeadingSerif: Schema.Attribute.String;
    ctaHref: Schema.Attribute.String;
    ctaLabel: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    headingPrefix: Schema.Attribute.String;
    headingSerif: Schema.Attribute.String;
    pill: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'ABOUT THE PLATFORM'>;
  };
}

export interface SectionsCsResults extends Struct.ComponentSchema {
  collectionName: 'components_sections_cs_results';
  info: {
    displayName: 'Case Study Results';
    icon: 'chartPie';
  };
  attributes: {
    description: Schema.Attribute.Text;
    headingPrefix: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Measurable Impact & '>;
    headingSerif: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Performance'>;
    items: Schema.Attribute.Component<'case-study.result-item', true>;
    pill: Schema.Attribute.String & Schema.Attribute.DefaultTo<'RESULTS'>;
  };
}

export interface SectionsCsSolution extends Struct.ComponentSchema {
  collectionName: 'components_sections_cs_solutions';
  info: {
    displayName: 'Case Study Solution';
    icon: 'cogs';
  };
  attributes: {
    headingPrefix: Schema.Attribute.String & Schema.Attribute.DefaultTo<'Our '>;
    headingSerif: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Solution'>;
    pill: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'SOLUTION & TECHNOLOGIES'>;
    steps: Schema.Attribute.Component<'case-study.solution-step', true>;
  };
}

export interface SectionsCtaBand extends Struct.ComponentSchema {
  collectionName: 'components_sections_cta_bands';
  info: {
    displayName: 'CTA Band';
    icon: 'rocket';
  };
  attributes: {
    buttonHref: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'#footer-contact'>;
    buttonLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Schedule a Demo Call \u2197'>;
    heading: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'Ready to Make Something Awesome?'>;
    pill: Schema.Attribute.String & Schema.Attribute.DefaultTo<'Get in touch'>;
    subheading: Schema.Attribute.Text;
  };
}

export interface SectionsDigitalSolutions extends Struct.ComponentSchema {
  collectionName: 'components_sections_digital_solutions';
  info: {
    displayName: 'Digital Solutions';
    icon: 'grid';
  };
  attributes: {
    description: Schema.Attribute.Text;
    headingPrefix: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Digital Solutions For Different'>;
    headingSerif: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Business Needs'>;
    items: Schema.Attribute.Component<'elements.digital-solution-item', true>;
    tag: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Digital Solutions'>;
  };
}

export interface SectionsFaqSection extends Struct.ComponentSchema {
  collectionName: 'components_sections_faq_sections';
  info: {
    description: 'Frequently asked questions accordion section';
    displayName: 'FAQ Section';
    icon: 'question';
  };
  attributes: {
    badgeText: Schema.Attribute.String & Schema.Attribute.DefaultTo<'FAQ'>;
    heading: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Common Questions About\nWorking'>;
    headingAccent: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'With Walstar'>;
    image: Schema.Attribute.Media<'images'>;
    items: Schema.Attribute.Component<'shared.faq-item', true>;
  };
}

export interface SectionsGlobalOffices extends Struct.ComponentSchema {
  collectionName: 'components_sections_global_offices';
  info: {
    displayName: 'Global Offices';
    icon: 'globe';
  };
  attributes: {
    headingPrefix: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Our global'>;
    headingSerif: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'offices'>;
    headingSuffix: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images'>;
    mapPins: Schema.Attribute.Component<'about.map-pin', true>;
    offices: Schema.Attribute.Component<'about.office-location', true>;
    pill: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Areas we serve'>;
    showWorldMap: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
  };
}

export interface SectionsHero extends Struct.ComponentSchema {
  collectionName: 'components_sections_heroes';
  info: {
    displayName: 'Hero Section';
    icon: 'crown';
  };
  attributes: {
    backgroundImage: Schema.Attribute.Media<'images'>;
    backgroundVideo: Schema.Attribute.Media<'videos'>;
    backgroundVideoUrl: Schema.Attribute.String;
    chip: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'AI-Powered Innovation \u2022 Digital Solutions \u2022 Business Growth'>;
    description: Schema.Attribute.Text;
    headlinePrefix: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Transform Your Business With'>;
    headlineSerif: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'The Power'>;
    headlineSuffix: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'of AI.'>;
    primaryCtaHref: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'#cap'>;
    primaryCtaLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Explore AI Solutions \u2197'>;
    secondaryCtaHref: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'#case'>;
    secondaryCtaLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Discover your Project \u2197'>;
    variant: Schema.Attribute.Enumeration<['default', 'compact']> &
      Schema.Attribute.DefaultTo<'default'>;
  };
}

export interface SectionsIndustryHighlights extends Struct.ComponentSchema {
  collectionName: 'components_sections_industry_highlights';
  info: {
    displayName: 'Industry Highlights & Metrics';
  };
  attributes: {
    heroPoints: Schema.Attribute.Component<'shared.text-item', true>;
    showcaseDescription: Schema.Attribute.Text;
    showcaseFrameLabel: Schema.Attribute.String;
    showcaseFrameMeta: Schema.Attribute.String;
    showcaseHeadingAccent: Schema.Attribute.String;
    showcaseHeadingPrefix: Schema.Attribute.String;
    showcaseHeadingSuffix: Schema.Attribute.String;
    showcaseImage: Schema.Attribute.Media<'images'>;
    showcaseImageUrl: Schema.Attribute.String;
    showcasePill: Schema.Attribute.String;
    showcaseSpec1Desc: Schema.Attribute.String;
    showcaseSpec1Title: Schema.Attribute.String;
    showcaseSpec2Desc: Schema.Attribute.String;
    showcaseSpec2Title: Schema.Attribute.String;
    stats: Schema.Attribute.Component<'industry.metric-item', true>;
  };
}

export interface SectionsIndustryPackages extends Struct.ComponentSchema {
  collectionName: 'components_sections_industry_packages';
  info: {
    displayName: 'Industry Pricing Packages';
  };
  attributes: {
    headingAccent: Schema.Attribute.String;
    headingPrefix: Schema.Attribute.String;
    intro: Schema.Attribute.Text;
    items: Schema.Attribute.Component<'industry.pricing-package', true>;
    pill: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Pricing & Packages'>;
  };
}

export interface SectionsIndustryPortfolio extends Struct.ComponentSchema {
  collectionName: 'components_sections_industry_portfolios';
  info: {
    displayName: 'Industry Portfolio';
  };
  attributes: {
    headingAccent: Schema.Attribute.String;
    headingPrefix: Schema.Attribute.String;
    intro: Schema.Attribute.Text;
    items: Schema.Attribute.Component<'industry.portfolio-item', true>;
    pill: Schema.Attribute.String & Schema.Attribute.DefaultTo<'Selected Work'>;
  };
}

export interface SectionsJourneyStats extends Struct.ComponentSchema {
  collectionName: 'components_sections_journey_stats';
  info: {
    displayName: 'Journey & Stats';
    icon: 'chartCircle';
  };
  attributes: {
    description: Schema.Attribute.Text;
    headingPrefix: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'From first idea to'>;
    headingSerif: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'lasting impact'>;
    headingSuffix: Schema.Attribute.String;
    milestones: Schema.Attribute.Component<'about.milestone', true>;
    pill: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'The Walstar Way'>;
    stats: Schema.Attribute.Component<'about.stat-item', true>;
  };
}

export interface SectionsMigrationAudit extends Struct.ComponentSchema {
  collectionName: 'components_sections_migration_audits';
  info: {
    displayName: 'Migration Audit';
  };
  attributes: {
    badgeText: Schema.Attribute.String;
    ctaHref: Schema.Attribute.String;
    ctaLabel: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    headingPrefix: Schema.Attribute.String;
    headingSerif: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images'>;
    items: Schema.Attribute.Component<'shared.text-item', true>;
    subtitle: Schema.Attribute.String;
  };
}

export interface SectionsMigrationComparison extends Struct.ComponentSchema {
  collectionName: 'components_sections_migration_comparisons';
  info: {
    displayName: 'Migration Comparison';
  };
  attributes: {
    badgeText: Schema.Attribute.String;
    cards: Schema.Attribute.Component<'migration.comparison-card', true>;
    headingPrefix: Schema.Attribute.String;
    headingSerif: Schema.Attribute.String;
    intro: Schema.Attribute.Text;
  };
}

export interface SectionsMigrationIntro extends Struct.ComponentSchema {
  collectionName: 'components_sections_migration_intros';
  info: {
    displayName: 'Migration Intro';
  };
  attributes: {
    badgeText: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    features: Schema.Attribute.Component<'migration.feature-item', true>;
    formSubmitLabel: Schema.Attribute.String;
    formTitle: Schema.Attribute.String;
    headingPrefix: Schema.Attribute.String;
    headingSerif: Schema.Attribute.String;
  };
}

export interface SectionsMigrationResults extends Struct.ComponentSchema {
  collectionName: 'components_sections_migration_results';
  info: {
    displayName: 'Migration Results';
  };
  attributes: {
    afterLabel: Schema.Attribute.String;
    afterPlatform: Schema.Attribute.String;
    afterScore: Schema.Attribute.String;
    afterStatus: Schema.Attribute.String;
    authorName: Schema.Attribute.String;
    authorRole: Schema.Attribute.String;
    badgeText: Schema.Attribute.String;
    beforeLabel: Schema.Attribute.String;
    beforePlatform: Schema.Attribute.String;
    beforeScore: Schema.Attribute.String;
    beforeStatus: Schema.Attribute.String;
    headingPrefix: Schema.Attribute.String;
    headingSerif: Schema.Attribute.String;
    highlights: Schema.Attribute.Component<'shared.text-item', true>;
    metrics: Schema.Attribute.Component<'migration.result-metric', true>;
    quote: Schema.Attribute.Text;
  };
}

export interface SectionsMigrationStats extends Struct.ComponentSchema {
  collectionName: 'components_sections_migration_stats';
  info: {
    displayName: 'Migration Stats';
  };
  attributes: {
    headingPrefix: Schema.Attribute.String;
    headingSerif: Schema.Attribute.String;
    stats: Schema.Attribute.Component<'migration.stat-item', true>;
  };
}

export interface SectionsPartnerStrip extends Struct.ComponentSchema {
  collectionName: 'components_sections_partner_strips';
  info: {
    displayName: "Partner Logo's";
    icon: 'apps';
  };
  attributes: {
    animationDurationSeconds: Schema.Attribute.Integer &
      Schema.Attribute.CustomField<'global::speed-slider'> &
      Schema.Attribute.SetMinMax<
        {
          max: 120;
          min: 4;
        },
        number
      > &
      Schema.Attribute.DefaultTo<90>;
    ariaLabel: Schema.Attribute.String & Schema.Attribute.DefaultTo<'Partners'>;
    logos: Schema.Attribute.Component<'shared.partner-logo', true>;
    scrollDirection: Schema.Attribute.Enumeration<['left', 'right']> &
      Schema.Attribute.DefaultTo<'left'>;
  };
}

export interface SectionsProcess extends Struct.ComponentSchema {
  collectionName: 'components_sections_processes';
  info: {
    displayName: 'Process';
    icon: 'arrowRight';
  };
  attributes: {
    hasTopOverlap: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    headingPrefix: Schema.Attribute.String & Schema.Attribute.DefaultTo<'From'>;
    headingSerif: Schema.Attribute.String & Schema.Attribute.DefaultTo<'idea'>;
    headingSuffix: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'to production'>;
    note: Schema.Attribute.Text;
    pill: Schema.Attribute.String & Schema.Attribute.DefaultTo<'What we do'>;
    steps: Schema.Attribute.Component<'home.process-step', true>;
    videoLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Video Presentation'>;
    videoUrl: Schema.Attribute.String & Schema.Attribute.DefaultTo<'#cta'>;
  };
}

export interface SectionsProductsShowcase extends Struct.ComponentSchema {
  collectionName: 'components_sections_products_showcases';
  info: {
    displayName: 'Products Showcase';
    icon: 'shoppingCart';
  };
  attributes: {
    headingPrefix: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Everything you need to create'>;
    headingSerif: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'smarter, faster'>;
    products: Schema.Attribute.Relation<'oneToMany', 'api::product.product'>;
    showAllProducts: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<true>;
    subtitle: Schema.Attribute.Text;
    tag: Schema.Attribute.String & Schema.Attribute.DefaultTo<'Our products'>;
  };
}

export interface SectionsRichContent extends Struct.ComponentSchema {
  collectionName: 'components_sections_rich_contents';
  info: {
    displayName: 'Rich Content Block';
    icon: 'file';
  };
  attributes: {
    body: Schema.Attribute.RichText;
    ctaHref: Schema.Attribute.String;
    ctaLabel: Schema.Attribute.String;
    headingPrefix: Schema.Attribute.String;
    headingSerif: Schema.Attribute.String;
    tag: Schema.Attribute.String;
  };
}

export interface SectionsServiceGrid extends Struct.ComponentSchema {
  collectionName: 'components_sections_service_grids';
  info: {
    displayName: 'Service Grid';
    icon: 'grid';
  };
  attributes: {
    description: Schema.Attribute.Text;
    headingPrefix: Schema.Attribute.String;
    headingSerif: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Solutions'>;
    headingSuffix: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'We Deliver'>;
    pill: Schema.Attribute.String & Schema.Attribute.DefaultTo<'Services'>;
    services: Schema.Attribute.Relation<'oneToMany', 'api::service.service'>;
    showAllServices: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<true>;
  };
}

export interface SectionsSolutionsGrid extends Struct.ComponentSchema {
  collectionName: 'components_sections_solutions_grids';
  info: {
    displayName: 'Solutions Grid';
    icon: 'apps';
  };
  attributes: {
    direction: Schema.Attribute.Enumeration<['left', 'right']> &
      Schema.Attribute.DefaultTo<'left'>;
    hasTopOverlap: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    headingPrefix: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Digital solutions\nbuilt to'>;
    headingSerif: Schema.Attribute.String & Schema.Attribute.DefaultTo<'Scale'>;
    headingSuffix: Schema.Attribute.String;
    items: Schema.Attribute.Component<'about.solution-item', true>;
    pill: Schema.Attribute.String & Schema.Attribute.DefaultTo<'What we do'>;
    speedSeconds: Schema.Attribute.Integer &
      Schema.Attribute.SetMinMax<
        {
          max: 120;
          min: 5;
        },
        number
      > &
      Schema.Attribute.DefaultTo<30>;
    subtitle: Schema.Attribute.Text;
  };
}

export interface SectionsSvcApproach extends Struct.ComponentSchema {
  collectionName: 'components_sections_svc_approaches';
  info: {
    displayName: 'Service Approach';
    icon: 'expand';
  };
  attributes: {
    description1: Schema.Attribute.Text;
    description2: Schema.Attribute.Text;
    headingPrefix: Schema.Attribute.String;
    headingSerif: Schema.Attribute.String;
    headingSuffix: Schema.Attribute.String;
    pill: Schema.Attribute.String & Schema.Attribute.DefaultTo<'Our Approach'>;
    question: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'What you get?'>;
    questionPoints: Schema.Attribute.Component<'service.get-item', true>;
  };
}

export interface SectionsSvcApproachGrid extends Struct.ComponentSchema {
  collectionName: 'components_sections_svc_approach_grids';
  info: {
    displayName: 'Service Approach Grid';
    icon: 'grid';
  };
  attributes: {
    bulletedDescription: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
    cards: Schema.Attribute.Component<'service.approach-card', true>;
    columns: Schema.Attribute.Enumeration<['cols_2', 'cols_3']> &
      Schema.Attribute.DefaultTo<'cols_2'>;
    description: Schema.Attribute.Text;
    headingPrefix: Schema.Attribute.String;
    headingSerif: Schema.Attribute.String;
    headingSuffix: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images'>;
    pill: Schema.Attribute.String & Schema.Attribute.DefaultTo<'Our Approach'>;
  };
}

export interface SectionsSvcBenefits extends Struct.ComponentSchema {
  collectionName: 'components_sections_svc_benefits';
  info: {
    displayName: 'Service Benefits';
    icon: 'star';
  };
  attributes: {
    benefitItems: Schema.Attribute.Component<'service.benefit-item', true>;
    description: Schema.Attribute.Text;
    headingPrefix: Schema.Attribute.String;
    headingSerif: Schema.Attribute.String;
    headingSuffix: Schema.Attribute.String;
    pill: Schema.Attribute.String & Schema.Attribute.DefaultTo<'Benefits'>;
  };
}

export interface SectionsSvcCapabilities extends Struct.ComponentSchema {
  collectionName: 'components_sections_svc_capabilities';
  info: {
    displayName: 'Service Capabilities Grid';
    icon: 'grid';
  };
  attributes: {
    capabilityItems: Schema.Attribute.Component<
      'service.capability-item',
      true
    >;
    collagePlaqueLabel: Schema.Attribute.String;
    collagePlaqueText: Schema.Attribute.Text;
    collagePrimaryImage: Schema.Attribute.Media<'images'>;
    collagePrimaryImageUrl: Schema.Attribute.String;
    collagePrimaryLabel: Schema.Attribute.String;
    collagePrimaryTag: Schema.Attribute.String;
    collageSecondaryImage: Schema.Attribute.Media<'images'>;
    collageSecondaryImageUrl: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    descriptionTwo: Schema.Attribute.Text;
    gridColumns: Schema.Attribute.Enumeration<['cols_4', 'cols_3', 'cols_2']> &
      Schema.Attribute.DefaultTo<'cols_4'>;
    headingPrefix: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'What we'>;
    headingSerif: Schema.Attribute.String & Schema.Attribute.DefaultTo<'Build'>;
    headingSuffix: Schema.Attribute.String;
    pill: Schema.Attribute.String & Schema.Attribute.DefaultTo<'Capabilities'>;
    showCardCta: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    useSection80Width: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
  };
}

export interface SectionsSvcChallenges extends Struct.ComponentSchema {
  collectionName: 'components_sections_svc_challenges';
  info: {
    displayName: 'Service Challenges';
    icon: 'puzzle';
  };
  attributes: {
    challengeItems: Schema.Attribute.Component<'service.challenge-item', true>;
    description1: Schema.Attribute.Text;
    description2: Schema.Attribute.Text;
    headingPrefix: Schema.Attribute.String;
    headingSerif: Schema.Attribute.String;
    headingSuffix: Schema.Attribute.String;
    pill: Schema.Attribute.String;
  };
}

export interface SectionsSvcCta extends Struct.ComponentSchema {
  collectionName: 'components_sections_svc_ctas';
  info: {
    displayName: "Service Let's Talk";
    icon: 'rocket';
  };
  attributes: {
    btn1Href: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'#contact-form'>;
    btn1Label: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Discuss Your Project \u2197'>;
    btn2Href: Schema.Attribute.String;
    btn2Label: Schema.Attribute.String;
    description1: Schema.Attribute.Text;
    description2: Schema.Attribute.Text;
    headingPrefix: Schema.Attribute.String;
    headingSerif: Schema.Attribute.String;
    headingSuffix: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images'>;
    pill: Schema.Attribute.String & Schema.Attribute.DefaultTo<"Let's Talk">;
  };
}

export interface SectionsSvcFlexibility extends Struct.ComponentSchema {
  collectionName: 'components_sections_svc_flexibilities';
  info: {
    displayName: 'Service Flexibility';
    icon: 'grid';
  };
  attributes: {
    cards: Schema.Attribute.Component<'service.approach-card', true>;
    description: Schema.Attribute.Text;
    headingPrefix: Schema.Attribute.String;
    headingSerif: Schema.Attribute.String;
    headingSuffix: Schema.Attribute.String;
    pill: Schema.Attribute.String & Schema.Attribute.DefaultTo<'Flexibility'>;
  };
}

export interface SectionsSvcIntro extends Struct.ComponentSchema {
  collectionName: 'components_sections_svc_intros';
  info: {
    displayName: 'Service Intro';
    icon: 'feather';
  };
  attributes: {
    clientOverviewCards: Schema.Attribute.Component<
      'service.benefit-item',
      true
    >;
    clientOverviewHeadingPrefix: Schema.Attribute.String;
    clientOverviewHeadingSerif: Schema.Attribute.String;
    clientOverviewPill: Schema.Attribute.String;
    ctaHref: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'#contact-form'>;
    ctaLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Get a Free Consultation \u2197'>;
    description: Schema.Attribute.Text;
    headingPrefix: Schema.Attribute.String;
    headingSerif: Schema.Attribute.String;
    headingSuffix: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images'>;
    metaItems: Schema.Attribute.Component<'service.benefit-item', true>;
    pill: Schema.Attribute.String;
  };
}

export interface SectionsSvcProcess extends Struct.ComponentSchema {
  collectionName: 'components_sections_svc_processes';
  info: {
    displayName: 'Service Process Steps';
    icon: 'bulletList';
  };
  attributes: {
    description: Schema.Attribute.Text;
    headingPrefix: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Our AI Development &'>;
    headingSerif: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Automation Process'>;
    headingSuffix: Schema.Attribute.String;
    pill: Schema.Attribute.String & Schema.Attribute.DefaultTo<'How we work'>;
    steps: Schema.Attribute.Component<'service.process-step', true>;
  };
}

export interface SectionsTeamShowcase extends Struct.ComponentSchema {
  collectionName: 'components_sections_team_showcases';
  info: {
    displayName: 'Team Showcase';
    icon: 'manyWays';
  };
  attributes: {
    advisoryMembers: Schema.Attribute.Component<'about.team-member', true>;
    advisoryTitle: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Global Advisory Panel'>;
    executiveLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Executive Team'>;
    executiveQuote: Schema.Attribute.Text;
    executiveQuoteAuthor: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'-Walstar Technologies'>;
    executives: Schema.Attribute.Component<'about.team-member', true>;
    headingPrefix: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'We do things that\n'>;
    headingSerif: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'matters'>;
    headingSuffix: Schema.Attribute.String;
    pill: Schema.Attribute.String & Schema.Attribute.DefaultTo<'Our Team'>;
    quoteIcon: Schema.Attribute.Media<'images'>;
    salesMembers: Schema.Attribute.Component<'about.team-member', true>;
    salesTitle: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Global Sales Leadership'>;
  };
}

export interface SectionsTestimonials extends Struct.ComponentSchema {
  collectionName: 'components_sections_testimonials';
  info: {
    displayName: 'Testimonials Section';
    icon: 'message';
  };
  attributes: {
    description: Schema.Attribute.Text;
    headingPrefix: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'What Clients Say'>;
    headingSerif: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'About Us'>;
    showAllTestimonials: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<true>;
    tag: Schema.Attribute.String & Schema.Attribute.DefaultTo<'Testimonials'>;
    testimonials: Schema.Attribute.Relation<
      'oneToMany',
      'api::testimonial.testimonial'
    >;
  };
}

export interface SectionsTrustBanner extends Struct.ComponentSchema {
  collectionName: 'components_sections_trust_banners';
  info: {
    description: 'Dual-row trusted brands marquee';
    displayName: 'Trust Banner';
    icon: 'shield';
  };
  attributes: {
    animationDurationSeconds: Schema.Attribute.Integer &
      Schema.Attribute.CustomField<'global::speed-slider'> &
      Schema.Attribute.SetMinMax<
        {
          max: 180;
          min: 4;
        },
        number
      > &
      Schema.Attribute.DefaultTo<90>;
    bottomRowDirection: Schema.Attribute.Enumeration<['left', 'right']> &
      Schema.Attribute.DefaultTo<'right'>;
    bottomRowDurationSeconds: Schema.Attribute.Integer &
      Schema.Attribute.CustomField<'global::speed-slider'> &
      Schema.Attribute.SetMinMax<
        {
          max: 180;
          min: 4;
        },
        number
      > &
      Schema.Attribute.DefaultTo<140>;
    bottomRowLogos: Schema.Attribute.Component<'shared.partner-logo', true>;
    headingPrefix: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Trusted by'>;
    headingSerif: Schema.Attribute.String & Schema.Attribute.DefaultTo<'70+'>;
    headingSuffix: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'High-Growth Companies Globally'>;
    logos: Schema.Attribute.Component<'shared.partner-logo', true>;
    scrollDirection: Schema.Attribute.Enumeration<['left', 'right']> &
      Schema.Attribute.DefaultTo<'left'>;
    tag: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Trusted by Brands'>;
    topRowDirection: Schema.Attribute.Enumeration<['left', 'right']> &
      Schema.Attribute.DefaultTo<'left'>;
    topRowDurationSeconds: Schema.Attribute.Integer &
      Schema.Attribute.CustomField<'global::speed-slider'> &
      Schema.Attribute.SetMinMax<
        {
          max: 180;
          min: 4;
        },
        number
      > &
      Schema.Attribute.DefaultTo<70>;
    topRowLogos: Schema.Attribute.Component<'shared.partner-logo', true>;
  };
}

export interface SectionsVisionMission extends Struct.ComponentSchema {
  collectionName: 'components_sections_vision_missions';
  info: {
    displayName: 'Vision & Mission';
    icon: 'eye';
  };
  attributes: {
    headingPrefix: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Shaping the'>;
    headingSerif: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'future'>;
    headingSuffix: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'\ntogether'>;
    missionDescription: Schema.Attribute.Text;
    missionIcon: Schema.Attribute.String & Schema.Attribute.DefaultTo<'\u25CE'>;
    missionTitle: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Our Mission'>;
    pill: Schema.Attribute.String & Schema.Attribute.DefaultTo<'Walstar Group'>;
    visionCtaHref: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'/contact'>;
    visionCtaLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Work With Us \u2197'>;
    visionDescription: Schema.Attribute.Text;
    visionIcon: Schema.Attribute.String & Schema.Attribute.DefaultTo<'\u25CE'>;
    visionTitle: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Our Vision'>;
  };
}

export interface SectionsWhatWeMigrate extends Struct.ComponentSchema {
  collectionName: 'components_sections_what_we_migrates';
  info: {
    displayName: 'What We Migrate';
  };
  attributes: {
    badgeText: Schema.Attribute.String;
    headingPrefix: Schema.Attribute.String;
    headingSerif: Schema.Attribute.String;
    intro: Schema.Attribute.Text;
    items: Schema.Attribute.Component<'migration.migrate-item', true>;
  };
}

export interface SectionsWhoWeAre extends Struct.ComponentSchema {
  collectionName: 'components_sections_who_we_ares';
  info: {
    displayName: 'Who We Are';
    icon: 'information';
  };
  attributes: {
    ctaHref: Schema.Attribute.String & Schema.Attribute.DefaultTo<'/service-1'>;
    ctaLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'See what we do'>;
    description: Schema.Attribute.Text;
    headingPrefix: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'A trusted partner for\n'>;
    headingSerif: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'what\u2019s next'>;
    headingSuffix: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images'>;
    pill: Schema.Attribute.String & Schema.Attribute.DefaultTo<'Who we are'>;
  };
}

export interface SectionsWhyChoose extends Struct.ComponentSchema {
  collectionName: 'components_sections_why_chooses';
  info: {
    displayName: 'Why Choose Walstar';
    icon: 'star';
  };
  attributes: {
    headingPrefix: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Built different.'>;
    headingSerif: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Built\nfor impact.'>;
    headingSuffix: Schema.Attribute.String;
    pill: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Why choose Walstar'>;
    reasons: Schema.Attribute.Component<'about.why-reason', true>;
    tickerItems: Schema.Attribute.Component<'about.ticker-item', true>;
  };
}

export interface ServiceApproachCard extends Struct.ComponentSchema {
  collectionName: 'components_service_approach_cards';
  info: {
    displayName: 'Approach Card';
    icon: 'check';
  };
  attributes: {
    description: Schema.Attribute.Text;
    icon: Schema.Attribute.String;
    iconImage: Schema.Attribute.Media<'images'>;
    point1: Schema.Attribute.String;
    point2: Schema.Attribute.String;
    point3: Schema.Attribute.String;
    point4: Schema.Attribute.String;
    point5: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ServiceBenefitItem extends Struct.ComponentSchema {
  collectionName: 'components_service_benefit_items';
  info: {
    displayName: 'Benefit Item';
    icon: 'star';
  };
  attributes: {
    contentAlignment: Schema.Attribute.Enumeration<
      ['left', 'center', 'right']
    > &
      Schema.Attribute.DefaultTo<'center'>;
    description: Schema.Attribute.Text;
    icon: Schema.Attribute.String & Schema.Attribute.DefaultTo<'\u25F7'>;
    iconImage: Schema.Attribute.Media<'images'>;
    isDark: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ServiceCapabilityItem extends Struct.ComponentSchema {
  collectionName: 'components_service_capability_items';
  info: {
    displayName: 'Capability Item';
    icon: 'cog';
  };
  attributes: {
    bgColor: Schema.Attribute.Enumeration<
      ['sky', 'lavender', 'peach', 'mint', 'cream', 'grey']
    > &
      Schema.Attribute.DefaultTo<'sky'>;
    contentAlignment: Schema.Attribute.Enumeration<
      ['left', 'center', 'right']
    > &
      Schema.Attribute.DefaultTo<'left'>;
    ctaAlignment: Schema.Attribute.Enumeration<['left', 'center', 'right']> &
      Schema.Attribute.DefaultTo<'left'>;
    ctaHref: Schema.Attribute.String;
    ctaLabel: Schema.Attribute.String;
    ctaStyle: Schema.Attribute.Enumeration<['none', 'link', 'button']> &
      Schema.Attribute.DefaultTo<'button'>;
    customBgColor: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'#DFF1FF'>;
    description: Schema.Attribute.Text;
    icon: Schema.Attribute.String & Schema.Attribute.DefaultTo<'\u2699'>;
    iconImage: Schema.Attribute.Media<'images'>;
    isDark: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    isWide: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    more: Schema.Attribute.String;
    tag: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ServiceChallengeItem extends Struct.ComponentSchema {
  collectionName: 'components_service_challenge_items';
  info: {
    displayName: 'Challenge Item';
    icon: 'bulletList';
  };
  attributes: {
    description: Schema.Attribute.Text;
    icon: Schema.Attribute.String & Schema.Attribute.DefaultTo<'\u25F7'>;
    iconImage: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ServiceGetItem extends Struct.ComponentSchema {
  collectionName: 'components_service_get_items';
  info: {
    displayName: 'Question Point';
    icon: 'check';
  };
  attributes: {
    iconImage: Schema.Attribute.Media<'images'>;
    label: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ServiceProcessStep extends Struct.ComponentSchema {
  collectionName: 'components_service_process_steps';
  info: {
    displayName: 'Service Process Step';
    icon: 'bulletList';
  };
  attributes: {
    contentAlignment: Schema.Attribute.Enumeration<
      ['left', 'center', 'right']
    > &
      Schema.Attribute.DefaultTo<'center'>;
    description: Schema.Attribute.Text;
    number: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'01'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedFaqItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_faq_items';
  info: {
    displayName: 'FAQ Item';
    icon: 'question';
  };
  attributes: {
    answer: Schema.Attribute.Text & Schema.Attribute.Required;
    defaultOpen: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    question: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedInterestOption extends Struct.ComponentSchema {
  collectionName: 'components_shared_interest_options';
  info: {
    displayName: 'Interest Option';
    icon: 'bulletList';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedLink extends Struct.ComponentSchema {
  collectionName: 'components_shared_links';
  info: {
    displayName: 'Link';
    icon: 'link';
  };
  attributes: {
    hasDropdown: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    href: Schema.Attribute.String & Schema.Attribute.Required;
    label: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedPartnerLogo extends Struct.ComponentSchema {
  collectionName: 'components_shared_partner_logos';
  info: {
    displayName: 'Partner Logo';
    icon: 'star';
  };
  attributes: {
    href: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images'>;
    name: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    displayName: 'SEO';
    icon: 'search';
  };
  attributes: {
    metaDescription: Schema.Attribute.Text;
    metaTitle: Schema.Attribute.String;
    ogImage: Schema.Attribute.Media<'images'>;
  };
}

export interface SharedSocialLink extends Struct.ComponentSchema {
  collectionName: 'components_shared_social_links';
  info: {
    displayName: 'Social Link';
    icon: 'globe';
  };
  attributes: {
    href: Schema.Attribute.String & Schema.Attribute.Required;
    icon: Schema.Attribute.Media<'images'>;
    openInNewTab: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    platform: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedTextItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_text_items';
  info: {
    displayName: 'Text Item';
  };
  attributes: {
    text: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

declare module '@strapi/strapi' {
  export namespace Public {
    export interface ComponentSchemas {
      'about.map-pin': AboutMapPin;
      'about.milestone': AboutMilestone;
      'about.office-location': AboutOfficeLocation;
      'about.rating-platform': AboutRatingPlatform;
      'about.solution-item': AboutSolutionItem;
      'about.stat-item': AboutStatItem;
      'about.team-member': AboutTeamMember;
      'about.ticker-item': AboutTickerItem;
      'about.why-reason': AboutWhyReason;
      'case-study.capability-item': CaseStudyCapabilityItem;
      'case-study.challenge-item': CaseStudyChallengeItem;
      'case-study.meta-item': CaseStudyMetaItem;
      'case-study.outcome-item': CaseStudyOutcomeItem;
      'case-study.overview-card': CaseStudyOverviewCard;
      'case-study.result-item': CaseStudyResultItem;
      'case-study.solution-step': CaseStudySolutionStep;
      'elements.digital-solution-item': ElementsDigitalSolutionItem;
      'footer.footer-column': FooterFooterColumn;
      'footer.footer-link': FooterFooterLink;
      'home.process-step': HomeProcessStep;
      'industry.metric-item': IndustryMetricItem;
      'industry.package-feature': IndustryPackageFeature;
      'industry.portfolio-item': IndustryPortfolioItem;
      'industry.pricing-package': IndustryPricingPackage;
      'migration.comparison-card': MigrationComparisonCard;
      'migration.comparison-row': MigrationComparisonRow;
      'migration.feature-item': MigrationFeatureItem;
      'migration.migrate-item': MigrationMigrateItem;
      'migration.result-metric': MigrationResultMetric;
      'migration.stat-item': MigrationStatItem;
      'navigation.nav-item': NavigationNavItem;
      'navigation.sub-nav-item': NavigationSubNavItem;
      'sections.about': SectionsAbout;
      'sections.before-after': SectionsBeforeAfter;
      'sections.capabilities': SectionsCapabilities;
      'sections.case-studies': SectionsCaseStudies;
      'sections.comparison-table': SectionsComparisonTable;
      'sections.contact-interest': SectionsContactInterest;
      'sections.contact-section': SectionsContactSection;
      'sections.cs-capabilities': SectionsCsCapabilities;
      'sections.cs-challenges': SectionsCsChallenges;
      'sections.cs-outcomes': SectionsCsOutcomes;
      'sections.cs-overview': SectionsCsOverview;
      'sections.cs-platform': SectionsCsPlatform;
      'sections.cs-results': SectionsCsResults;
      'sections.cs-solution': SectionsCsSolution;
      'sections.cta-band': SectionsCtaBand;
      'sections.digital-solutions': SectionsDigitalSolutions;
      'sections.faq-section': SectionsFaqSection;
      'sections.global-offices': SectionsGlobalOffices;
      'sections.hero': SectionsHero;
      'sections.industry-highlights': SectionsIndustryHighlights;
      'sections.industry-packages': SectionsIndustryPackages;
      'sections.industry-portfolio': SectionsIndustryPortfolio;
      'sections.journey-stats': SectionsJourneyStats;
      'sections.migration-audit': SectionsMigrationAudit;
      'sections.migration-comparison': SectionsMigrationComparison;
      'sections.migration-intro': SectionsMigrationIntro;
      'sections.migration-results': SectionsMigrationResults;
      'sections.migration-stats': SectionsMigrationStats;
      'sections.partner-strip': SectionsPartnerStrip;
      'sections.process': SectionsProcess;
      'sections.products-showcase': SectionsProductsShowcase;
      'sections.rich-content': SectionsRichContent;
      'sections.service-grid': SectionsServiceGrid;
      'sections.solutions-grid': SectionsSolutionsGrid;
      'sections.svc-approach': SectionsSvcApproach;
      'sections.svc-approach-grid': SectionsSvcApproachGrid;
      'sections.svc-benefits': SectionsSvcBenefits;
      'sections.svc-capabilities': SectionsSvcCapabilities;
      'sections.svc-challenges': SectionsSvcChallenges;
      'sections.svc-cta': SectionsSvcCta;
      'sections.svc-flexibility': SectionsSvcFlexibility;
      'sections.svc-intro': SectionsSvcIntro;
      'sections.svc-process': SectionsSvcProcess;
      'sections.team-showcase': SectionsTeamShowcase;
      'sections.testimonials': SectionsTestimonials;
      'sections.trust-banner': SectionsTrustBanner;
      'sections.vision-mission': SectionsVisionMission;
      'sections.what-we-migrate': SectionsWhatWeMigrate;
      'sections.who-we-are': SectionsWhoWeAre;
      'sections.why-choose': SectionsWhyChoose;
      'service.approach-card': ServiceApproachCard;
      'service.benefit-item': ServiceBenefitItem;
      'service.capability-item': ServiceCapabilityItem;
      'service.challenge-item': ServiceChallengeItem;
      'service.get-item': ServiceGetItem;
      'service.process-step': ServiceProcessStep;
      'shared.faq-item': SharedFaqItem;
      'shared.interest-option': SharedInterestOption;
      'shared.link': SharedLink;
      'shared.partner-logo': SharedPartnerLogo;
      'shared.seo': SharedSeo;
      'shared.social-link': SharedSocialLink;
      'shared.text-item': SharedTextItem;
    }
  }
}
