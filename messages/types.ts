export type Dictionary = {
  meta: { titleSuffix: string; description: string };
  nav: {
    services: string;
    projects: string;
    about: string;
    contact: string;
    getQuote: string;
    quoteShort: string;
    requestAudit: string;
    contactUs: string;
    allServices: string;
    menu: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subhead: string;
    primaryCta: string;
    secondaryCta: string;
    taglineSuffix: string;
  };
  servicesSection: { title: string; intro: string; viewService: string; hardware: string; software: string };
  servicesPreview: {
    hardwareIntro: string;
    softwareIntro: string;
  };
  caseStudies: {
    title: string;
    intro: string;
    readMore: string;
    result: string;
  };
  whyUs: {
    title: string;
    intro: string;
    items: { title: string; description: string }[];
  };
  faq: { title: string; intro: string; items: { q: string; a: string }[] };
  about: {
    title: string;
    paragraphs: string[];
    highlights: { label: string; value: string }[];
  };
  contact: {
    title: string;
    intro: string;
    office: string;
    phone: string;
    email: string;
    hours: string;
    hoursValue: string;
    copy: string;
    form: {
      name: string;
      email: string;
      company: string;
      message: string;
      submit: string;
      sending: string;
      success: string;
      sendAnother: string;
      clear: string;
      confirmClear: string;
      errors: {
        nameRequired: string;
        emailInvalid: string;
        messageMin: string;
        submitFailed: string;
      };
    };
  };
  cta: {
    bandTitle: string;
    bandSub: string;
    requestAudit: string;
    contactUs: string;
  };
  footer: {
    blurb: string;
    company: string;
    legal: string;
    privacy: string;
    terms: string;
    copyright: string;
  };
  serviceDetail: {
    back: string;
    highlights: string;
    notFound: string;
  };
  dashboard: { title: string; comingSoon: string };
  toast: {
    sent: string;
    failed: string;
    invalid: string;
    copied: string;
    copyFailed: string;
    cleared: string;
    close: string;
  };
  ui: { backToTop: string };
};
