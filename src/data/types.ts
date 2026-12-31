export type Lang = 'es' | 'en';

export type ServiceIcon = 'recruiting' | 'hr' | 'assessment' | 'guidance';
export type FactIcon = ServiceIcon;
export type SocialIcon = 'linkedin' | 'instagram' | 'whatsapp';

export interface ServiceItem {
  id: string;
  number: string;
  icon: ServiceIcon;
  title: string;
  summary: string;
  question: string;
  body: string[];
  example: string;
}

export interface StepItem {
  number: string;
  title: string;
  text: string;
}

export interface CardItem {
  number: string;
  title: string;
  text: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FactItem {
  icon: FactIcon;
  title: string;
  text: string;
}

export interface LegalSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface LegalDoc {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}

export interface NavItem {
  label: string;
  hash: string;
}

export interface HeroVisualCopy {
  /** Descripción accesible de la animación decorativa del hero. */
  ariaLabel: string;
}

export interface ContactBookingCopy {
  badge: string;
  title: string;
  lead: string;
  points: { title: string; text: string }[];
  cta: string;
  metaPlatform: string;
  metaConfidential: string;
}

export interface ContactFormCopy {
  title: string;
  lead: string;
  fields: {
    name: string;
    namePlaceholder: string;
    email: string;
    emailPlaceholder: string;
    company: string;
    companyPlaceholder: string;
    service: string;
    servicePlaceholder: string;
    serviceOther: string;
    message: string;
    messagePlaceholder: string;
    website: string;
  };
  submit: string;
  sending: string;
  success: string;
  error: string;
  fallback: string;
  privacyPrefix: string;
  privacyLinkLabel: string;
  privacySuffix: string;
  mailSubject: string;
  mailGreeting: string;
  mailIntro: string;
  mailFields: {
    name: string;
    email: string;
    company: string;
    service: string;
    message: string;
  };
}

export interface SiteCopy {
  meta: {
    homeTitle: string;
    homeDescription: string;
    contactTitle: string;
    contactDescription: string;
    privacyTitle: string;
    privacyDescription: string;
    termsTitle: string;
    termsDescription: string;
    notFoundTitle: string;
    notFoundDescription: string;
    ogLocale: string;
    ogLocaleAlternate: string;
  };
  brand: {
    name: string;
    role: string;
    fullTitle: string;
    monogram: string;
    footerTagline: string;
  };
  nav: {
    primaryLabel: string;
    items: NavItem[];
    cta: string;
    openMenu: string;
    langSwitchLabel: string;
    langEsLabel: string;
    langEnLabel: string;
    skipToContent: string;
  };
  hero: {
    eyebrow: string;
    titleBefore: string;
    titleMarker: string;
    titleAfter?: string;
    lead: string;
    ctaPrimary: string;
    ctaSecondary: string;
    highlights: string[];
    visual: HeroVisualCopy;
  };
  problem: {
    eyebrow: string;
    titleBefore: string;
    titleMarker: string;
    titleAfter?: string;
    cards: CardItem[];
  };
  services: {
    eyebrow: string;
    titleBefore: string;
    titleMarker: string;
    titleAfter?: string;
    items: ServiceItem[];
  };
  process: {
    eyebrow: string;
    titleBefore: string;
    titleMarker: string;
    titleAfter?: string;
    steps: StepItem[];
  };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    factsTitle: string;
    facts: FactItem[];
    photoAlt: string;
    /** Formación que aparece sobre la foto en la sección "Sobre mí". */
    education: {
      title: string;
      subtitle: string;
    };
  };
  faq: {
    eyebrow: string;
    titleBefore: string;
    titleMarker: string;
    titleAfter?: string;
    cta: string;
    items: FaqItem[];
  };
  cta: {
    eyebrow: string;
    titleBefore: string;
    titleMarker: string;
    titleAfter?: string;
    primary: string;
    secondary: string;
  };
  footer: {
    servicesTitle: string;
    contactTitle: string;
    exploreTitle: string;
    aboutLink: string;
    faqLink: string;
    contactLink: string;
    privacyLink: string;
    termsLink: string;
    location: string;
    rights: string;
  };
  contactPage: {
    hero: {
      eyebrow: string;
      title: string;
      lead: string;
    };
    asideTitle: string;
    steps: StepItem[];
    directTitle: string;
    emailLabel: string;
    booking: ContactBookingCopy;
    form: ContactFormCopy;
  };
  legal: {
    privacy: LegalDoc;
    terms: LegalDoc;
  };
  notFound: {
    eyebrow: string;
    title: string;
    text: string;
    cta: string;
  };
}
