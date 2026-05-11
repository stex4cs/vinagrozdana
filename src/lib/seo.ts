import type { Locale } from "./i18n";
import type { Wine } from "./content/wines";
import type { Post } from "./content/posts";

export const SITE_URL = "https://vinagrozdana.rs";

export function organizationLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Vina Grozdana",
    url: SITE_URL,
    logo: `${SITE_URL}/og-default.png`,
    description:
      "Vina Grozdana — porodični brend sa Fruške Gore. Tri vina nadahnuta romanima Tamare Stojmirov: Osveta, Nije kraj i Grozdana.",
    founder: {
      "@type": "Person",
      name: "Tamara Stojmirov",
    },
    foundingDate: "2025",
    address: {
      "@type": "PostalAddress",
      addressRegion: "Fruška Gora",
      addressCountry: "RS",
    },
    sameAs: [
      "https://www.instagram.com/vina.grozdana/",
    ],
  };
}

export function websiteLd(locale: Locale) {
  const lang = locale === "sr" ? "sr-Latn" : "en";
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Vina Grozdana",
    url: `${SITE_URL}/${locale}`,
    inLanguage: lang,
    publisher: {
      "@type": "Organization",
      name: "Vina Grozdana",
    },
  };
}

const wineKindToBeverageType: Record<Wine["kind"], string> = {
  red: "Red Wine",
  white: "White Wine",
  rose: "Rosé Wine",
};

export function wineProductLd(wine: Wine, locale: Locale) {
  const lang = locale === "sr" ? "sr-Latn" : "en";
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: wine.name[locale],
    description: wine.tagline[locale],
    image: `${SITE_URL}${wine.image}`,
    brand: {
      "@type": "Brand",
      name: "Vina Grozdana",
    },
    category: wineKindToBeverageType[wine.kind],
    inLanguage: lang,
    additionalProperty: [
      {
        "@type": "PropertyValue",
        name: locale === "sr" ? "Berba" : "Vintage",
        value: wine.vintage,
      },
      {
        "@type": "PropertyValue",
        name: locale === "sr" ? "Alkohol" : "ABV",
        value: wine.abv,
      },
    ],
    url: `${SITE_URL}/${locale}/asortiman/${wine.slug}`,
  };
}

export function articleLd(post: Post, locale: Locale) {
  const lang = locale === "sr" ? "sr-Latn" : "en";
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title[locale],
    description: post.excerpt[locale],
    image: post.cover,
    datePublished: post.date,
    dateModified: post.date,
    inLanguage: lang,
    author: {
      "@type": "Person",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name: "Vina Grozdana",
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/og-default.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/${locale}/blog/${post.slug}`,
    },
  };
}

export function breadcrumbLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
