import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary, isLocale, locales, type Locale } from "@/lib/i18n";
import { wines, getWine } from "@/lib/content/wines";
import { Ornament } from "@/components/Ornament";

type Params = Promise<{ locale: string; slug: string }>;

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    wines.map((wine) => ({ locale, slug: wine.slug })),
  );
}

export default async function WinePage({ params }: { params: Params }) {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const wine = getWine(slug);
  if (!wine) notFound();

  const dict = getDictionary(locale);

  const otherWines = wines.filter((w) => w.slug !== wine.slug);

  return (
    <article>
      {/* HERO */}
      <section className="bg-parchment-grain border-b border-taupe/40">
        <div className="mx-auto max-w-6xl px-6 lg:px-10 py-20 lg:py-28 grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="relative aspect-[3/4] bg-parchment border border-taupe/40 overflow-hidden shadow">
            <Image
              src={wine.image}
              alt={wine.name[locale]}
              fill
              priority
              sizes="(min-width: 768px) 45vw, 90vw"
              className="object-cover"
            />
            <div className="absolute inset-0 ring-1 ring-inset ring-gold/20 pointer-events-none" />
          </div>

          <div>
            <p className="eyebrow text-lilac-deep">
              {wine.kindLabel[locale]} · {wine.vintage}
            </p>
            <h1 className="font-serif text-5xl md:text-7xl text-aubergine mt-3 leading-[1.05]">
              {wine.name[locale]}
            </h1>
            <p className="italic text-aubergine/80 text-xl mt-4 max-w-md">
              {wine.tagline[locale]}
            </p>
            <Ornament className="text-gold mt-8" width={180} />

            <dl className="mt-10 grid grid-cols-2 gap-y-5 gap-x-10 text-aubergine">
              <div>
                <dt className="eyebrow text-lilac-deep">
                  {dict.assortment.typeLabel}
                </dt>
                <dd className="mt-1 font-serif text-xl">
                  {wine.kindLabel[locale]}
                </dd>
              </div>
              <div>
                <dt className="eyebrow text-lilac-deep">
                  {dict.assortment.yearLabel}
                </dt>
                <dd className="mt-1 font-serif text-xl">{wine.vintage}</dd>
              </div>
              <div>
                <dt className="eyebrow text-lilac-deep">
                  {dict.assortment.abvLabel}
                </dt>
                <dd className="mt-1 font-serif text-xl">{wine.abv}</dd>
              </div>
              <div>
                <dt className="eyebrow text-lilac-deep">
                  {dict.assortment.pairingLabel}
                </dt>
                <dd className="mt-1 italic text-aubergine/85 leading-snug">
                  {wine.pairing[locale]}
                </dd>
              </div>
            </dl>

            <p className="mt-10 italic text-aubergine/70 text-sm">
              {wine.inspiredBy[locale]}
            </p>
          </div>
        </div>
      </section>

      {/* BODY */}
      <section className="bg-cream py-20 lg:py-28">
        <div className="mx-auto max-w-3xl px-6 lg:px-10 space-y-6 text-lg md:text-xl leading-relaxed text-aubergine/85">
          {wine.body[locale].map((para, i) => (
            <p key={i} className={i === 0 ? "drop-cap text-justify" : "text-justify"}>
              {para}
            </p>
          ))}
          <Ornament className="text-gold mx-auto mt-10 block" width={180} />
        </div>
      </section>

      {/* OTHER WINES */}
      <section className="bg-parchment-grain border-t border-taupe/40 py-20">
        <div className="mx-auto max-w-5xl px-6 lg:px-10">
          <div className="flex flex-col items-center text-center mb-12">
            <span className="eyebrow">{dict.assortment.eyebrow}</span>
            <h2 className="font-serif text-3xl md:text-4xl text-aubergine mt-2">
              {dict.home.wines.title}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14">
            {otherWines.map((other) => (
              <Link
                key={other.slug}
                href={`/${locale}/${dict.routes.assortment}/${other.slug}`}
                className="group flex items-center gap-6 bg-cream/60 border border-taupe/40 p-5 hover:bg-cream transition-colors"
              >
                <div className="relative w-24 h-32 flex-shrink-0 bg-parchment overflow-hidden border border-taupe/40">
                  <Image
                    src={other.image}
                    alt={other.name[locale]}
                    fill
                    sizes="120px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="eyebrow text-lilac-deep">
                    {other.kindLabel[locale]}
                  </p>
                  <h3 className="font-serif text-2xl text-aubergine mt-1">
                    {other.name[locale]}
                  </h3>
                  <span className="mt-3 inline-block font-wordmark text-[0.7rem] tracking-[0.32em] text-burgundy group-hover:text-aubergine transition-colors">
                    {dict.assortment.learnMore} →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}

export async function generateMetadata({ params }: { params: Params }) {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale)) return {};
  const wine = getWine(slug);
  if (!wine) return {};
  return {
    title: `${wine.name[rawLocale]} — ${wine.kindLabel[rawLocale]}`,
    description: wine.tagline[rawLocale],
  };
}
