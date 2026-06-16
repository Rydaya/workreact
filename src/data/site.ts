import type {
  CheckItem,
  ContactInfoItem,
  ContactPageContent,
  CtaLink,
  FaqItem,
  FeatureCard,
  FooterLink,
  FormContent,
  FormOption,
  HeroContent,
  KpiItem,
  NavLink,
  PartnerItem,
  SectionHeader,
  SiteMetadata,
  SocialLink,
  StatItem,
  TrafficSourceItem,
  VerticalItem,
} from "@/types/site";

export const siteConfig = {
  name: "Rhine Media",
  domain: "rhine-media.com",
  metadata: {
    title: "Rhine Media — Performance Media Buying Agency",
    description:
      "Rhine Media is a premium performance media buying agency. We buy traffic for Dating, Nutra, Gambling, Sweepstakes, iGaming and more — globally at scale.",
    openGraph: {
      title: "Rhine Media — Performance Media Buying Agency",
      description:
        "Premium media buying team. Dating, Nutra, Gambling, Sweepstakes, iGaming. $12M+ monthly ad spend.",
      type: "website",
    },
  } satisfies SiteMetadata,
  contactMetadata: {
    title: "Contact Us — Rhine Media",
    description:
      "Get in touch with Rhine Media — performance media buying agency. Start a cooperation or ask any question.",
  } satisfies SiteMetadata,
  termsMetadata: {
    title: "Terms of Service — Rhine Media",
    description: "Terms of Service for Rhine Media performance media buying agency.",
  } satisfies SiteMetadata,
  privacyMetadata: {
    title: "Privacy Policy — Rhine Media",
    description: "Privacy Policy for Rhine Media performance media buying agency.",
  } satisfies SiteMetadata,
} as const;

export const navigationItems: NavLink[] = [
  { href: "#verticals", label: "Verticals" },
  { href: "#traffic", label: "Traffic Sources" },
  { href: "#partners", label: "Partners" },
  { href: "#why-us", label: "Why Us" },
  { href: "/contact", label: "Contact" },
];

export const headerCta = {
  home: {
    ghost: { label: "Get in Touch", href: "/contact" } satisfies CtaLink,
    primary: { label: "Start Cooperation", href: "/contact" } satisfies CtaLink,
  },
  contact: {
    ghost: { label: "Back to Home", href: "/" } satisfies CtaLink,
    primary: { label: "Send Message", href: "#contact-form" } satisfies CtaLink,
  },
} as const;

export const heroContent: HeroContent = {
  badge: "Performance Media Buying Team",
  title: {
    line1: "Performance Media",
    line2Prefix: "Buying Team | ",
    highlight1: "Rhine",
    highlight2: "Media",
  },
  subtitle: {
    before: "We buy traffic for ",
    highlight: "Dating, Nutra, Gambling, Sweepstakes, iGaming",
    after:
      " and more — across all major channels, in every major GEO, at premium scale.",
  },
  actions: {
    primary: { label: "Start Cooperation", href: "/contact" },
    secondary: { label: "Get in Touch", href: "/contact" },
  },
};

export const heroKpis: KpiItem[] = [
  { value: "$12M+", label: "Monthly Ad Spend" },
  { value: "340%", label: "Average Campaign ROI" },
  { value: "8+", label: "Traffic Channels" },
  { value: "60+", label: "GEOs Worldwide" },
];

export const stats: StatItem[] = [
  {
    value: "4.2B+",
    label: "Ad Impressions / Month",
    sub: "Across all traffic sources",
  },
  {
    value: "340%",
    label: "Average ROI",
    sub: "Verified by partners",
  },
  {
    value: "7",
    label: "Verticals Mastered",
    sub: "Dating, Nutra, Gambling & more",
  },
  {
    value: "60+",
    label: "Global GEOs",
    sub: "Tier-1 & emerging markets",
  },
];

export const sectionHeaders = {
  verticals: {
    eyebrow: "Our Verticals",
    title: "Niches We",
    titleAccent: "Dominate",
    accentClass: "text-gold",
    subtitle:
      "Deep expertise across the highest-performing verticals in performance marketing.",
  },
  traffic: {
    eyebrow: "Traffic Sources We Master",
    title: "Every Major",
    titleAccent: "Channel",
    accentClass: "text-blue",
    subtitle:
      "Full-stack traffic expertise across paid, native, push and programmatic channels worldwide.",
  },
  partners: {
    eyebrow: "Trusted Partners & Networks",
    title: "Working with the",
    titleAccent: "Best in Class",
    accentClass: "text-gold",
    subtitle:
      "We maintain direct relationships with premium ad networks, affiliate networks and CPA platforms worldwide.",
  },
  whyUs: {
    eyebrow: "Why Choose Rhine Media",
    title: "Precision. Scale.",
    titleAccent: "Performance.",
    accentClass: "text-gold",
    subtitle:
      "We're not a media network — we're your in-house buying team. Deep expertise, real accountability and transparent reporting on every dollar spent.",
  },
  cta: {
    eyebrow: "Let's Scale Together",
    title: "Ready to",
    titleAccent: "Maximize",
    titleSuffix: "Your ROI?",
    accentClass: "text-gold",
    subtitle:
      "Join the brands and affiliate partners who trust Rhine Media to deliver performance at scale, in every major GEO.",
  },
  faq: {
    eyebrow: "FAQ",
    title: "Common",
    titleAccent: "Questions",
    accentClass: "text-gold",
    subtitle:
      "Everything you need to know before starting a cooperation with Rhine Media.",
  },
} as const satisfies Record<string, SectionHeader & { titleSuffix?: string }>;

export const verticals: VerticalItem[] = [
  {
    emoji: "💘",
    name: "Dating",
    desc: "Mainstream & adult dating campaigns. SOI, DOI and trial offers across tier-1 GEOs with proven funnels.",
    pill: "High Volume",
  },
  {
    emoji: "💊",
    name: "Nutra",
    desc: "Weight loss, supplements, skincare. Native & push traffic specialization with compliant creatives.",
    pill: "Premium GEOs",
  },
  {
    emoji: "🎰",
    name: "Gambling",
    desc: "Online casino, sports betting, poker. FTD-focused funnels with high player LTV and retention.",
    pill: "Top ROI",
  },
  {
    emoji: "🔞",
    name: "Adult",
    desc: "Adult content & services. Compliant campaigns via premium adult traffic networks at scale.",
    pill: "Specialized",
  },
  {
    emoji: "🎁",
    name: "Sweepstakes",
    desc: "CC-submit & SOI sweeps. Push, pop and display traffic with high conversion rates globally.",
    pill: "Mass Scale",
  },
  {
    emoji: "₿",
    name: "Crypto Offers",
    desc: "Crypto trading platforms, wallets and exchange offers. FTD & CPA models in regulated GEOs.",
    pill: "Emerging",
  },
  {
    emoji: "📱",
    name: "Mainstream",
    desc: "App installs, e-commerce, utilities. Google, Meta and TikTok performance campaigns at scale.",
    pill: "Versatile",
  },
  {
    emoji: "🎮",
    name: "iGaming",
    desc: "Fantasy sports, esports betting and skill-based gaming platforms. Fast-growing vertical expertise.",
    pill: "Fast Growth",
  },
];

export const trafficSources: TrafficSourceItem[] = [
  { emoji: "🚀", name: "PropellerAds", sub: "Push / Pop / OnClick" },
  { emoji: "🔍", name: "Google Ads", sub: "Search / Display / YouTube" },
  { emoji: "🍎", name: "Apple Search Ads", sub: "iOS App Install" },
  { emoji: "📘", name: "Meta Ads", sub: "Facebook / Instagram" },
  { emoji: "🎵", name: "TikTok Ads", sub: "In-Feed / TopView / Spark" },
  { emoji: "📰", name: "Native Ads", sub: "Taboola / Outbrain" },
  { emoji: "🔔", name: "Push Notifications", sub: "Web & In-App Push" },
  { emoji: "💥", name: "Pop Traffic", sub: "Popunder / Interstitial" },
];

export const partners: PartnerItem[] = [
  { emoji: "🌐", name: "Ads.com" },
  { emoji: "⚡", name: "Tonic" },
  { emoji: "🔭", name: "Visymo" },
  { emoji: "💼", name: "ClickDealer" },
  { emoji: "🏅", name: "VortexHub" },
  { emoji: "🎯", name: "AdVance Pro" },
  { emoji: "💎", name: "PeakNet CPA" },
  { emoji: "🔗", name: "LynkAffiliates" },
  { emoji: "🚀", name: "FluxMedia" },
  { emoji: "🌟", name: "NorthStar Network" },
  { emoji: "📊", name: "Affiliate Networks" },
  { emoji: "🤝", name: "CPA Networks" },
];

export const checkItems: CheckItem[] = [
  {
    title: "Full Funnel Optimization",
    desc: "From creative A/B testing to post-click landing page optimization. Every touchpoint tracked and improved continuously.",
  },
  {
    title: "Direct Publisher Relationships",
    desc: "We maintain direct deals with top publishers and ad networks — cutting costs and boosting campaign performance.",
  },
  {
    title: "Real-Time Reporting Dashboards",
    desc: "Live dashboards with full transparency on spend, impressions, conversions and revenue attribution — 24/7.",
  },
  {
    title: "Dedicated Account Manager",
    desc: "Every partner gets a dedicated team member. No ticket queues, no delays — direct Telegram/Skype communication.",
  },
];

export const featureCards: FeatureCard[] = [
  {
    emoji: "📈",
    title: "Data-Driven Buying",
    desc: "Bidding strategies informed by real conversion data. No guesswork — pure performance logic at scale.",
  },
  {
    emoji: "🛡️",
    title: "Brand-Safe Traffic",
    desc: "Custom placement lists and negative keyword exclusions to protect your brand at all times.",
  },
  {
    emoji: "🌍",
    title: "Global GEO Coverage",
    desc: "Tier-1, LATAM, APAC and MENA — we have the infrastructure to scale to any region instantly.",
  },
  {
    emoji: "⚡",
    title: "48h Campaign Launch",
    desc: "From brief to live in under 48 hours. Streamlined onboarding means you never miss a traffic window.",
  },
];

export const faqItems: FaqItem[] = [
  {
    question: "What verticals does Rhine Media specialise in?",
    answer:
      "We specialise in Dating, Nutra, Gambling, iGaming, Sweepstakes, Adult, Crypto Offers and Mainstream verticals. Our team has deep domain expertise in each of these niches and maintains direct relationships with top publishers and affiliate networks across all major GEOs.",
  },
  {
    question: "What is the minimum monthly budget to work with you?",
    answer:
      "We typically work with partners investing a minimum of $5,000/month in media spend. For certain verticals or exclusive deal structures, higher minimums may apply. Contact us to discuss your specific situation — we're flexible for the right partnerships.",
  },
  {
    question: "How quickly can you launch a campaign?",
    answer:
      "From brief to live campaigns, our standard turnaround is under 48 hours. This includes account setup, creative review, tracking integration and initial optimisation. For urgent launches, we can often go live within 24 hours.",
  },
  {
    question: "Which traffic sources do you work with?",
    answer:
      "We buy across all major channels: Google Ads, Meta (Facebook/Instagram), TikTok Ads, Apple Search Ads, PropellerAds, Taboola, Outbrain, push notifications, pop traffic and programmatic display. We select the best mix for your vertical and GEO.",
  },
  {
    question: "Do you work with affiliate networks or direct advertisers?",
    answer:
      "Both. We partner with affiliate networks, CPA platforms and direct advertisers/brands. Whether you have your own offers or need access to premium campaigns, we can structure a cooperation that fits your business model.",
  },
];

export const contactPageContent: ContactPageContent = {
  hero: {
    eyebrow: "Get in Touch",
    title: "Contact",
    titleAccent: "Rhine Media",
    subtitle: "Ready to start? Have a question? Our team responds within 24 hours.",
  },
  intro: {
    title: "Let's Build Something",
    titleAccent: "Profitable Together",
    description:
      "Whether you're an advertiser looking to scale your offers, an affiliate network seeking a reliable buying team, or a brand ready to expand globally — we want to hear from you.",
    channelsLabel: "Also available on",
    mapLabel: "Rhine Media · Global Operations",
  },
};

export const contactDetails: ContactInfoItem[] = [
  {
    icon: "✈",
    title: "Telegram",
    type: "link",
    value: "@rhinemedia",
    href: "https://t.me/rhinemedia",
  },
  {
    icon: "✉️",
    title: "Email",
    type: "link",
    value: "hello@rhine-media.com",
    href: "mailto:hello@rhine-media.com",
  },
  {
    icon: "💼",
    title: "Business Hours",
    type: "text",
    value: "Mon – Fri \u00A0·\u00A0 09:00 – 20:00 CET",
  },
  {
    icon: "⚡",
    title: "Response Time",
    type: "text",
    value: "Typically within 2–4 business hours",
  },
];

export const contactChannels: CtaLink[] = [
  { label: "Skype", href: "#" },
  { label: "WhatsApp", href: "#" },
  { label: "LinkedIn", href: "#" },
];

export const formOptions = {
  vertical: [
    { value: "dating", label: "Dating" },
    { value: "nutra", label: "Nutra / Health & Beauty" },
    { value: "gambling", label: "Gambling / Casino" },
    { value: "igaming", label: "iGaming / Betting" },
    { value: "sweepstakes", label: "Sweepstakes" },
    { value: "adult", label: "Adult" },
    { value: "crypto", label: "Crypto Offers" },
    { value: "mainstream", label: "Mainstream / Other" },
  ] satisfies FormOption[],
  budget: [
    { value: "under5k", label: "Under $5,000" },
    { value: "5k-20k", label: "$5,000 – $20,000" },
    { value: "20k-50k", label: "$20,000 – $50,000" },
    { value: "50k-100k", label: "$50,000 – $100,000" },
    { value: "100k+", label: "$100,000+" },
  ] satisfies FormOption[],
};

export const formContent: FormContent = {
  title: "Send Us a Message",
  submitLabel: "Send Message",
  successMessage:
    "Your message has been sent! We'll get back to you within 2–4 business hours.",
};

export const footerContent = {
  description:
    "Premium performance media buying for the world's most ambitious advertisers and affiliate partners. Built for scale. Optimised for ROI.",
  copyright: "© 2026 Rhine Media. All rights reserved.",
  columns: {
    verticals: "Verticals",
    traffic: "Traffic Sources",
    company: "Company",
  },
  legal: [
    { label: "Terms", href: "/terms" },
    { label: "Privacy", href: "/privacy-policy" },
    { label: "Contact", href: "/contact" },
  ] satisfies FooterLink[],
};

export const footerVerticals = [
  "Dating Traffic",
  "Nutra Campaigns",
  "Gambling / iGaming",
  "Sweepstakes",
  "Crypto Offers",
  "Adult",
] as const;

export const footerTraffic = [
  "Google Ads",
  "Meta Ads",
  "TikTok Ads",
  "PropellerAds",
  "Native Ads",
  "Push & Pop",
] as const;

export const footerCompany: FooterLink[] = [
  { label: "About Rhine Media", href: "#why-us" },
  { label: "Contact Us", href: "/contact" },
  { label: "Partners", href: "#partners" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy-policy" },
];

export const socialLinks: SocialLink[] = [
  { label: "Telegram", icon: "✈" },
  { label: "LinkedIn", icon: "in" },
  { label: "Twitter / X", icon: "𝕏" },
  { label: "Skype", icon: "☁" },
];

export const legalPages = {
  terms: {
    eyebrow: "Legal",
    title: "Terms of Service",
    updated: "Last updated: 1 March 2026 — effective immediately",
  },
  privacy: {
    eyebrow: "Legal",
    title: "Privacy Policy",
    updated: "Last updated: 1 March 2026 — effective immediately",
  },
} as const;

export const staggeredCardDelays = [1, 2, 3, 4, 1, 2, 3, 4] as const;
export const statsRevealDelays: Array<1 | 2 | 3 | 4 | undefined> = [
  undefined,
  2,
  3,
  4,
];
export const checkRevealDelays: Array<2 | 3 | 4 | 5> = [2, 3, 4, 5];
export const faqRevealDelays = [1, 2, 3, 4, 1] as const;

/** @deprecated Use navigationItems */
export const navLinks = navigationItems;

/** @deprecated Use formOptions.vertical */
export const verticalOptions = formOptions.vertical;

/** @deprecated Use formOptions.budget */
export const budgetOptions = formOptions.budget;
