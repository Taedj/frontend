export type EcosystemLocale = 'en' | 'fr' | 'ar';

export type ProjectArchetype =
  | 'clinical-desktop'
  | 'mobile-marketplace'
  | 'quant-terminal'
  | 'cae-engineering'
  | 'academic-platform'
  | 'web-builder'
  | 'govtech-enterprise';

export type PrivacyProfile =
  | 'dentaltid'
  | 'maydi3ch'
  | 'smartrad'
  | 'zta_mechanical'
  | 'ztap'
  | 'stepcrolio'
  | 'dzcahiera';

export interface LocalizedText {
  en: string;
  fr: string;
  ar: string;
}

export interface LocalizedList {
  en: string[];
  fr: string[];
  ar: string[];
}

export interface ProjectMetric {
  value: string;
  label: LocalizedText;
}

export interface ProjectCta {
  label: LocalizedText;
  link: string;
  external?: boolean;
}

export interface ProjectChapterItem {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  highlights?: LocalizedList;
  media: string;
  poster?: string;
  videoLink?: string;
}

export interface ProjectPricingTier {
  id: string;
  name: LocalizedText;
  subtitle: LocalizedText;
  badge?: LocalizedText;
  price: LocalizedText;
  prices?: {
    DZD?: { monthly?: string; yearly?: string; lifetime?: string };
    USD?: { monthly?: string; yearly?: string; lifetime?: string };
    EUR?: { monthly?: string; yearly?: string; lifetime?: string };
  };
  features: LocalizedList;
  ctaLabel: LocalizedText;
  ctaAction: 'download' | 'web' | 'whatsapp' | 'email' | 'register' | 'playstore' | 'contact';
  ctaLink?: string;
  secondaryCtaLabel?: LocalizedText;
  secondaryCtaAction?: 'whatsapp' | 'email' | 'web' | 'contact';
  secondaryCtaLink?: string;
  highlighted?: boolean;
}

export interface ProjectSpecItem {
  label: LocalizedText;
  value: string;
}

export interface ProjectFaqItem {
  q: LocalizedText;
  a: LocalizedText;
}

export interface ProjectManifest {
  slug: string;
  name: string;
  brand: string;
  category: LocalizedText;
  status: 'live' | 'beta' | 'in-development' | 'planning';
  badge?: LocalizedText;
  archetype: ProjectArchetype;
  privacyProfile: PrivacyProfile;
  accentColor?: string;
  platforms: string[];
  techStack: string[];
  capabilities: {
    hasRegister: boolean;
    hasDashboard: boolean;
    hasPricing: boolean;
    hasFeatures: boolean;
    demoUrl?: string;
    repoUrl?: string;
    downloadUrl?: string;
    playStoreUrl?: string;
    paperUrl?: string;
  };
  card: {
    description: LocalizedText;
    image: string;
    videoPreview?: string;
    logo?: string;
  };
  hero: {
    title: LocalizedText;
    subtitle: LocalizedText;
    heroType: 'desktop' | 'mobile' | 'web';
    media: string;
    poster?: string;
    videoLink?: string;
    primaryCta: ProjectCta;
    secondaryCta: ProjectCta;
    tertiaryCta?: ProjectCta;
  };
  metrics: ProjectMetric[];
  chapters: ProjectChapterItem[];
  vision: LocalizedText;
  pricing: {
    showCurrencyToggle: boolean;
    showDurationToggle: boolean;
    allowLifetime?: boolean;
    plans: ProjectPricingTier[];
  };
  specs: {
    requirements: ProjectSpecItem[];
    faq: ProjectFaqItem[];
  };
  finalCta: {
    title: LocalizedText;
    subtitle: LocalizedText;
    buttonLabel: LocalizedText;
    buttonLink: string;
    external?: boolean;
  };
  report: LocalizedText;
}

export interface EcosystemCardSummary {
  name: string;
  slug: string;
  category: string;
  categoryLocalized?: LocalizedText;
  brand: string;
  status: string;
  badge?: LocalizedText;
  archetype?: ProjectArchetype;
  platforms?: string[];
  techStack?: string[];
  description: string;
  descriptionLocalized?: LocalizedText;
  image: string;
  videoPreview?: string;
  thumbnail?: string;
  imageUrl?: string;
  logo?: string;
  demoUrl?: string;
  lastUpdated?: string;
}
