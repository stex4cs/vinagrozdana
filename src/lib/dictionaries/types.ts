export type RouteKey =
  | "home"
  | "founder"
  | "brand"
  | "assortment"
  | "partners"
  | "blog"
  | "press"
  | "contact";

export type Dictionary = {
  meta: {
    htmlLang: string;
    siteTitle: string;
    tagline: string;
    chapterLabel: string;
  };
  nav: Record<RouteKey, string>;
  routes: Record<RouteKey, string>;
  home: {
    eyebrow: string;
    heroTitle: string;
    heroLead: string;
    heroCtaPrimary: string;
    heroCtaSecondary: string;
    scrollCue: string;
    storyEyebrow: string;
    storyTitle: string;
    storyBody: string;
    wines: { eyebrow: string; title: string; ctaAll: string };
    pressEyebrow: string;
    pressTitle: string;
    pressCta: string;
    quote: string;
    quoteAuthor: string;
    marquee: string[];
    contactInvite: string;
  };
  founder: {
    eyebrow: string;
    title: string;
    subtitle: string;
    body: string[];
  };
  brand: {
    eyebrow: string;
    title: string;
    subtitle: string;
    body: string[];
    valuesTitle: string;
    values: { title: string; body: string }[];
  };
  assortment: {
    eyebrow: string;
    title: string;
    subtitle: string;
    yearLabel: string;
    abvLabel: string;
    typeLabel: string;
    pairingLabel: string;
    learnMore: string;
  };
  partners: {
    eyebrow: string;
    title: string;
    subtitle: string;
    visitCta: string;
  };
  press: {
    eyebrow: string;
    title: string;
    subtitle: string;
    readCta: string;
  };
  blog: {
    eyebrow: string;
    title: string;
    subtitle: string;
    readCta: string;
    backCta: string;
    publishedOn: string;
    by: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    instagramLabel: string;
    locationLabel: string;
    locationValue: string;
    formNote: string;
  };
  footer: {
    rights: string;
    builtBy: string;
    quickLinks: string;
    follow: string;
    legal: string;
    privacy: string;
    terms: string;
    age: string;
  };
};
