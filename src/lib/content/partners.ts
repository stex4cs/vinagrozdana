import type { Locale } from "../i18n";

export type Partner = {
  name: string;
  description: Record<Locale, string>;
  url: string;
  type: Record<Locale, string>;
};

export const partners: Partner[] = [
  {
    name: "AgroTV",
    type: { sr: "Medijski partner", en: "Media partner" },
    description: {
      sr: "Televizijska kuća posvećena temama poljoprivrede i vinarstva. AgroTV je o nama snimao reportažu o početku Vina Grozdana.",
      en: "A television house devoted to agriculture and winemaking. AgroTV produced a feature on the beginning of Vina Grozdana.",
    },
    url: "https://www.youtube.com/watch?v=Ych0I1lm6nM&list=PLjfxg3jTGlNxJ8LNbEiGZc8itoeoMEIp5",
  },
  {
    name: "Nije kraj — poezija",
    type: { sr: "Književna saradnja", en: "Literary partner" },
    description: {
      sr: "Pesnička kuća iz koje je rođena emocija belog vina „Nije kraj”. Reči koje su prešle iz knjige u flašu.",
      en: "The poetic house from which the emotion of the white wine \"Nije kraj\" was born. Words that travelled from the book into the bottle.",
    },
    url: "https://www.instagram.com/nije.kraj.poezija/",
  },
];
