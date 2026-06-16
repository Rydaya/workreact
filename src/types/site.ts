export type NavLink = {
  href: string;
  label: string;
};

export type CtaLink = {
  label: string;
  href: string;
};

export type SectionAccent = "text-gold" | "text-blue";

export type SectionHeader = {
  eyebrow: string;
  title: string;
  titleAccent?: string;
  accentClass?: SectionAccent;
  subtitle: string;
};

export type StatItem = {
  value: string;
  label: string;
  sub: string;
};

export type KpiItem = {
  value: string;
  label: string;
};

export type VerticalItem = {
  emoji: string;
  name: string;
  desc: string;
  pill: string;
};

export type TrafficSourceItem = {
  emoji: string;
  name: string;
  sub: string;
};

export type PartnerItem = {
  emoji: string;
  name: string;
};

export type CheckItem = {
  title: string;
  desc: string;
};

export type FeatureCard = {
  emoji: string;
  title: string;
  desc: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type FormOption = {
  value: string;
  label: string;
};

export type ContactInfoItem = {
  icon: string;
  title: string;
  type: "link" | "text";
  value: string;
  href?: string;
};

export type SocialLink = {
  label: string;
  icon: string;
};

export type FooterLink = {
  label: string;
  href: string;
};

export type SiteMetadata = {
  title: string;
  description: string;
  openGraph?: {
    title: string;
    description: string;
    type: string;
  };
};

export type HeroContent = {
  badge: string;
  title: {
    line1: string;
    line2Prefix: string;
    highlight1: string;
    highlight2: string;
  };
  subtitle: {
    before: string;
    highlight: string;
    after: string;
  };
  actions: {
    primary: CtaLink;
    secondary: CtaLink;
  };
};

export type ContactPageContent = {
  hero: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    subtitle: string;
  };
  intro: {
    title: string;
    titleAccent: string;
    description: string;
    channelsLabel: string;
    mapLabel: string;
  };
};

export type FormContent = {
  title: string;
  submitLabel: string;
  successMessage: string;
};
