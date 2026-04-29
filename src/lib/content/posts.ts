import type { Locale } from "../i18n";

export type Post = {
  slug: string;
  date: string;
  author: string;
  cover: string;
  coverAlt: Record<Locale, string>;
  title: Record<Locale, string>;
  excerpt: Record<Locale, string>;
  body: Record<Locale, string[]>;
};

export const posts: Post[] = [
  {
    slug: "prva-berba-na-fruskoj-gori",
    date: "2025-09-21",
    author: "Tamara Stojimirov",
    cover:
      "https://images.unsplash.com/photo-1568213816046-0ee1c42bd559?auto=format&fit=crop&w=1600&q=80",
    coverAlt: {
      sr: "Vinograd na Fruškoj Gori u zoru",
      en: "Vineyard on Fruška Gora at dawn",
    },
    title: {
      sr: "Prva berba: kako je počela priča Vina Grozdana",
      en: "The first harvest: how the Vina Grozdana story began",
    },
    excerpt: {
      sr: "O zori u vinogradu, o ljudima koji su došli da pomognu i o flašama koje će sutra nositi imena mojih knjiga.",
      en: "About dawn in the vineyard, the people who came to help, and the bottles that will tomorrow carry the names of my books.",
    },
    body: {
      sr: [
        "Probudila sam se pre sunca. Septembar na Fruškoj Gori miriše drugačije — kao da je vazduh sit od grožđa pre nego što ga uberemo. Sela sam na trem, popila kafu u šest i pomislila — nije kraj.",
        "Berbu su počeli komšije, pa rod, pa prijatelji. Niko nikoga nije zvao — došli su sami, kao što se dolazi na slavu. Ne pamtim kada sam poslednji put videla toliko ruku oko jedne loze.",
        "Predveče smo seli na dugačak sto. Hleb, sir, nešto vina iz prošle godine — ne našeg, tuđeg, jer naše još spava u podrumu. I tada sam shvatila — vino se ne pravi samo od grožđa. Pravi se od sveg ovog što je danas bilo.",
        "Tri vina će izaći iz ove berbe. Crveno koje sam nazvala „Osveta”, belo „Nije kraj” i roze „Grozdana”. Svako od njih ima svoju priču, ali svi su rođeni istog jutra. To se ne zaboravlja.",
      ],
      en: [
        "I woke up before the sun. September on Fruška Gora has a different smell — as if the air is full of grapes before we even pick them. I sat on the porch, had my coffee at six, and thought — this is not the end.",
        "The harvest was started by the neighbours, then family, then friends. No one was summoned — they came on their own, the way one comes to a feast day. I cannot remember the last time I saw so many hands around a single vine.",
        "By evening we sat at a long table. Bread, cheese, some wine from last year — not ours, someone else's, because ours still sleeps in the cellar. And then I understood — wine is not made only from grapes. It is made from everything that this day held.",
        "Three wines will come out of this harvest. The red I have called \"Osveta\", the white \"Nije kraj\", and the rosé \"Grozdana\". Each carries its own story, but all of them were born on the same morning. That is not something you forget.",
      ],
    },
  },
];

export function getPost(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}
