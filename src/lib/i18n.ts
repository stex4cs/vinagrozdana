export const locales = ["sr", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "sr";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export const localeLabels: Record<Locale, string> = {
  sr: "Srpski",
  en: "English",
};

export const localeShort: Record<Locale, string> = {
  sr: "SR",
  en: "EN",
};

import { sr } from "./dictionaries/sr";
import { en } from "./dictionaries/en";
import type { Dictionary } from "./dictionaries/types";

const dictionaries: Record<Locale, Dictionary> = { sr, en };

export type { Dictionary } from "./dictionaries/types";

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export function localizedPath(locale: Locale, path: string): string {
  const trimmed = path.replace(/^\/+|\/+$/g, "");
  return trimmed ? `/${locale}/${trimmed}` : `/${locale}`;
}

/**
 * Build a nav href from a route value. Anchor values (e.g. "#asortiman") are
 * always anchored to the locale home so links work from any sub-page.
 */
export function navHref(locale: Locale, route: string): string {
  if (route === "") return `/${locale}`;
  if (route.startsWith("#")) return `/${locale}${route}`;
  return `/${locale}/${route}`;
}
