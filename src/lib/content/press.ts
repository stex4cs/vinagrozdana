import type { Locale } from "../i18n";

export type PressItem = {
  outlet: string;
  title: Record<Locale, string>;
  excerpt: Record<Locale, string>;
  url: string;
  date: string;
};

export const press: PressItem[] = [
  {
    outlet: "Neona.rs",
    date: "2025",
    title: {
      sr: "Vino kao poezija, sećanje kao koren — priča o Vinima Grozdana",
      en: "Wine as poetry, memory as root — the story of Vina Grozdana",
    },
    excerpt: {
      sr: "Tamara Stojmirov je svoje romane prelila u vino. Tri etikete — „Osveta”, „Nije kraj” i „Grozdana” — danas žive na Fruškoj Gori kao nastavak njenih knjiga.",
      en: "Tamara Stojmirov has poured her novels into wine. Three labels — \"Osveta\", \"Nije kraj\" and \"Grozdana\" — now live on Fruška Gora as a continuation of her books.",
    },
    url: "https://neona.rs/vino-kao-poezija-secanje-kao-koren-prica-o-vinima-grozdana/",
  },
  {
    outlet: "AgroTV",
    date: "2025",
    title: {
      sr: "Reportaža: Vina Grozdana sa Fruške Gore",
      en: "Feature: Vina Grozdana from Fruška Gora",
    },
    excerpt: {
      sr: "AgroTV nas je posetio u prvoj godini. Razgovor o lozi, knjigama i odluci da se vino pravi u malim serijama.",
      en: "AgroTV visited us in our first year. A conversation about the vine, the books, and the decision to make wine in small batches.",
    },
    url: "https://www.youtube.com/watch?v=Ych0I1lm6nM&list=PLjfxg3jTGlNxJ8LNbEiGZc8itoeoMEIp5",
  },
];
