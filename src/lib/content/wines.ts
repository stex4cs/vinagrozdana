import type { Locale } from "../i18n";

export type WineSlug = "osveta" | "nije-kraj" | "grozdana";

export type WineKind = "red" | "white" | "rose";

export type LocalizedString = Record<Locale, string>;
export type LocalizedParagraphs = Record<Locale, string[]>;

export type Wine = {
  slug: WineSlug;
  name: LocalizedString;
  kind: WineKind;
  kindLabel: LocalizedString;
  tagline: LocalizedString;
  vintage: string;
  abv: string;
  pairing: LocalizedString;
  inspiredBy: LocalizedString;
  body: LocalizedParagraphs;
  image: string;
  accentClass: string;
  bgClass: string;
};

export const wines: Wine[] = [
  {
    slug: "osveta",
    name: { sr: "Osveta", en: "Osveta" },
    kind: "red",
    kindLabel: { sr: "Crveno vino", en: "Red wine" },
    tagline: {
      sr: "Kome biste poslali čašu osvete?",
      en: "To whom would you send a glass of revenge?",
    },
    vintage: "2025",
    abv: "13.5%",
    pairing: {
      sr: "Pečena divljač, zreli sirevi, tamna čokolada.",
      en: "Roasted game, aged cheeses, dark chocolate.",
    },
    inspiredBy: {
      sr: "Po romanu „Osveta” Tamare Stojimirov.",
      en: "Inspired by the novel \"Osveta\" by Tamara Stojimirov.",
    },
    body: {
      sr: [
        "Tamno, gusto, sa karakterom koji ne traži dozvolu. „Osveta” je crveno vino za one koji su jednom rekli — dosta. Berbe 2025., sa Fruške Gore.",
        "U mirisu — zrele crne višnje, suvi cvet ljubičice, dašak kože i duvanskog lista. U ustima — telo koje stoji uspravno, tanini koji se ne stide, dug i tih završetak.",
        "Servira se na 16–18°C, u širokoj čaši. Dekantiranje 30 minuta otkriva sve slojeve.",
      ],
      en: [
        "Dark, dense, with a character that asks for no permission. \"Osveta\" is a red wine for those who once said — enough. Vintage 2025, from Fruška Gora.",
        "On the nose — ripe black cherry, dried violet, a touch of leather and tobacco leaf. On the palate — a body that stands upright, tannins that do not apologize, and a long, quiet finish.",
        "Serve at 16–18°C in a wide glass. Decanting for 30 minutes reveals every layer.",
      ],
    },
    image: "/images/wines/osveta.svg",
    accentClass: "text-burgundy",
    bgClass: "bg-burgundy-deep",
  },
  {
    slug: "nije-kraj",
    name: { sr: "Nije kraj", en: "Nije kraj" },
    kind: "white",
    kindLabel: { sr: "Belo vino", en: "White wine" },
    tagline: {
      sr: "Tih završetak koji to nije.",
      en: "A quiet ending that isn't really one.",
    },
    vintage: "2025",
    abv: "12.5%",
    pairing: {
      sr: "Riba sa žara, mlade kozje sireve, lagana testa.",
      en: "Grilled fish, young goat cheeses, light pastas.",
    },
    inspiredBy: {
      sr: "Po romanu „Nije kraj” Tamare Stojimirov.",
      en: "Inspired by the novel \"Nije kraj\" by Tamara Stojimirov.",
    },
    body: {
      sr: [
        "Belo vino mekanog daha. „Nije kraj” je vino za večeri u kojima se ne razgovara mnogo, ali se ostaje dugo.",
        "U mirisu — zelena jabuka, lipov cvet, blago citrusno. U ustima — sveže, sa kremastom sredinom i tihim, mineralnim završetkom.",
        "Servira se na 10–12°C. Najbolje uz svetlost sveće i tišinu.",
      ],
      en: [
        "A white wine of a soft breath. \"Nije kraj\" is a wine for evenings when one doesn't speak much but stays late.",
        "On the nose — green apple, linden blossom, a hint of citrus. On the palate — fresh, with a creamy middle and a quiet, mineral finish.",
        "Serve at 10–12°C. Best by candlelight and silence.",
      ],
    },
    image: "/images/wines/nije-kraj.svg",
    accentClass: "text-aubergine",
    bgClass: "bg-aubergine-grain",
  },
  {
    slug: "grozdana",
    name: { sr: "Grozdana", en: "Grozdana" },
    kind: "rose",
    kindLabel: { sr: "Roze vino", en: "Rosé wine" },
    tagline: {
      sr: "Za one koji još uvek znaju da se zaljube.",
      en: "For those who still know how to fall in love.",
    },
    vintage: "2025",
    abv: "12%",
    pairing: {
      sr: "Letnje salate, plodovi mora, voćni dezerti.",
      en: "Summer salads, seafood, fruit desserts.",
    },
    inspiredBy: {
      sr: "Po romanu „Kafa u šest nije kraj Grozdana”.",
      en: "Inspired by the novel \"Kafa u šest nije kraj Grozdana\".",
    },
    body: {
      sr: [
        "Roze vino bakarnog odraza. „Grozdana” je vino za jutra u dugom razgovoru, za popodneva koja se ne broje.",
        "U mirisu — divlja jagoda, latica ruže, blagi začin nara. U ustima — okruglo, voćno, sa svetlom kiselošću koja drži priču u ravnoteži.",
        "Servira se na 8–10°C, u tankoj čaši.",
      ],
      en: [
        "A rosé of a copper reflection. \"Grozdana\" is a wine for mornings of long conversation, for afternoons that no one counts.",
        "On the nose — wild strawberry, rose petal, a gentle pomegranate spice. On the palate — round, fruity, held in balance by a bright acidity.",
        "Serve at 8–10°C in a slender glass.",
      ],
    },
    image: "/images/wines/grozdana.svg",
    accentClass: "text-lilac-deep",
    bgClass: "bg-parchment",
  },
];

export function getWine(slug: string): Wine | undefined {
  return wines.find((wine) => wine.slug === slug);
}
