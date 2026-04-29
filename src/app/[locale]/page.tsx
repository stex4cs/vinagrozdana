import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";
import { wines } from "@/lib/content/wines";
import { press } from "@/lib/content/press";
import { SectionHeading } from "@/components/SectionHeading";
import { WineCard } from "@/components/WineCard";
import { Ornament, CornerOrnament } from "@/components/Ornament";

type Params = Promise<{ locale: string }>;

export default async function HomePage({ params }: { params: Params }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const dict = getDictionary(locale);

  const heroLines = dict.home.heroTitle.split("\n");

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-parchment-grain">
        <CornerOrnament className="absolute top-6 left-6 text-gold/60" size={120} />
        <CornerOrnament
          className="absolute top-6 right-6 text-gold/60 -scale-x-100"
          size={120}
        />
        <CornerOrnament
          className="absolute bottom-6 left-6 text-gold/60 -scale-y-100"
          size={120}
        />
        <CornerOrnament
          className="absolute bottom-6 right-6 text-gold/60 -scale-100"
          size={120}
        />

        <div className="mx-auto max-w-5xl px-6 lg:px-10 pt-24 pb-28 lg:pt-32 lg:pb-36 text-center fade-rise">
          <p className="eyebrow">{dict.home.eyebrow}</p>
          <h1 className="font-serif text-5xl md:text-7xl leading-[1.05] tracking-tight text-aubergine mt-8">
            {heroLines.map((line, i) => (
              <span key={i} className="block">
                {i === heroLines.length - 1 ? (
                  <em className="italic text-burgundy">{line}</em>
                ) : (
                  line
                )}
              </span>
            ))}
          </h1>
          <Ornament className="text-gold mx-auto mt-10" width={220} />
          <p className="mt-10 max-w-2xl mx-auto text-xl md:text-2xl leading-relaxed italic text-aubergine/80">
            {dict.home.heroLead}
          </p>
          <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href={`/${locale}/${dict.routes.assortment}`}
              className="px-9 py-4 bg-burgundy text-cream-soft font-wordmark text-[0.78rem] tracking-[0.32em] hover:bg-burgundy-deep transition-colors"
            >
              {dict.home.heroCtaPrimary}
            </Link>
            <Link
              href={`/${locale}/${dict.routes.brand}`}
              className="px-9 py-4 border border-aubergine/40 text-aubergine font-wordmark text-[0.78rem] tracking-[0.32em] hover:border-burgundy hover:text-burgundy transition-colors"
            >
              {dict.home.heroCtaSecondary}
            </Link>
          </div>
        </div>
      </section>

      {/* STORY */}
      <section className="py-24 lg:py-32 bg-cream">
        <div className="mx-auto max-w-3xl px-6 lg:px-10">
          <SectionHeading
            eyebrow={dict.home.storyEyebrow}
            title={dict.home.storyTitle}
          />
          <p className="mt-10 text-lg md:text-xl leading-relaxed text-aubergine/85 drop-cap text-justify">
            {dict.home.storyBody}
          </p>
        </div>
      </section>

      {/* WINES PREVIEW */}
      <section className="py-24 lg:py-32 bg-parchment-grain border-y border-taupe/40">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <SectionHeading
            eyebrow={dict.home.wines.eyebrow}
            title={dict.home.wines.title}
          />
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-14">
            {wines.map((wine) => (
              <WineCard
                key={wine.slug}
                wine={wine}
                locale={locale}
                dict={dict}
              />
            ))}
          </div>
          <div className="mt-16 flex justify-center">
            <Link
              href={`/${locale}/${dict.routes.assortment}`}
              className="font-wordmark text-[0.78rem] tracking-[0.32em] text-burgundy border-b border-gold pb-1 hover:text-aubergine hover:border-aubergine transition-colors"
            >
              {dict.home.wines.ctaAll} →
            </Link>
          </div>
        </div>
      </section>

      {/* PRESS PREVIEW */}
      <section className="py-24 lg:py-32 bg-cream">
        <div className="mx-auto max-w-4xl px-6 lg:px-10">
          <SectionHeading
            eyebrow={dict.home.pressEyebrow}
            title={dict.home.pressTitle}
          />
          <div className="mt-14 space-y-10">
            {press.slice(0, 2).map((item) => (
              <article
                key={item.url}
                className="border-l-2 border-gold/60 pl-6 md:pl-8"
              >
                <p className="eyebrow text-lilac-deep">
                  {item.outlet} · {item.date}
                </p>
                <h3 className="font-serif text-2xl md:text-3xl text-aubergine mt-2 leading-snug">
                  {item.title[locale]}
                </h3>
                <p className="mt-3 italic text-aubergine/75 leading-relaxed">
                  {item.excerpt[locale]}
                </p>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-4 font-wordmark text-[0.72rem] tracking-[0.32em] text-burgundy hover:text-aubergine transition-colors"
                >
                  {dict.press.readCta} →
                </a>
              </article>
            ))}
          </div>
          <div className="mt-12 flex justify-center">
            <Link
              href={`/${locale}/${dict.routes.press}`}
              className="font-wordmark text-[0.78rem] tracking-[0.32em] text-burgundy border-b border-gold pb-1 hover:text-aubergine hover:border-aubergine transition-colors"
            >
              {dict.home.pressCta} →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
