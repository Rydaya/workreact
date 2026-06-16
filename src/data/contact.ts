export const faqItems = [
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
] as const;

export const verticalOptions = [
  { value: "dating", label: "Dating" },
  { value: "nutra", label: "Nutra / Health & Beauty" },
  { value: "gambling", label: "Gambling / Casino" },
  { value: "igaming", label: "iGaming / Betting" },
  { value: "sweepstakes", label: "Sweepstakes" },
  { value: "adult", label: "Adult" },
  { value: "crypto", label: "Crypto Offers" },
  { value: "mainstream", label: "Mainstream / Other" },
] as const;

export const budgetOptions = [
  { value: "under5k", label: "Under $5,000" },
  { value: "5k-20k", label: "$5,000 – $20,000" },
  { value: "20k-50k", label: "$20,000 – $50,000" },
  { value: "50k-100k", label: "$50,000 – $100,000" },
  { value: "100k+", label: "$100,000+" },
] as const;
