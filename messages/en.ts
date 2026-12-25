import type { Dictionary } from "./types";

const en: Dictionary = {
  meta: {
    titleSuffix: "NexusTech Solutions — IT hardware & software",
    description:
      "Enterprise IT: servers, networking, procurement, managed services, cloud migration, and cybersecurity. EN / KA / RU.",
  },
  nav: {
    services: "Services",
    projects: "Projects",
    about: "About",
    contact: "Contact",
    getQuote: "Get a quote",
    quoteShort: "Quote",
    requestAudit: "Request an audit",
    contactUs: "Contact us",
    allServices: "All services",
    menu: "Menu",
  },
  hero: {
    eyebrow: "IT infrastructure you can trust",
    headline: "Reliable IT that keeps your business running.",
    subhead:
      "From rack to cloud, we design, maintain, and secure the systems your teams depend on—predictable response times and clear communication at every step.",
    primaryCta: "Get a quote",
    secondaryCta: "View services",
    taglineSuffix: "Serving teams that need hardware & software services built for uptime.",
  },
  servicesSection: {
    title: "What we deliver",
    intro:
      "Two practice areas—physical infrastructure and software—so you have one accountable partner across the stack.",
    viewService: "View service",
    hardware: "Hardware",
    software: "Software",
  },
  servicesPreview: {
    hardwareIntro:
      "Design, deploy, and sustain the physical layer with documentation your team can operate.",
    softwareIntro:
      "Run, migrate, and protect workloads with measurable SLAs and clear ownership.",
  },
  caseStudies: {
    title: "Case studies",
    intro: "Selected engagements where clarity, speed, and rigor moved the needle.",
    readMore: "Details",
    result: "Outcome",
  },
  whyUs: {
    title: "Why choose us",
    intro: "Operational discipline you can feel in every ticket, cutover, and review.",
    items: [
      {
        title: "24/7 support",
        description:
          "Round-the-clock coverage for critical systems with defined escalation paths and war-room readiness.",
      },
      {
        title: "Certified engineers",
        description:
          "Senior practitioners across server, network, cloud, and security stacks—no bait-and-switch bench.",
      },
      {
        title: "Fast response times",
        description:
          "P1 targets measured in minutes and hours, not days—with transparent reporting after every incident.",
      },
    ],
  },
  faq: {
    title: "FAQ",
    intro: "Straight answers about how we work with your team.",
    items: [
      {
        q: "Do you support hybrid environments?",
        a: "Yes. We routinely bridge on‑prem, colo, and public cloud with consistent runbooks and monitoring.",
      },
      {
        q: "How do you handle change windows?",
        a: "We publish maintenance schedules, run pre-checks, and keep rollback steps tested before any production change.",
      },
      {
        q: "Can you work with our existing MSP?",
        a: "We can lead, augment, or transition cleanly—documentation and asset inventory are always part of the plan.",
      },
      {
        q: "What regions do you cover?",
        a: "Remote-first globally with on-site dispatch where required; scope travel in every statement of work.",
      },
    ],
  },
  about: {
    title: "About us",
    paragraphs: [
      "We are a senior-led IT practice focused on hardware and software services for organizations that cannot afford ambiguity. Our engineers have delivered in regulated industries, high-traffic platforms, and lean internal IT teams.",
      "We emphasize clear scopes, documented handovers, and measurable SLAs. Whether you need a partner for ongoing operations or a focused project, we align technology decisions with business risk and budget.",
    ],
    highlights: [
      { label: "Avg. response", value: "< 4h" },
      { label: "Engagements", value: "15+ yrs combined" },
      { label: "Model", value: "On-site & remote" },
    ],
  },
  contact: {
    title: "Contact",
    intro: "Tell us about your environment and goals. We respond within one business day with next steps.",
    office: "Office",
    phone: "Phone",
    email: "Email",
    hours: "Hours",
    hoursValue: "Mon–Fri · 08:00–18:00 (SAST)",
    copy: "Copy",
    form: {
      name: "Full name",
      email: "Work email",
      company: "Company",
      message: "How can we help?",
      submit: "Send message",
      sending: "Sending…",
      success: "Thanks—your message has been received. We'll be in touch shortly.",
      sendAnother: "Send another message",
      clear: "Clear",
      confirmClear: "Clear the form? Everything you typed will be deleted.",
      errors: {
        nameRequired: "Please enter your name.",
        emailInvalid: "Enter a valid work email.",
        messageMin: "Message should be at least 20 characters.",
        submitFailed: "Something went wrong. Please try again.",
      },
    },
  },
  cta: {
    bandTitle: "Ready for a calmer operations rhythm?",
    bandSub: "Book a structured audit of your stack or talk to an engineer today.",
    requestAudit: "Request an audit",
    contactUs: "Contact us",
  },
  footer: {
    blurb:
      "Hardware, software, and the glue between them—implemented with senior judgment and long-term maintainability in mind.",
    company: "Company",
    legal: "Legal",
    privacy: "Privacy",
    terms: "Terms",
    copyright: "All rights reserved.",
  },
  serviceDetail: {
    back: "All services",
    highlights: "Highlights",
    notFound: "Service not found.",
  },
  dashboard: {
    title: "Client portal",
    comingSoon: "Private client area — coming soon.",
  },
  toast: {
    sent: "Message sent! We'll be in touch soon.",
    failed: "Couldn't send your message. Please try again.",
    invalid: "Please fix the highlighted fields.",
    copied: "Copied:",
    copyFailed: "Couldn't copy to clipboard.",
    cleared: "Form cleared.",
    close: "Close",
  },
  ui: {
    backToTop: "Back to top",
  },
};

export default en;
