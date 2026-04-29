import Link from "next/link";
import Image from "next/image";
import type { Wine } from "@/lib/content/wines";
import type { Dictionary, Locale } from "@/lib/i18n";

type Props = {
  wine: Wine;
  locale: Locale;
  dict: Dictionary;
};

export function WineCard({ wine, locale, dict }: Props) {
  const href = `/${locale}/${dict.routes.assortment}/${wine.slug}`;

  return (
    <Link
      href={href}
      className="group flex flex-col items-center text-center transition-transform duration-500 hover:-translate-y-1"
    >
      <div className="relative w-full aspect-[3/4] overflow-hidden bg-parchment border border-taupe/40 shadow-sm">
        <div className="absolute inset-0 bg-parchment-grain opacity-80" />
        <Image
          src={wine.image}
          alt={wine.name[locale]}
          fill
          sizes="(min-width: 1024px) 30vw, 90vw"
          className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 ring-1 ring-inset ring-gold/15 pointer-events-none" />
      </div>

      <span className="eyebrow mt-6 text-lilac-deep">
        {wine.kindLabel[locale]}
      </span>
      <h3 className="font-serif text-3xl md:text-4xl mt-1 text-aubergine">
        {wine.name[locale]}
      </h3>
      <p className="italic text-aubergine/75 mt-2 max-w-xs">
        {wine.tagline[locale]}
      </p>
      <span className="mt-4 font-wordmark text-[0.72rem] tracking-[0.32em] text-burgundy group-hover:text-gold transition-colors">
        {dict.assortment.learnMore} →
      </span>
    </Link>
  );
}
